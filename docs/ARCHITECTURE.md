# Catatan Teknis

## Arsitektur web

Aplikasi web adalah situs statis tanpa proses build:

- `index.html` memuat `vn.css`, `profile.css`, `js/audio.js`, `js/profile.js`,
  `js/vn-data.js`, dan `js/vn.js`.
- `classic.html` memuat `styles.css`, `unslop.css`, `profile.css`,
  `js/profile.js`, `js/color_arcs.js`, `js/data.js`, dan `js/game.js`.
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

## Saga II dan percabangan

Akta 16–20 (`id` bab 1000–1039) adalah lanjutan setelah bab 119. Bab 119 memiliki
pilihan ketiga untuk masuk ke `1000`, berhenti lebih cepat, atau menyerahkan
berkas. Bab baru tetap memakai skema yang sama, sehingga penyimpanan, skor, dan
epilog tidak memerlukan mesin terpisah.

Cabang baru berada pada `id` 1100–1121. Sebagian besar muncul otomatis dari
`branchEntries` berdasarkan properti `after`; dua cabang bersarang (`1120` dan
`1121`) dibuka lewat pilihan `next` eksplisit. Setiap cabang memiliki target
gabung maju ke bab utama, dan beberapa pilihan cabang berakhir lebih cepat
dengan `end` yang menunjuk ke `VN_DATA.end.endings`. Akhir saga baru berada di
awal array `endings` agar dicek sebelum akhir lama ketika flag `saga2_final`
aktif.

## Saga V dan cabang berantai

Akta 21–26 (`id` bab 2000–2047) adalah lanjutan setelah bab 1039. Bab 1039
memiliki pilihan tambahan untuk masuk ke `2000` dengan flag `saga3_enter` dan
`saga2_final`, sehingga epilog Saga II tetap tampil bersama epilog Saga V.

`VN_DATA.sagas` menyimpan lima kelompok besar dan setiap entri `VN_DATA.acts`
memiliki properti `saga`. Kartu bab menampilkan nama saga di samping akta.
Cabang Saga V berada pada `id` 2100–2123 dan disusun sebagai enam rantai:
setiap rantai punya empat cabang, dan tiap cabang bisa membuka cabang
berikutnya, bergabung ke bab utama, atau berakhir lebih cepat.

Cabang pertama dalam setiap rantai muncul otomatis lewat `after`. Cabang
berikutnya dituju lewat `next` eksplisit sehingga tidak muncul ganda di daftar
cabang otomatis. Semua target gabung bergerak maju ke bab utama setelah titik
cabang. Akhir Saga V berada di awal array `endings` dan memakai flag
`saga3_final`; beat epilog Saga V memakai `requires: "saga3_final"`.

## Saga VI dan akar sembilan

Akta 27–32 (`id` bab 3000–3047) adalah lanjutan setelah bab 2047. Bab 2047
memiliki pilihan tambahan untuk masuk ke `3000` dengan flag `saga4_enter` dan
`saga3_final`. Enam akhir lama Saga V kini memakai `end` eksplisit dan
`epilogue: true`, sehingga epilog tetap tampil sebelum layar ending dan tidak
terpotong oleh Saga VI.

`VN_DATA.sagas` menyimpan sebelas kelompok besar. Setiap entri `VN_DATA.acts`
memiliki properti `saga` dan `difficulty`; akta 27–32 memakai tingkat
**Absolut**. Kartu bab menampilkan nama saga dan tingkat kesulitan.

Cabang Saga VI berada pada `id` 3100–3123 dan disusun sebagai enam rantai
empat cabang. Cabang pertama muncul otomatis lewat `after`; cabang berikutnya
dituju lewat `next` eksplisit. Setiap cabang bisa membuka cabang lain,
bergabung ke bab utama, atau berakhir lebih cepat. Akhir Saga VI berada di awal
array `endings` dan memakai flag `saga4_final`; beat epilog Saga VI memakai
`requires: "saga4_final"`.

## Saga VII dan Perjanjian Nol

Akta 33–40 (`id` bab 4000–4063) adalah lanjutan setelah bab 3047. Bab 3047
memiliki pilihan tambahan untuk masuk ke `4000` dengan flag `saga5_enter` dan
`saga4_final`. Delapan akhir lama Saga VI kini memakai `end` eksplisit dan
`epilogue: true`, sehingga epilog tetap tampil sebelum layar ending dan tidak
terpotong oleh Saga VII.

