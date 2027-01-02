#!/usr/bin/env node
/*
 * Pemeriksa cerita JAKSA.
 *
 * 1. Mengompilasi story/*.txt ke berkas sementara (validasi compiler) dan
 *    memastikan js/vn-data.js tidak basi.
 * 2. Memeriksa struktur data hasil kompilasi.
 * 3. Menyimulasikan ribuan permainan dengan aturan yang sama seperti
 *    js/vn.js (syarat, rute, ending) untuk memastikan tidak ada jalan buntu,
 *    setiap saga bisa diselesaikan, dan setiap bab serta ending dapat dicapai.
 *    Strategi: terbaik, terburuk, acak, campuran (sebagian besar terbaik,
 *    dengan variasi jejak saga sebelumnya), bertahan (pilihan terburuk yang
 *    tidak langsung mengakhiri cerita), dan Satya rendah.
 *    Galat menggagalkan pemeriksaan; bab/ending yang tidak tercapai hanya
 *    peringatan, kecuali ending cepat.
 *
 * 4. Menghitung ulang jawaban setiap teka-teki (scripts/check-puzzles.mjs).
 * 5. Menjaga agar jawaban terbaik tidak bisa ditebak dari panjang teksnya.
 * 6. Menjaga perkenalan tokoh: "Jaksa Muda" hanya untuk nama jenjang jabatan, nama atau
 *    jabatan tokoh tidak dijelaskan dua kali saat ia baru muncul, dan orang yang
 *    berbicara tampil sebagai tokoh, bukan kutipan di dalam narasi.
 *
 *   node scripts/check-story.mjs            # pemeriksaan standar
 *   node scripts/check-story.mjs --runs=2000 # simulasi lebih banyak
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { checkPuzzles } from './check-puzzles.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const runsArg = process.argv.find((a) => a.startsWith('--runs='));
const RUNS = runsArg ? parseInt(runsArg.slice(7), 10) : 3000; // cukup banyak supaya cabang tiga lapis pun pasti terkunjungi
const problems = [];
const warnings = [];
const problem = (msg) => problems.push(msg);
const warn = (msg) => warnings.push(msg);

/* ---------- 1. kompilasi & kesegaran data ---------- */
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'jaksa-')), 'vn-data.js');
execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'build-story.mjs')], {
  env: { ...process.env, STORY_OUT: tmp },
  stdio: ['ignore', 'ignore', 'inherit']
});
const committed = fs.readFileSync(path.join(ROOT, 'js', 'vn-data.js'), 'utf8');
if (fs.readFileSync(tmp, 'utf8') !== committed) {
  problem('js/vn-data.js basi: jalankan "npm run build:story" lalu commit hasilnya.');
}

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(committed, ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'vn-rules.js'), 'utf8'), ctx);
const D = ctx.window.VN_DATA;
const R = ctx.window.VN_RULES;
assert.ok(D && Array.isArray(D.chapters), 'window.VN_DATA tidak terbaca');

/* ---------- 2. struktur ---------- */
// Pembuka, sambungan antarkeputusan, reaksi tiap opsi, dan penutup bab.
const allBeats = (ch) => [...ch.beats, ...(ch.choices || []).flatMap((c) => [...(c.lead || []), ...c.options.flatMap((o) => o.react || [])]), ...(ch.tail || [])];
const byId = new Map(D.chapters.map((c) => [c.id, c]));
const endingById = new Map(D.endings.map((e) => [e.id, e]));
const sagaNums = D.sagas.map((s) => s.number);
if (byId.size !== D.chapters.length) problem('ada id bab ganda');
if (endingById.size !== D.endings.length) problem('ada id ending ganda');

const pools = {};
D.endings.forEach((e) => { if (e.pool) (pools[e.pool] ||= []).push(e); });
for (const [pool, list] of Object.entries(pools)) {
  if (list[list.length - 1].if) problem(`pool ending "${pool}": ending terakhir harus tanpa syarat`);
}
if (!pools.final) problem('tidak ada ending final');

