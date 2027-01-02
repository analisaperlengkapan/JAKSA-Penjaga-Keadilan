// Memastikan setiap bab, tokoh, dan bukti punya gambar, dan tidak ada gambar yang tak terpakai.
// Pakai: node scripts/check-media.mjs [--peta]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const box = { window: {} };
vm.createContext(box);
for (const f of ['js/vn-data.js', 'js/vn-media.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), box);
const D = box.window.VN_DATA;
const M = box.window.VN_MEDIA;
const problems = [];
const used = new Set(['img/latar/judul.webp', 'img/latar/akhir-terang.webp', 'img/latar/akhir-kelam.webp']);
const use = (url, why) => { used.add(url); const gap = `tidak ada: ${url} (${why})`; if (!fs.existsSync(path.join(ROOT, url)) && !problems.includes(gap)) problems.push(gap); };

const beatsOf = (c) => [...c.beats, ...c.choices.flatMap((q) => [...(q.lead || []), ...q.options.flatMap((o) => o.react || [])]), ...(c.tail || [])];

for (const c of D.chapters) {
  const key = M.scene(c.bg, c.place, c.time);
  if (process.argv.includes('--peta')) console.log(`${key.padEnd(18)} ${c.bg.padEnd(10)} ${c.id} ${c.place} · ${c.time}`);
  if (!M.places.some((p) => p[0].test(c.place))) problems.push(`bab ${c.id}: tempat "${c.place}" hanya memakai latar cadangan`);
  use(M.sceneUrl(key), `bab ${c.id}`);
  // Perpindahan tempat di tengah bab: @place di antara dialog, sebelum keputusan, atau di epilog.
  for (const b of [...beatsOf(c), ...c.choices]) {
    if (!b.place && !b.time) continue;
    const place = b.place || c.place;
    if (!M.places.some((p) => p[0].test(place))) problems.push(`bab ${c.id}: tempat "${place}" hanya memakai latar cadangan`);
    use(M.sceneUrl(M.scene(c.bg, place, b.time || c.time)), `bab ${c.id}`);
  }
}
M.sagaCover.filter(Boolean).forEach((k) => use(M.sceneUrl(k), 'sampul saga'));
// Potret mengikuti jabatan dan pakaian di setiap bab; kepala kecil dipakai daftar tokoh dan Pohon Perkara.
for (const c of D.chapters) {
  for (const k of new Set(['you', ...beatsOf(c).flatMap((b) => [b.who, b.show]).filter((w) => D.cast[w])])) use(M.faceUrl(M.face(k, c)), `tokoh ${k} di bab ${c.id}`);
  for (const b of beatsOf(c)) for (const k of ['you', b.who, b.show]) if (b.place && (k === 'you' || D.cast[k])) use(M.faceUrl(M.face(k, c, null, b.place)), `tokoh ${k} di bab ${c.id}, ${b.place}`);
  if (c.debate) for (const k of ['you', c.debate.foe]) for (const q of c.choices.filter((x) => x.debate)) use(M.faceUrl(M.face(k, c, null, q.place)), `pengukur debat bab ${c.id}`);
  // Kutipan di atas pilihan debat memakai kepala kecil tokoh yang terakhir bicara, kecuali kamu dan lawannya.
  if (c.debate) for (const b of beatsOf(c)) if (D.cast[b.who] && b.who !== 'you' && b.who !== c.debate.foe) for (const at of ['', ...beatsOf(c).map((x) => x.place).filter(Boolean)]) use(M.thumbUrl(M.face(b.who, c, null, at)), `kutipan debat bab ${c.id}`);
  if (M.face('you', c) === 'you' && !/· Yuana Wira Jaksa ·/.test(c.echelon)) problems.push(`bab ${c.id}: jabatan "${c.echelon}" belum punya potret`);
}
for (const [where, b] of [...D.endings.flatMap((e) => e.epilogue.map((x) => [`akhir ${e.id}`, x])), ...D.callbacks.map((x) => ['epilog bersama', x])]) {
  if (b.wear) use(M.faceUrl(b.wear), where);
  if (!b.place) continue;
  if (!M.places.some((p) => p[0].test(b.place))) problems.push(`${where}: tempat "${b.place}" hanya memakai latar cadangan`);
  use(M.sceneUrl(M.scene('', b.place, b.time)), where);
}
// Tokoh di epilog memakai potret menurut bab terakhir sebelum akhir itu, atau pakaian khusus akhir itu.
for (const e of D.endings) {
  const from = D.chapters.filter((c) => c.choices.some((q) => q.options.some((o) => o.end === e.id)));
  const last = D.chapters.filter((c) => !c.branch && (!e.saga || c.saga === e.saga)).pop();
  for (const c of from.length ? from : [last]) for (const b of e.epilogue) for (const k of [b.who, b.show]) if (D.cast[k]) use(M.faceUrl(M.face(k, c, e.id)), `akhir ${e.id}`);
}
// Tanda pangkat dan tanda jabatan pada potret harus cocok dengan jabatan yang tertulis di bab yang sama.
const POST = {
  endah: /^Kepala Kejaksaan Negeri/, 'endah-wakajati': /^Wakil Kepala Kejaksaan Tinggi/, 'endah-2': /^(Mantan )?Kepala Kejaksaan Tinggi/,
  'dimas-capeg': /^Calon Jaksa/, 'dimas-calon': /^Calon Jaksa/, dimas: /^Jaksa Fungsional/, 'dimas-2': /^Jaksa Fungsional/, 'dimas-3': /^Jaksa Fungsional/,
  'dimas-gb': /^Jaksa ·/, 'dimas-4': /^Kepala Subdirektorat/, 'dimas-5': /^Mantan/,
  maya: /^Kepala Seksi/, 'maya-kasubdit': /^(Kepala Subdirektorat|Pelaksana Tugas Direktur)/, 'maya-2': /^Direktur/, 'maya-3': /^Direktur/,
  sari: /^Pengelola Barang Bukti/, 'sari-2': /^Bidang Pemulihan Aset/, reza: /^Kepala Seksi/, 'reza-2': /^Mantan/,
  rusdi: /^Kepala Kejaksaan Negeri/, 'rusdi-2': /^Jaksa Fungsional/, ningsih: /^Kepala Seksi/, 'ningsih-2': /^Kepala Kejaksaan Negeri/,
  fadli: /^Kepala Seksi/, 'fadli-2': /^Jaksa ·/, andi: /^Jaksa Fungsional/, rosmini: /^Kepala Subbagian Pembinaan/, gunadi: /^Kepala Kejaksaan Tinggi/, meilani: /^Asisten/, 'meilani-2': /^Kepala Pusat/, 'meilani-3': /^Jaksa Agung Muda/, irvan: /^Kepala Seksi/, 'irvan-2': /^Kepala Seksi/, hapsoro: /^Jaksa Agung Muda/, yusran: /^Asisten/,
  hasan: /^Jaksa Agung Muda/, johan: /^Wakil Jaksa Agung/, 'johan-tahanan': /^Mantan/, arief: /^Jaksa Agung Republik/, 'arief-sipil': /^Mantan/
};
const order = D.chapters.map((c) => c.id);
const roles = (k, id) => {
  let out = [D.cast[k].role];
  for (const t of D.titles[k] || []) {
    if (typeof t.from !== 'number' || order.indexOf(t.from) > order.indexOf(id)) continue;
    out = t.when || t.if || t.cond ? [...out, t.role] : [t.role];
  }
  return out;
};
for (const c of D.chapters) {
  for (const k of new Set(beatsOf(c).flatMap((b) => [b.who, b.show]).filter((w) => D.cast[w]))) {
    const file = M.face(k, c);
    if (POST[file] && !roles(k, c.id).some((r) => POST[file].test(r))) problems.push(`bab ${c.id}: potret ${file} tidak cocok dengan jabatan "${roles(k, c.id).join(' / ')}"`);
  }
}
use(M.faceUrl('you'), 'layar judul');
for (const k of Object.keys(D.cast)) for (const f of M.ages[k] ? M.ages[k].map((a) => a[1]) : [k]) { use(M.faceUrl(f), `tokoh ${k}`); use(M.thumbUrl(f), `tokoh ${k}`); }
for (const [node, k] of Object.entries(M.nodeFace)) {
  if (!D.nodes.some((n) => n.id === node)) problems.push(`simpul "${node}" tidak ada di naskah`);
  if (!D.cast[k]) problems.push(`simpul "${node}" memakai tokoh "${k}" yang tidak ada`);
}
for (const c of D.chapters) for (const q of c.choices) for (const x of q.pick ? q.pick.items : []) use(M.clueUrl(x.img), `kartu "${x.name}" di bab ${c.id}`);
for (const id of Object.keys(D.clues)) { if (!M.clue(id)) problems.push(`bukti ${id} belum punya foto`); else use(M.clueUrl(M.clue(id)), id); }
const owner = {};
for (const id of Object.keys(D.clues)) { const f = M.clue(id); if (owner[f]) problems.push(`bukti ${id} berbagi foto "${f}" dengan ${owner[f]}`); owner[f] = id; }

// Tekstur yang dipanggil langsung dari lembar gaya.
for (const m of fs.readFileSync(path.join(ROOT, 'vn.css'), 'utf8').matchAll(/url\("(img\/[^"]+)"\)/g)) use(m[1], 'vn.css');

let bytes = 0;
let files = 0;
const walk = (dir) => fs.existsSync(dir) && fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
  const p = path.join(dir, e.name);
  if (e.isDirectory()) return walk(p);
  files += 1;
  bytes += fs.statSync(p).size;
  const rel = path.relative(ROOT, p).split(path.sep).join('/');
  if (!used.has(rel)) problems.push(`tak terpakai: ${rel}`);
});
walk(path.join(ROOT, 'img'));
console.log(`Gambar: ${files} berkas, ${(bytes / 1048576).toFixed(1)} MB, dipakai ${used.size}`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('OK: semua bab, tokoh, dan bukti punya gambar.');
