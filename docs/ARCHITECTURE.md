# Catatan Teknis

## Arsitektur web

Aplikasi web adalah situs statis. Satu-satunya langkah build adalah kompilasi
naskah cerita menjadi berkas JavaScript biasa:

```text
story/*.txt ──(scripts/build-story.mjs)──► js/vn-data.js ──► js/vn.js
```

- `index.html` memuat `vn.css`, `profile.css`, `js/audio.js`, `js/profile.js`,
  `js/vn-data.js`, `js/vn-rules.js`, `js/vn-media.js`, `js/vn.js`, dan `js/pwa.js`. Parameter `?v=` pada JS dan CSS berisi sidik isi berkas dan
  ditulis oleh `npm run build:pwa`, jadi peramban tidak pernah memakai berkas lama.
- `classic.html` memuat `styles.css`, `unslop.css`, `profile.css`, `klasik.css`,
  `js/profile.js`, `js/color_arcs.js`, `js/data.js`, dan `js/game.js`.
- `vn.html` hanya mengalihkan ke `index.html`.
- `download.html` adalah halaman unduhan mandiri dengan CSS inline.

Tidak ada framework, bundler, atau CDN. Font (`fonts/`) dan gambar (`img/`)
ikut di repositori. Semua aset dimuat dari repositori yang sama sehingga game berjalan penuh tanpa internet.

## Pemasangan dari web dan mode luring

`manifest.webmanifest` dan `sw.js` membuat situs ini bisa dipasang (PWA) dan
dimainkan tanpa internet. Semua jalurnya relatif, jadi berjalan di subfolder
GitHub Pages.

- **Halaman** (`index.html`, `classic.html`, `download.html`): jaringan dulu supaya
  pemain selalu mendapat versi terbaru. Simpanan dipakai bila luring atau bila
  jaringan tidak menjawab dalam 4 detik.
- **Berkas inti** (JS, CSS, font; ± 4,6 MB): disimpan saat service worker dipasang,
  satu cache per versi (`jaksa-pk-inti-<versi>`).
- **Gambar** (± 25 MB): cache tersendiri (`jaksa-pk-gambar`) dengan sidik per
  gambar, jadi pembaruan hanya mengunduh gambar yang berubah. Pengunjung biasa
  hanya menyimpan gambar yang tampil; sesudah game dipasang, `js/pwa.js` meminta
  semua gambar yang belum ada, kecuali perangkat memakai mode hemat data.
- Berkas di `download/` tidak pernah disimpan.
- `js/pwa.js` tidak aktif di dalam APK (`window.JaksaAndroid`) dan Electron.
- Di iOS, simpanan Safari terpisah dari simpanan aplikasi yang terpasang.

Peramban seperti Samsung Internet dapat memaksakan mode gelapnya sendiri dan
membalik warna gelap pada teks. Jangan memakai garis tepi gelap (`stroke`,
`text-stroke`) untuk membuat teks terbaca; beri latar atau kosongkan ruang di
belakangnya. Bidang gelap pada SVG juga dibalik; gambar bidang itu dengan latar CSS
seperti pada `.pangkat`.

## Naskah dan compiler

Format naskah dijelaskan di [`story/README.md`](../story/README.md) dan
rancangan cerita di [`STORY.md`](STORY.md).

`scripts/build-story.mjs` (Node.js 20+):

- membaca `story/*.txt` berurutan menurut nama berkas;
- mem-parse metadata, tokoh, glosarium, rujukan, bukti, pohon perkara, saga,
  akta, bab, beat, keputusan, opsi, dan ending;
- memvalidasi struktur dan menolak naskah yang cacat (lihat
  `story/README.md`);
- menulis `js/vn-data.js` sebagai `window.VN_DATA = {...}`. Lokasi keluaran
  bisa dialihkan dengan variabel lingkungan `STORY_OUT`; opsi `--check` hanya
  memvalidasi.

Bentuk data hasil kompilasi (disingkat):

