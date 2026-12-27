// Menyiapkan PWA: menandai berkas JS/CSS di halaman dengan sidik isinya (?v=...) dan menulis daftar berkas di sw.js.
// Pakai: node scripts/build-pwa.mjs            menulis perubahan
//        node scripts/build-pwa.mjs --periksa  hanya memeriksa (dipakai CI)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PERIKSA = process.argv.includes('--periksa');
const baca = (f) => fs.readFileSync(path.join(ROOT, f));
const sidik = (isi) => crypto.createHash('sha256').update(isi).digest('hex').slice(0, 8);
const daftar = (dir) => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })
  .flatMap((d) => (d.isDirectory() ? daftar(`${dir}/${d.name}`) : [`${dir}/${d.name}`])).sort();
const basi = [];
const tulis = (f, isi) => {
  if (baca(f).toString('utf8') === isi) return;
  if (PERIKSA) basi.push(f); else fs.writeFileSync(path.join(ROOT, f), isi);
};

// 1. Tanda versi di halaman mengikuti isi berkas, jadi peramban tidak pernah memakai JS atau CSS lama.
const HALAMAN = ['index.html', 'classic.html', 'download.html'];
const inti = new Map();
for (const h of HALAMAN) {
  const isi = baca(h).toString('utf8').replace(/((?:src|href)=")((?:js\/)?[\w-]+\.(?:js|css))(?:\?v=[\w-]+)?"/g, (_, awal, f) => {
    const url = `${f}?v=${sidik(baca(f))}`;
    inti.set(url, sidik(baca(f)));
    return `${awal}${url}"`;
  });
  tulis(h, isi);
  inti.set(h, sidik(isi));
}
for (const f of [...daftar('fonts').filter((f) => f.endsWith('.woff2')), 'ikon/ikon-192.png']) inti.set(f, sidik(baca(f)));

// 2. Daftar berkas untuk service worker. Setiap gambar punya sidik sendiri: hanya yang berubah diunduh ulang.
const gambar = daftar('img').filter((f) => /\.(webp|png|jpe?g|svg)$/.test(f));
const petaGambar = Object.fromEntries(gambar.map((f) => [f, sidik(baca(f))]));
const intiUrut = [...inti].sort(([a], [b]) => (a < b ? -1 : 1));
const versi = sidik(JSON.stringify([intiUrut, petaGambar]));
const blok = `/* BERKAS:mulai */
const VERSI = '${versi}';
const INTI = ${JSON.stringify(intiUrut.map(([u]) => u), null, 1)};
const GAMBAR = ${JSON.stringify(petaGambar, null, 1)};
/* BERKAS:akhir */`;
const sw = baca('sw.js').toString('utf8');
if (!/\/\* BERKAS:mulai \*\/[\s\S]*\/\* BERKAS:akhir \*\//.test(sw)) throw new Error('sw.js: tanda BERKAS tidak ditemukan');
tulis('sw.js', sw.replace(/\/\* BERKAS:mulai \*\/[\s\S]*\/\* BERKAS:akhir \*\//, () => blok));

// 3. Manifest: semua ikon dan tangkapan layar harus ada dengan ukuran yang benar.
const m = JSON.parse(baca('manifest.webmanifest'));
const salah = [];
const ukuran = (b) => {
  if (b.readUInt32BE(0) === 0x89504e47) return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`;
  for (let i = 2; i < b.length;) {
    const t = b[i + 1];
    if (t >= 0xc0 && t <= 0xc3) return `${b.readUInt16BE(i + 7)}x${b.readUInt16BE(i + 5)}`;
    i += 2 + b.readUInt16BE(i + 2);
  }
  return '?';
};
for (const g of [...m.icons, ...m.screenshots, ...m.shortcuts.flatMap((s) => s.icons)]) {
  if (!fs.existsSync(path.join(ROOT, g.src))) salah.push(`manifest: ${g.src} tidak ada`);
  else if (ukuran(baca(g.src)) !== g.sizes) salah.push(`manifest: ${g.src} berukuran ${ukuran(baca(g.src))}, tertulis ${g.sizes}`);
}
for (const u of [m.start_url, ...m.shortcuts.map((s) => s.url)]) if (!fs.existsSync(path.join(ROOT, u))) salah.push(`manifest: ${u} tidak ada`);

if (basi.length) salah.push(`belum diperbarui: ${basi.join(', ')} (jalankan: npm run build:pwa)`);
if (salah.length) { console.error(salah.join('\n')); process.exit(1); }
const mb = (l) => (l.reduce((n, f) => n + baca(f.split('?')[0]).length, 0) / 1e6).toFixed(1);
console.log(`OK: versi ${versi}, ${inti.size} berkas inti (${mb([...inti.keys()])} MB), ${gambar.length} gambar (${mb(gambar)} MB).`);