// Setiap jalur butuh jawaban: satu opsi tanpa syarat, atau sepasang opsi yang syaratnya saling melengkapi (?tanda dan !tanda).
function alwaysAnswerable(options) {
  const only = (o, key) => (o.if && Object.keys(o.if).length === 1 && (o.if[key] || []).length === 1 ? o.if[key][0] : null);
  const having = new Set(options.map((o) => only(o, 'all')).filter(Boolean));
  return options.some((o) => !o.if || having.has(only(o, 'none')));
}
function targetOk(t, where) {
  if (t.next != null && !byId.has(t.next)) problem(`${where}: bab tujuan ${t.next} tidak ada`);
  if (t.end && !endingById.has(t.end)) problem(`${where}: ending ${t.end} tidak ada`);
  if (t.fin && !pools[t.fin]) problem(`${where}: pool ending ${t.fin} tidak ada`);
}
const chapterFps = new Set();
const chapterSigs = new Set();
for (const ch of D.chapters) {
  const where = `bab ${ch.id}`;
  if (!ch.fp) problem(`${where}: fp kosong`);
  else if (chapterFps.has(ch.fp)) problem(`${where}: fp ganda`);
  chapterFps.add(ch.fp);
  if (!ch.rules) problem(`${where}: rules kosong`);
  else if (chapterSigs.has(ch.rules)) problem(`${where}: rules ganda`);
  chapterSigs.add(ch.rules);
  targetOk(ch, where);
  (ch.routes || []).forEach((r) => targetOk(r, `${where} (rute)`));
  if (allBeats(ch).some((b) => b.who !== 'narrator' && b.who !== 'you' && !D.cast[b.who])) problem(`${where}: tokoh tidak dikenal`);
  const qids = new Set();
  (ch.choices || []).forEach((choice, di) => {
    if (!choice.qid) problem(`${where} keputusan ${di + 1}: qid kosong`);
    else if (qids.has(choice.qid)) problem(`${where} keputusan ${di + 1}: qid ganda`);
    qids.add(choice.qid);
    if (choice.options.length < 2) problem(`${where} keputusan ${di + 1}: kurang dari dua opsi`);
    if (!alwaysAnswerable(choice.options)) problem(`${where} keputusan ${di + 1}: ada jalur tanpa jawaban`);
    const oids = new Set();
    choice.options.forEach((o, oi) => {
      const w = `${where} keputusan ${di + 1} opsi ${oi + 1}`;
      if (!o.oid) problem(`${w}: oid kosong`);
      else if (oids.has(o.oid)) problem(`${w}: oid ganda`);
      oids.add(o.oid);
      targetOk(o, w);
      (o.routes || []).forEach((r) => targetOk(r, `${w} (rute)`));
      if (!o.outcome || !o.why) problem(`${w}: hasil (>) atau alasan (!) kosong`);
    });
  });
}
for (const s of D.sagas) {
  if (!byId.has(s.start)) problem(`saga ${s.number}: bab awal ${s.start} tidak ada`);
  else if (byId.get(s.start).saga !== s.number) problem(`saga ${s.number}: bab awal berada di saga lain`);
}
// Setiap saga (kecuali terakhir) harus bisa berlanjut ke bab awal saga berikutnya.
for (const s of D.sagas.slice(0, -1)) {
  const nextStart = D.sagas.find((x) => x.number === s.number + 1)?.start;
  const linked = D.chapters.some((ch) => ch.saga === s.number && (ch.choices || []).some((c) => c.options.some((o) => o.next === nextStart)));
  if (!linked) problem(`saga ${s.number}: tidak ada opsi lanjut ke saga berikutnya (${nextStart})`);
}

/* ---------- teka-teki & panjang jawaban ---------- */
const puzzles = checkPuzzles(D);
puzzles.problems.forEach(problem);

// Bila jawaban terbaik hampir selalu paling panjang (atau paling pendek), pemain
// cukup membandingkan panjang teks tanpa membaca. Teka-teki dan keputusan dengan
// beberapa jawaban terbaik tidak dihitung.
const bias = { n: 0, longest: 0, shortest: 0, ratio: 0 };
D.chapters.forEach((ch) => ch.choices.forEach((choice) => {
  if (choice.exhibit || choice.pick) return; // teka-teki dan pilih bukti dijawab dengan kartu, tidak dengan teks pilihan
  const top = Math.max(...choice.options.map((o) => o.points));
  const best = choice.options.filter((o) => o.points === top);
  if (best.length !== 1) return;
  const len = best[0].label.length;
  const rest = choice.options.filter((o) => o !== best[0]).map((o) => o.label.length);
  bias.n += 1;
  if (len > Math.max(...rest)) bias.longest += 1;
  if (len < Math.min(...rest)) bias.shortest += 1;
  bias.ratio += len / (rest.reduce((a, b) => a + b, 0) / rest.length);
}));
const share = (k) => Math.round((bias[k] / bias.n) * 100);
const meanRatio = bias.ratio / bias.n;
if (meanRatio < 0.85 || meanRatio > 1.15 || share('longest') > 60 || share('shortest') > 60) {
  problem(`panjang teks membocorkan jawaban terbaik: paling panjang ${share('longest')}%, paling pendek ${share('shortest')}%, rasio ${meanRatio.toFixed(2)}`);
}