```js
window.VN_DATA = {
  build, // sidik susunan bab; berubah bila jumlah bab, beat (termasuk reaksi, sambungan, penutup), atau opsi berubah
  title, subtitle, tagline, intro, disclaimer, creator, closing, defaultName,
  cast: { kunci: { name, initials, role, label, tone, look, intro } },
  titles: { kunci: [{ from, if, role, label, intro }] }, // jabatan menurut waktu cerita
  sagas: [{ number, title, difficulty, blurb, start, stats, flags, acts }],
  acts: [{ number, saga, title, motif, rank, jenjang, summary, promote, difficulty }],
  ladder: [{ key, title, level, pangkat, duty, basis }],
  chapters: [{
    id, saga, act, title, prolog, place, time, bg, focus, caseNote, puzzle, echelon, jenjang,
    debate: { foe, judge, flag }, // hanya pada bab berisi debat
    branch, after, next, end, routes: [{ if, next | end | fin }],
    beats: [{ who, text, if, via, show, place, time }], // pembuka; empat field terakhir hanya bila ada
    tail: [{ who, text, if }],  // penutup, hanya bila ada
    choices: [{
      lead: [{ who, text, if }], // sambungan dari keputusan sebelumnya, hanya bila ada
      place, time, // hanya bila keputusan diambil di tempat lain
      prompt, exhibit: { title, head, rows, note, hint }, // exhibit hanya pada teka-teki
      pick: { n, noun, title, items: [{ img, name, desc, ok, why }], hint }, // hanya pada pilih bukti
      debate: true, round, crack, // hanya pada ronde debat; crack: mencari celah kalimat lawan
      ploy: { name, text, test }, // siasat lawan, atau ujian bila test
      options: [{
        label, tactic, points, integrity, leadership, threat, flags, if,
        next | end | fin, routes, outcome, why,
        react: [{ who, text, if }] // reaksi, hanya bila ada
      }]
    }]
  }],
  endings: [{ id, name, kind, pool, saga, if, desc, epilogue: [{ who, text, if, place, time, wear }] }],
  callbacks: [{ who, text, if, place, time, wear }], // place, time, wear hanya bila ada
  ranks: [{ minPct, name, desc }],
  clues: { id: { name, desc, saga } },
  nodes: [{ id, name, tier, role, if }],
  links: [{ from, to, label, if }],
  glossary: [{ term, def, from }],          // from: bab pertama yang memakai istilah itu
  references: [{ source, title, note, from }]
}
```

Syarat (`if`) berbentuk
`{ all: [flag], any: [[flag, flag]], none: [flag], min: { S, W, A, T, P }, max: {...}, count: [{ n, flags }] }`.
`P` adalah persentase poin (0..1) terhadap poin maksimum jalur yang dilalui.

## Mesin visual novel

`js/vn.js` ditulis dalam ES5 agar berjalan di WebView Android lama. Ia
menangani:

- layar judul, peta saga, koleksi akhir, dan dialog nama;
- kartu bab, dialog dengan efek mesin tik, pilihan, akibat, epilog, dan layar
  akhir;
- penilaian poin, Satya, Adhi, Wicaksana, dan ancaman menurut `js/vn-rules.js`;
- kembali ke keputusan lama dari akibat, Riwayat, dan layar akhir;
- opsi bergembok: opsi yang hanya kurang bukti, Satya, atau Wicaksana
  ditampilkan terkunci beserta alasannya, opsi lain yang tidak memenuhi syarat
  disembunyikan;
- Berkas (rapor, catatan, bukti, pohon perkara, karier, tokoh, glosarium,
  riwayat);
- auto-play, kecepatan teks, audio, navigasi keyboard, simpan, dan jeda.

`document.body.dataset.phase` selalu mencerminkan fase saat ini (`chapter`,
`dialogue`, `choice`, `outcome`, `epilogue`, `ending`) sehingga CSS dapat
menyesuaikan tata letak per fase. `dataset.time` (`day`/`night`) mengatur
suasana dan `dataset.speaker` menandai siapa yang sedang bicara.

