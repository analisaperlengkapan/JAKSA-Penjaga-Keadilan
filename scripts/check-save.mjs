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
for (const file of ['js/vn-data.js', 'js/vn-save.js']) {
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

// Simpanan cabang sebelumnya (e839) berhenti di hasil penolakan tahanan rumah.
// Sidik global berubah karena dialog baru, tetapi bab aktif masih cocok.
const oldResume = {
  v: 3,
  build: 'e839333e4241',
  chapter: 6403,
  phase: 'outcome',
  decision: 0,
  outcome: 0,
  score: 10,
  maxScore: 10,
  integrity: 62,
  leadership: 51,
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
  hints: {}
};
S.migrate(oldResume, byId);
assert.equal(S.prepareResume(oldResume, byId), false, 'bab yang tidak berubah malah diulang');
assert.equal(oldResume.phase, 'outcome', 'kursor hasil keputusan hilang');
assert.equal(oldResume.decision, 0);
assert.equal(oldResume.score, 10, 'poin simpanan berubah');
assert.equal(oldResume.maxScore, 10);
assert.deepEqual(oldResume.flags, ['barter_ditolak']);
assert.equal(oldResume.trail.length, 1);
assert.equal(oldResume.chapterFp, byId[6403].fp, 'sidik bab tidak dicatat');

// Simpanan yang terlanjur dimulai ulang oleh build lama: kursor di awal bab,
// tetapi jejak dan poin keputusan lama masih ada. Replay harus mulai bersih.
const buggyResume = {
  ...oldResume,
  phase: 'chapter',
  decision: 0,
  outcome: 0,
  chapterFp: '',
  log: Array.from({ length: 8 }, (_, i) => ({ k: 'beat', w: 'narrator', t: `log ${i}` })),
  logTotal: 8,
  flags: ['barter_ditolak', 'kael_tahanan_rumah'],
  notes: [6403],
  seenCast: ['maya', 'kael', 'bagas'],
  trail: [[6403, 0, 0, 0, 0, 60, 50, 10, 0, 1, 0, 2, 5]]
};
assert.equal(S.prepareResume(buggyResume, byId), true, 'jejak lama tidak dibuang');
assert.equal(buggyResume.phase, 'chapter');
assert.equal(buggyResume.decision, 0);
assert.equal(buggyResume.outcome, null);
assert.equal(buggyResume.score, 0, 'poin sebelum keputusan tidak dipulihkan');
assert.equal(buggyResume.maxScore, 0);
assert.equal(buggyResume.integrity, 60);
assert.equal(buggyResume.leadership, 50);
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
const changedChapter = {
  v: 3,
  build: 'bangunan-berubah',
  chapter: 6403,
  phase: 'outcome',
  decision: 1,
  outcome: 0,
  score: 20,
  maxScore: 20,
  integrity: 59,
  leadership: 51,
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
  puzzles: { '6403:0': 1, '5302:0': 1 },
  hints: {}
};
assert.equal(S.prepareResume(changedChapter, byId), true, 'bab berubah tidak dimulai ulang');
assert.equal(changedChapter.phase, 'chapter');
assert.equal(changedChapter.decision, 0);
assert.equal(changedChapter.outcome, null);
assert.equal(changedChapter.score, 0);
assert.equal(changedChapter.maxScore, 0);
assert.equal(changedChapter.integrity, 60);
assert.equal(changedChapter.leadership, 50);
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
assert.equal(changedChapter.chapterFp, byId[6403].fp);

console.log('OK: migrasi simpanan 12.9.1, ID keputusan stabil, dan resume tidak menghitung ganda.');