/* ---------- 3. simulasi ---------- */
// Indikator dihitung dengan aturan yang sama dengan mesin (js/vn-rules.js).
const actByNumber = new Map(D.acts.map((a) => [a.number, a]));
const rankOf = (ch) => ch.echelon || actByNumber.get(ch.act).rank;
function freshState(saga) {
  return {
    chapter: saga.start, decision: 0, score: 0, maxScore: 0,
    satya: saga.stats.satya, wicaksana: saga.stats.wicaksana, threat: saga.stats.threat,
    flags: new Set(saga.flags || []), trail: []
  };
}
function makeCheck(st) {
  const has = (f) => st.flags.has(f);
  const stat = (k) => (k === 'S' ? st.satya : k === 'A' ? R.adhi(st) : k === 'W' ? st.wicaksana : k === 'T' ? st.threat : k === 'P' ? (st.maxScore ? st.score / st.maxScore : 0) : 0);
  return function check(c) {
    if (!c) return true;
    if (c.all && !c.all.every(has)) return false;
    if (c.none && c.none.some(has)) return false;
    if (c.any && !c.any.every((g) => g.some(has))) return false;
    if (c.min && Object.keys(c.min).some((k) => stat(k) < c.min[k])) return false;
    if (c.max && Object.keys(c.max).some((k) => stat(k) > c.max[k])) return false;
    if (c.count && c.count.some((g) => g.flags.filter(has).length < g.n)) return false;
    return true;
  };
}
function pickEnding(pool, check) {
  const list = pools[pool] || [];
  return list.find((e) => check(e.if)) || list[list.length - 1];
}
// Flag yang sendirian menentukan ending saga/final tertentu (mis. ?protag_gugur).
const SPECIAL_FLAGS = new Set(D.endings
  .filter((e) => e.pool && e.if && e.if.all && e.if.all.length === 1 && !e.if.any && !e.if.min && !e.if.count)
  .map((e) => e.if.all[0]));
const MIN_OPTIONS = 3;
const visitedChapters = new Set();
// Keputusan yang hanya menampilkan dua pilihan pada suatu jalur. Persimpangan (berkarier terus atau
// berhenti di sini, selamat atau berakhir) memang bisa hanya punya dua arah.
const thin = new Map();
const isFork = (choice) => choice.options.some((o) => o.fin || o.end);
const reachedEndings = new Map();