### Tokoh dan latar di layar

- `enterSpot()` memasang latar dan keterangan tempat untuk beat, keputusan, atau
  akibat yang sedang tampil. Bila tempatnya berubah, tokoh yang tampil dibersihkan.
- Saat tokoh berbicara, `setActor()` menampilkan potretnya. Beat dengan `via`
  (telepon, surat, layar, dan sebagainya) menampilkannya dalam bingkai berlabel.
- Saat narasi, panggung kosong kecuali beat itu punya `show`. Compiler mengisi `show`
  bila teksnya jelas menyebut tokoh yang sedang hadir; naskah bisa menimpanya.
- Gambar yang gagal dimuat dicoba lagi menurut jeda `RETRY` dan saat koneksi pulih.
  Selama itu potret memakai kelas `is-waiting`, yang menampilkan siluet dari CSS.
  `sw.js` meneruskan kegagalan apa adanya dan tidak pernah membalas gambar kosong.
- `castOf(key)` memakai jabatan terakhir di `titles` yang babnya sudah dibuka.

### Indikator dan nilai

`js/vn-rules.js` (`window.VN_RULES`) dipakai oleh mesin, compiler, dan
`check-story.mjs`, jadi simulasi selalu menghitung dengan cara yang sama:

- `apply(state, opsi)` menerapkan `s`, `w`, dan `t` sebuah opsi. Makin dekat ke 0 atau
  100, makin kecil geraknya;
- `adhi(state)` menghitung Adhi dari dua puluh keputusan terakhir. Ia tidak pernah disimpan;
- `enter(state, dari, ke)` dijalankan saat berkas baru dibuka: hanya ancaman yang
  bergerak, menuju tingkat wajar aktanya. Satya dan Wicaksana tidak berubah karena fitnah atau
  pindah tugas. Hasilnya tampil di kartu bab beserta sebabnya;
- `fired(state, akta)` memberi id akhir pemberhentian bila Satya di bawah 20;
- `mark(ketepatan, state)` menyilangkan hasil kerja dengan perilaku kerja (kuadran PermenPANRB
  6/2022) menjadi predikat, lalu memberi angka 0–100 di dalam rentang predikat itu;
- `pickTier(keputusan, kartu)` memilih tingkat hasil dari jumlah kartu bukti yang meleset;
- `debateStart(state)` memberi keyakinan awal: 50, ditambah atau dikurangi Adhi, dan berkurang bila
  kamu sedang diburu;
- `debate(poin, ronde, awal)` menghitung pengukur keyakinan; `debateWin` ke atas berarti menang.
  Geraknya dibagi jumlah ronde, jadi debat lima dan tujuh ronde sama beratnya;
- `honor(penghargaan, state, urutan)` menentukan apakah sebuah penghargaan (`@@PENGHARGAAN` di
  `story/00-meta.txt`) diraih. Masa kerjanya dipotong dari `state.trail`, jadi tidak ada yang
  disimpan, simpanan lama ikut dinilai, dan hasilnya berubah bila keputusan lama diulang. Cerita
  yang dimulai di tengah masa kerja itu tidak dinilai. Mesin hanya menampilkan yang sudah diraih.

Kartu yang dipilih disimpan di `state.picks`, dengan kunci yang sama seperti `state.puzzles`,
dan ikut terhapus bila keputusannya diulang.

### Kembali ke keputusan lama

`markDecision()` mencatat keadaan sebelum setiap pilihan ke `state.trail`: bab, nomor
keputusan, opsi yang diambil, poin, tiga indikator, dan panjang daftar flag, catatan,
bab, tokoh, serta riwayat. `rewind(n)` mengembalikan semuanya dan membuka keputusan itu
lagi. Daftar yang hanya bertambah cukup dipotong ke panjang lamanya, jadi simpanan
tetap kecil.

