#!/usr/bin/env node
/*
 * Pemeriksa migrasi dan resume simpanan JAKSA.
 *
 * Simpanan 12.9.1 menyimpan indeks keputusan, bukan ID. Enam bab mendapat
 * keputusan baru di depan keputusan lamanya, jadi indeks lama harus digeser
 * sebelum riwayat dan tombol Ulangi membacanya. Pemeriksaan ini juga memastikan
 * resume mempertahankan kursor yang cocok dan memulihkan keadaan sebelum
 * keputusan pertama bila babnya berubah.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} };
vm.createContext(ctx);
for (const file of ['js/vn-data.js', 'js/vn-rules.js', 'js/vn-save.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), ctx);
}
const D = ctx.window.VN_DATA;
const S = ctx.window.VN_SAVE;
const byId = Object.fromEntries(D.chapters.map((ch) => [ch.id, ch]));

assert.ok(S, 'window.VN_SAVE tidak terbaca');
assert.equal(S.legacyBuild, '7c9ad488d06a', 'build 12.9.1 berubah');

// Simpanan 12.9.1: pemain sudah melewati Hasil Darah dan memilih pengintaian
// (keputusan 0, opsi 0), lalu melanjutkan ke Shift Malam.
const save = {
  v: 3,
  build: '7c9ad488d06a',
  chapter: 5351,
  trail: [
    [5301, 0, 0, 0, 0, 60, 50, 10, 0, 0, 0, 0, 0],
    [5302, 0, 0, 0, 0, 60, 50, 10, 0, 0, 0, 0, 0],
    [5351, 0, 0, 0, 0, 60, 50, 10, 0, 0, 0, 0, 0]
  ]
};
S.migrate(save, byId);

const entry = save.trail[1];
const hasilDarah = byId[5302];
assert.equal(entry[1], 1, 'keputusan Hasil Darah tidak digeser ke pertanyaan kedua');
assert.equal(entry[2], 0, 'opsi pengintaian berpindah');
assert.equal(entry[13], hasilDarah.choices[1].qid, 'ID keputusan tidak dicatat');
assert.equal(entry[14], hasilDarah.choices[1].options[0].oid, 'ID opsi tidak dicatat');
assert.equal(save.layout, S.layout, 'penanda susunan tidak diperbarui');
assert.equal(save.visitStart, 0, 'titik mulai kunjungan biasa berubah');
assert.equal(save.trail[0][1], 0, 'keputusan sebelum Hasil Darah ikut digeser');
assert.equal(save.trail[2][1], 0, 'keputusan sesudah Hasil Darah ikut digeser');

const resolved = S.resolve(entry, byId);
assert.match(resolved.choice.prompt, /Bagaimana pelakunya dicari/);
assert.match(resolved.opt.label, /^Perbaiki pengobatannya diam-diam/);

// Dimuat dua kali tidak menggeser dua kali.
S.migrate(save, byId);
assert.equal(save.trail[1][1], 1);
assert.equal(save.trail[1][2], 0);

// Semua bab yang mendapat keputusan baru di depan harus memakai pemetaan yang sama.
for (const id of Object.keys(S.inserted)) {
  const legacy = { v: 3, build: S.legacyBuild, trail: [[+id, 0, 0]] };
  S.migrate(legacy, byId);
  assert.equal(legacy.trail[0][1], 1, `bab ${id} tidak digeser ke keputusan kedua`);
  const r = S.resolve(legacy.trail[0], byId);
  assert.equal(r.choice, byId[id].choices[1], `bab ${id} menunjuk keputusan yang salah`);
}

// Bangunan sesudah perbaikan tidak boleh terkena geseran lama.
const post = { v: 3, build: 'bangunan-baru', trail: [[5302, 0, 0]] };
S.migrate(post, byId);
assert.equal(post.trail[0][1], 0, 'simpanan baru ikut digeser');

// Perubahan berikutnya: keputusan disisipkan di depan, ID tetap menemukan yang benar.
const folder = byId[6403];
const future = {
  v: 3,
  build: 'bangunan-masa-depan',
  layout: S.layout,
  trail: [[6403, 1, 0, 0, 0, 60, 50, 10, 0, 0, 0, 0, 0, folder.choices[1].qid, folder.choices[1].options[0].oid]]
};
const shifted = {
  ...folder,
  choices: [{ prompt: 'Pertanyaan baru?', qid: 'q-baru', options: [{ label: 'Opsi baru', oid: 'o-baru' }] }, ...folder.choices]
};
S.migrate(future, Object.fromEntries(D.chapters.map((ch) => [ch.id, ch === folder ? shifted : ch])));
assert.equal(future.trail[0][1], 2, 'ID tidak menemukan keputusan sesudah penyisipan');
assert.equal(future.trail[0][2], 0);

// Kursor aktif 12.9.1 di Folder DEWAN ikut bergeser; pilihan lama sekarang
// berada di keputusan kedua.
const oldFolder = {
  v: 3,
  build: S.legacyBuild,
  chapter: 6403,
  phase: 'outcome',
  decision: 0,
  outcome: 0,
  trail: [[6403, 0, 0, 0, 0, 60, 50, 10, 0, 0, 0, 0, 0]]
};
S.migrate(oldFolder, byId);
assert.equal(oldFolder.decision, 1, 'kursor Folder DEWAN tidak ikut bergeser');
assert.equal(oldFolder.trail[0][1], 1, 'jejak Folder DEWAN tidak ikut bergeser');
assert.equal(oldFolder.visitStart, 1, 'titik mulai kunjungan lama tidak dicatat');

// Build defd sudah memuat penanda tahanan rumah. Tanpa sidik pun bab yang tidak
// berubah harus melanjutkan kursor yang cocok.
function resumeFixture(overrides) {
  return Object.assign({
    v: 3,
    build: 'defd75fefa91',
    chapter: 6403,
    phase: 'outcome',
    decision: 0,
    outcome: 0,
    score: 10,
    maxScore: 10,
    satya: 62,
    wicaksana: 51,
    threat: 10,
    flags: ['barter_ditolak'],
    notes: [6403],
    visited: [6403],
    seenCast: ['maya', 'kael'],
    log: Array.from({ length: 6 }, (_, i) => ({ k: 'beat', w: 'narrator', t: `log ${i}` })),
    logTotal: 6,
    trail: [[6403, 0, 0, 0, 0, 60, 50, 10, 0, 1, 0, 2, 5]],
    optionOrders: { '6403:0': [0, 1, 2] },
    puzzles: {},
    hints: {},
    chapterFp: '',
    chapterLogic: byId[6403].logic
  }, overrides);
}

assert.equal(S.chapterChanged('7c9ad488d06a', byId[2401]), true, 'bab 2401 tidak terdeteksi berubah');
assert.equal(S.chapterChanged('e839333e4241', byId[6403]), true, 'Folder DEWAN tidak terdeteksi berubah');
assert.equal(S.chapterChanged('e839333e4241', byId[5402]), false, 'bab yang tidak berubah malah dianggap berubah');
assert.equal(S.chapterChanged('defd75fefa91', byId[6403]), false, 'build defd tidak boleh dianggap berubah');
assert.equal(S.chapterChanged('bangunan-tak-dikenal', byId[6403]), true, 'build asing harus dianggap berubah');

const compatibleResume = resumeFixture();
S.migrate(compatibleResume, byId);
assert.equal(S.prepareResume(compatibleResume, byId), false, 'bab yang tidak berubah malah diulang');
assert.equal(compatibleResume.phase, 'outcome', 'kursor hasil keputusan hilang');
assert.equal(compatibleResume.decision, 0);
assert.equal(compatibleResume.score, 10, 'poin simpanan berubah');
assert.equal(compatibleResume.maxScore, 10);
assert.deepEqual(compatibleResume.flags, ['barter_ditolak']);
assert.equal(compatibleResume.trail.length, 1);
assert.equal(compatibleResume.visitStart, 0);
assert.equal(compatibleResume.chapterFp, byId[6403].fp, 'sidik bab tidak dicatat');

// Dialog yang berubah menggeser sidik bab, tetapi pertanyaan dan opsi lama
// masih sama. Kursor harus dipertahankan supaya jawaban tidak dihitung dua kali.
const folderChoice = byId[6403].choices[0];
const compatibleFpMismatch = resumeFixture({
  chapterFp: 'sidik-lama',
  chapterLogic: byId[6403].logic,
  outcome: 2,
  score: 2,
  maxScore: 2,
  satya: 57,
  flags: ['kael_tahanan_rumah'],
  trail: [[6403, 0, 2, 0, 0, 60, 50, 10, 0, 1, 0, 2, 4, folderChoice.qid, folderChoice.options[2].oid]]
});
S.migrate(compatibleFpMismatch, byId);
assert.equal(S.prepareResume(compatibleFpMismatch, byId), false, 'sidik berubah tetapi susunan cocok malah mengulang bab');
assert.equal(compatibleFpMismatch.phase, 'outcome');
assert.equal(compatibleFpMismatch.outcome, 2);
assert.equal(compatibleFpMismatch.score, 2, 'poin lama hilang saat kursor dipertahankan');
assert.deepEqual(compatibleFpMismatch.flags, ['kael_tahanan_rumah']);
assert.equal(compatibleFpMismatch.trail.length, 1, 'jejak lama hilang saat kursor dipertahankan');
assert.equal(compatibleFpMismatch.chapterFp, byId[6403].fp, 'sidik bab tidak diperbarui');

// Kalau pertanyaan/opsinya sudah tidak ada, bab harus dimulai ulang dari
// snapshot sebelum keputusan pertama dan jejak lama dibuang.
const incompatibleFpMismatch = resumeFixture({
  chapterFp: 'sidik-lama',
  chapterLogic: byId[6403].logic,
  outcome: 2,
  score: 2,
  maxScore: 2,
  satya: 57,
  flags: ['kael_tahanan_rumah'],
  trail: [[6403, 0, 2, 0, 0, 60, 50, 10, 0, 1, 0, 2, 4, 'qid-lama', 'oid-lama']]
});
S.migrate(incompatibleFpMismatch, byId);
assert.equal(S.prepareResume(incompatibleFpMismatch, byId), true, 'opsi yang hilang tidak memulai ulang bab');
assert.equal(incompatibleFpMismatch.phase, 'chapter');
assert.equal(incompatibleFpMismatch.score, 0, 'poin keputusan lama tidak dibuang');
assert.equal(incompatibleFpMismatch.maxScore, 0);
assert.equal(incompatibleFpMismatch.satya, 60);
assert.deepEqual(incompatibleFpMismatch.flags, [], 'flag keputusan lama tidak dibuang');
assert.equal(incompatibleFpMismatch.trail.length, 0, 'jejak keputusan lama tidak dibuang');
assert.equal(incompatibleFpMismatch.chapterFp, byId[6403].fp);

// Simpanan dari build sebelum sidik aturan ada. Tanpa pembanding efek, bab
// harus dipulihkan dari snapshot agar jawaban lama tidak dihitung dua kali.
const noLogicFingerprint = resumeFixture({
  chapterFp: 'sidik-lama',
  chapterLogic: undefined,
  outcome: 2,
  score: 2,
  maxScore: 2,
  satya: 57,
  flags: ['barter_ditolak'],
  trail: [[6403, 0, 2, 0, 0, 60, 50, 10, 0, 1, 0, 2, 4, folderChoice.qid, folderChoice.options[2].oid]]
});
S.migrate(noLogicFingerprint, byId);
assert.equal(S.prepareResume(noLogicFingerprint, byId), true, 'simpanan tanpa sidik aturan tidak dipulihkan');
assert.equal(noLogicFingerprint.phase, 'chapter');
assert.equal(noLogicFingerprint.score, 0);
assert.equal(noLogicFingerprint.maxScore, 0);
assert.equal(noLogicFingerprint.satya, 60);
assert.deepEqual(noLogicFingerprint.flags, []);
assert.equal(noLogicFingerprint.trail.length, 0);
assert.equal(noLogicFingerprint.chapterLogic, byId[6403].logic);

// Build lama bisa menyimpan baris jejak tanpa snapshot. Jangan mengubah kursor
// dan jangan membuat skor/indikator menjadi undefined.
const shortTrail = resumeFixture({
  build: S.legacyBuild,
  chapterFp: '',
  chapterLogic: undefined,
  outcome: 0,
  score: 10,
  maxScore: 10,
  satya: 62,
  wicaksana: 51,
  threat: 10,
  flags: ['barter_ditolak'],
  trail: [[6403, 0, 0]]
});
S.migrate(shortTrail, byId);
assert.equal(S.prepareResume(shortTrail, byId, S.legacyBuild, D.build), false, 'baris tanpa snapshot tidak boleh memindahkan kursor');
assert.equal(shortTrail.phase, 'outcome');
assert.equal(shortTrail.score, 10);
assert.equal(shortTrail.satya, 62);
assert.equal(shortTrail.wicaksana, 51);
assert.equal(shortTrail.threat, 10);
assert.equal(shortTrail.chapterFp, byId[6403].fp);
assert.equal(shortTrail.chapterLogic, byId[6403].logic);

// Baris dengan snapshot harus dipulihkan sebelum keputusan pertama.
const snapshotTrail = resumeFixture({
  build: S.legacyBuild,
  chapterFp: '',
  chapterLogic: undefined,
  outcome: 0,
  score: 10,
  maxScore: 10,
  satya: 62,
  wicaksana: 51,
  threat: 10,
  flags: ['barter_ditolak'],
  trail: [[6403, 0, 0, 0, 0, 60, 50, 10, 0, 1, 0, 2, 4, folderChoice.qid, folderChoice.options[0].oid]]
});
S.migrate(snapshotTrail, byId);
assert.equal(S.prepareResume(snapshotTrail, byId, S.legacyBuild, D.build), true, 'snapshot tidak memulai ulang bab');
assert.equal(snapshotTrail.phase, 'chapter');
assert.equal(snapshotTrail.score, 0);
assert.equal(snapshotTrail.maxScore, 0);
assert.equal(snapshotTrail.satya, 60);
assert.equal(snapshotTrail.wicaksana, 50);
assert.equal(snapshotTrail.threat, 10);
assert.deepEqual(snapshotTrail.flags, []);
assert.equal(snapshotTrail.trail.length, 0);

// Simulasi menjawab ulang setelah pemulihan. Hasilnya harus sama dengan
// menjawab sekali dari awal bab, bukan simpanan lama ditambah efek baru.
function applyAnswer(s, ch, index) {
  var choice = ch.choices[s.decision];
  var opt = choice.options[index];
  var snapshot = [ch.id, s.decision, index, s.score, s.maxScore, s.satya, s.wicaksana, s.threat,
    s.flags.length, s.visited.length, s.notes.length, s.seenCast.length, s.logTotal, choice.qid, opt.oid];
  s.score += opt.points || 0;
  s.maxScore += opt.points || 0;
  s.satya += opt.satya || 0;
  s.wicaksana += opt.wicaksana || 0;
  s.threat += opt.threat || 0;
  (opt.flags || []).forEach(function (f) { if (s.flags.indexOf(f) === -1) s.flags.push(f); });
  s.trail.push(snapshot);
}
const freshAnswer = resumeFixture({
  phase: 'chapter',
  outcome: null,
  score: 0,
  maxScore: 0,
  satya: 60,
  wicaksana: 50,
  threat: 10,
  flags: [],
  trail: []
});
applyAnswer(freshAnswer, byId[6403], 0);
applyAnswer(snapshotTrail, byId[6403], 0);
assert.equal(snapshotTrail.score, freshAnswer.score, 'skor menjawab ulang tidak sama dengan menjawab sekali');
assert.equal(snapshotTrail.maxScore, freshAnswer.maxScore);
assert.equal(snapshotTrail.satya, freshAnswer.satya);
assert.equal(snapshotTrail.wicaksana, freshAnswer.wicaksana);
assert.equal(snapshotTrail.threat, freshAnswer.threat);
assert.deepEqual(snapshotTrail.flags, freshAnswer.flags);
assert.equal(snapshotTrail.trail.length, 1);
assert.equal(snapshotTrail.trail[0][3], 0, 'snapshot jawaban ulang bukan keadaan awal bab');

// Tanpa jawaban lama di bab ini, kursor boleh direset tetapi keadaan tidak
// boleh berubah menjadi undefined.
const noTrail = resumeFixture({
  chapterFp: '',
  chapterLogic: undefined,
  outcome: 0,
  score: 10,
  maxScore: 10,
  satya: 62,
  wicaksana: 51,
  threat: 10,
  flags: ['barter_ditolak'],
  trail: []
});
S.migrate(noTrail, byId);
assert.equal(S.prepareResume(noTrail, byId, S.legacyBuild, D.build), true, 'bab tanpa jawaban tidak direset');
assert.equal(noTrail.phase, 'chapter');
assert.equal(noTrail.decision, 0);
assert.equal(noTrail.outcome, null);
assert.equal(noTrail.trail.length, 0);
assert.equal(noTrail.score, 10);
assert.equal(noTrail.satya, 62);
assert.equal(noTrail.wicaksana, 51);
assert.equal(noTrail.threat, 10);

// Epilog: posisi lama hanya boleh dipertahankan bila sidik naskahnya terbukti
// sama. Tanpa sidik, mulai dari baris pertama.
const epiEnding = D.endings.find((e) => e.id === 'kajari_viral');
assert.ok(epiEnding && epiEnding.epilogue.length > 2, 'epilog uji tidak ditemukan');
const epiFp = S.epilogueSignature(epiEnding);
const epiLog = [
  { k: 'beat', w: 'narrator', t: 'dialog bab' },
  { k: 'choice', w: 'you', t: 'pilihan bab' },
  { k: 'epi', w: 'narrator', t: 'dialog epilog A' },
  { k: 'epi', w: 'ningsih', t: 'dialog epilog B' },
  { k: 'epi', w: 'hadi', t: 'dialog epilog C' }
];
function epiFixture(overrides) {
  return resumeFixture(Object.assign({
    build: S.legacyBuild,
    phase: 'epilogue',
    pendingEnding: epiEnding.id,
    epi: 2
  }, overrides));
}
const epiLegacy = epiFixture({
  epiFp: undefined,
  log: epiLog.slice(),
  logTotal: epiLog.length
});
assert.equal(S.prepareResume(epiLegacy, byId, S.legacyBuild, D.build, epiEnding), false);
assert.equal(epiLegacy.epi, 0, 'epilog lama tanpa sidik tidak diulang dari awal');
assert.equal(epiLegacy.pendingEnding, epiEnding.id, 'akhir yang dipilih berubah');
assert.equal(epiLegacy.score, 10, 'skor berubah saat mengulang epilog');
assert.equal(epiLegacy.epiFp, epiFp, 'sidik epilog tidak dicatat');
assert.deepEqual(epiLegacy.log.map((x) => x.k), ['beat', 'choice'], 'dialog bab ikut terhapus');
assert.equal(epiLegacy.logTotal, 2, 'logTotal tidak disesuaikan dengan dialog epilog yang dibuang');

const epiSame = epiFixture({
  epiFp: epiFp,
  log: epiLog.slice(),
  logTotal: epiLog.length
});
assert.equal(S.prepareResume(epiSame, byId, S.legacyBuild, D.build, epiEnding), false);
assert.equal(epiSame.epi, 2, 'epilog dengan sidik yang cocok malah diulang');
assert.equal(epiSame.log.length, epiLog.length, 'riwayat epilog yang cocok ikut dibuang');
assert.equal(epiSame.logTotal, epiLog.length, 'logTotal berubah padahal epilog tidak diulang');

const epiStale = epiFixture({ epiFp: 'sidik-epilog-lama' });
assert.equal(S.prepareResume(epiStale, byId, S.legacyBuild, D.build, epiEnding), false);
assert.equal(epiStale.epi, 0, 'epilog dengan sidik lama tidak diulang dari awal');

const epiNoProof = epiFixture({ build: D.build, epiFp: undefined });
assert.equal(S.prepareResume(epiNoProof, byId, D.build, D.build, epiEnding), false);
assert.equal(epiNoProof.epi, 0, 'epilog tanpa sidik harus mulai dari awal meski build sama');

// Opsi kedua Folder DEWAN ditukar urutannya. Hasil harus tetap memakai opsi
// yang tercatat di riwayat, bukan indeks lama yang sekarang menunjuk opsi lain.
const swappedChapter = JSON.parse(JSON.stringify(byId[6403]));
swappedChapter.fp = 'sidik-baru';
swappedChapter.choices[1].options.reverse();
const swappedById = Object.assign({}, byId, { 6403: swappedChapter });
const secondChoice = byId[6403].choices[1];
const oldTargetOption = secondChoice.options[0];
const movedTo = secondChoice.options.length - 1; // dibalik, jadi opsi pertama pindah ke urutan terakhir
const reorderedOutcome = resumeFixture({
  chapterFp: 'sidik-lama',
  chapterLogic: byId[6403].logic,
  decision: 1,
  outcome: 0,
  score: 6,
  maxScore: 6,
  trail: [
    [6403, 0, 0, 0, 0, 60, 50, 10, 0, 1, 0, 2, 4, folderChoice.qid, folderChoice.options[0].oid],
    [6403, 1, 0, 0, 0, 62, 51, 10, 1, 1, 1, 1, 2, secondChoice.qid, oldTargetOption.oid]
  ]
});
S.migrate(reorderedOutcome, swappedById);
assert.equal(S.prepareResume(reorderedOutcome, swappedById), false, 'opsi yang ditukar malah mengulang bab');
assert.equal(reorderedOutcome.outcome, movedTo, 'indeks hasil tidak mengikuti opsi lama');
assert.equal(swappedChapter.choices[1].options[reorderedOutcome.outcome].oid, oldTargetOption.oid);
assert.equal(swappedChapter.choices[1].options[reorderedOutcome.outcome].next, 6451);
assert.equal(reorderedOutcome.trail[1][2], movedTo, 'indeks jejak tidak ikut dipetakan');

// Label dan oid tetap, tetapi efek opsi berubah. Simpanan harus dimulai ulang
// supaya poin/penanda baru benar-benar diterapkan.
const changedLogic = resumeFixture({
  build: 'build-lain',
  chapterFp: 'sidik-lama',
  chapterLogic: 'logic-lama',
  outcome: 2,
  score: 2,
  maxScore: 2,
  satya: 57,
  flags: ['kael_tahanan_rumah'],
  trail: [[6403, 0, 2, 0, 0, 60, 50, 10, 0, 1, 0, 2, 4, folderChoice.qid, folderChoice.options[2].oid]]
});
S.migrate(changedLogic, byId);
assert.equal(S.prepareResume(changedLogic, byId), true, 'efek opsi yang berubah tidak memulai ulang bab');
assert.equal(changedLogic.phase, 'chapter');
assert.equal(changedLogic.score, 0);
assert.equal(changedLogic.maxScore, 0);
assert.equal(changedLogic.satya, 60);
assert.deepEqual(changedLogic.flags, []);
assert.equal(changedLogic.trail.length, 0);
assert.equal(changedLogic.chapterLogic, byId[6403].logic);

// Baris pembuka dihapus. Baris yang sedang dibuka harus dicari lewat bid, bukan
// indeks lama yang kini menunjuk baris berikutnya.
const trimmedChapter = JSON.parse(JSON.stringify(byId[6403]));
// Posisi simpan dihitung dari baris yang terlihat, bukan dari daftar lengkap di naskah.
const originalBeats = S.beats(byId[6403], resumeFixture(), 'open');
trimmedChapter.beats = trimmedChapter.beats.filter((b) => b.bid !== originalBeats[0].bid);
trimmedChapter.fp = 'sidik-baru';
const trimmedById = Object.assign({}, byId, { 6403: trimmedChapter });
const shiftedBeat = resumeFixture({
  chapterFp: 'sidik-lama',
  chapterLogic: byId[6403].logic,
  phase: 'dialogue',
  seg: 'open',
  beat: 1,
  beatId: originalBeats[1].bid,
  decision: 0,
  outcome: null,
  trail: []
});
S.migrate(shiftedBeat, trimmedById);
assert.equal(S.prepareResume(shiftedBeat, trimmedById), false, 'baris dialog yang bergeser malah mengulang bab');
assert.equal(shiftedBeat.beat, 0, 'baris dialog yang sama tidak ditemukan');
assert.equal(shiftedBeat.beatId, originalBeats[1].bid, 'ID baris tidak diperbarui');

// Baris baru disisipkan sebelum posisi simpan. Jangan lompat ke baris lama;
// mulai dari awal segmen agar baris baru ikut dibaca.
const insertedChapter = JSON.parse(JSON.stringify(byId[6403]));
insertedChapter.beats.unshift({ who: 'narrator', text: 'Baris pembuka baru.', bid: 'bid-baru' });
insertedChapter.fp = 'sidik-baru';
const insertedById = Object.assign({}, byId, { 6403: insertedChapter });
const insertedBeat = resumeFixture({
  chapterFp: 'sidik-lama',
  chapterLogic: byId[6403].logic,
  phase: 'dialogue',
  seg: 'open',
  beat: 1,
  beatId: originalBeats[1].bid,
  decision: 0,
  outcome: null,
  trail: []
});
S.migrate(insertedBeat, insertedById);
assert.equal(S.prepareResume(insertedBeat, insertedById), false, 'baris baru malah melewati dialog');
assert.equal(insertedBeat.beat, 0);
assert.equal(insertedBeat.beatId, 'bid-baru');

// Simpanan lama belum punya chapterFp maupun beatId. Tanpa identitas baris,
// mulai dari awal segmen daripada memakai indeks yang bisa sudah bergeser.
// Build defd dipakai langsung karena sidiknya ada di peta lama; D.build berganti
// setiap kali susunan naskah berubah.
const legacyBeat = resumeFixture({
  build: 'defd75fefa91',
  chapterFp: '',
  chapterLogic: undefined,
  phase: 'dialogue',
  seg: 'open',
  beat: 1,
  beatId: undefined,
  decision: 0,
  outcome: null,
  trail: []
});
S.migrate(legacyBeat, trimmedById);
assert.equal(S.prepareResume(legacyBeat, trimmedById, 'defd75fefa91', 'defd75fefa91'), false, 'simpanan tanpa identitas baris malah mengulang bab');
assert.equal(legacyBeat.beat, 0, 'simpanan tanpa identitas baris memakai indeks lama');
assert.equal(legacyBeat.beatId, originalBeats[1].bid);

// Build e839 menambahkan penanda kael_tahanan_rumah pada opsi yang sudah ada.
// Bab 6403 harus dipulihkan supaya penanda itu ikut diterapkan saat dijawab ulang.
const e839Reject = resumeFixture({ build: 'e839333e4241' });
S.migrate(e839Reject, byId);
assert.equal(S.prepareResume(e839Reject, byId), true, 'Folder DEWAN yang berubah tidak dimulai ulang');
assert.equal(e839Reject.phase, 'chapter');
assert.equal(e839Reject.decision, 0);
assert.equal(e839Reject.score, 0, 'poin penolakan lama tidak dibuang');
assert.deepEqual(e839Reject.flags, [], 'flag penolakan lama tidak dibuang');
assert.equal(e839Reject.trail.length, 0, 'jejak penolakan lama tidak dibuang');
assert.equal(e839Reject.visitStart, 0);

const e839HouseArrest = resumeFixture({
  build: 'e839333e4241',
  outcome: 2,
  score: 2,
  maxScore: 2,
  satya: 57,
  flags: [],
  trail: [[6403, 0, 2, 0, 0, 60, 50, 10, 0, 1, 0, 2, 4]],
  log: Array.from({ length: 5 }, (_, i) => ({ k: 'beat', w: 'narrator', t: `log ${i}` })),
  logTotal: 5
});
S.migrate(e839HouseArrest, byId);
const e839OriginBuild = e839HouseArrest.build;
// Aplikasi menimpa build aktif sebelum resume; build asal tetap dipakai untuk
// mendeteksi perubahan bab supaya simpanan lama tidak lolos begitu saja.
e839HouseArrest.build = 'defd75fefa91';
assert.equal(S.prepareResume(e839HouseArrest, byId, e839OriginBuild, 'defd75fefa91'), true, 'persetujuan tahanan rumah lama tidak dimulai ulang');
assert.equal(e839HouseArrest.build, 'defd75fefa91', 'build aktif tidak dicap sesudah resume');
assert.equal(e839HouseArrest.phase, 'chapter');
assert.equal(e839HouseArrest.score, 0);
assert.deepEqual(e839HouseArrest.flags, [], 'flag persetujuan lama tidak dibuang');
assert.equal(e839HouseArrest.trail.length, 0);
assert.ok(byId[6403].choices[0].options[2].flags.includes('kael_tahanan_rumah'), 'opsi tahanan rumah tidak menambah penanda');

// Simpanan 12.9.1 di bab 2401 juga kehilangan nur_bertahan bila melanjutkan
// hasil lama tanpa menjalankan ulang pilihan.
const legacy2401 = resumeFixture({
  build: '7c9ad488d06a',
  chapter: 2401,
  phase: 'outcome',
  decision: 1,
  outcome: 0,
  score: 20,
  maxScore: 20,
  satya: 64,
  wicaksana: 53,
  flags: [],
  notes: [2401],
  visited: [2401],
  seenCast: ['rosmini'],
  log: Array.from({ length: 5 }, (_, i) => ({ k: 'beat', w: 'narrator', t: `log ${i}` })),
  logTotal: 5,
  trail: [
    [2401, 0, 0, 0, 0, 60, 50, 10, 0, 1, 0, 1, 2],
    [2401, 1, 0, 10, 10, 62, 51, 10, 0, 1, 1, 2, 4]
  ],
  optionOrders: { '2401:0': [0, 1, 2], '2401:1': [0, 1, 2] },
  puzzles: { '2401:0': 1 }
});
S.migrate(legacy2401, byId);
assert.equal(S.prepareResume(legacy2401, byId), true, 'bab 2401 yang berubah tidak dimulai ulang');
assert.equal(legacy2401.phase, 'chapter');
assert.equal(legacy2401.score, 0, 'poin draf lama tidak dibuang');
assert.deepEqual(legacy2401.flags, [], 'flag draf lama tidak dibuang');
assert.equal(legacy2401.trail.length, 0);
assert.ok(byId[2401].choices[1].options[0].flags.includes('nur_bertahan'), 'opsi tolak kedua draf tidak menambah nur_bertahan');

// Simpanan yang terlanjur dimulai ulang oleh build lama: kursor di awal bab,
// tetapi jejak dan poin keputusan lama masih ada. Replay harus mulai bersih.
const buggyResume = resumeFixture({
  phase: 'chapter',
  decision: 0,
  outcome: 0,
  log: Array.from({ length: 8 }, (_, i) => ({ k: 'beat', w: 'narrator', t: `log ${i}` })),
  logTotal: 8,
  flags: ['barter_ditolak', 'kael_tahanan_rumah'],
  notes: [6403],
  seenCast: ['maya', 'kael', 'bagas'],
  trail: [[6403, 0, 0, 0, 0, 60, 50, 10, 0, 1, 0, 2, 5]]
});
assert.equal(S.prepareResume(buggyResume, byId), true, 'jejak lama tidak dibuang');
assert.equal(buggyResume.phase, 'chapter');
assert.equal(buggyResume.decision, 0);
assert.equal(buggyResume.outcome, null);
assert.equal(buggyResume.score, 0, 'poin sebelum keputusan tidak dipulihkan');
assert.equal(buggyResume.maxScore, 0);
assert.equal(buggyResume.satya, 60);
assert.equal(buggyResume.wicaksana, 50);
assert.equal(buggyResume.threat, 10);
assert.deepEqual(buggyResume.flags, [], 'flag keputusan lama tidak dibuang');
assert.equal(buggyResume.trail.length, 0, 'jejak keputusan lama tidak dibuang');
assert.equal(buggyResume.notes.length, 0);
assert.equal(buggyResume.seenCast.length, 2);
assert.equal(buggyResume.log.length, 5);
assert.equal(buggyResume.logTotal, 5);
assert.equal(buggyResume.chapterFp, byId[6403].fp);

// Bab yang berubah: pulihkan snapshot sebelum keputusan pertama, buang
// keputusan sesudahnya, dan bersihkan teka-teki/urutan opsi bab itu.
const changedChapter = resumeFixture({
  build: 'bangunan-berubah',
  phase: 'outcome',
  decision: 1,
  outcome: 0,
  score: 20,
  maxScore: 20,
  satya: 59,
  wicaksana: 51,
  threat: 10,
  flags: ['barter_ditolak', 'kael_tahanan_rumah'],
  notes: [6403],
  visited: [6403],
  seenCast: ['maya', 'kael'],
  log: Array.from({ length: 10 }, (_, i) => ({ k: 'beat', w: 'narrator', t: `log ${i}` })),
  logTotal: 10,
  trail: [
    [6403, 0, 0, 0, 0, 60, 50, 10, 0, 1, 0, 2, 5],
    [6403, 1, 0, 10, 10, 62, 51, 10, 1, 1, 1, 3, 8]
  ],
  chapterFp: 'sidik-lama',
  optionOrders: { '6403:0': [0, 1, 2], '6403:1': [0, 1], '5302:0': [0, 1] },
  puzzles: { '6403:0': 1, '5302:0': 1 }
});
assert.equal(S.prepareResume(changedChapter, byId), true, 'bab berubah tidak dimulai ulang');
assert.equal(changedChapter.phase, 'chapter');
assert.equal(changedChapter.decision, 0);
assert.equal(changedChapter.outcome, null);
assert.equal(changedChapter.score, 0);
assert.equal(changedChapter.maxScore, 0);
assert.equal(changedChapter.satya, 60);
assert.equal(changedChapter.wicaksana, 50);
assert.equal(changedChapter.threat, 10);
assert.deepEqual(changedChapter.flags, []);
assert.equal(changedChapter.trail.length, 0);
assert.equal(changedChapter.notes.length, 0);
assert.equal(changedChapter.visited.length, 1);
assert.equal(changedChapter.seenCast.length, 2);
assert.equal(changedChapter.log.length, 5);
assert.equal(changedChapter.logTotal, 5);
assert.deepEqual(changedChapter.puzzles, {});
assert.deepEqual(changedChapter.optionOrders, { '5302:0': [0, 1] });
assert.equal(changedChapter.visitStart, 0);
assert.equal(changedChapter.chapterFp, byId[6403].fp);

// Ulangi ke keputusan lama yang tidak punya entri pembuka baru: kunjungan
// dimulai dari keputusan 1, jadi validasi harus memakai titik mulai itu.
const rewindSave = resumeFixture({
  build: D.build,
  chapter: 5302,
  chapterFp: byId[5302].fp,
  phase: 'choice',
  decision: 1,
  outcome: null,
  score: 0,
  maxScore: 0,
  satya: 60,
  wicaksana: 50,
  threat: 10,
  flags: [],
  notes: [],
  visited: [5302],
  seenCast: [],
  log: [],
  logTotal: 0,
  trail: [],
  visitStart: 1,
  optionOrders: {},
  puzzles: {}
});
S.migrate(rewindSave, byId);
assert.equal(S.prepareResume(rewindSave, byId), false, 'pertanyaan lama sesudah Ulangi malah mengulang bab');
assert.equal(rewindSave.phase, 'choice');
assert.equal(rewindSave.decision, 1);
assert.equal(rewindSave.visitStart, 1);
assert.equal(rewindSave.trail.length, 0);

const rewindAnswered = Object.assign({}, rewindSave, {
  phase: 'outcome',
  outcome: 0,
  score: 4,
  maxScore: 4,
  satya: 58,
  trail: [[5302, 1, 0, 0, 0, 60, 50, 10, 0, 1, 0, 1, 2]]
});
S.migrate(rewindAnswered, byId);
assert.equal(S.prepareResume(rewindAnswered, byId), false, 'jawaban sesudah Ulangi malah dibuang');
assert.equal(rewindAnswered.phase, 'outcome');
assert.equal(rewindAnswered.decision, 1);
assert.equal(rewindAnswered.trail.length, 1);
assert.equal(rewindAnswered.score, 4);

const duplicateRewrite = Object.assign({}, rewindAnswered, {
  trail: [rewindAnswered.trail[0], rewindAnswered.trail[0]]
});
S.migrate(duplicateRewrite, byId);
assert.equal(S.prepareResume(duplicateRewrite, byId), true, 'jawaban ganda sesudah Ulangi tidak dibuang');
assert.equal(duplicateRewrite.phase, 'chapter');
assert.equal(duplicateRewrite.score, 0);
assert.equal(duplicateRewrite.trail.length, 0);
assert.equal(duplicateRewrite.visitStart, 0);

const normalDuplicate = Object.assign({}, rewindSave, {
  visitStart: 0,
  phase: 'choice',
  decision: 2,
  trail: [
    [5302, 0, 0, 0, 0, 60, 50, 10, 0, 1, 0, 1, 2],
    [5302, 0, 0, 0, 0, 60, 50, 10, 0, 1, 0, 1, 2]
  ]
});
S.migrate(normalDuplicate, byId);
assert.equal(S.prepareResume(normalDuplicate, byId), true, 'jejak ganda pada kunjungan biasa tidak dibuang');
assert.equal(normalDuplicate.phase, 'chapter');

const inferredRewind = {
  v: 3,
  build: 'defd75fefa91',
  chapter: 5402,
  phase: 'choice',
  decision: 1,
  trail: []
};
S.migrate(inferredRewind, byId);
assert.equal(inferredRewind.visitStart, 1, 'titik mulai Ulangi tidak diisi dari kursor');
assert.equal(S.prepareResume(inferredRewind, byId), false, 'simpanan Ulangi tanpa titik mulai tidak dilanjutkan');

/* ---------- penanda baru pada opsi yang sudah dilewati ---------- */
// 12.9.1: menolak Kirana di 5304 (ancaman di bawah 50), lalu sudah sampai di 5305.
function laterFixture(overrides) {
  return Object.assign({
    v: 3,
    build: S.legacyBuild,
    chapter: 5305,
    phase: 'dialogue',
    seg: 'open',
    beat: 0,
    decision: 0,
    outcome: null,
    score: 21,
    maxScore: 30,
    satya: 70,
    wicaksana: 60,
    threat: 40,
    flags: ['awal', 'b_infus_diganti', 'opini_jujur'],
    notes: [5302, 5303, 5304],
    visited: [5302, 5303, 5304, 5305],
    seenCast: [],
    log: [],
    logTotal: 0,
    trail: [
      [5302, 0, 0, 0, 0, 60, 50, 10, 1, 1, 0, 0, 0],
      [5303, 0, 0, 10, 10, 60, 50, 10, 2, 2, 1, 0, 0],
      [5304, 0, 2, 20, 20, 60, 50, 10, 3, 3, 2, 0, 0]
    ],
    optionOrders: {},
    puzzles: {},
    hints: {}
  }, overrides);
}
const refused = laterFixture();
S.migrate(refused, byId);
assert.deepEqual(refused.flags, ['awal', 'b_infus_diganti', 'opini_jujur', 'kirana_tewas'], 'penolakan Kirana di simpanan lama tidak menambah penandanya');
assert.deepEqual(refused.trail.map((t) => t[8]), [1, 2, 3], 'batas penanda bergeser tanpa alasan');
S.prepareResume(refused, byId, S.legacyBuild, D.build);
assert.equal(refused.chapter, 5305, 'bab aktif berpindah');
assert.ok(refused.flags.includes('kirana_tewas'), 'penanda baru hilang saat dilanjutkan');
const complete = () => JSON.stringify([refused.flags, refused.trail]);
const onceMore = complete();
S.migrate(refused, byId);
assert.equal(complete(), onceMore, 'migrasi kedua mengubah simpanan yang sudah lengkap');