`VN_DATA.sagas` menyimpan sebelas kelompok besar. Akta 33–36 memakai tingkat
**Puncak**, sedangkan akta 37–40 memakai **Puncak Akhir**; kartu bab tetap
menampilkan saga, tingkat, dan **Jenjang berikutnya** dari properti `promote`
pada `VN_DATA.acts`.

Cabang Saga VII berada pada `id` 4100–4131 dan disusun sebagai delapan rantai
empat cabang:

- `4100 → 4101 → 4102 → 4103 → 4008`
- `4104 → 4105 → 4106 → 4107 → 4015`
- `4108 → 4109 → 4110 → 4111 → 4023`
- `4112 → 4113 → 4114 → 4115 → 4031`
- `4116 → 4117 → 4118 → 4119 → 4039`
- `4120 → 4121 → 4122 → 4123 → 4047`
- `4124 → 4125 → 4126 → 4127 → 4055`
- `4128 → 4129 → 4130 → 4131 → 4063`

Cabang pertama muncul otomatis lewat `after`; cabang berikutnya dituju lewat
`next` eksplisit. Setiap cabang bisa membuka cabang lain, bergabung ke bab
utama, atau berakhir lebih cepat. Delapan akhir utama Saga VII berada di awal
array `endings` dan memakai flag `saga5_final`; beat epilog Saga VII memakai
`requires: "saga5_final"`. Tidak ada lagi angka `maxScore` yang disimpan di
data. Fungsi `playableScoreCeiling()` menelusuri `next`/`after`/`end` dan
memperlakukan opsi `finish` sebagai terminal, lalu menghasilkan plafon yang
benar-benar dapat dimainkan, **104.907**. `maxScore()` hanya memakai hasil
penelusuran itu; jumlah teoretis semua opsi (**135.042**) tidak dipakai.
`rankFor()` dan `endingFor()` memakai plafon tersebut agar peringkat tertinggi
tetap dapat dicapai. Rute yang menyelesaikan Meja Agung memakai skala kampanye
asli **39.032** lewat `endingScale`, sehingga epilog dan ending lama tetap
dievaluasi dengan aturan aslinya.

## Saga VIII dan Mahkota Tanpa Negara

Akta 41–50 (`id` bab 5000–5079) adalah lanjutan setelah bab 4063. Bab 4063
memiliki pilihan tambahan untuk masuk ke `5000` dengan flag `saga6_enter` dan
`saga5_final`. Delapan akhir Saga VII kini memakai `end` eksplisit dan
`epilogue: true`, sehingga epilog tetap tampil sebelum layar ending dan tidak
terpotong oleh Saga VIII.

Akta 41–43 memakai tingkat **Mahkota**, akta 44–46 **Mahkota Agung**, akta
47–48 **Perang Mahkota**, dan akta 49–50 **Peradaban**. Rantai jabatan
protagonis disusun ulang agar setiap akta menyambung dari jabatan sebelumnya:
dari **Ajun Jaksa** di Akta 1 sampai **Jaksa Agung · Penjaga Peradaban Hukum**
di Akta 50. Properti `promote` pada setiap akta menunjuk langsung ke `rank`
akta berikutnya.

Cabang Saga VIII berada pada `id` 5100–5139 dan disusun sebagai sepuluh rantai
empat cabang:

- `5100 → 5101 → 5102 → 5103 → 5008`
- `5104 → 5105 → 5106 → 5107 → 5016`
- `5108 → 5109 → 5110 → 5111 → 5024`
- `5112 → 5113 → 5114 → 5115 → 5032`
- `5116 → 5117 → 5118 → 5119 → 5040`
- `5120 → 5121 → 5122 → 5123 → 5048`
- `5124 → 5125 → 5126 → 5127 → 5056`
- `5128 → 5129 → 5130 → 5131 → 5064`
- `5132 → 5133 → 5134 → 5135 → 5072`
- `5136 → 5137 → 5138 → 5139 → 5079`

Cabang pertama muncul otomatis lewat `after`; cabang berikutnya dituju lewat
`next` eksplisit. Setiap cabang bisa membuka cabang lain, bergabung ke bab
utama, atau berakhir lebih cepat. Sepuluh akhir utama Saga VIII berada di awal
array `endings` dan memakai flag `saga6_final`; beat epilog Saga VIII memakai
`requires: "saga6_final"`.

## Saga IX dan Akar Dunia