Bila versi baru menambah flag pada opsi yang sudah pernah dipilih, `migrate()` di
`js/vn-save.js` memasangnya ke simpanan lama tepat di batas keputusan itu dan menggeser
batas keputusan sesudahnya, supaya `rewind(n)` tetap memotong di titik yang benar.
Cabang yang kini butuh flag dicatat di `CLOSED`. Simpanan yang berada di dalamnya tanpa flag
itu dipindah ke bab sesudahnya, dan keputusannya di Riwayat tampil tanpa tombol Ulangi.

### Gambar

`js/vn-media.js` (`window.VN_MEDIA`) adalah satu-satunya tempat yang tahu nama
berkas gambar:

- `scene(bg, place, time)` memilih latar dari nama tempat dan jam kejadian,
  dengan cadangan per `@bg`;
- `face(key, when, ending, place)` memilih potret. `when` adalah bab (atau nomor akta,
  untuk daftar tokoh); `ending` kunci akhir cerita selama epilognya dimainkan; `place`
  tempat adegan bila sudah berbeda dari tempat pembuka bab.
  Urutannya: `SPOT_WEAR` (pakaian yang berganti karena adegannya pindah, misalnya toga
  di ruang sidang), `OUTFIT` (pakaian khusus per bab atau per akhir), `RANKS` (seragam
  protagonis menurut `@echelon` bab), lalu `AGES` (usia, kenaikan pangkat, atau
  pakaian sesudah berhenti dan ditahan, per akta);
- `plate(file)` memberi letak papan nama kosong pada potret protagonis; mesin
  menulis nama pemain di sana dengan huruf kapital;
- `clue(id)` memilih foto bukti; setiap bukti punya foto sendiri, dan tulisan di fotonya
  mengikuti uraian buktinya;
- `NODE_FACE` menghubungkan simpul pohon perkara dengan tokoh.

Ukuran baku: potret 640×800 dengan wajah selebar kira-kira 205 piksel di posisi
yang sama (supaya tokoh sejajar di panggung), kepala kecil 256×256, latar
1216×704, dan foto bukti 560×420, semuanya WebP. Gambar bab berikutnya dimuat
lebih dulu supaya pergantian adegan tidak berkedip. Jalankan
`node scripts/check-media.mjs --peta` untuk melihat latar setiap bab.

#### Seragam dan atribut

Dasarnya PER-002/A/JA/04/2018 sebagaimana diubah dengan Peraturan Kejaksaan
13/2020 dan 4/2021. Bentuk lambang mengikuti Lampiran II Peraturan Kejaksaan
4/2021. Nama pangkat mengikuti PP 46/2026; bentuk lambangnya belum diubah karena
peraturan pelaksananya belum ditemukan (31 Desember 2026).

Atribut siswa diklat (papan merah, emblem angkatan, topi merah) mengikuti Lampiran
Keputusan Jaksa Agung Nomor 151 Tahun 2025. Topi hanya disebut di naskah: adegan
apelnya dimulai sesudah topi dilepas, jadi potretnya tanpa topi.

| Potret | Pangkat dan jabatan | Tanda pangkat |
| --- | --- | --- |
| `you-capeg` | calon jaksa di satuan kerja (III/a) | satu balok, tulisan KEJAKSAAN RI |
| `you-calon` | calon jaksa selama diklat (siswa PPPJ) | papan merah PPPJ (Keputusan Jaksa Agung 151/2025) |
| `you` | Yuana Wira Jaksa (III/a) | satu balok |
| `you-ajun`, `you-kasubsi` | Muda Wira Jaksa (III/b) | dua balok |
| `you-kasi` | Madya Wira Jaksa (III/c), kepala seksi | tiga balok |
| `you-kasi2` | Sena Wira Jaksa (III/d), kepala seksi | satu melati |
| `you-kajari` | Adi Wira Jaksa (IV/a), Kajari | dua melati, lis merah |
| `you-2` | Adi Wira Jaksa (IV/a), asisten | dua melati |
| `you-2-aspidsus` | Nindya Wira Jaksa (IV/b), asisten | tiga melati |
| `you-2-sagara`, `you-2-wakajati` | IV/b, Wakajati | tiga melati, lis merah |
| `you-2-plt`, `you-2-kajati` | Muda Pati Jaksa (IV/c), Kajati | satu bintang, lis merah |
| `you-2-dirdik` | IV/c, direktur | satu bintang |
| `you-2-dirdik2` | Madya Pati Jaksa (IV/d) | dua bintang |
| `you-2-jam` | Nindya Pati Jaksa (IV/e), JAM | tiga bintang |
| `you-3-waja` | Wakil Jaksa Agung | tiga bintang, lis merah |
| `you-3-ja` | Jaksa Agung (Adhyaksa Utama) | empat bintang, lis merah |