// Penanda di tengah jejak: batas keputusan sesudahnya ikut bergeser, yang sebelumnya tidak.
const announced = laterFixture({
  flags: ['awal', 'opini_jujur'],
  trail: [
    [5302, 0, 2, 0, 0, 60, 50, 10, 1, 1, 0, 0, 0],
    [5303, 0, 0, 1, 10, 60, 50, 10, 1, 2, 1, 0, 0],
    [5304, 0, 2, 11, 20, 60, 50, 10, 2, 3, 2, 0, 0]
  ]
});
S.migrate(announced, byId);
assert.deepEqual(announced.flags, ['awal', 'racun_diumumkan', 'opini_jujur', 'kirana_tewas']);
assert.deepEqual(announced.trail.map((t) => t[8]), [1, 2, 3], 'Ulangi akan membuang penanda yang salah');

// Penanda yang sudah ada, tetapi baru didapat dari keputusan sesudahnya, dipindah ke keputusan aslinya.
const lateFlag = laterFixture({
  build: 'defd75fefa91',
  flags: ['awal', 'opini_jujur', 'kirana_tewas', 'presiden_tahu'],
  trail: [
    [5304, 0, 2, 0, 0, 60, 50, 10, 1, 1, 0, 0, 0],
    [5303, 0, 0, 0, 0, 60, 50, 10, 1, 2, 1, 0, 0],
    [5352, 0, 2, 0, 0, 60, 50, 10, 2, 2, 1, 0, 0],
    [5305, 0, 0, 0, 0, 60, 50, 10, 3, 3, 2, 0, 0]
  ]
});
S.migrate(lateFlag, byId);
assert.deepEqual(lateFlag.flags, ['awal', 'kirana_tewas', 'opini_jujur', 'presiden_tahu']);
assert.deepEqual(lateFlag.trail.map((t) => t[8]), [1, 2, 3, 3]);