Akta 51–60 (`id` bab 6000–6119) adalah lanjutan setelah bab 5079. Bab 5079
memiliki pilihan tambahan untuk masuk ke `6000` dengan flag `saga7_enter` dan
`saga6_final`. Sepuluh akhir Saga VIII tetap memakai `end` eksplisit dan
`epilogue: true`, sehingga epilog tetap tampil sebelum layar ending dan tidak
terpotong oleh Saga IX.

Akta 51–52 memakai tingkat **Benang Merah**, akta 53–54 **Jaringan Global**,
akta 55–56 **Konspirasi**, akta 57–58 **Perang Proksi**, dan akta 59–60
**Akar Dunia**. Rantai jabatan protagonis kini menyambung penuh: setiap
`promote` pada satu akta sama dengan `rank` akta berikutnya, dari **Ajun Jaksa**
di Akta 1 sampai **Jaksa Agung · Penjaga Dunia yang Terbuka** di Akta 60.

Setiap akta Saga IX memiliki enam cabang berlapis pada `id` 6200–6259.
Cabang pertama muncul otomatis lewat `after`; cabang berikutnya dituju lewat
`next` eksplisit. Jalur pertama dan kedua bisa saling bergabung, jalur ketiga
dan keempat bisa bertemu, lalu semuanya kembali ke alur utama atau berakhir
lebih cepat. Sepuluh pohon cabangnya:

- `6200 → 6201 → 6203 → 6205 → 6011`
- `6206 → 6207 → 6209 → 6211 → 6023`
- `6212 → 6213 → 6215 → 6217 → 6035`
- `6218 → 6219 → 6221 → 6223 → 6047`
- `6224 → 6225 → 6227 → 6229 → 6059`
- `6230 → 6231 → 6233 → 6235 → 6071`
- `6236 → 6237 → 6239 → 6241 → 6083`
- `6242 → 6243 → 6245 → 6247 → 6095`
- `6248 → 6249 → 6251 → 6253 → 6107`
- `6254 → 6255 → 6257 → 6259 → 6119`

Penggabungan silang yang tersedia antara lain `6200 → 6202 → 6203` dan
`6201 → 6202`, sehingga cabang tidak hanya bercabang ke bawah, tetapi juga
bertemu kembali dengan cabang lain. Sepuluh akhir utama Saga IX berada di awal
array `endings` dan memakai flag `saga7_final`; beat epilog Saga IX memakai
`requires: "saga7_final"`.

## Saga X dan Peradaban Terbuka

Akta 61–70 (`id` bab 7000–7119) adalah penutup setelah bab 6119. Bab 6119
memiliki pilihan tambahan untuk masuk ke `7000` dengan flag `saga8_enter` dan
`saga7_final`. Sepuluh akhir Saga IX tetap memakai `end` eksplisit dan
`epilogue: true`, sehingga epilog tetap tampil sebelum layar ending dan tidak
terpotong oleh Saga X.

Akta 61–62 memakai tingkat **Bekas Luka**, akta 63–64 **Tata Dunia**, akta
65–66 **Krisis Baru**, akta 67–68 **Darurat**, dan akta 69–70 **Konsensus**.
Rantai jabatan protagonis kini berakhir di
**Jaksa Agung · Penjaga Peradaban Terbuka**; setiap `promote` pada satu akta
sama dengan `rank` akta berikutnya, dari **Ajun Jaksa** di Akta 1 sampai
**Penjaga Peradaban Terbuka** di Akta 70.

Setiap akta Saga X memiliki delapan cabang berlapis pada `id` 7200–7279.
Cabang pertama muncul otomatis lewat `after`; cabang berikutnya dituju lewat
`next` eksplisit. Dua jalur awal bisa saling bergabung, lalu bertemu di lapis
ketiga, keempat, kelima, dan meja akhir. Sepuluh pohon cabangnya:

- `7200 → 7201 → 7203 → 7205 → 7207 → 7011`
- `7208 → 7209 → 7211 → 7213 → 7215 → 7023`
- `7216 → 7217 → 7219 → 7221 → 7223 → 7035`
- `7224 → 7225 → 7227 → 7229 → 7231 → 7047`
- `7232 → 7233 → 7235 → 7237 → 7239 → 7059`
- `7240 → 7241 → 7243 → 7245 → 7247 → 7071`
- `7248 → 7249 → 7251 → 7253 → 7255 → 7083`
- `7256 → 7257 → 7259 → 7261 → 7263 → 7095`
- `7264 → 7265 → 7267 → 7269 → 7271 → 7107`
- `7272 → 7273 → 7275 → 7277 → 7279 → 7119`