// strategy: 'best' | 'worst' | 'random'; carry=false berhenti di akhir saga.
function play(sagaNum, strategy, { carry = false, rng = Math.random, variant = null } = {}) {
  const saga = D.sagas.find((s) => s.number === sagaNum);
  const st = freshState(saga);
  if (variant) variant.forEach((f) => (f[0] === '-' ? st.flags.delete(f.slice(1)) : st.flags.add(f)));
  const check = makeCheck(st);
  const path = [];
  let duel = [];
  let duelStart = 50;
  for (let guard = 0; guard < 5000; guard += 1) {
    const ch = byId.get(st.chapter);
    if (!ch) return { error: `bab ${st.chapter} tidak ada`, path };
    if (st.decision === 0) { duel = []; path.push(ch.id); visitedChapters.add(ch.id); }
    const choices = ch.choices || [];
    let exit;
    if (!choices.length) {
      exit = (ch.routes || []).find((r) => check(r.if)) || (ch.end ? { end: ch.end } : ch.next != null ? { next: ch.next } : { fin: 'final' });
    } else {
      const choice = choices[st.decision];
      const avail = choice.options.filter((o) => check(o.if));
      if (!choice.pick && !isFork(choice) && avail.length < MIN_OPTIONS) {
        const key = `bab ${ch.id} keputusan ${st.decision + 1}`;
        thin.set(key, Math.min(thin.get(key) ?? 9, avail.length));
      }
      if (!avail.length) return { error: `bab ${ch.id} keputusan ${st.decision + 1}: tidak ada opsi tersedia`, path };
      let opt;
      const survives = (o) => !o.end && !(o.routes || []).some((r) => r.end);
      const safe = avail.filter(survives);
      if (strategy === 'random') opt = avail[Math.floor(rng() * avail.length)];
      else if (strategy === 'mixed' && rng() < 0.25) opt = (safe.length ? safe : avail)[Math.floor(rng() * (safe.length || avail.length))];
      else if (strategy === 'sink') {
        // menekan Satya serendah mungkin tanpa langsung mengakhiri cerita
        // dan tanpa mengambil flag yang memicu ending khusus (gugur, kursi tinggi, ...).
        const plain = safe.filter((o) => !(o.flags || []).some((f) => SPECIAL_FLAGS.has(f)));
        const pool = plain.length ? plain : safe.length ? safe : avail;
        const onward = carry ? pool.filter((o) => !o.fin) : pool;
        opt = (onward.length ? onward : pool).slice().sort((a, b) => (a.satya || 0) - (b.satya || 0) || (a.points || 0) - (b.points || 0))[0];
      } else if (strategy === 'survive') {
        // Pilihan terburuk yang tidak langsung mengakhiri cerita; di akhir saga memilih berhenti.
        const pool = safe.length ? safe : avail;
        opt = pool.slice().sort((a, b) => (a.points || 0) - (b.points || 0) || ((b.fin ? 1 : 0) - (a.fin ? 1 : 0)))[0];
      } else {
        const sorted = avail.slice().sort((a, b) => (strategy !== 'worst' ? (b.points || 0) - (a.points || 0) : (a.points || 0) - (b.points || 0))
          || ((b.next != null ? 1 : 0) - (a.next != null ? 1 : 0)));
        opt = sorted[0];
      }
      const best = Math.max(0, ...avail.map((o) => o.points || 0));
      if (choice.debate && !duel.length) duelStart = R.debateStart(st).value;
      st.trail.push([ch.id, st.decision, choice.options.indexOf(opt), st.score, st.maxScore, st.satya, st.wicaksana, st.threat, st.flags.size]);
      st.score += opt.points || 0;
      st.maxScore += best;
      R.apply(st, opt);
      (opt.flags || []).forEach((f) => st.flags.add(f));
      if (choice.debate) {
        duel.push(opt.points || 0);
        const rounds = choices.filter((c) => c.debate).length;
        if (duel.length === rounds && R.debate(duel, rounds, duelStart) >= R.debateWin) st.flags.add(ch.debate.flag);
      }
      const last = st.decision >= choices.length - 1;
      exit = (opt.routes || []).find((r) => check(r.if))
        || (opt.next != null ? { next: opt.next } : opt.end ? { end: opt.end } : opt.fin ? { fin: opt.fin } : null);
      if (!exit && !last) { st.decision += 1; continue; }
      if (!exit) exit = (ch.routes || []).find((r) => check(r.if)) || (ch.end ? { end: ch.end } : ch.next != null ? { next: ch.next } : { fin: 'final' });
    }
    if (exit.end || exit.fin) {
      const e = exit.end ? endingById.get(exit.end) : pickEnding(exit.fin, check);
      st.flags.add(`end_${e.id}`);
      reachedEndings.set(e.id, (reachedEndings.get(e.id) || 0) + 1);
      return { ending: e, path, st };
    }
    const target = byId.get(exit.next);
    if (!target) return { error: `bab ${ch.id}: tujuan ${exit.next} tidak ada`, path };
    if (target.saga !== ch.saga && !carry) {
      // Berhenti di perbatasan saga seperti pemain yang memilih lanjut: dihitung sukses.
      return { crossed: target.saga, path, st };
    }
    R.enter(st, { act: ch.act, rank: rankOf(ch) }, { act: target.act, rank: rankOf(target) });
    const out = R.fired(st, ch.act);
    if (out) {
      reachedEndings.set(out, (reachedEndings.get(out) || 0) + 1);
      return { ending: endingById.get(out), path, st };
    }
    st.chapter = exit.next;
    st.decision = 0;
  }
  return { error: 'putaran tak berujung (lebih dari 5000 langkah)', path };
}