// Build yang tidak dikenal dan tanpa ID opsi: indeksnya belum tentu menunjuk opsi yang sama.
const strange = laterFixture({ build: 'bangunan-tak-dikenal', layout: 2 });
S.migrate(strange, byId);
assert.deepEqual(strange.flags, ['awal', 'b_infus_diganti', 'opini_jujur'], 'penanda ditebak dari indeks yang tidak dikenal');

// Kirana ditolak, tetapi simpanan berhenti di Rumah Aman, yang kini tertutup tanpa kirana_saksi.
const closed = laterFixture({
  build: 'defd75fefa91',
  chapter: 5352,
  phase: 'outcome',
  outcome: 0,
  score: 31,
  maxScore: 40,
  threat: 56,
  flags: ['awal', 'rumah_aman_selamat'],
  notes: [5304, 5352],
  visited: [5304, 5352],
  trail: [
    [5304, 0, 2, 20, 30, 60, 50, 60, 1, 1, 0, 0, 0],
    [5352, 0, 0, 21, 40, 60, 50, 60, 1, 2, 1, 0, 0]
  ]
});
S.migrate(closed, byId);
assert.equal(S.prepareResume(closed, byId, 'defd75fefa91', D.build), true);
assert.equal(closed.chapter, 5305, 'Kirana yang sudah meninggal masih ditemui di Rumah Aman');
assert.equal(closed.phase, 'chapter');
assert.deepEqual(closed.flags, ['awal', 'kirana_tewas']);
assert.deepEqual(closed.visited, [5304]);
assert.equal(closed.score, 21, 'nilai dari Rumah Aman yang dibatalkan masih terhitung');
assert.equal(closed.trail.length, 1);
assert.equal(closed.chapterFp, byId[5305].fp);
const stillOpen = laterFixture({ build: 'defd75fefa91', chapter: 5352, phase: 'chapter', flags: ['b_kanopi_nota', 'kirana_saksi'], visited: [5304], trail: [[5304, 0, 0, 20, 30, 60, 50, 60, 0, 1, 0, 0, 0]] });
S.migrate(stillOpen, byId);
S.prepareResume(stillOpen, byId, 'defd75fefa91', D.build);
assert.equal(stillOpen.chapter, 5352, 'Rumah Aman tertutup bagi pemain yang melindungi Kirana');