Penggabungan silang yang tersedia antara lain `7200 → 7202 → 7203`,
`7201 → 7202`, `7203 → 7204`, `7204 → 7205`, dan `7205 → 7206`.

Sepuluh akhir utama Saga X berada di awal array `endings` dan memakai flag
`saga8_final`; beat epilog Saga X memakai `requires: "saga8_final"`.

## Saga XI dan Warisan Terakhir

Akta 71–80 (`id` bab 8000–8119) adalah penutup paling akhir setelah bab 7119.
Bab 7119 memiliki pilihan tambahan untuk masuk ke `8000` dengan flag
`saga9_enter` dan `saga8_final`. Sepuluh akhir Saga X tetap memakai `end`
eksplisit dan `epilogue: true`, sehingga epilog tetap tampil sebelum layar
ending dan tidak terpotong oleh Saga XI.

Akta 71–72 memakai tingkat **Warisan**, akta 73–74 **Kanon**, akta 75–76
**Monumen**, akta 77–78 **Darurat**, dan akta 79–80 **Akhir**. Rantai jabatan
protagonis kini berakhir di **Jaksa Agung · Penjaga Akhir yang Terbuka**;
setiap `promote` pada satu akta sama dengan `rank` akta berikutnya, dari
**Ajun Jaksa** di Akta 1 sampai **Penjaga Akhir yang Terbuka** di Akta 80.

Setiap akta Saga XI memiliki delapan cabang berlapis pada `id` 8200–8279.
Cabang pertama muncul otomatis lewat `after`; cabang berikutnya dituju lewat
`next` eksplisit. Dua jalur awal bisa saling bergabung, lalu bertemu di lapis
ketiga, keempat, kelima, dan meja akhir. Sepuluh pohon cabangnya:

- `8200 → 8201 → 8203 → 8205 → 8207 → 8011`
- `8208 → 8209 → 8211 → 8213 → 8215 → 8023`
- `8216 → 8217 → 8219 → 8221 → 8223 → 8035`
- `8224 → 8225 → 8227 → 8229 → 8231 → 8047`
- `8232 → 8233 → 8235 → 8237 → 8239 → 8059`
- `8240 → 8241 → 8243 → 8245 → 8247 → 8071`
- `8248 → 8249 → 8251 → 8253 → 8255 → 8083`
- `8256 → 8257 → 8259 → 8261 → 8263 → 8095`
- `8264 → 8265 → 8267 → 8269 → 8271 → 8107`
- `8272 → 8273 → 8275 → 8277 → 8279 → 8119`

Penggabungan silang yang tersedia antara lain `8200 → 8202 → 8203`,
`8201 → 8202`, `8203 → 8204`, `8204 → 8205`, dan `8205 → 8206`.

Sepuluh akhir utama Saga XI berada di awal array `endings` dan memakai flag
`saga9_final` ditambah flag kategori: `saga9_final_reform`, `saga9_final_seat`,
`saga9_final_war`, `saga9_final_peace`, `saga9_final_local`, atau
`saga9_final_abadi`. Beat epilog Saga XI memakai `requiresAnyFlag` kategori
yang sama, sehingga epilog Penjaga Abadi tidak menampilkan adegan reformasi.
Pada Meja Agung, kedua opsi berhenti memakai `finish: true` dan
`endingScale: 39032` agar masuk epilog serta evaluasi akhir asli; hanya opsi
Berkas Dunia yang menuju bab `1000`.

## Profil pemain dan skema save

Profil disimpan di `localStorage` dengan kunci `jaksa.profiles.v1`:

```json
{
  "activeId": "uuid-profil",
  "profiles": [
    { "id": "uuid-profil", "name": "Tamu", "createdAt": 1760000000000 }
  ]
}
```

Setiap profil memiliki kunci save sendiri:

- Visual novel: `jaksa.vn.v2.profile.<id>`
- Mode klasik: `jaksa.v1.profile.<id>`

Saat pertama kali dijalankan, save lama `jaksa.vn.v2` dan `jaksa.v1` dimigrasikan
ke profil awal lalu kunci lamanya dihapus. Profil dapat dibuat, dipilih, dan
dihapus dari layar judul visual novel atau bilah atas mode klasik. Data tidak
dikirim ke server dan tidak memakai cookie; `localStorage` dipilih karena
kapasitasnya lebih besar dan tidak ikut terkirim pada setiap request HTTP.

