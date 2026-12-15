# Catatan Teknis

## Arsitektur web

Aplikasi web adalah situs statis tanpa proses build:

- `index.html` memuat `vn.css`, `js/audio.js`, `js/vn-data.js`, dan `js/vn.js`.
- `classic.html` memuat `styles.css`, `unslop.css`, `js/color_arcs.js`,
  `js/data.js`, dan `js/game.js`.
- `vn.html` hanya mengalihkan ke `index.html`.
- `download.html` adalah halaman unduhan mandiri dengan CSS inline.

Tidak ada framework, bundler, CDN, atau font eksternal. Semua aset dimuat dari
repositori yang sama.

## Mesin visual novel

`js/vn.js` menangani:

- render bab, dialog, pilihan, epilog, dan layar akhir;
- penilaian poin, integritas, dan kepemimpinan;
- glosarium, catatan berkas, riwayat dialog, dan referensi;
- audio, auto-play, typewriter, dan navigasi keyboard;
- penyimpanan lokal serta alur jeda/keluar.

`js/vn-data.js` berisi data cerita:

```js
{
  id, title, act, place, time, bg, focus, caseNote,
  beats: [{ who, text }],
  choices: [{
    prompt,
    options: [{ label, points, integrity, leadership, next, flags }]
  }],
  next
}
```

Cabang memakai properti `branch` dan `after`. Epilog berada di
`VN_DATA.epilogue`, sedangkan daftar akhir dan peringkat berada di
`VN_DATA.end`.

## Skema save

Kunci penyimpanan: `jaksa.vn.v2` di `localStorage`.

```json
{
  "chapter": 5,
  "score": 120,
  "integrity": 65,
  "leadership": 55,
  "notes": [1, 2],
  "flags": ["contoh_flag"],
  "visitedMain": [1, 2, 3, 4, 5],
  "seenCast": ["nadia", "dimas"],
  "optionOrders": {},
  "phase": "dialogue",
  "beat": 2,
  "decision": 0,
  "epi": 0
}
```

Nilai `phase` yang dipakai: `title`, `dialogue`, `choice`, `outcome`,
`chapter`, `epilogue`, dan `ending`.

Penyimpanan dipanggil saat:

- render dialog, pilihan, outcome, bab baru, dan beat epilog;
- pengguna menekan tombol simpan/jeda;
- dokumen menjadi `hidden` atau memicu `pagehide`.

Save lama tetap kompatibel karena field yang hilang diisi nilai default saat
`loadSave()`.

## Alur jeda dan keluar

1. Tombol **Simpan & Keluar** atau **Keluar** memanggil `openPause()`.
2. `openPause()` menyimpan progres, menghentikan timer auto-play, dan membuka
   dialog.
3. **Simpan & Keluar ke Judul** menyimpan, menutup dialog, mematikan auto-play,
   dan kembali ke layar judul.
4. **Lanjut Baca** menutup dialog dan melanjutkan auto-play bila sebelumnya
   aktif.

## Android

`android/` adalah proyek WebView sederhana:

- `MainActivity` memuat `https://appassets.androidplatform.net/assets/www/index.html`.
- `shouldInterceptRequest()` membaca berkas dari folder `assets/www`.
- `android/app/build.gradle` memiliki task `syncWebAssets` yang menyalin
  `index.html`, `classic.html`, `vn.html`, `*.css`, dan `js/**` dari root
  repositori ke `app/build/generated/webAssets/www` sebelum packaging.
- Karena itu, tidak ada salinan aset web yang perlu di-commit di dalam
  `android/app/src/main/assets/`.

Build rilis memakai debug keystore bila `android/keystore.properties` tidak
ada. Untuk keystore sendiri, salin `android/keystore.properties.example`.

## Menambah atau mengubah cerita

1. Edit `js/vn-data.js`.
2. Jaga urutan `id` dan properti `next` agar cabang tetap valid.
3. Perbarui statistik di `index.html`, `download.html`, dan `README.md` bila
   jumlah bab/cabang/akhir berubah.
4. Jalankan `node --check js/vn-data.js` dan uji alur di browser.
5. Build ulang APK agar aset baru masuk ke paket.

## Checklist pengujian

- Buka `index.html` lewat HTTP, bukan `file://`.
- Mulai bab baru, maju beberapa dialog, pilih opsi, lalu muat ulang halaman.
- Pastikan tombol **Lanjutkan Bab** muncul dan melanjutkan posisi terakhir.
- Buka dialog jeda, pilih **Lanjut Baca**, lalu pastikan cerita tetap berjalan.
- Pilih **Simpan & Keluar ke Judul**, lalu lanjutkan kembali.
- Uji epilog dan layar akhir.
- Uji mode klasik di `classic.html`.
- Uji ukuran layar 390×844 dan desktop.