// Simpanan yang sudah MELEWATI Rumah Aman: keputusannya tetap tercatat, tetapi awalan
// penandanya tidak mengizinkan masuk lagi, jadi Ulangi harus menolaknya.
const passed = laterFixture({
  build: 'defd75fefa91',
  chapter: 5305,
  flags: ['awal', 'rumah_aman_selamat'],
  visited: [5304, 5352, 5305],
  trail: [
    [5304, 0, 2, 20, 30, 60, 50, 60, 1, 1, 0, 0, 0],
    [5352, 0, 0, 21, 40, 60, 50, 60, 1, 2, 1, 0, 0]
  ]
});
S.migrate(passed, byId);
S.prepareResume(passed, byId, 'defd75fefa91', D.build);
const enters = (s, n) => S.canEnter(s.trail[n][0], s.flags.slice(0, s.trail[n][8]));
assert.equal(passed.chapter, 5305);
assert.equal(passed.trail.length, 2, 'riwayat Rumah Aman hilang');
assert.equal(enters(passed, 0), true, 'penolakan Kirana tidak bisa diulang');
assert.equal(enters(passed, 1), false, 'Ulangi masih membuka Rumah Aman setelah Kirana ditolak');
// Penanda yang baru didapat sesudahnya tidak membuka bab itu; yang dilihat hanya awalannya.
assert.equal(enters({ flags: ['awal', 'kirana_saksi'], trail: [[5352, 0, 0, 0, 0, 0, 0, 0, 1]] }, 0), false);
assert.equal(enters({ flags: ['awal', 'kirana_saksi'], trail: [[5352, 0, 0, 0, 0, 0, 0, 0, 2]] }, 0), true, 'Rumah Aman tidak bisa diulang oleh pemain yang melindungi Kirana');