// Pembangkit acak deterministik supaya hasil pemeriksaan stabil.
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rng = mulberry32(20260102);
const summary = [];
for (const n of sagaNums) {
  const best = play(n, 'best');
  if (best.error) problem(`saga ${n} (terbaik): ${best.error} · jalur ${best.path.join('>')}`);
  else if (best.ending && best.ending.kind === 'early') problem(`saga ${n} (terbaik) berakhir cepat di "${best.ending.id}"`);
  else if (best.ending && best.ending.kind === 'saga' && best.ending.if == null && pools[best.ending.pool].length > 1) {
    warn(`saga ${n} (terbaik) hanya mencapai ending cadangan "${best.ending.id}"`);
  }
  const worst = play(n, 'worst');
  if (worst.error) problem(`saga ${n} (terburuk): ${worst.error}`);
  let errs = 0;
  for (let i = 0; i < RUNS; i += 1) {
    const r = play(n, 'random', { rng });
    if (r.error) { errs += 1; if (errs <= 3) problem(`saga ${n} (acak): ${r.error} · jalur ${r.path.join('>')}`); }
  }
  summary.push(`Saga ${n}: terbaik → ${best.ending ? best.ending.id : `lanjut ke Saga ${best.crossed}`}, terburuk → ${worst.ending ? worst.ending.id : '-'}`);
}
// Strategi bertahan dengan pilihan terburuk: menguji ending cadangan setiap saga.
for (const n of sagaNums) {
  const r = play(n, 'survive');
  if (r.error) problem(`saga ${n} (bertahan): ${r.error}`);
  else summary.push(`Saga ${n} bertahan dengan pilihan terburuk → ${r.ending ? r.ending.id : `lanjut ke Saga ${r.crossed}`}`);
}
// Strategi menekan Satya: menguji ending cadangan ber-Satya rendah.
// Bila simulasi sampai di perbatasan saga, ia dianggap berhenti di akhir saga itu.
for (const n of sagaNums) {
  const r = play(n, 'sink');
  if (r.error) { problem(`saga ${n} (Satya rendah): ${r.error}`); continue; }
  let e = r.ending;
  if (!e && pools[`s${n}`]) {
    e = pickEnding(`s${n}`, makeCheck(r.st));
    reachedEndings.set(e.id, (reachedEndings.get(e.id) || 0) + 1);
  }
  summary.push(`Saga ${n} Satya rendah (S=${r.st.satya}) → ${e ? e.id : `lanjut ke Saga ${r.crossed}`}`);
}
// Satya yang terus ditekan melewati batas saga berakhir dengan pemberhentian.
for (const n of sagaNums) {
  const r = play(n, 'sink', { carry: true });
  if (r.error) problem(`saga ${n} (Satya habis): ${r.error}`);
  else summary.push(`Saga ${n} terus menekan Satya (S=${r.st.satya}) → ${r.ending.id}, ${r.path.length} bab`);
}
// Permainan penuh dari Saga I sampai akhir final.
const full = play(sagaNums[0], 'best', { carry: true });
if (full.error) problem(`permainan penuh: ${full.error}`);
else if (!full.ending || full.ending.kind !== 'final') problem(`permainan penuh tidak mencapai akhir final (berhenti di ${full.ending && full.ending.id})`);
else summary.push(`Permainan penuh: ${full.path.length} bab, ${full.st.score}/${full.st.maxScore} poin, akhir "${full.ending.id}"`);
// Penghargaan: semuanya bisa diraih dengan pilihan terbaik, dan tidak satu pun jatuh ke tangan pemain terburuk.
const mainAt = new Map(D.chapters.filter((c) => !c.branch).map((c, i) => [c.id, i]));
const posOf = (id) => { let c = byId.get(id); while (c && c.branch) c = byId.get(c.after); return c ? mainAt.get(c.id) : -1; };
const honorsOf = (r) => D.honors.filter((h) => r.path.some((id) => posOf(id) >= posOf(h.at)) && R.honor(h, { ...r.st, flags: [...r.st.flags], visited: r.path }, posOf)).map((h) => h.id);
if (full.st) {
  const got = honorsOf(full);
  D.honors.filter((h) => !got.includes(h.id)).forEach((h) => problem(`penghargaan "${h.id}" tidak diraih meskipun semua pilihan terbaik`));
  const low = play(sagaNums[0], 'survive', { carry: true });
  if (low.st && honorsOf(low).length) problem(`penghargaan diberikan kepada pemain terburuk: ${honorsOf(low).join(', ')}`);
  const tally = {};
  for (let i = 0; i < 60; i += 1) { const r = play(sagaNums[0], 'mixed', { carry: true, rng }); if (r.st) honorsOf(r).forEach((id) => { tally[id] = (tally[id] || 0) + 1; }); }
  summary.push(`Penghargaan: ${got.length}/${D.honors.length} dengan pilihan terbaik; dari 60 permainan campuran: ${D.honors.map((h) => `${h.id} ${tally[h.id] || 0}`).join(', ')}`);
}
for (let i = 0; i < Math.max(50, RUNS / 6); i += 1) {
  const r = play(sagaNums[0], 'random', { carry: true, rng });
  if (r.error) { problem(`permainan penuh acak: ${r.error}`); break; }
}
// Permainan campuran per saga: sebagian besar pilihan baik, sesekali pilihan lain
// yang tidak langsung mengakhiri cerita, dengan variasi jejak dari saga sebelumnya.
const VARIANTS = [null, ['-bagas_pulih', 'bagas_lpka'], ['-bagas_pulih', 'bagas_lpka', 'bagas_kembali'], ['-kael_dpo', 'kirana_tewas', '-kirana_saksi']];
for (const n of sagaNums) {
  for (let i = 0; i < RUNS; i += 1) {
    const r = play(n, 'mixed', { rng, variant: VARIANTS[i % VARIANTS.length] });
    if (r.error) { problem(`saga ${n} (campuran): ${r.error}`); break; }
    // Separuh simulasi yang sampai di perbatasan saga memilih berhenti di akhir saga.
    if (r.crossed && i % 2) {
      const saga = D.sagas.find((s) => s.number === n);
      const pool = `s${n}`;
      if (pools[pool]) {
        const e = pickEnding(pool, makeCheck(r.st));
        reachedEndings.set(e.id, (reachedEndings.get(e.id) || 0) + 1);
      }
      void saga;
    }
  }
}

