#!/usr/bin/env node
/*
 * Pemeriksa migrasi simpanan JAKSA.
 *
 * Simpanan 12.9.1 menyimpan indeks keputusan, bukan ID. Enam bab mendapat
 * keputusan baru di depan keputusan lamanya, jadi indeks lama harus digeser
 * sebelum riwayat dan tombol Ulangi membacanya. Pemeriksaan ini memakai satu
 * simpanan 12.9.1 yang sudah melewati Hasil Darah.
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

console.log('OK: migrasi simpanan 12.9.1 dan ID keputusan stabil.');