// Kalimat yang ditulis ulang: setiap ID tujuan harus ada, dan ID asalnya tidak boleh hidup lagi.
const liveIds = new Set(D.chapters.flatMap((c) => c.choices.flatMap((q) => [q.qid, ...q.options.map((o) => o.oid)])));
for (const [from, to] of Object.entries(S.renamed)) {
  assert.ok(liveIds.has(to), `ID pengganti ${from} -> ${to} tidak ada di naskah`);
  assert.ok(!liveIds.has(from), `ID lama ${from} masih dipakai di naskah`);
}

// Simpanan sebelum 13.0.0: Integritas dan Kepemimpinan dihitung ulang menjadi Satya dan Wicaksana dari jejaknya.
{
  const pick = (id, d, test) => byId[id].choices[d].options.findIndex(test);
  const a = pick(1104, 0, (o) => o.wicaksana);
  const old = resumeFixture({
    chapter: 1104, integrity: 88, leadership: 12, threat: 33, visited: [1104], flags: [],
    trail: [[1104, 0, a, 0, 0, 60, 50, 10, 0, 1, 0, 0, 0]]
  });
  delete old.satya; delete old.wicaksana;
  S.migrate(old, byId);
  const move = ctx.window.VN_RULES.move;
  assert.equal(old.satya, Math.max(40, move(60, byId[1104].choices[0].options[a].satya || 0)), 'Satya tidak dihitung ulang dari jejak');
  assert.equal(old.wicaksana, move(50, byId[1104].choices[0].options[a].wicaksana), 'Wicaksana tidak dihitung ulang dari jejak');
  assert.equal(old.threat, 33, 'Ancaman ikut berubah');
  assert.ok(!('integrity' in old) && !('leadership' in old), 'nama indikator lama masih tersimpan');
  const again = [old.satya, old.wicaksana, JSON.stringify(old.trail)];
  S.migrate(old, byId);
  assert.deepEqual([old.satya, old.wicaksana, JSON.stringify(old.trail)], again, 'indikator dihitung ulang dua kali');
}