D.chapters.forEach((ch) => { if (!visitedChapters.has(ch.id)) warn(`bab ${ch.id} tidak pernah dikunjungi simulasi`); });
D.endings.forEach((e) => {
  if (reachedEndings.has(e.id)) return;
  if (e.kind === 'early') problem(`ending cepat "${e.id}" tidak pernah tercapai`);
  else warn(`ending ${e.kind} "${e.id}" tidak tercapai dalam simulasi (mungkin butuh kombinasi pilihan khusus)`);
});

/* ---------- 6. perkenalan tokoh ---------- */
// "Jaksa Muda" adalah nama jenjang jabatan. Huruf kecil berarti "jaksa yang masih
// muda" dan mudah disalahpahami, jadi naskah memakai kata lain untuk itu.
const YOUNG = /\b[Jj]aksa(-jaksa)? muda\b/;
(function scan(value, where) {
  if (typeof value === 'string') {
    if (YOUNG.test(value)) problem(`${where}: "jaksa muda" rancu dengan jenjang Jaksa Muda, pakai "jaksa baru" atau kata lain`);
  } else if (value && typeof value === 'object') {
    Object.keys(value).forEach((k) => scan(value[k], `${where}/${value[k] && value[k].id ? value[k].id : k}`));
  }
}(D, 'naskah'));
// Nama unit menurut Peraturan Kejaksaan 3/2024: "Seksi Tindak Pidana Umum",
// bukan "Seksi Pidana Umum". Singkatan (Pidum, Pidsus) hanya untuk percakapan,
// bukan untuk papan nama, jabatan, dan keterangan tempat.
const UNIT = /(?<!Tindak )Pidana (Umum|Khusus)\b/;
(function scan(value, where) {
  if (typeof value === 'string') {
    if (UNIT.test(value)) problem(`${where}: tulis "Tindak ${value.match(UNIT)[0]}"`);
  } else if (value && typeof value === 'object') {
    Object.keys(value).forEach((k) => scan(value[k], `${where}/${value[k] && value[k].id ? value[k].id : k}`));
  }
}(D, 'naskah'));
const SHORT_UNIT = /\b(Seksi|Bidang|Ruang|Rapat) (Pidum|Pidsus|Intel|Datun)\b/;
const official = (text, where) => { if (SHORT_UNIT.test(text || '')) problem(`${where}: tulis nama unit lengkap, bukan "${text.match(SHORT_UNIT)[0]}"`); };
Object.keys(D.cast).forEach((key) => official(D.cast[key].role, `tokoh ${key}`));
D.acts.forEach((a) => { official(a.rank, `akta ${a.number}`); official(a.promote, `akta ${a.number}`); });
D.chapters.forEach((ch) => { official(ch.place, `bab ${ch.id}`); official(ch.echelon, `bab ${ch.id}`); });
D.endings.forEach((e) => (e.epilogue || []).forEach((b) => official(b.place, `akhir ${e.id}`)));
// Papan nama sudah menampilkan nama dan jabatan. Keterangan tokoh dan kalimat
// pertamanya harus menambah hal baru, bukan mengulangnya.
const nameWords = (c) => c.name.split(/[^\p{L}]+/u).filter((w) => w.length >= 4);
const hasWord = (text, w) => new RegExp(`(^|[^\\p{L}])${w}($|[^\\p{L}])`, 'u').test(text);
const ROLE_IN_INTRO_OK = new Set(['kirana']); // papan namanya hanya "Merpati"
const introduced = new Set();
Object.keys(D.cast).forEach((key) => {
  const c = D.cast[key];
  if (!c.intro) return;
  if (nameWords(c).some((w) => hasWord(c.intro, w))) problem(`tokoh ${key}: keterangan mengulang namanya`);
  const intro = c.intro.toLowerCase();
  const repeated = `${c.role} · ${c.label || ''}`.toLowerCase().split('·').map((p) => p.trim())
    .find((p) => p.includes(' ') && intro.includes(p));
  if (repeated && !ROLE_IN_INTRO_OK.has(key)) problem(`tokoh ${key}: keterangan mengulang jabatannya ("${repeated}")`);
});
D.chapters.forEach((ch) => allBeats(ch).forEach((b) => {
  const c = D.cast[b.who];
  if (!c || introduced.has(b.who)) return;
  introduced.add(b.who);
  if (nameWords(c).some((w) => hasWord(b.text, w))) problem(`bab ${ch.id}: ${b.who} menyebut namanya sendiri di kalimat pertama, padahal papan nama sudah menampilkannya`);
}));