Saat berpindah profil, halaman dimuat ulang. Flag `isSwitching()` mencegah
handler `pagehide` menyimpan state game lama ke profil yang baru dipilih.

Objek save visual novel menyimpan `endingScale` bersama posisi bab, skor,
integritas, kepemimpinan, catatan, flag, dan pilihan hasil. Saat melanjutkan,
`savedEndingScale()` memakai nilai tersimpan itu. Untuk simpanan lama yang belum
memiliki properti tersebut, fungsi itu memulihkan skala dari pilihan suksesi
Meja Agung yang dipilih; bila save berada di tengah epilog dan
`outcomeOption` sudah dikosongkan, satu-satunya opsi ber-`endingScale` pada
keputusan itu dipakai. Dengan begitu, **Penjaga Keadilan** tetap stabil setelah
Simpan & Keluar.

Beat epilog memiliki ID stabil (`epi-001` sampai `epi-147`). Save baru menulis
`epiId`, sehingga melanjutkan epilog tidak bergantung pada posisi array yang
bisa berubah ketika beat ditambah atau disaring. Simpanan lama hanya memiliki
`epi` yang menunjuk daftar sebelum disaring; `savedEpiIndex()` memetakan beat
lama ke ID yang setara di daftar yang sudah disaring, atau ke beat terlihat
berikutnya, lalu membatasi indeks bila beat itu tidak ditemukan.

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
  "epi": 0,
  "epiId": "epi-001",
  "pendingEnding": null,
  "endingScale": null
}
```

Nilai `phase` yang dipakai: `title`, `dialogue`, `choice`, `outcome`,
`chapter`, `epilogue`, dan `ending`.

Penyimpanan dipanggil saat:

- render dialog, pilihan, outcome, bab baru, dan beat epilog;
- pengguna menekan tombol simpan/jeda;
- dokumen menjadi `hidden` atau memicu `pagehide`.

Save lama tetap kompatibel karena field yang hilang diisi nilai default saat
`loadSave()`; `endingScale` dipulihkan dari pilihan suksesi bila tidak ada, dan
`epiId` yang belum ada dipetakan dari indeks `epi` lama.

## Alur jeda dan keluar

1. Tombol **Simpan & Keluar** atau **Keluar** memanggil `openPause()`.
2. `openPause()` menyimpan progres, menghentikan timer auto-play, dan membuka
   dialog.
3. **Simpan & Keluar ke Judul** menyimpan, menutup dialog, mematikan auto-play,
   dan kembali ke layar judul.
4. **Lanjut Baca** menutup dialog dan melanjutkan auto-play bila sebelumnya
   aktif.

## Desktop Windows

`desktop/main.js` membungkus game web dengan Electron:

- Halaman dimuat lewat protokol kustom `jaksa://app/`, bukan `file://`, agar
  origin penyimpanan stabil dan `localStorage` tetap bekerja.
- `nodeIntegration` dimatikan, `contextIsolation` dan `sandbox` diaktifkan.
- Tautan `http`, `https`, dan `mailto` dibuka di browser default; navigasi di
  dalam aplikasi tetap berada di jendela Electron.
- `scripts/build-windows.sh` menyalin aset web ke folder staging, memaketkan
  aplikasi dengan `@electron/packager` untuk `win32-x64`, menanamkan ikon dan
  metadata versi ke `JAKSA-Penjaga-Keadilan.exe` lewat `desktop/patch-exe.mjs`,
  lalu membuat ZIP dan checksum SHA-256 di `download/`.
- `desktop/icon.png` dipakai sebagai ikon jendela; `desktop/icon.ico` ditanamkan
  ke executable Windows.

Arsip Windows tidak di-commit karena berukuran besar. Build memerlukan
Node.js 20+ dan Python 3.

## Android

`android/` adalah proyek WebView sederhana:

- `MainActivity` memuat `https://appassets.androidplatform.net/assets/www/index.html`.
- `shouldInterceptRequest()` membaca berkas dari folder `assets/www`.
- `JaksaAndroid.printPage()` menjembatani tombol **Cetak / Simpan PDF** ke
  `PrintManager` Android.
- Navigasi ke luar `appassets.androidplatform.net` dibuka di aplikasi lain,
  sehingga bridge JavaScript tetap hanya tersedia untuk aset lokal.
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
- Build Windows, ekstrak ZIP, lalu uji mulai bab, lanjut dialog, simpan, dan
  buka tautan referensi eksternal.