// Simpanan versi 31 Desember 2026 yang sudah melewati 1100: keempat jawaban pagi pelantikan harus
// terbaca sebagai jawaban pagi keberangkatan, dengan penanda yang sama, dan bab aktifnya tidak diulang.
[['daea5cf102', 'sumpah_w'], ['d405f50f24', 'sumpah_lapor'], ['3f5510d5c3', 'sumpah_akui'], ['243a8048ca', 'sumpah_diam']].forEach(([oid, flag], i) => {
  const s = resumeFixture({
    build: '1ac498cb0ab7', chapter: 1101, phase: 'chapter', outcome: null, flags: [flag], visited: [1100, 1101],
    trail: [[1100, 1, i, 0, 0, 60, 50, 10, 0, 1, 0, 0, 0, 'fbbf69e5a7', oid]],
    chapterFp: 'sidik-lama', chapterLogic: byId[1101].logic
  });
  S.migrate(s, byId);
  const hit = S.resolve(s.trail[0], byId);
  assert.ok(hit, `jawaban ${oid} hilang dari Riwayat`);
  assert.ok(hit.opt.flags.includes(flag), `jawaban ${oid} terbaca sebagai pilihan lain`);
  assert.equal(S.prepareResume(s, byId), false, 'bab sesudah prolog malah diulang');
  assert.equal(s.chapter, 1101);
});