// Orang yang berbicara tampil sebagai tokoh dengan potret dan papan nama, bukan kutipan di dalam
// narasi. Tulisan, pesan tertulis, dan ingatan boleh dikutip narasi.
const SPOKEN = /[.,?!]" (kata|ujar|bisik|jawab|tanya|seru|sahut|teriak)(nya)?\b|\b(berkata|bertanya|menjawab|berteriak|berbisik|berseru)(, |: )"/;
const YOURS = /\b(kamu berkata|katamu)\b/i; // ucapan pemain sendiri yang diringkas
D.chapters.forEach((ch) => allBeats(ch).forEach((b) => {
  if (b.who === 'narrator' && SPOKEN.test(b.text) && !YOURS.test(b.text)) problem(`bab ${ch.id}: ucapan orang di dalam narasi, jadikan dialog tokoh · ${b.text.slice(0, 80)}`);
}));

// Satya, Wicaksana, dan Ancaman harus bisa naik dan turun di setiap saga. Adhi dihitung dari poin.
D.sagas.forEach((sg) => {
  const opts = D.chapters.filter((c) => c.saga === sg.number).flatMap((c) => c.choices.flatMap((q) => q.options));
  [['satya', 'Satya'], ['wicaksana', 'Wicaksana'], ['threat', 'Ancaman']].forEach(([key, name]) => {
    const up = opts.filter((o) => o[key] > 0).length;
    const down = opts.filter((o) => o[key] < 0).length;
    if (up < 5 || down < 5) problem(`saga ${sg.number}: ${name} naik di ${up} pilihan dan turun di ${down}, masing-masing minimal 5`);
  });
});
// Opsi yang dikunci indikator selalu punya pilihan lain yang tetap terbuka.
D.chapters.forEach((ch) => ch.choices.forEach((q, i) => {
  if (!alwaysAnswerable(q.options)) problem(`bab ${ch.id} keputusan ${i + 1}: semua pilihan bersyarat`);
}));

/* ---------- 7. bocoran cerita ---------- */
// Kartu saga, akta, dan bab, serta layar judul dibaca sebelum babnya dimainkan. Teksnya
// tidak boleh menyebut tokoh yang belum muncul atau jabatan yang belum dicapai.
const NAME_NOISE = new Set(['Jaksa', 'Kepala', 'Kajari', 'Direktur', 'Presiden', 'Wakil', 'Hakim', 'Ketua', 'Mbah', 'Kapten', 'Arbiter', 'Petugas',
  // tokoh yang dinamai menurut pekerjaannya, bukan nama diri
  'Kurir', 'Lelaki', 'Dermaga', 'Pemilik', 'Suara', 'Dokter', 'Nakhoda', 'Penjaga', 'Agen', 'Teknisi', 'Vendor', 'Analis', 'Siber', 'Sopir', 'Dinas',
  'Marbot', 'Masjid', 'Makam', 'Penjual', 'Gorengan', 'Pemeriksa', 'Pengawasan', 'Baru', 'Dikenal', 'Laboratorium', 'Ekspedisi', 'Kapal', 'Induk', 'Juru', 'Kunci']);