Pakaian selain PDH diatur per bab di `OUTFIT`: toga untuk sidang pidana, pakaian
biasa untuk perkara anak dan di luar dinas, serta PSL dengan lencana Kejaksaan
untuk upacara kenegaraan dan kunjungan resmi. Setiap `@echelon` baru perlu pola
di `RANKS`; `check-media.mjs` gagal bila ada bab yang potretnya tidak tersedia.

Atribut instansi lain sengaja dibuat polos (kemeja dinas dan papan nama), karena
rinciannya belum diperiksa pada peraturan instansi masing-masing.

### Urutan keluar bab

### Urutan adegan

Dialog sebuah bab dimainkan per bagian. `state.seg` mencatat bagian yang sedang
diputar dan `state.beat` posisi di dalamnya:

| `seg` | Sumber | Diputar |
| --- | --- | --- |
| `open` | `chapter.beats` | sesudah kartu bab |
| `react` | `option.react` | sesudah opsi dipilih, sebelum akibat |
| `lead` | `choice.lead` | sebelum keputusan kedua dan seterusnya |
| `tail` | `chapter.tail` | sesudah keputusan terakhir, bila berlanjut ke bab lain |

`beatsOf(bab, seg)` menyaring beat yang syaratnya cocok, `playSeg()` memulai satu
bagian (bagian kosong dilewati), dan `endSeg()` menentukan langkah sesudahnya.
Simpanan dari versi yang belum mengenal `seg` dianggap berada di `open`; bila
sidik `build` berbeda, permainan dilanjutkan dari awal bab yang sama.

Setelah sebuah opsi dipilih, `exitFor()` menentukan tujuan dengan prioritas:

1. rute bersyarat pada opsi;
2. `next`, `end`, atau `fin` pada opsi;
3. keputusan berikutnya di bab yang sama, bila ada;
4. rute bersyarat pada bab (`@route`);
5. `@end` bab;
6. `@next` bab (bawaan: bab utama berikutnya);
7. pool akhir `final`.

`pickEnding(pool)` mengambil ending **pertama** di pool yang syaratnya cocok.
`beginEnding()` memberi flag `end_<id>`, membuka akhir di koleksi, lalu
menampilkan epilog: beat ending yang syaratnya cocok, ditambah beat
`callbacks` untuk akhir saga dan final. Setiap beat epilog membawa tempat,
waktu, dan pakaiannya sendiri; `setEpiScene()` mengganti latar dan keterangan
waktu saat tempatnya berubah.

Saat sebuah bab pembuka saga dimasuki, saga itu dibuka di menu **Pilih Saga**.
Memulai dari menu memakai `@stats` dan `@flags` saga tersebut, yaitu jejak
kanonik dari saga sebelumnya.

### API uji

Untuk pengujian otomatis, `window.JaksaVN` menyediakan `state()`, `data`,
`check(cond)`, `choose(i)`, `advance()`, `proceed()`, `begin()`,
`start(sagaNum, name)`, dan `end(idAkhir)` yang langsung memutar epilog sebuah
akhir.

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

Kunci per profil (`<id>` = id profil aktif):

| Kunci | Isi |
| --- | --- |
| `jaksa.vn.v3.profile.<id>` | Posisi permainan visual novel. |
| `jaksa.vn.v3.meta.profile.<id>` | Saga yang terbuka, koleksi akhir, ketepatan terbaik, nilai terbaik per saga (`marks`), jumlah permainan. |
| `jaksa.v1.profile.<id>` | Progres mode klasik. |
| `jaksa.vn.settings` | Pengaturan global (kecepatan teks). |