// Pemain yang berhenti di layar akibat 4401 tetap di sana.
const suspended = resumeFixture({
  build: '1ac498cb0ab7', chapter: 4401, flags: ['taat_pemeriksaan'], visited: [4401],
  trail: [[4401, 0, 0, 0, 0, 60, 50, 10, 0, 1, 0, 0, 0, byId[4401].choices[0].qid, '97f14bc7cc']],
  chapterFp: 'sidik-lama', chapterLogic: 'sidik-format-lama'
});
S.migrate(suspended, byId);
assert.equal(S.prepareResume(suspended, byId), false, 'bab 4401 diulang padahal akibat pilihannya sama');
assert.equal(suspended.phase, 'outcome');
assert.equal(byId[4401].choices[0].options[suspended.outcome].oid, S.renamed['97f14bc7cc']);

// ---------------------------------------------------------------------------
// Uji menyeluruh 1: simpan di setiap baris yang terlihat, lalu Lanjutkan.
// Posisi, jawaban, dan nilai harus persis sama. Baris bersyarat membuat posisi pemain
// berbeda dari urutan di naskah, jadi tiap segmen diuji dengan beberapa kombinasi penanda.
// ---------------------------------------------------------------------------
// Cabang tertutup hanya bisa ditempati pemain yang membawa penandanya.
const CLOSED_FLAGS = (ch) => S.canEnter(ch.id, []) ? [] : ['kirana_saksi'];
const condFlags = (cond) => cond ? [...(cond.all || []), ...(cond.none || []), ...(cond.any || []).flat(), ...(cond.count || []).flatMap((c) => c.flags)] : [];
// Jejak dan penanda sesudah menjawab `upto` keputusan, ditulis seperti js/vn.js menulisnya.
function answered(ch, upto, last, base, ids = true) {
  const flags = base.slice();
  const trail = Array.from({ length: upto }, (_, d) => {
    const o = d === upto - 1 && last != null ? last : 0;
    const row = [ch.id, d, o, 0, 0, 60, 50, 10, flags.length, 1, 0, 0, 0];
    (ch.choices[d].options[o].flags || []).forEach((f) => { if (!flags.includes(f)) flags.push(f); });
    return ids ? [...row, ch.choices[d].qid, ch.choices[d].options[o].oid] : row;
  });
  return { trail, flags };
}
function segmentsOf(ch) {
  const n = ch.choices.length;
  const out = [{ seg: 'open', decision: 0, outcome: null, done: 0, beats: ch.beats }];
  ch.choices.forEach((q, d) => {
    if (d) out.push({ seg: 'lead', decision: d, outcome: null, done: d, beats: q.lead });
    q.options.forEach((o, i) => out.push({ seg: 'react', decision: d, outcome: i, done: d + 1, beats: o.react }));
  });
  if (n) out.push({ seg: 'tail', decision: n - 1, outcome: 0, done: n, beats: ch.tail });
  return out.filter((x) => x.beats && x.beats.length);
}
const resumed = { rows: 0, hidden: 0, chapters: new Set() };
for (const ch of D.chapters) {
  for (const part of segmentsOf(ch)) {
    const names = [...new Set(part.beats.flatMap((b) => condFlags(b.if)))];
    // Tanpa penanda, semua penanda, satu per satu, semua kecuali satu, dan berselang-seling.
    const combos = names.length ? [[], names, ...names.map((f) => [f]), ...names.map((f) => names.filter((g) => g !== f)), names.filter((_, i) => i % 2)] : [[]];
    const stats = part.beats.some((b) => b.if && (b.if.min || b.if.max)) ? [5, 45, 95] : [60];
    for (const flags of combos) for (const stat of stats) {
      const live = Object.assign(resumeFixture(), {
        build: D.build, chapter: ch.id, phase: 'dialogue', seg: part.seg, decision: part.decision, outcome: part.outcome,
        satya: stat, wicaksana: stat, threat: stat, visited: [ch.id], visitStart: 0, layout: S.layout,
        chapterFp: ch.fp, chapterLogic: ch.logic
      });
      // Akibat jawaban sudah terpasang sebelum baris berikutnya tampil.
      Object.assign(live, answered(ch, part.done, part.outcome, CLOSED_FLAGS(ch).concat(flags)));
      const beats = S.beats(ch, live, part.seg);
      beats.forEach((beat, at) => {
        const saved = JSON.parse(JSON.stringify(Object.assign({}, live, { beat: at, beatId: beat.bid })));
        const before = JSON.stringify([saved.chapter, saved.phase, saved.seg, saved.decision, saved.outcome, saved.beat, saved.beatId, saved.score, saved.flags, saved.trail]);
        S.migrate(saved, byId);
        const redone = S.prepareResume(saved, byId, D.build, D.build);
        const after = JSON.stringify([saved.chapter, saved.phase, saved.seg, saved.decision, saved.outcome, saved.beat, saved.beatId, saved.score, saved.flags, saved.trail]);
        const where = `bab ${ch.id} ${part.seg} keputusan ${part.decision} baris ${at} penanda [${flags}]`;
        assert.equal(redone, false, `${where}: Lanjutkan mengulang bab yang tidak berubah`);
        assert.equal(after, before, `${where}: posisi berubah sesudah Lanjutkan`);
        assert.equal(S.beats(ch, saved, saved.seg)[saved.beat].text, beat.text, `${where}: Lanjutkan membuka baris lain`);
        resumed.rows += 1;
        if (part.beats.indexOf(beat) !== at) { resumed.hidden += 1; resumed.chapters.add(ch.id); }
      });
    }
  }
}
assert.ok(resumed.hidden > 1000, 'uji posisi tidak lagi menyentuh baris sesudah baris bersyarat');