const TITLE_NAMES_OK = new Set(['Merpati', 'Daeng', 'Rusli']); // sengaja diperkenalkan lewat judul bab
const castWords = new Set(Object.values(D.cast).flatMap((c) => c.name.split(/[^\p{L}]+/u)
  .filter((w) => w.length >= 4 && /^\p{Lu}/u.test(w) && !NAME_NOISE.has(w) && !TITLE_NAMES_OK.has(w))));
const chapterText = (ch) => [...allBeats(ch).flatMap((b) => [b.text, D.cast[b.who] ? D.cast[b.who].name : '']), ch.caseNote,
  ...ch.choices.flatMap((c) => [c.prompt, c.exhibit ? JSON.stringify(c.exhibit) : '', ...c.options.flatMap((o) => [o.label, o.outcome, o.why])])].join('\n');
const rungOf = (ch) => D.ladder.findIndex((l) => l.key === (ch.jenjang || D.acts.find((a) => a.number === ch.act).jenjang));
const sagaShown = new Set();
const actShown = new Set();
let readSoFar = '';
let topRung = 0;
if (!D.chapters[0].prolog || rungOf(D.chapters[0]) !== 0) problem('cerita harus dibuka dengan @prolog pada jenjang terendah');
[['intro', D.intro], ['tagline', D.tagline]].forEach(([where, text]) => {
  [...castWords].filter((w) => hasWord(text, w)).forEach((w) => problem(`META ${where}: menyebut tokoh "${w}" sebelum cerita dimulai`));
  D.ladder.slice(1).filter((l) => text.includes(l.title)).forEach((l) => problem(`META ${where}: menyebut jabatan "${l.title}" sebelum cerita dimulai`));
});
D.chapters.forEach((ch) => {
  const cards = [['judul', ch.title], ['fokus', ch.focus], ['teka-teki', ch.puzzle]];
  if (!ch.prolog && !sagaShown.has(ch.saga)) {
    sagaShown.add(ch.saga);
    const saga = D.sagas.find((x) => x.number === ch.saga);
    cards.push(['saga', `${saga.title} ${saga.blurb}`]);
  }
  if (!ch.prolog && !actShown.has(ch.act)) {
    actShown.add(ch.act);
    const act = D.acts.find((x) => x.number === ch.act);
    cards.push(['akta', `${act.title} ${act.motif || ''}`]);
  }
  topRung = Math.max(topRung, rungOf(ch));
  cards.forEach(([where, text]) => {
    if (!text) return;
    [...castWords].filter((w) => hasWord(text, w) && !hasWord(readSoFar, w)).forEach((w) => problem(`bab ${ch.id} ${where}: menyebut "${w}" sebelum tokohnya muncul`));
    if (where === 'fokus') return; // fokus hukum boleh menyebut jabatan yang berwenang
    D.ladder.slice(topRung + 1).filter((l) => text.includes(l.title)).forEach((l) => problem(`bab ${ch.id} ${where}: menyebut jabatan "${l.title}" sebelum dicapai`));
  });
  readSoFar += `\n${chapterText(ch)}`;
});
// Glosarium dibuka per bab; akta pertama harus sudah punya istilah untuk dibaca.
if (!D.glossary.some((g) => g.from < 1200)) problem('glosarium: tidak ada istilah untuk akta pertama');

/* ---------- laporan ---------- */
console.log(`Cerita: ${D.sagas.length} saga · ${D.chapters.length} bab · ${D.endings.length} ending · ${RUNS} simulasi acak per saga`);
summary.forEach((s) => console.log(`  ${s}`));
for (const [key, n] of [...thin].sort()) problem(`${key}: ada jalur yang hanya menampilkan ${n} pilihan, padahal minimal ${MIN_OPTIONS}`);
console.log(`Bab terkunjungi: ${visitedChapters.size}/${D.chapters.length} · ending tercapai: ${reachedEndings.size}/${D.endings.length}`);
console.log(`Teka-teki: ${puzzles.count} dihitung ulang · jawaban terbaik paling panjang ${share('longest')}%, paling pendek ${share('shortest')}%, rasio ${meanRatio.toFixed(2)}`);
warnings.forEach((w) => console.log(`PERINGATAN ${w}`));
if (problems.length) {
  problems.forEach((p) => console.error(`GALAT ${p}`));
  console.error(`\n${problems.length} galat.`);
  process.exit(1);
}
console.log('OK');