Save visual novel versi 12 (`v: 3`):

```json
{
  "v": 3,
  "chapter": 5302,
  "seg": "open",
  "beat": 4,
  "decision": 0,
  "score": 820,
  "maxScore": 860,
  "integrity": 88,
  "leadership": 81,
  "threat": 72,
  "flags": ["bagas_pulih", "b_infus_diganti"],
  "notes": [1101, 1102],
  "visited": [1101, 1102],
  "seenCast": ["endah", "dimas"],
  "log": [{ "who": "maya", "text": "..." }],
  "logTotal": 412,
  "trail": [[1101, 0, 2, 0, 0, 60, 50, 10, 0, 1, 1, 3, 9]],
  "rewinds": 0,
  "shift": [],
  "phase": "dialogue",
  "optionOrders": {},
  "outcome": null,
  "lastDelta": null,
  "pendingEnding": null,
  "epi": 0,
  "name": "Arka",
  "startSaga": 1
}
```

`loadSave()` menolak save yang bukan `v: 3` atau menunjuk bab yang tidak ada,
dan mengisi field yang hilang dengan nilai bawaan. Save cerita lama
(`jaksa.vn.v2…`, versi 11 ke bawah) tidak dipakai lagi karena struktur
ceritanya berbeda total; progres mode klasik tetap utuh. Riwayat dialog yang
disimpan dibatasi 80 baris terakhir (160 selama permainan berjalan).

Penyimpanan dipanggil saat render dialog, pilihan, akibat, bab baru, dan beat
epilog; saat pengguna menekan simpan/jeda; dan saat dokumen menjadi `hidden`
atau memicu `pagehide`. Saat berpindah profil halaman dimuat ulang, dan flag
`isSwitching()` mencegah state lama tersimpan ke profil baru.

## Alur jeda dan keluar

1. Tombol **Simpan & Keluar** atau **Keluar** membuka dialog jeda.
2. Dialog jeda menyimpan progres, menghentikan auto-play, dan menampilkan posisi
   terakhir serta pilihan kecepatan teks.
3. **Simpan & Keluar ke Judul** menyimpan lalu kembali ke layar judul, tempat
   tombol **Lanjutkan** tersedia.
4. **Lanjut Baca** menutup dialog dan melanjutkan auto-play bila sebelumnya
   aktif.

### Tombol kembali

Tombol kembali Android, browser, dan aplikasi terpasang menutup lapisan teratas
(foto besar, nama, lembar judul, Berkas, jeda), lalu pulang ke layar judul dengan
progres tersimpan. Dari layar judul barulah tombol itu keluar dari game. Setiap
lapisan mendapat satu entri `history`, dan `syncHistory()` menyamakan jumlahnya
sesudah setiap ketukan, karena browser mengabaikan entri yang dibuat tanpa
ketukan pemain. Lapisan baru cukup ditambahkan ke daftar `layers` di `js/vn.js`.

## Pemeriksaan otomatis

- `npm run build:story` mengompilasi dan memvalidasi naskah.
- `npm run check:story` (`scripts/check-story.mjs`) mengompilasi ke berkas
  sementara untuk mendeteksi `js/vn-data.js` yang basi, memeriksa struktur,
  lalu menyimulasikan permainan dengan aturan yang sama seperti mesin.
  Strategi: terbaik, terburuk, acak, campuran (dengan variasi jejak saga
  sebelumnya), bertahan, Satya rendah, dan Satya yang terus ditekan,
  termasuk permainan penuh dari Saga I sampai akhir final. Pemeriksaan gagal bila ada jalan buntu, data
  basi, akhir cepat yang tidak tercapai, perkenalan tokoh yang mengulang nama
  atau jabatannya, "jaksa muda" yang bukan pangkat, ucapan orang yang ditulis
  sebagai narasi, atau indikator yang hanya bisa bergerak ke satu arah.