// ---------------------------------------------------------------------------
// Uji menyeluruh 2: simpanan tanpa sidik bab, berhenti di layar hasil tiap pilihan.
// Bab yang susunan dan akibatnya sama tetap di sana walau kalimatnya disunting; daftar di
// bawah adalah bab yang memang harus diulang.
// ---------------------------------------------------------------------------
// Sama untuk semua build: bab yang baru ada sesudahnya, dan bab lama yang keputusannya ditambah.
const ADDED = [1004, 1206, 1306, 1601, 1602, 1603, 1604, 1605, 1606, 1607, 1608, 1651, 2106, 2407, 2506, 2507, 2508, 2601, 2602, 2603, 2604, 2605, 3207, 3406, 3506, 3701, 3702, 3703, 3704, 3705, 3706, 4305, 4501, 4502, 4503, 4504, 4505, 4506, 5406, 6306, 6501, 6502, 6503, 6504, 6505, 6506, 6507, 7307, 7407,
  1207, 1407, 2308, 2509, 3608, 4306, 5407,
  1307, 5106, 6307,
  2510,
  7205, 7354, 7408, 7409];
const GREW = [1251, 1405, 2104, 2502, 3204, 3404, 4303, 5303, 5403, 6103, 6204, 6402, 7305,
  7101, 7102, 7104, 7105, 7202, 7204, 7306, 7351, 7352, 7451];
const REDO = {
  '7c9ad488d06a': [1100, 1001, 1002, 1003, 2103, 2401, 2404, 2452, 3151, 3251, 3402, 3452, 3502, 4251, 5201, 5202, 5302, 5304, 5402, 6205, 6403, 7201, 7203, ...ADDED, ...GREW],
  e839333e4241: [1100, 1001, 1002, 1003, 2103, 3502, 5201, 5202, 5302, 5304, 6403, ...ADDED, ...GREW],
  defd75fefa91: [1100, 1001, 1002, 1003, 2103, 3502, 5201, 5202, 5302, 5304, ...ADDED, ...GREW],
  '1ac498cb0ab7': [1100, 1001, 1002, 1003, ...ADDED, ...GREW],
  babf1c44c7a6: [...ADDED, ...GREW]
};
let kept = 0;
for (const [build, redo] of Object.entries(REDO)) {
  assert.deepEqual([...D.chapters].filter((c) => S.chapterChanged(build, c)).map((c) => c.id).sort(), redo.slice().sort(), `daftar bab yang diulang dari build ${build} berubah`);
  for (const ch of D.chapters.filter((c) => !redo.includes(c.id))) {
    ch.choices.forEach((q, d) => q.options.forEach((opt, i) => {
      const s = resumeFixture({
        build, chapter: ch.id, phase: 'outcome', decision: d, outcome: i, visited: [ch.id], ...answered(ch, d + 1, i, CLOSED_FLAGS(ch), false),
        chapterFp: undefined, chapterLogic: undefined
      });
      S.migrate(s, byId);
      const where = `build ${build} bab ${ch.id} keputusan ${d} opsi ${i}`;
      assert.equal(S.prepareResume(s, byId, build, D.build), false, `${where}: jawaban bab aktif dibuang`);
      assert.deepEqual([s.chapter, s.phase, s.decision, s.outcome, s.score, s.trail.length], [ch.id, 'outcome', d, i, 10, d + 1], `${where}: layar hasil berubah`);
      assert.equal(s.trail[d][14], opt.oid, `${where}: jawaban terbaca sebagai opsi lain`);
      kept += 1;
    }));
  }
}

console.log(`Lanjutkan: ${resumed.rows} posisi baris diuji (${resumed.hidden} sesudah baris bersyarat, ${resumed.chapters.size} bab) · ${kept} layar hasil simpanan lama bertahan.`);
console.log('OK: migrasi simpanan 12.9.1, ID keputusan stabil, dan resume tidak menghitung ganda.');
