#!/usr/bin/env node
/*
 * Compiler naskah JAKSA.
 *
 * Membaca story/*.txt (urut nama berkas), memvalidasi, lalu menulis
 * js/vn-data.js sebagai window.VN_DATA. Format naskah dijelaskan di
 * story/README.md.
 *
 *   node scripts/build-story.mjs          # kompilasi + validasi
 *   node scripts/build-story.mjs --check  # validasi saja, tidak menulis
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STORY_DIR = path.join(ROOT, 'story');
const OUT = process.env.STORY_OUT ? path.resolve(process.env.STORY_OUT) : path.join(ROOT, 'js', 'vn-data.js');
const CHECK_ONLY = process.argv.includes('--check');

const errors = [];
const warnings = [];
function fail(where, msg) { errors.push(`${where}: ${msg}`); }
function warn(where, msg) { warnings.push(`${where}: ${msg}`); }

const data = {
  meta: {},
  cast: {},
  titles: {},
  glossary: [],
  references: [],
  ranks: [],
  ladder: [],
  honors: [],
  clues: {},
  nodes: [],
  links: [],
  sagas: [],
  acts: [],
  chapters: [],
  endings: [],
  callbacks: [],
  // Nilai dasar Kejaksaan "Trapsila Adhyaksa BerAKHLAK" (Instruksi Jaksa Agung 3/2023), dikelompokkan
  // menurut Tri Krama Adhyaksa. Setiap keputusan menguji satu di antaranya.
  values: [
    { key: 'A', name: 'Akuntabel', krama: 'satya', desc: 'Jujur, bertanggung jawab, dan tidak menyalahgunakan wewenang.' },
    { key: 'L', name: 'Loyal', krama: 'satya', desc: 'Setia pada konstitusi, sumpah, dan rahasia jabatan.' },
    { key: 'K', name: 'Kompeten', krama: 'adhi', desc: 'Menguasai hukum dan pembuktian, dan mengerjakannya sebaik mungkin.' },
    { key: 'D', name: 'Adaptif', krama: 'adhi', desc: 'Cepat membaca keadaan dan bertindak sebelum terlambat.' },
    { key: 'P', name: 'Berorientasi Pelayanan', krama: 'wicaksana', desc: 'Bekerja untuk orang yang mencari keadilan.' },
    { key: 'H', name: 'Harmonis', krama: 'wicaksana', desc: 'Menghargai setiap orang, siapa pun dia.' },
    { key: 'B', name: 'Kolaboratif', krama: 'wicaksana', desc: 'Melibatkan orang dan lembaga yang tepat.' }
  ],
  tested: {}
};

// "Istilah @1101" -> ['Istilah', 1101]
function splitFrom(text, where) {
  const m = text.match(/^(.*?)\s+@(\d+)$/);
  if (!m) { fail(where, `"${text}" butuh bab kemunculan pertama, misalnya "${text} @1101"`); return [text, null]; }
  return [m[1], parseInt(m[2], 10)];
}
const FLAG_RE = /^[a-z0-9_]+$/;
// Konteks saga/akta berlanjut lintas berkas agar satu saga bisa dipecah.
let sagaCtx = null;
let actCtx = null;

/* ---------- kondisi ---------- */
function emptyCond() { return { all: [], any: [], none: [], min: {}, max: {}, count: [] }; }
function condIsEmpty(c) {
  return !c || (!c.all.length && !c.any.length && !c.none.length && !Object.keys(c.min).length && !Object.keys(c.max).length && !c.count.length);
}
function compactCond(c) {
  if (condIsEmpty(c)) return undefined;
  const out = {};
  if (c.all.length) out.all = c.all;
  if (c.any.length) out.any = c.any;
  if (c.none.length) out.none = c.none;
  if (Object.keys(c.min).length) out.min = c.min;
  if (Object.keys(c.max).length) out.max = c.max;
  if (c.count.length) out.count = c.count;
  return out;
}
// Mengembalikan true bila token dikenali sebagai kondisi.
function parseCondToken(tok, cond, where) {
  let m;
  if ((m = tok.match(/^\?([a-z0-9_|]+)$/))) {
    const flags = m[1].split('|').filter(Boolean);
    flags.forEach((f) => { if (!FLAG_RE.test(f)) fail(where, `flag tidak sah "${f}"`); });
    if (flags.length === 1) cond.all.push(flags[0]); else cond.any.push(flags);
    return true;
  }
  if ((m = tok.match(/^!([a-z0-9_]+)$/))) { cond.none.push(m[1]); return true; }
  if ((m = tok.match(/^([SWATP])(>=|<=|>|<)(-?\d+(?:\.\d+)?)$/))) {
    const key = m[1];
    let val = parseFloat(m[3]);
    const op = m[2];
    if (key !== 'P') {
      if (op === '>') val += 1;
      if (op === '<') val -= 1;
    }
    if (op === '>=' || op === '>') cond.min[key] = val; else cond.max[key] = val;
    return true;
  }
  if ((m = tok.match(/^#(\d+):([a-z0-9_,]+)$/))) {
    cond.count.push({ n: parseInt(m[1], 10), flags: m[2].split(',').filter(Boolean) });
    return true;
  }
  return false;
}
function parseCondString(str, where) {
  const cond = emptyCond();
  (str || '').trim().split(/\s+/).filter(Boolean).forEach((tok) => {
    if (!parseCondToken(tok, cond, where)) fail(where, `token kondisi tidak dikenal "${tok}"`);
  });
  return cond;
}
function parseTarget(str, where) {
  str = str.trim();
  let m;
  if ((m = str.match(/^END:([a-z0-9_]+)$/))) return { end: m[1] };
  if ((m = str.match(/^FIN:([a-z0-9_]+)$/))) return { fin: m[1] };
  if ((m = str.match(/^(\d+)$/))) return { next: parseInt(m[1], 10) };
  fail(where, `target tidak dikenal "${str}"`);
  return {};
}

/* ---------- baris beat ---------- */
// Cara tokoh hadir bila ia tidak berada di tempat adegan: potretnya tampil di dalam bingkai.
const VIA = ['telepon', 'pesan', 'surat', 'surel', 'layar', 'rekaman', 'radio'];
// "ibu @telepon [syarat]: teks", "narrator @seno: teks" (tokoh yang diceritakan), "narrator @-: teks" (latar saja).
function parseBeat(line, where) {
  const m = line.match(/^([a-z][a-z0-9_]*)((?:\s+@(?:-|[a-z][a-z0-9_]*))*)\s*(?:\[([^\]]*)\])?\s*:\s*(.+)$/);
  if (!m) return null;
  const beat = { who: m[1], text: m[4].trim() };
  m[2].trim().split(/\s+/).filter(Boolean).forEach((tok) => {
    const v = tok.slice(1);
    if (VIA.includes(v) && beat.who !== 'you') beat.via = v;
    else if (beat.who === 'narrator' && beat.show === undefined) beat.show = v;
    else fail(where, `tanda "${tok}" tidak sah untuk "${beat.who}" (cara hadir: ${VIA.join(', ')})`);
  });
  if (m[3]) {
    const c = compactCond(parseCondString(m[3], where));
    if (c) beat.if = c;
  }
  Object.defineProperty(beat, '_where', { value: where, enumerable: false });
  return beat;
}

/* ---------- opsi ---------- */
function parseOption(line, where) {
  const m = line.match(/^\*\s*\[([^\]]*)\]\s*(.+)$/);
  if (!m) { fail(where, `opsi tidak sah: ${line}`); return null; }
  const opt = { label: m[2].trim(), points: 0 };
  const cond = emptyCond();
  const flags = [];
  const routes = [];
  m[1].trim().split(/\s+/).filter(Boolean).forEach((tok) => {
    let r;
    if ((r = tok.match(/^(\d+)$/))) { opt.points = parseInt(r[1], 10); return; }
    // "baru": opsi yang ditambahkan di akhir daftar sesudah simpanan lama beredar (lihat "ID keputusan").
    if (tok === 'baru') { Object.defineProperty(opt, '_added', { value: true, enumerable: false }); return; }
    // "#bukti": cara berargumen, hanya untuk sesi debat.
    if ((r = tok.match(/^#([a-z]+)$/))) { if (TACTICS[r[1]]) opt.tactic = TACTICS[r[1]]; else fail(where, `cara berargumen tidak dikenal "${r[1]}"`); return; }
    if ((r = tok.match(/^([swt])([+-]\d+)$/))) {
      const key = { s: 'satya', w: 'wicaksana', t: 'threat' }[r[1]];
      opt[key] = parseInt(r[2], 10);
      return;
    }
    if ((r = tok.match(/^\+([a-z0-9_]+)$/))) { flags.push(r[1]); return; }
    if ((r = tok.match(/^->(.+)$/))) { Object.assign(opt, parseTarget(r[1], where)); return; }
    if ((r = tok.match(/^(END:[a-z0-9_]+|FIN:[a-z0-9_]+)$/))) { Object.assign(opt, parseTarget(r[1], where)); return; }
    if ((r = tok.match(/^(.+?)->(.+)$/))) {
      const c = emptyCond();
      r[1].split('&').forEach((part) => {
        if (!parseCondToken(part, c, where)) fail(where, `kondisi rute tidak dikenal "${part}"`);
      });
      routes.push(Object.assign({ if: compactCond(c) }, parseTarget(r[2], where)));
      return;
    }
    if (parseCondToken(tok, cond, where)) return;
    fail(where, `token opsi tidak dikenal "${tok}"`);
  });
  if (flags.length) opt.flags = flags;
  const c = compactCond(cond);
  if (c) opt.if = c;
  if (routes.length) opt.routes = routes;
  return opt;
}

const TACTICS = { bukti: 'Tunjukkan bukti', hukum: 'Pakai aturan', logika: 'Uji logikanya', tanya: 'Balik bertanya', akui: 'Akui, lalu balas', gertak: 'Serang orangnya', rasa: 'Sentuh perasaan', tunda: 'Minta waktu' };

/* ---------- parser berkas ---------- */
function parseFile(file) {
  const rel = path.relative(ROOT, file);
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  let block = null; // 'cast' | 'gloss' | 'ref' | 'callbacks'
  let saga = null;
  let act = null;
  let chapter = null;
  let choice = null;
  let option = null;
  let ending = null;

  let epiAt = {}; // tempat, waktu, dan pakaian yang berlaku untuk baris epilog berikutnya

  // Tempat dan waktu di dalam bab. "seq" berlaku untuk alur utama bab, "opt" hanya untuk reaksi satu opsi,
  // dan "next" menunggu baris berikutnya untuk tahu miliknya yang mana. null berarti tempat pembuka bab.
  const at = { seq: null, opt: undefined, next: undefined };
  const resetAt = () => { at.seq = null; at.opt = undefined; at.next = undefined; };
  const nowAt = () => (at.opt !== undefined ? at.opt : at.seq);
  const stampAt = (obj, pos) => (pos ? Object.assign(obj, pos) : obj);
  function setAt(kind, value) {
    if (kind === 'place') { at.next = value === '-' ? null : { place: value }; return; }
    at.next = Object.assign({}, at.next !== undefined ? at.next : nowAt(), { time: value });
  }
  function takeSeq() {
    at.opt = undefined;
    if (at.next !== undefined) { at.seq = at.next; at.next = undefined; }
    return at.seq;
  }

  function closeChapter() { chapter = null; choice = null; option = null; resetAt(); }
  function closeAll() { closeChapter(); ending = null; saga = null; act = null; epiAt = {}; }
  function setEpiAt(line) {
    const r = line.match(/^@(place|time|wear)\s+(.+)$/);
    if (!r) return false;
    if (r[2] === '-') delete epiAt[r[1]]; else epiAt[r[1]] = r[2];
    return true;
  }
  const stampBeat = (beat) => Object.assign(beat, epiAt);

  lines.forEach((raw, i) => {
    const where = `${rel}:${i + 1}`;
    const line = raw.trim();
    if (!line || line.startsWith('//')) return;

    if (block) {
      if (line === '@@END') { block = null; return; }
      const parts = line.split('|').map((s) => s.trim());
      if (block === 'cast') {
        const [key, name, initials, role, label, tone, look, intro] = parts;
        if (!key || !name || !intro) { fail(where, 'baris cast butuh 8 kolom'); return; }
        if (data.cast[key]) fail(where, `cast ganda "${key}"`);
        data.cast[key] = { name, initials, role, label, tone, look, intro };
      } else if (block === 'titles') {
        const h = (parts[0] || '').match(/^([a-z][a-z0-9_]*)\s+@(\d+|[a-z][a-z0-9_]*)(?:\s+\[([^\]]*)\])?$/);
        if (!h || parts.length < 3) { fail(where, 'jabatan tokoh butuh "kunci @bab [syarat] | peran | label | perkenalan"'); return; }
        const t = { from: /^\d/.test(h[2]) ? parseInt(h[2], 10) : h[2], role: parts[1], label: parts[2] };
        if (parts[3]) t.intro = parts[3];
        const c = compactCond(parseCondString(h[3] || '', where));
        if (c) t.if = c;
        Object.defineProperty(t, '_where', { value: where, enumerable: false });
        (data.titles[h[1]] ||= []).push(t);
      } else if (block === 'gloss') {
        if (parts.length < 2) { fail(where, 'glosarium butuh "istilah @bab | definisi"'); return; }
        const [term, from] = splitFrom(parts[0], where);
        data.glossary.push({ term, def: parts.slice(1).join(' | '), from, _where: where });
      } else if (block === 'ref') {
        if (parts.length < 3) { fail(where, 'rujukan butuh 3 kolom'); return; }
        const [source, from] = splitFrom(parts[0], where);
        data.references.push({ source, title: parts[1], note: parts.slice(2).join(' | '), from, _where: where });
      } else if (block === 'ladder') {
        const [key, title, level, pangkat, duty, basis] = parts;
        if (!key || !title || !duty) { fail(where, 'jenjang butuh "kunci | jabatan | tingkat | pangkat | tugas | dasar"'); return; }
        if (!FLAG_RE.test(key)) fail(where, `kunci jenjang tidak sah "${key}"`);
        if (data.ladder.some((l) => l.key === key)) fail(where, `jenjang ganda "${key}"`);
        data.ladder.push({ key, title, level: level || '', pangkat: pangkat || '', duty, basis: basis || '' });
      } else if (block === 'honors') {
        const [id, name, why, when, from, at, grade, cond] = parts;
        if (!cond) { fail(where, 'penghargaan butuh "kunci | nama | alasan | kapan | bab awal | bab diterima | predikat | syarat"'); return; }
        const h = { id, name, why, when, from: parseInt(from, 10), at: parseInt(at, 10) };
        if (grade !== '-') h.grade = grade;
        h.if = compactCond(parseCondString(cond, where));
        data.honors.push(h);
      } else if (block === 'callbacks') {
        if (setEpiAt(line)) return;
        const beat = parseBeat(line, where);
        if (!beat) fail(where, 'callback harus berbentuk "tokoh [kondisi]: teks"');
        else data.callbacks.push(stampBeat(beat));
      }
      return;
    }

    let m;
    if ((m = line.match(/^META\s+([a-z]+)\s*:\s*(.+)$/))) { data.meta[m[1]] = m[2].trim(); return; }
    if (line === '@@CAST') { closeAll(); block = 'cast'; return; }
    if (line === '@@JABATAN') { closeAll(); block = 'titles'; return; }
    if (line === '@@GLOSS') { closeAll(); block = 'gloss'; return; }
    if (line === '@@REF') { closeAll(); block = 'ref'; return; }
    if (line === '@@CALLBACKS') { closeAll(); block = 'callbacks'; return; }
    if (line === '@@JENJANG') { closeAll(); block = 'ladder'; return; }
    if (line === '@@PENGHARGAAN') { closeAll(); block = 'honors'; return; }
    if ((m = line.match(/^@@RANK\s+(.+)$/))) {
      const [pct, name, desc] = m[1].split('|').map((s) => s.trim());
      data.ranks.push({ minPct: parseFloat(pct), name, desc });
      return;
    }
    if ((m = line.match(/^@@CLUE\s+(.+)$/))) {
      const [id, name, desc] = m[1].split('|').map((s) => s.trim());
      if (!FLAG_RE.test(id)) fail(where, `id bukti tidak sah "${id}"`);
      if (data.clues[id]) fail(where, `bukti ganda "${id}"`);
      data.clues[id] = { name, desc, saga: sagaCtx ? sagaCtx.number : null };
      return;
    }
    if ((m = line.match(/^@@NODE\s+(.+)$/))) {
      const [id, name, tier, role, ...rest] = m[1].split('|').map((s) => s.trim());
      const cond = rest.join('|'); // syarat boleh memuat "?a|b" (salah satu dari)
      const node = { id, name, tier: parseInt(tier, 10), role };
      const c = compactCond(parseCondString(cond || '', where));
      if (c) node.if = c;
      data.nodes.push(node);
      return;
    }
    if ((m = line.match(/^@@LINK\s+(.+)$/))) {
      const [from, to, label, ...rest] = m[1].split('|').map((s) => s.trim());
      const cond = rest.join('|');
      const link = { from, to, label };
      const c = compactCond(parseCondString(cond || '', where));
      if (c) link.if = c;
      data.links.push(link);
      return;
    }
    if ((m = line.match(/^@@SAGA\s+(.+)$/))) {
      closeAll();
      const [num, title, difficulty, blurb] = m[1].split('|').map((s) => s.trim());
      saga = { number: parseInt(num, 10), title, difficulty, blurb, start: null, stats: { satya: 60, wicaksana: 50, threat: 10 }, flags: [] };
      data.sagas.push(saga);
      sagaCtx = saga;
      return;
    }
    if ((m = line.match(/^@@ACT\s+(.+)$/))) {
      closeAll();
      const [num, title, motif, rank] = m[1].split('|').map((s) => s.trim());
      if (!sagaCtx) fail(where, 'akta harus berada di dalam saga');
      act = { number: parseInt(num, 10), title, motif, rank, saga: sagaCtx ? sagaCtx.number : 1 };
      data.acts.push(act);
      actCtx = act;
      return;
    }
    if ((m = line.match(/^@@ENDING\s+(.+)$/))) {
      closeAll();
      const [id, name, kind, ...rest] = m[1].split('|').map((s) => s.trim());
      const cond = rest.join('|');
      const [k, pool] = (kind || '').split(':');
      if (!['early', 'saga', 'final'].includes(k)) fail(where, `jenis ending tidak dikenal "${kind}"`);
      ending = { id, name, kind: k, pool: pool || null, desc: '', epilogue: [], saga: sagaCtx ? sagaCtx.number : null };
      const c = compactCond(parseCondString(cond || '', where));
      if (c) ending.if = c;
      data.endings.push(ending);
      return;
    }
    if ((m = line.match(/^===\s*(\d+)\s*\|\s*(.+)$/))) {
      closeAll();
      if (!actCtx) fail(where, 'bab harus berada di dalam akta');
      chapter = {
        id: parseInt(m[1], 10),
        title: m[2].trim(),
        act: actCtx ? actCtx.number : 1,
        saga: sagaCtx ? sagaCtx.number : 1,
        beats: [],
        choices: [],
        tail: [],
        _where: where
      };
      data.chapters.push(chapter);
      return;
    }

    if (saga && line.startsWith('@')) {
      if ((m = line.match(/^@start\s+(\d+)$/))) { saga.start = parseInt(m[1], 10); return; }
      if ((m = line.match(/^@stats\s+(.+)$/))) {
        m[1].split(/\s+/).forEach((tok) => {
          const r = tok.match(/^([SWT])=(\d+)$/);
          if (!r) { fail(where, `stat tidak sah "${tok}"`); return; }
          saga.stats[{ S: 'satya', W: 'wicaksana', T: 'threat' }[r[1]]] = parseInt(r[2], 10);
        });
        return;
      }
      if ((m = line.match(/^@flags\s+(.+)$/))) { saga.flags = m[1].split(/\s+/).filter(Boolean); return; }
      fail(where, `direktif saga tidak dikenal: ${line}`);
      return;
    }
    if (act && line.startsWith('@')) {
      if ((m = line.match(/^@summary\s+(.+)$/))) { act.summary = m[1]; return; }
      if ((m = line.match(/^@promote\s+(.+)$/))) { act.promote = m[1]; return; }
      if ((m = line.match(/^@difficulty\s+(.+)$/))) { act.difficulty = m[1]; return; }
      if ((m = line.match(/^@jenjang\s+([a-z0-9_]+)$/))) { act.jenjang = m[1]; act._where = where; return; }
      fail(where, `direktif akta tidak dikenal: ${line}`);
      return;
    }

    // Tempat, waktu, dan pakaian di dalam epilog berlaku untuk semua baris sesudahnya.
    if (ending && setEpiAt(line)) return;
    if (ending) {
      if ((m = line.match(/^epi\s+(.+)$/))) {
        const beat = parseBeat(m[1], where);
        if (!beat) fail(where, 'beat epilog tidak sah'); else ending.epilogue.push(stampBeat(beat));
        return;
      }
      if (line.startsWith('@')) { fail(where, `direktif ending tidak dikenal: ${line}`); return; }
      ending.desc = ending.desc ? `${ending.desc} ${line}` : line;
      return;
    }

    if (!chapter) { fail(where, `baris di luar bab: ${line}`); return; }

    if (line.startsWith('@')) {
      // @place dan @time kedua dan seterusnya memindahkan adegan di tengah bab.
      if ((m = line.match(/^@(place|time)\s+(.+)$/)) && (chapter[m[1]] || chapter.beats.length)) { setAt(m[1], m[2].trim()); return; }
      if ((m = line.match(/^@(place|time|bg|focus|note|puzzle|echelon)\s+(.+)$/))) {
        chapter[m[1] === 'note' ? 'caseNote' : m[1]] = m[2].trim();
        return;
      }
      if ((m = line.match(/^@jenjang\s+([a-z0-9_]+)$/))) { chapter.jenjang = m[1]; return; }
      // @debat tokoh | siapa yang harus diyakinkan | penanda bila menang
      if ((m = line.match(/^@debat\s+([a-z0-9_]+)\s*\|\s*(.+?)\s*\|\s*([a-z0-9_]+)$/))) { chapter.debate = { foe: m[1], judge: m[2], flag: m[3] }; return; }
      if ((m = line.match(/^@prolog\s+(.+)$/))) { chapter.prolog = m[1].trim(); return; }
      if ((m = line.match(/^@branch\s+(\d+)$/))) { chapter.branch = true; chapter.after = parseInt(m[1], 10); return; }
      if ((m = line.match(/^@next\s+(\d+)$/))) { chapter.next = parseInt(m[1], 10); return; }
      if ((m = line.match(/^@end\s+([a-z0-9_]+)$/))) { chapter.end = m[1]; return; }
      if ((m = line.match(/^@route\s+(.*?)\s*->\s*(\S+)$/))) {
        const route = Object.assign({}, parseTarget(m[2], where));
        const c = compactCond(parseCondString(m[1], where));
        if (c) route.if = c;
        (chapter.routes ||= []).push(route);
        return;
      }
      fail(where, `direktif bab tidak dikenal: ${line}`);
      return;
    }
    // "??" adalah teka-teki: keputusan yang jawabannya dihitung dari lampiran.
    // "?b 3" meminta pemain memilih tiga kartu; opsinya adalah tingkat hasil menurut jumlah yang meleset.
    // Kartunya disebut "bukti", kecuali ditulis lain: "?b 3 surat: ...".
    // "?d" adalah satu ronde debat; babnya butuh @debat. "?dc" meminta pemain menunjuk kalimat lawan yang lemah,
    // dan "?db 2" meminta bukti di tengah debat. Nama rondenya ditulis dalam kurung siku di depan pertanyaan.
    if ((m = line.match(/^(\?\??|\?dc?|\?d?b\s+\d(?:\s+[a-z]+:)?)\s+(.+)$/))) {
      choice = stampAt({ prompt: m[2].trim(), options: [] }, takeSeq());
      // "{P}" di depan pertanyaan menamai nilai BerAKHLAK yang diuji. Teka-teki dan pilihan bukti
      // menguji kecakapan (K), dan ronde debat menguji ketangkasan (D), kecuali ditulis lain.
      const akhlak = choice.prompt.match(/^\{([A-Z])\}\s*(.+)$/);
      if (akhlak) choice.prompt = akhlak[2];
      const value = akhlak ? akhlak[1] : m[1] === '?' ? '' : /^\?d/.test(m[1]) ? 'D' : 'K';
      if (!data.values.some((v) => v.key === value)) fail(where, value ? `nilai BerAKHLAK tidak dikenal "${value}"` : 'pertanyaan butuh nilai BerAKHLAK yang diuji: ? {P} pertanyaan');
      data.tested[`${chapter.id}:${chapter.choices.length}`] = value;
      if (/^\?d/.test(m[1])) {
        choice.debate = true;
        const named = choice.prompt.match(/^\[([^\]]+)\]\s*(.+)$/);
        if (named) { choice.round = named[1]; choice.prompt = named[2]; } else fail(where, 'ronde debat butuh nama: ?d [Nama ronde] pertanyaan');
      }
      if (m[1] === '?dc') choice.crack = true;
      if (m[1] === '??') choice.exhibit = { title: '', head: [], rows: [], note: '', hint: '', _where: where };
      if (/^\?d?b/.test(m[1])) {
        const [, n, noun] = m[1].match(/^\?d?b\s+(\d)(?:\s+([a-z]+):)?$/);
        choice.pick = { n: parseInt(n, 10), noun: noun || 'bukti', title: '', items: [], hint: '', _where: where };
      }
      if (chapter.tail.length) { choice.lead = chapter.tail; chapter.tail = []; }
      chapter.choices.push(choice);
      option = null;
      return;
    }
    // "~ siasat: nama | penjelasan" membuka siasat lawan sesudah ronde dijawab; "~ ujian:" untuk pertanyaan hakim.
    if (choice && choice.debate && !option && (m = line.match(/^~\s*(siasat|ujian):\s*([^|]+)\|\s*(.+)$/))) {
      choice.ploy = { name: m[2].trim(), text: m[3].trim() };
      if (m[1] === 'ujian') choice.ploy.test = true;
      return;
    }
    if (choice && choice.pick && !option && (m = line.match(/^([#=~])\s*(.*)$/))) {
      const pick = choice.pick;
      if (m[1] === '#') pick.title = m[2].trim();
      else if (m[1] === '~') pick.hint = m[2].trim();
      else {
        const cells = m[2].split('|').map((c) => c.trim());
        if (cells.length !== 5 || cells.some((c) => !c) || !/^(ya|tidak)$/.test(cells[3])) { fail(where, `kartu bukti harus "= gambar | nama | keterangan | ya/tidak | alasan": ${line}`); return; }
        pick.items.push({ img: cells[0], name: cells[1], desc: cells[2], ok: cells[3] === 'ya', why: cells[4] });
      }
      return;
    }
    if (choice && !option && (m = line.match(/^([#|%~])\s*(.*)$/))) {
      const ex = choice.exhibit;
      if (!ex) { fail(where, 'lampiran hanya boleh di bawah pertanyaan "??"'); return; }
      const text = m[2].trim();
      if (m[1] === '#') ex.title = text;
      else if (m[1] === '%') ex.note = ex.note ? `${ex.note} ${text}` : text;
      else if (m[1] === '~') ex.hint = text;
      else {
        const cells = text.replace(/\|$/, '').split('|').map((c) => c.trim());
        if (!ex.head.length) ex.head = cells; else ex.rows.push(cells);
        if (cells.length !== ex.head.length) fail(where, `baris lampiran punya ${cells.length} kolom, kepala tabel ${ex.head.length}`);
      }
      return;
    }
    if (line.startsWith('* ')) {
      if (!choice) { fail(where, 'opsi tanpa pertanyaan'); return; }
      if (at.next !== undefined) fail(where, '@place atau @time di sini tidak dipakai baris mana pun');
      at.opt = undefined;
      at.next = undefined;
      option = parseOption(line, where);
      if (option) { option._where = where; choice.options.push(option); }
      return;
    }
    if (line.startsWith('> ')) {
      if (!option) { fail(where, 'hasil tanpa opsi'); return; }
      option.outcome = option.outcome ? `${option.outcome} ${line.slice(2).trim()}` : line.slice(2).trim();
      return;
    }
    if (line.startsWith('! ')) {
      if (!option) { fail(where, 'catatan hukum tanpa opsi'); return; }
      option.why = option.why ? `${option.why} ${line.slice(2).trim()}` : line.slice(2).trim();
      return;
    }
    // "< tokoh: teks" adalah reaksi langsung atas opsi di atasnya, dibaca sebelum hasilnya.
    if (line.startsWith('< ')) {
      if (!option) { fail(where, 'reaksi tanpa opsi'); return; }
      const react = parseBeat(line.slice(2).trim(), where);
      if (!react) { fail(where, `reaksi harus berbentuk "< tokoh: teks": ${line}`); return; }
      if (at.next !== undefined) { at.opt = at.next; at.next = undefined; }
      (option.react ||= []).push(stampAt(react, nowAt()));
      return;
    }
    const beat = parseBeat(line, where);
    if (!beat) { fail(where, `baris tidak dikenal: ${line}`); return; }
    if (choice && !choice.options.length) { fail(where, `beat di antara pertanyaan dan opsinya: ${line}`); return; }
    stampAt(beat, takeSeq());
    // Beat sesudah opsi menyambung adegan: menjadi pembuka keputusan berikutnya, atau penutup bab.
    if (choice) { chapter.tail.push(beat); option = null; return; }
    chapter.beats.push(beat);
  });
}

// Setiap jalur butuh jawaban: satu opsi tanpa syarat, atau sepasang opsi yang syaratnya saling melengkapi (?tanda dan !tanda).
// Huruf dan angka saja, untuk mencocokkan kutipan dengan dialognya.
function bare(text) { return text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
function alwaysAnswerable(options) {
  const only = (o, key) => (o.if && Object.keys(o.if).length === 1 && (o.if[key] || []).length === 1 ? o.if[key][0] : null);
  const having = new Set(options.map((o) => only(o, 'all')).filter(Boolean));
  return options.some((o) => !o.if || having.has(only(o, 'none')));
}

/* ---------- jalankan ---------- */
if (!fs.existsSync(STORY_DIR)) {
  console.error('Folder story/ tidak ditemukan.');
  process.exit(1);
}
const files = fs.readdirSync(STORY_DIR).filter((f) => f.endsWith('.txt')).sort();
files.forEach((f) => parseFile(path.join(STORY_DIR, f)));

/* ---------- normalisasi & validasi ---------- */
// Semua beat sebuah bab menurut urutan baca: pembuka, reaksi tiap opsi, sambungan, lalu penutup.
function allBeats(ch) {
  return [...ch.beats, ...ch.choices.flatMap((c) => [...(c.lead || []), ...c.options.flatMap((o) => o.react || [])]), ...(ch.tail || [])];
}
const byId = new Map();
data.chapters.forEach((ch) => {
  if (byId.has(ch.id)) fail(ch._where, `id bab ganda ${ch.id}`);
  byId.set(ch.id, ch);
});
/* ---------- tokoh yang tampil saat narasi ---------- */
// Narasi tidak menampilkan siapa pun, kecuali naskah menyebut tokohnya ("narrator @seno:"), narasi menyebut nama
// tokoh yang bicara di tempat yang sama, atau narasi melanjutkan gerak-gerik pembicara sebelumnya ("Ia ...").
const TITLES = new Set(['majelis', 'hakim', 'haji', 'daeng']);
const nameTokens = new Map(Object.entries(data.cast).map(([k, c]) => [k, c.name.replace(/["().]/g, ' ').split(/\s+/).filter((w) => w.length >= 4 && !TITLES.has(w.toLowerCase()))]));
const hasWord = (text, w) => {
  const i = text.search(new RegExp(`(^|[^A-Za-zÀ-ÿ])${w}(?![A-Za-zÀ-ÿ])`));
  return i;
};
function castNarration(seqs) {
  const spot = (b) => `${b.place || ''}|${b.time || ''}`;
  const present = new Map();
  seqs.flat().forEach((b) => {
    if (b.who === 'narrator' || b.who === 'you' || b.via || !data.cast[b.who]) return;
    if (!present.has(spot(b))) present.set(spot(b), new Set());
    present.get(spot(b)).add(b.who);
  });
  seqs.forEach((seq) => {
    let last = null; // tokoh yang terakhir terlihat, beserta tempatnya
    seq.forEach((b, at) => {
      if (b.who !== 'narrator') {
        if (b.who !== 'you') last = b.via ? null : { who: b.who, spot: spot(b) };
        return;
      }
      if (b.show === undefined) {
        const here = [...(present.get(spot(b)) || [])];
        const named = here.map((k) => [k, Math.min(...(nameTokens.get(k) || []).map((w) => hasWord(b.text, w)).filter((i) => i >= 0), Infinity)])
          .filter(([, i]) => i < Infinity).sort((x, y) => x[1] - y[1]);
        if (named.length) b.show = named[0][0];
        else if (last && last.spot === spot(b) && /^(Ia|Dia)[ ,]/.test(b.text)) b.show = last.who;
        else {
          // Narasi pendek di tengah ucapan tokoh yang sama tidak mengosongkan panggung.
          const near = (step) => {
            for (let i = at + step, far = 0; seq[i] && far < 2; i += step) {
              if (seq[i].who === 'narrator') { far += 1; continue; }
              if (seq[i].who !== 'you') return seq[i];
            }
            return null;
          };
          const before = near(-1);
          const after = near(1);
          const fits = (x) => x && data.cast[x.who] && spot(x) === spot(b) && (!x.if || JSON.stringify(x.if) === JSON.stringify(b.if));
          if (fits(before) && fits(after) && before.who === after.who && before.via === after.via) {
            b.show = before.who;
            if (before.via) b.via = before.via;
          }
        }
        if (b.show) Object.defineProperty(b, '_auto', { value: true, enumerable: false });
      } else if (b.show === '-') delete b.show;
      else if (!data.cast[b.show]) fail(b._where, `tokoh tidak dikenal "@${b.show}"`);
      if (b.via && !b.show) fail(b._where, `"@${b.via}" pada narasi butuh tokoh`);
      if (b.show) last = b.via ? null : { who: b.show, spot: spot(b) };
    });
  });
}
data.chapters.forEach((ch) => {
  // Reaksi dibaca sesudah pembuka keputusannya, jadi deretnya dimulai dari situ.
  const seqs = [ch.beats];
  ch.choices.forEach((c) => {
    if (c.lead) seqs.push(c.lead);
    c.options.forEach((o) => { if (o.react) seqs.push(o.react); });
  });
  if (ch.tail.length) seqs.push(ch.tail);
  castNarration(seqs);
});
data.endings.forEach((e) => castNarration([e.epilogue]));
castNarration([data.callbacks]);
// Jabatan tokoh menurut waktu cerita.
Object.entries(data.titles).forEach(([key, list]) => {
  if (!data.cast[key]) fail(list[0]._where, `tokoh tidak dikenal "${key}"`);
  list.forEach((t) => { if (!byId.has(t.from) && !data.endings.some((e) => e.id === t.from)) fail(t._where, `bab atau akhir @${t.from} tidak ada`); });
});
// Istilah dan rujukan baru tampil setelah bab @from dibuka, supaya tidak membocorkan perkara berikutnya.
[...data.glossary, ...data.references].forEach((g) => {
  if (g.from != null && !byId.has(g.from)) fail(g._where, `bab @${g.from} tidak ada`);
  delete g._where;
});
// Prolog mendahului akta pertama: kartu saga dan akta baru tampil di bab sesudahnya.
data.chapters.forEach((ch, i) => {
  if (!ch.prolog) return;
  if (ch.branch) fail(ch._where, 'prolog tidak boleh berupa cabang');
  if (data.chapters.slice(0, i).some((c) => c.saga === ch.saga && !c.prolog)) fail(ch._where, 'prolog harus mendahului bab lain di saganya');
});
const actByNum = new Map(data.acts.map((a) => [a.number, a]));
data.acts.forEach((a, i) => {
  if (a.number !== i + 1) fail(`akta ${a.number}`, `nomor akta harus berurutan (diharapkan ${i + 1})`);
  const sagaObj = data.sagas.find((s) => s.number === a.saga);
  if (!a.difficulty) a.difficulty = sagaObj ? sagaObj.difficulty : '';
  // @promote menceritakan bagaimana jabatan akta ini dicapai (mutasi, promosi, atau kenaikan pangkat).
  const prev = data.acts[i - 1];
  if (!a.promote && prev && prev.rank !== a.rank) a.promote = `Jabatan baru: ${a.rank}.`;
});
// Tangga jabatan: setiap akta menunjuk satu jenjang, dan jenjang tidak boleh turun.
const ladderIndex = new Map(data.ladder.map((l, i) => [l.key, i]));
let lastLevel = -1;
data.acts.forEach((a) => {
  const where = a._where || `akta ${a.number}`;
  delete a._where;
  if (!data.ladder.length) return;
  if (!a.jenjang) { warn(`akta ${a.number}`, 'tanpa @jenjang'); return; }
  const idx = ladderIndex.get(a.jenjang);
  if (idx == null) { fail(where, `jenjang "${a.jenjang}" tidak ada di @@JENJANG`); return; }
  if (idx < lastLevel) fail(where, `jenjang "${a.jenjang}" lebih rendah dari akta sebelumnya`);
  lastLevel = idx;
});
data.chapters.forEach((ch) => {
  if (ch.jenjang && !ladderIndex.has(ch.jenjang)) fail(ch._where, `jenjang "${ch.jenjang}" tidak ada di @@JENJANG`);
});
data.sagas.forEach((s, i) => {
  if (s.number !== i + 1) fail(`saga ${s.number}`, 'nomor saga harus berurutan');
  const acts = data.acts.filter((a) => a.saga === s.number).map((a) => a.number);
  s.acts = acts.length ? (acts.length > 1 ? `${acts[0]}–${acts[acts.length - 1]}` : `${acts[0]}`) : '';
  if (!s.start) {
    const first = data.chapters.find((c) => c.saga === s.number && !c.branch);
    if (first) s.start = first.id;
  }
});

const main = data.chapters.filter((c) => !c.branch);
const mainIndex = new Map(main.map((c, i) => [c.id, i]));
const endingIds = new Set();
data.endings.forEach((e) => {
  if (endingIds.has(e.id)) fail(`ending ${e.id}`, 'id ending ganda');
  endingIds.add(e.id);
});
const pools = new Map();
data.endings.forEach((e) => { if (e.pool) { if (!pools.has(e.pool)) pools.set(e.pool, []); pools.get(e.pool).push(e); } });

function checkTarget(t, where) {
  if (t.next != null && !byId.has(t.next)) fail(where, `target bab ${t.next} tidak ada`);
  if (t.end && !endingIds.has(t.end)) fail(where, `ending ${t.end} tidak ada`);
  if (t.fin && !pools.has(t.fin)) fail(where, `kumpulan ending ${t.fin} tidak ada`);
}

const flagsSet = new Set();
const flagsUsed = new Map();
function noteUse(cond, where) {
  if (!cond) return;
  (cond.all || []).forEach((f) => flagsUsed.set(f, where));
  (cond.none || []).forEach((f) => flagsUsed.set(f, where));
  (cond.any || []).forEach((g) => g.forEach((f) => flagsUsed.set(f, where)));
  (cond.count || []).forEach((g) => g.flags.forEach((f) => flagsUsed.set(f, where)));
}
data.sagas.forEach((s) => s.flags.forEach((f) => flagsSet.add(f)));
data.honors.forEach((h) => {
  const where = `penghargaan ${h.id}`;
  if (!byId.has(h.from) || !byId.has(h.at)) fail(where, `bab ${h.from} atau ${h.at} tidak ada`);
  else if (data.chapters.indexOf(byId.get(h.from)) >= data.chapters.indexOf(byId.get(h.at))) fail(where, 'bab awal harus sebelum bab penentu');
  if (!h.if) fail(where, 'butuh syarat');
  noteUse(h.if, where);
});
const SCENE_KEYS = ['office', 'archive', 'market', 'court', 'night', 'village', 'school', 'harbor', 'smelter', 'hq', 'palace', 'crisis', 'summit', 'server', 'sea', 'detention', 'hospital', 'road', 'foreign', 'agung'];

data.chapters.forEach((ch) => {
  const where = ch._where;
  const act = actByNum.get(ch.act);
  if (!ch.echelon && act) ch.echelon = act.rank;
  if (!ch.place) fail(where, 'bab butuh @place');
  if (!ch.time) fail(where, 'bab butuh @time');
  if (!ch.focus) fail(where, 'bab butuh @focus');
  if (!ch.caseNote) fail(where, 'bab butuh @note');
  if (!ch.bg) ch.bg = 'office';
  if (!SCENE_KEYS.includes(ch.bg)) fail(where, `latar @bg tidak dikenal "${ch.bg}" (pilihan: ${SCENE_KEYS.join(', ')})`);
  if (!ch.beats.length) fail(where, 'bab tanpa beat');
  allBeats(ch).forEach((b) => {
    if (b.who !== 'narrator' && b.who !== 'you' && !data.cast[b.who]) fail(where, `tokoh tidak dikenal "${b.who}"`);
    noteUse(b.if, where);
  });
  if (!ch.tail.length) delete ch.tail;
  if (!ch.choices.length && !ch.end) fail(where, 'bab tanpa keputusan');
  ch.choices.forEach((choice, ci) => {
    if (choice.options.length < 2) fail(where, `keputusan ${ci + 1} butuh minimal 2 opsi`);
    if (choice.exhibit) {
      const ex = choice.exhibit;
      const ew = ex._where;
      delete ex._where;
      if (!ex.title || !ex.rows.length) fail(ew, 'teka-teki butuh judul lampiran (# ...) dan tabel (| ...)');
      if (!ex.hint) fail(ew, 'teka-teki butuh petunjuk (~ ...)');
      if (!ex.note) delete ex.note;
      const top = Math.max(...choice.options.map((o) => o.points));
      if (choice.options.filter((o) => o.points === top).length !== 1) fail(ew, 'teka-teki harus punya tepat satu jawaban terbaik');
    }
    if (/^[a-z]/.test(choice.prompt)) fail(where, `keputusan ${ci + 1}: pertanyaan harus diawali huruf besar ("${choice.prompt.slice(0, 30)}"); sebutan kartu butuh titik dua: ?b 3 surat: ...`);
    if (choice.pick) {
      const pick = choice.pick;
      const pw = pick._where;
      delete pick._where;
      if (!pick.title || !pick.hint) fail(pw, 'pilihan bukti butuh yang harus dibuktikan (# ...) dan petunjuk (~ ...)');
      if (pick.items.length < pick.n + 2 || pick.items.length > 6) fail(pw, `pilihan bukti punya ${pick.items.length} kartu; butuh ${pick.n + 2} sampai 6`);
      if (pick.items.filter((x) => x.ok).length !== pick.n) fail(pw, `kartu yang relevan harus tepat ${pick.n}`);
      if (choice.options.length > pick.n + 1) fail(pw, 'tingkat hasil lebih banyak daripada kemungkinan meleset');
      choice.options.forEach((o, i) => { if (o.if || o.tactic || (i && o.points >= choice.options[i - 1].points)) fail(o._where, 'tingkat hasil harus tanpa syarat, dari nilai tertinggi ke terendah'); });
    }
    if (choice.debate && !ch.debate) fail(where, 'ronde debat (?d) butuh @debat');
    if (choice.debate && !choice.ploy) fail(where, `ronde "${choice.round}" butuh "~ siasat: nama | penjelasan" atau "~ ujian: nama | penjelasan"`);
    if (choice.crack && choice.options.some((o) => o.tactic)) fail(where, 'opsi "?dc" adalah kalimat lawan, jadi tanpa cara berargumen');
    if (choice.crack) {
      const said = bare((ci ? choice.lead || [] : ch.beats).filter((b) => !b.if && b.who !== 'you' && b.who !== 'narrator').map((b) => b.text).join(' '));
      choice.options.forEach((o) => { if (!said.includes(bare(o.label))) fail(o._where, `kutipan tidak pernah diucapkan di adegan ini: "${o.label}"`); });
    }
    if (!choice.debate && choice.options.some((o) => o.tactic)) fail(where, 'cara berargumen hanya untuk ronde debat (?d)');
    if (choice.options.some((o, i) => o._added && choice.options.slice(i + 1).some((x) => !x._added))) fail(where, `keputusan ${ci + 1}: opsi "baru" harus di akhir daftar`);
    if (!alwaysAnswerable(choice.options)) fail(where, `keputusan ${ci + 1} butuh satu opsi tanpa syarat, atau sepasang opsi "?tanda" dan "!tanda"`);
    choice.options.forEach((o) => {
      const ow = o._where;
      if (!o.outcome) fail(ow, 'opsi butuh hasil (> ...)');
      if (!o.why) fail(ow, 'opsi butuh catatan hukum (! ...)');
      checkTarget(o, ow);
      (o.routes || []).forEach((r) => { checkTarget(r, ow); noteUse(r.if, ow); });
      (o.flags || []).forEach((f) => { if (!FLAG_RE.test(f)) fail(ow, `flag tidak sah "${f}"`); flagsSet.add(f); });
      noteUse(o.if, ow);
      delete o._where;
    });
  });
  if (ch.debate) {
    const rounds = ch.choices.filter((c) => c.debate).length;
    if (rounds < 5) fail(where, `debat punya ${rounds} ronde; butuh paling sedikit 5`);
    if (!data.cast[ch.debate.foe]) fail(where, `lawan debat tidak dikenal "${ch.debate.foe}"`);
    flagsSet.add(ch.debate.flag);
  }
  if (ch.next != null) checkTarget({ next: ch.next }, where);
  if (ch.end) checkTarget({ end: ch.end }, where);
  (ch.routes || []).forEach((r) => { checkTarget(r, where); noteUse(r.if, where); });
  if (ch.branch && !byId.has(ch.after)) fail(where, `cabang menunjuk bab ${ch.after} yang tidak ada`);
  // next bawaan
  if (ch.next == null && !ch.end) {
    if (!ch.branch) {
      const nm = main[mainIndex.get(ch.id) + 1];
      if (nm && nm.saga === ch.saga) ch.next = nm.id;
    } else if (mainIndex.has(ch.after)) {
      const nm = main[mainIndex.get(ch.after) + 1];
      if (nm) ch.next = nm.id;
    }
  }
});

data.endings.forEach((e) => {
  noteUse(e.if, `ending ${e.id}`);
  e.epilogue.forEach((b) => {
    if (b.who !== 'narrator' && b.who !== 'you' && !data.cast[b.who]) fail(`ending ${e.id}`, `tokoh tidak dikenal "${b.who}"`);
    noteUse(b.if, `ending ${e.id}`);
  });
  if (!e.desc) fail(`ending ${e.id}`, 'ending butuh deskripsi');
});
[...data.endings.flatMap((e) => e.epilogue.map((b) => [`ending ${e.id}`, b])), ...data.callbacks.map((b) => ['callbacks', b])].forEach(([where, b]) => {
  if (!!b.place !== !!b.time) fail(where, '@place dan @time harus ditulis berpasangan');
  if (b.wear && !/^you(-[a-z0-9]+)*$/.test(b.wear)) fail(where, `pakaian tidak dikenal "${b.wear}"`);
});
data.callbacks.forEach((b) => {
  if (b.who !== 'narrator' && b.who !== 'you' && !data.cast[b.who]) fail('callbacks', `tokoh tidak dikenal "${b.who}"`);
  noteUse(b.if, 'callbacks');
});
pools.forEach((list, pool) => {
  const last = list[list.length - 1];
  if (last.if) warn(`kumpulan ${pool}`, `ending terakhir (${last.id}) sebaiknya tanpa syarat agar selalu ada cadangan`);
});
Object.entries(data.titles).forEach(([k, list]) => list.forEach((t) => noteUse(t.if, `jabatan ${k}`)));
data.nodes.forEach((n) => noteUse(n.if, `node ${n.id}`));
data.links.forEach((l) => {
  noteUse(l.if, `link ${l.from}-${l.to}`);
  if (!data.nodes.find((n) => n.id === l.from)) fail(`link ${l.from}-${l.to}`, `node ${l.from} tidak ada`);
  if (!data.nodes.find((n) => n.id === l.to)) fail(`link ${l.from}-${l.to}`, `node ${l.to} tidak ada`);
});
flagsUsed.forEach((where, f) => {
  if (!flagsSet.has(f) && !f.startsWith('end_')) fail(where, `flag "${f}" dipakai sebagai syarat tetapi tidak pernah diberikan`);
});
Object.keys(data.clues).forEach((id) => { if (!flagsSet.has(id)) warn(`bukti ${id}`, 'tidak pernah diberikan oleh opsi mana pun'); });

/* keterjangkauan (abaikan syarat) */
const reach = new Set();
const endReach = new Set();
const poolReach = new Set();
const queue = [];
function visitTarget(t) {
  if (!t) return;
  if (t.next != null && !reach.has(t.next)) { reach.add(t.next); queue.push(t.next); }
  if (t.end) endReach.add(t.end);
  if (t.fin) poolReach.add(t.fin);
}
data.sagas.forEach((s) => { if (s.start) visitTarget({ next: s.start }); });
while (queue.length) {
  const ch = byId.get(queue.shift());
  if (!ch) continue;
  let hasDefault = false;
  ch.choices.forEach((choice, ci) => {
    choice.options.forEach((o) => {
      visitTarget(o);
      (o.routes || []).forEach(visitTarget);
      if (o.next == null && !o.end && !o.fin && ci === ch.choices.length - 1) hasDefault = true;
    });
  });
  if (hasDefault || !ch.choices.length) {
    (ch.routes || []).forEach(visitTarget);
    if (ch.end) visitTarget({ end: ch.end });
    if (ch.next != null) visitTarget({ next: ch.next });
    if (ch.next == null && !ch.end && !(ch.routes || []).length) fail(ch._where, 'bab buntu: tidak ada bab berikut, ending, atau rute');
  }
}
data.chapters.forEach((ch) => { if (!reach.has(ch.id)) warn(ch._where, `bab ${ch.id} tidak terjangkau`); });
// Ending pemberhentian dipicu aturan indikator, bukan naskah.
const rulesBox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js', 'vn-rules.js'), 'utf8'), rulesBox);
rulesBox.window.VN_RULES.firedEndings.forEach((id) => {
  if (!data.endings.some((e) => e.id === id)) fail(`ending ${id}`, 'dipakai js/vn-rules.js tetapi tidak ada di naskah');
  endReach.add(id);
});
data.endings.forEach((e) => {
  if (e.pool ? !poolReach.has(e.pool) : !endReach.has(e.id)) warn(`ending ${e.id}`, 'tidak terjangkau');
});

data.chapters.forEach((ch) => { delete ch._where; });

/* ---------- ID keputusan yang stabil ---------- */
// Jejak simpanan lama memakai indeks posisi, yang bergeser bila keputusan disisipkan
// di depannya. ID ini mengikuti isi, jadi riwayat tetap menunjuk pilihan yang sama.
// Opsi bertanda "baru" selalu di akhir daftar, jadi indeks dan akibat opsi lama tidak berubah. Opsi itu
// tidak dihitung dalam sidik aturan, supaya simpanan lama yang sedang di bab ini tidak mengulang.
const settled = (options) => options.filter((o) => !o._added);
const stableId = (parts) => crypto.createHash('sha1').update(parts.join('\u0000')).digest('hex').slice(0, 10);
data.chapters.forEach((ch) => {
  // Susunan keputusan, urutan opsi, dan akibatnya, tanpa kalimat apa pun. Simpanan yang belum
  // membawa ID atau sidik hanya punya indeks, dan indeks itu tetap sah selama nilai ini sama.
  // Pengaruh pada indikator tidak ikut dihitung: menimbangnya ulang tidak membatalkan jawaban pemain.
  const rules = stableId(['r', ch.id, JSON.stringify(ch.choices.map((choice) => [choice.if || null, settled(choice.options).map((opt) => [
    opt.points || 0, opt.flags || [], opt.if || null,
    opt.next == null ? null : opt.next, opt.end || null, opt.fin || null, opt.routes || []
  ])]))]);
  ch.choices.forEach((choice) => {
    choice.qid = stableId(['q', ch.id, choice.prompt]);
    choice.options.forEach((opt) => { opt.oid = stableId(['o', choice.qid, opt.label]); });
  });
  // Sidik per bab agar simpanan bisa membedakan perubahan global dari perubahan
  // bab yang sedang dibuka.
  ch.fp = stableId(['f', JSON.stringify(ch)]);
  ch.rules = rules;
  // Aturan/efek keputusan, tanpa dialog dan tanpa urutan opsi. Dipakai untuk
  // memutuskan apakah hasil simpanan masih sah setelah naskah berubah.
  ch.logic = stableId(['l', JSON.stringify({
    id: ch.id,
    next: ch.next == null ? null : ch.next,
    end: ch.end || null,
    routes: ch.routes || [],
    choices: ch.choices.map((choice) => ({
      qid: choice.qid,
      if: choice.if || null,
      options: settled(choice.options).sort((a, b) => String(a.oid).localeCompare(String(b.oid))).map((opt) => ({
        oid: opt.oid,
        points: opt.points || 0,
        flags: (opt.flags || []).slice().sort(),
        if: opt.if || null,
        next: opt.next == null ? null : opt.next,
        end: opt.end || null,
        fin: opt.fin || null,
        routes: opt.routes || []
      }))
    })).sort((a, b) => String(a.qid).localeCompare(String(b.qid)))
  })]);
});
// ID baris dialog stabil terhadap penyisipan/penghapusan baris lain.
data.chapters.forEach((ch) => {
  allBeats(ch).forEach((beat) => {
    beat.bid = stableId(['b', ch.id, beat.who || '', beat.text || '']);
  });
});

/* ---------- laporan ---------- */
const stats = {
  sagas: data.sagas.length,
  acts: data.acts.length,
  main: main.length,
  branches: data.chapters.length - main.length,
  chapters: data.chapters.length,
  decisions: data.chapters.reduce((n, c) => n + c.choices.length, 0),
  puzzles: data.chapters.reduce((n, c) => n + c.choices.filter((ch) => ch.exhibit).length, 0),
  picks: data.chapters.reduce((n, c) => n + c.choices.filter((ch) => ch.pick).length, 0),
  debates: data.chapters.filter((c) => c.debate).length,
  options: data.chapters.reduce((n, c) => n + c.choices.reduce((m, ch) => m + ch.options.length, 0), 0),
  beats: data.chapters.reduce((n, c) => n + allBeats(c).length, 0),
  endings: data.endings.length,
  early: data.endings.filter((e) => e.kind === 'early').length,
  sagaEndings: data.endings.filter((e) => e.kind === 'saga').length,
  finalEndings: data.endings.filter((e) => e.kind === 'final').length,
  clues: Object.keys(data.clues).length,
  cast: Object.keys(data.cast).length,
  words: 0
};
function countWords(s) { return s ? s.split(/\s+/).filter(Boolean).length : 0; }
data.chapters.forEach((c) => {
  allBeats(c).forEach((b) => { stats.words += countWords(b.text); });
  c.choices.forEach((ch) => {
    stats.words += countWords(ch.prompt);
    if (ch.pick) ch.pick.items.forEach((x) => { stats.words += countWords(x.name) + countWords(x.desc) + countWords(x.why); });
    ch.options.forEach((o) => { stats.words += countWords(o.label) + countWords(o.outcome) + countWords(o.why); });
  });
});
data.endings.forEach((e) => { stats.words += countWords(e.desc); e.epilogue.forEach((b) => { stats.words += countWords(b.text); }); });
data.callbacks.forEach((b) => { stats.words += countWords(b.text); });

warnings.forEach((w) => console.warn('PERINGATAN', w));
if (errors.length) {
  errors.forEach((e) => console.error('GALAT', e));
  console.error(`\n${errors.length} galat. js/vn-data.js tidak ditulis.`);
  process.exit(1);
}

// Sidik jari susunan bab: simpanan lama yang susunannya berbeda dimulai ulang dari awal bab.
const build = crypto.createHash('sha256')
  .update(JSON.stringify(data.chapters.map((c) => [c.id, c.beats.length, c.choices.map((ch) => [(ch.lead || []).length, ch.options.map((o) => (o.react || []).length)]), (c.tail || []).length])))
  .digest('hex').slice(0, 12);

const out = {
  build,
  title: data.meta.title || 'JAKSA',
  subtitle: data.meta.subtitle || 'Penjaga Keadilan',
  tagline: data.meta.tagline || '',
  intro: data.meta.intro || '',
  disclaimer: data.meta.disclaimer || '',
  creator: data.meta.creator || '',
  closing: data.meta.closing || '',
  defaultName: data.meta.defaultname || 'Arka',
  stats,
  cast: data.cast,
  titles: data.titles,
  sagas: data.sagas,
  acts: data.acts,
  chapters: data.chapters,
  endings: data.endings,
  callbacks: data.callbacks,
  values: data.values,
  tested: data.tested,
  ranks: data.ranks.sort((a, b) => b.minPct - a.minPct),
  ladder: data.ladder,
  honors: data.honors,
  clues: data.clues,
  nodes: data.nodes,
  links: data.links,
  glossary: data.glossary,
  references: data.references
};

console.log(
  `Saga ${stats.sagas} · akta ${stats.acts} · bab utama ${stats.main} · cabang ${stats.branches} · ` +
  `keputusan ${stats.decisions} · teka-teki ${stats.puzzles} · pilih bukti ${stats.picks} · debat ${stats.debates} · opsi ${stats.options} · beat ${stats.beats} · ending ${stats.endings} ` +
  `(cepat ${stats.early}, saga ${stats.sagaEndings}, final ${stats.finalEndings}) · bukti ${stats.clues} · ` +
  `tokoh ${stats.cast} · ±${stats.words.toLocaleString('id-ID')} kata`
);
if (CHECK_ONLY) process.exit(0);

const banner = '/* Berkas ini dihasilkan oleh scripts/build-story.mjs dari story/*.txt. Jangan diedit langsung. */\n';
fs.writeFileSync(OUT, `${banner}window.VN_DATA = ${JSON.stringify(out, null, 1)};\n`);
console.log(`Ditulis: ${path.relative(ROOT, OUT)} (${(fs.statSync(OUT).size / 1024).toFixed(0)} KB)`);