- `python3 scripts/check_links.py` memeriksa tautan lokal dan checksum APK.
- `npm run check:pwa` gagal bila tanda versi, daftar berkas di `sw.js`, ikon, atau
  ukuran di manifest tidak cocok dengan isi repositori.
- CI (`.github/workflows/ci.yml`) menjalankan semuanya, lalu membangun APK.

## Desktop Windows

`desktop/main.js` membungkus game web dengan Electron:

- Halaman dimuat lewat protokol kustom `jaksa://app/`, bukan `file://`, agar
  origin penyimpanan stabil dan `localStorage` tetap bekerja.
- `nodeIntegration` dimatikan, `contextIsolation` dan `sandbox` diaktifkan.
- Tautan `http`, `https`, dan `mailto` dibuka di browser default; navigasi di
  dalam aplikasi tetap berada di jendela Electron.
- `scripts/build-windows.sh` menyalin aset web ke folder staging, memaketkan
  aplikasi dengan `@electron/packager` untuk `win32-x64`, menanamkan ikon dan
  metadata versi dari `package.json` ke `JAKSA-Penjaga-Keadilan.exe`, lalu
  membuat ZIP dan checksum SHA-256 di `download/`.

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
- Task `syncWebAssets` di `android/app/build.gradle` menyalin `index.html`,
  `classic.html`, `vn.html`, `*.css`, dan `js/**` dari root repositori ke
  `app/build/generated/webAssets/www` sebelum packaging. Folder `story/` tidak
  ikut dikemas karena hasil kompilasinya sudah ada di `js/vn-data.js`.

Build rilis memakai debug keystore bila `android/keystore.properties` tidak
ada. Untuk keystore sendiri, salin `android/keystore.properties.example`.

## Menambah atau mengubah cerita

1. Edit berkas di `story/` (lihat `story/README.md`).
2. Jalankan `npm run build:story`, lalu `npm run check:story` sampai tidak ada
   galat maupun peringatan.
3. Perbarui statistik di `README.md`, `download.html`, dan `docs/STORY.md`
   bila jumlah bab, cabang, atau akhir berubah.
4. Jalankan `npm run build:pwa` bila HTML, CSS, JS, atau gambar berubah
   (`build:story` sudah menjalankannya).
5. Uji alur di browser, lalu build ulang APK dan paket Windows agar aset baru
   ikut terkemas.

## Checklist pengujian manual

- Buka `index.html` lewat HTTP, bukan `file://`.
- Mulai permainan baru, isi nama, baca kartu bab, maju beberapa dialog, pilih
  opsi, lalu muat ulang halaman; tombol **Lanjutkan** harus melanjutkan posisi
  terakhir.
- Ulangi keputusan terakhir, lalu keputusan yang lebih lama, dari
  **Riwayat → Keputusan**; poin dan indikator harus kembali seperti semula.
- Ketuk ketiga meter; tab Rapor harus terbuka.
- Buka Berkas dan periksa tab Bukti, Pohon Perkara, Karier, Tokoh, Glosarium,
  dan Riwayat.
- Di Papan Bukti, ketuk satu foto sampai membesar, lalu tekan tombol kembali tiga
  kali: foto tertutup, Berkas tertutup, layar judul tampil.
- Buka dialog jeda, pilih **Lanjut Baca**, lalu **Simpan & Keluar ke Judul**.
- Capai satu akhir cepat dan satu akhir saga; periksa epilog, layar akhir, dan
  koleksi akhir.
- Mulai saga yang sudah terbuka dari menu **Pilih Saga**.
- Uji mode klasik di `classic.html`.
- Uji ukuran layar 390×844 dan desktop.
- Pasang dari web, tunggu kabar "Semua gambar tersimpan", matikan internet, lalu
  mainkan satu bab yang belum pernah dibuka.
- Build Windows, ekstrak ZIP, lalu uji mulai bab, lanjut dialog, simpan, dan
  buka tautan referensi eksternal.
