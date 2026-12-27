# JAKSA: Penjaga Keadilan

Visual novel edukasi interaktif tentang tugas dan fungsi **Kejaksaan Republik
Indonesia**. Kamu memulai karier sebagai jaksa fungsional di Kejaksaan Negeri
Waringin, menangani perkara timbangan pasar dan anak yang diperalat, lalu naik
bertahap sampai menjadi **Jaksa Agung Republik Indonesia** dan berhadapan dengan
dewan bayangan internasional yang ingin menanam tatanan dunia baru.

![Layar judul JAKSA](docs/screenshots/title.jpg)

> Cerita, nama, tempat, perusahaan, negara asing, dan organisasi dalam game ini
> adalah fiksi untuk edukasi. Game ini bukan produk resmi dan tidak berafiliasi
> dengan Kejaksaan RI.

## Ringkasan (versi 12.4.0)

- **7 saga**, **32 akta**, **217 bab** (165 bab utama dan 52 cabang)
- **17 jenjang jabatan**, dari calon jaksa sampai Jaksa Agung, dengan mutasi
  antarsatuan kerja
- **287 keputusan** dengan **777 pilihan**, masing-masing dengan akibat dan
  penjelasan hukum
- **14 teka-teki berlampiran**: tabel data asli perkara yang harus dihitung
  sendiri, dengan petunjuk opsional
- **73 akhir**: 44 akhir cepat, 20 akhir saga, dan 9 akhir final
- **143 bukti**, **108 tokoh**, **81 istilah** glosarium, **35 rujukan** hukum
- Sekitar **80 ribu kata** naskah, ditulis dalam format teks di `story/`
- **Ilustrasi realistis** satu layar penuh: potret semua tokoh, 72 latar lokasi,
  dan 81 foto barang bukti
- **Seragam, tanda pangkat, dan atribut Kejaksaan** mengikuti Peraturan
  Kejaksaan 4/2021, dan berganti sesuai jabatan serta adegan
- Mode **visual novel** dan **mode klasik** berbasis kuis
- Versi web, **APK Android offline**, dan **aplikasi desktop Windows portable**

## Dari akar ke kanopi

Perkara kecil adalah akar serabut. Sebagian benar-benar berdiri sendiri;
sebagian ternyata tersambung ke akar yang lebih dalam, ke batang di provinsi,
dahan di tingkat nasional, mahkota kekuasaan tertinggi, sampai kanopi
internasional yang menaungi semuanya.

| Saga | Judul | Tingkat | Wilayah | Jabatan protagonis |
| --- | --- | --- | --- | --- |
| I | Akar Serabut | Dasar | Kejari Lembah Sari → Kejari Waringin | Calon jaksa → Jaksa Pidum → Jaksa Pidsus → Kasubsi Penyidikan |
| II | Akar Tunggang | Menengah | Kejari Tanjung Sela → Kejari Bukit Kemuning | Kasi Pidsus → Plt. Kajari → Kajari |
| III | Batang | Sulit | Kejati Nusa Karya → Kejati Kepulauan Sagara → Kejati Nusa Karya | Aspidsus → Wakajati → Plt. Kajati → Kajati |
| IV | Dahan | Sangat Sulit | Kejaksaan Agung | Direktur Penyidikan → Plt. JAM Pidsus → JAM Pidsus |
| V | Mahkota | Ekstrem | Jakarta, pusat kekuasaan | Wakil Jaksa Agung → Plt. Jaksa Agung → Jaksa Agung |
| VI | Kanopi | Global | Lintas negara | Jaksa Agung Republik Indonesia |
| VII | Benih | Puncak | Konvensi dunia di Jakarta | Jaksa Agung Republik Indonesia |

### Tangga 17 jenjang

Setiap akta menunjuk satu jenjang (`@jenjang`), dan kartu bab menampilkan tugas
serta dasar hukum jabatan itu. Tab **Karier** di dalam game menampilkan seluruh
tangga beserta satuan kerja tempat setiap jenjang dijabat. Kenaikan jabatan
hampir selalu disertai mutasi ke satuan kerja lain; pengecualian dijelaskan di
cerita.

| No. | Jenjang | Satuan kerja di cerita | Wewenang yang diuji |
| --- | --- | --- | --- |
| 1 | Calon Jaksa | Kejari Lembah Sari (praktik PPPJ) | Belum berwenang; berita acara dan sumpah jaksa |
| 2 | Jaksa Fungsional Pidum | Kejari Waringin | Prapenuntutan, dakwaan, tuntutan, diversi, keadilan restoratif |
| 3 | Jaksa Fungsional Pidsus | Kejari Waringin (rotasi antarseksi) | Penyelidikan dan penyidikan korupsi dana desa |
| 4 | Kepala Subseksi Penyidikan | Kejari Waringin | Rencana penyidikan, memimpin tim, rantai barang bukti |
| 5 | Kepala Seksi Pidsus | Kejari Tanjung Sela | Seluruh perkara pidana khusus satu kabupaten, pidana lingkungan |
| 6 | Plt. Kepala Kejari | Kejari Tanjung Sela | Batas mandat (UU 30/2014), Jaksa Pengacara Negara, kebocoran internal |
| 7 | Kepala Kejari | Kejari Bukit Kemuning | Serah terima perkara, Forkopimda, pilkada dan Sentra Gakkumdu, pemaafan hakim |
| 8 | Aspidsus | Kejati Nusa Karya | Supervisi dan pengambilalihan perkara Kejari |
| 9 | Wakil Kepala Kejati | Kejati Kepulauan Sagara, lalu Kejati Nusa Karya | Pengawasan disiplin, lelang barang rampasan, korban perdagangan orang, pengamanan pimpinan |
| 10 | Plt. Kepala Kejati | Kejati Nusa Karya | Kepemimpinan krisis, keselamatan saksi |
| 11 | Kepala Kejati | Kejati Nusa Karya (pengecualian) | Rencana tuntutan, pengawasan lapas, aset kripto, bantuan hukum timbal balik |
| 12 | Direktur Penyidikan | Kejaksaan Agung | Penyidikan nasional, kerugian negara vs. kerugian lingkungan |
| 13 | Plt. JAM Pidsus | Kejaksaan Agung | Makelar perkara, menjaga perkara dari pergantian pejabat |
| 14 | JAM Pidsus | Kejaksaan Agung | Pemeriksaan terhadap jaksa (Putusan MK 15/PUU-XXIII/2025) |
| 15 | Wakil Jaksa Agung | Kejaksaan Agung | Koordinasi para JAM, perkara pejabat tinggi |
| 16 | Plt. Jaksa Agung | Kejaksaan Agung | Kekosongan kekuasaan, batas pelaksana tugas |
| 17 | Jaksa Agung | Kejaksaan Agung | Deponering, kasasi demi kepentingan hukum, JPN di arbitrase, kerja sama internasional |

- **Saga I · Akar Serabut.** Timbangan Pasar Kembang, Tas Sekolah, Arisan
  Berkah, Surat Merpati, dan Api di Gudang Bukti. Dua perkara pertama tidak
  berhubungan dengan siapa pun; tiga berikutnya bertemu di satu benang:
  aplikasi pinjaman DanaKilat, notaris yang ramah kepada semua orang, dan
  surat bercap merpati dari pengirim tanpa nama.
- **Saga II · Akar Tunggang.** Solar nelayan untuk kapal hantu, sungai yang
  berubah warna, sertifikat ganda, dan bupati yang menelepon "BW". Akar kecil
  di Waringin ternyata menghunjam ke konglomerat Wiratama dan pemegang saham
  asing bernama Meridian. Sebagai Kajari Bukit Kemuning, kamu menghadapi
  pilkada: seorang nenek yang dituduh mencuri sembilan kilogram brondolan,
  amplop digital lewat dompet elektronik, dan lembaga kajian dari ibu kota
  yang menguji model persuasi pemilih di kabupatenmu.
- **Saga III · Batang.** Debitur fiktif dari data peminjam, dana bencana yang
  dikorupsi, kapal rampasan di Kepulauan Sagara yang tiga kali dilelang kepada
  pemilik lamanya, bom yang menewaskan mentormu, dan Jaringan Tunas yang
  menerima perintah dari "Jalan Merdeka". Sebagai Kajati, kamu menemukan lapas yang
  dindingnya berlubang: kurir narkoba mahasiswa, kalapas yang menutup mata,
  dan dompet kripto yang uangnya mengalir ke kustodian di Saint Corvin.
- **Saga IV · Dahan.** Kuota bijih, sahabat yang dibeli dengan jantung anaknya,
  makelar perkara di pengadilan tertinggi, suara "orang Kejaksaan" di rekaman
  hakim agung, dan video palsu wajahmu sendiri yang dipesan atasanmu.
- **Saga V · Mahkota.** Merpati membuka wajahnya, data 80 juta orang menjadi
  senjata pemilu dan pemerasan, konsultan asing membawa kunci "MEJA" ke ruang
  server, dan kursi Presiden hendak dikosongkan dengan surat medis palsu.
  Proses pemberhentian Wakil Presiden mengikuti UUD 1945.
- **Saga VI · Kanopi.** Arbitrase miliaran dolar, kapal penyadap kabel bawah
  laut, dua negara asing yang tampak bermusuhan, pabrik nama di Saint Corvin
  yang dijalankan pelaku kecil dari Saga I, dan Dewan Kanopi dengan tujuh
  kursi.
- **Saga VII · Benih.** Guru yang dimakamkan ternyata hidup dan menenun
  jaringan di atas negara-negara. Presiden yang kamu selamatkan ternyata
  memenangkan pemilu dengan data yang dijual Kanopi (*Istana Kaca*), lalu
  Konvensi Integritas Global hendak menaruh mesin penilai LUMEN di atas
  pengadilan setiap negara: dunia tanpa korupsi, dan tanpa koreksi.

Cerita bercabang seperti akar dan ranting: cabang samping membuka bukti lalu
kembali ke alur utama, cabang berlapis bisa bercabang lagi (sampai tiga
tingkat), cabang yang satu bisa menyeberang ke cabang lain, dan banyak pilihan
berakhir lebih cepat. Jejak dari saga awal (misalnya perlakuanmu terhadap anak
yang diperalat di Saga I) muncul lagi bertahun-tahun kemudian dan mengubah
akhir final. Rancangan lengkap ada di [`docs/STORY.md`](docs/STORY.md).

## Fitur

- Alur bercabang dengan konsekuensi pada **poin, integritas, kepemimpinan, dan
  ancaman**. Ancaman yang terlalu tinggi membuka bab berbahaya.
- **Opsi bergembok bukti**: pilihan terbaik sering baru terbuka setelah kamu
  menemukan bukti di cabang sebelumnya; opsi yang terkunci tetap tampil
  sebagai petunjuk.
- **Kartu bab** dengan lokasi, waktu, fokus hukum, teka-teki, dan jenjang
  jabatan berikutnya.
- **Berkas** berisi catatan perkara, **Bukti**, **Pohon Perkara** yang
  menyambungkan pelaku lintas saga, **Karier**, **Tokoh**, **Glosarium**, dan
  **Riwayat** dialog.
- Akhir saga di ujung setiap saga: berhenti dengan akhir yang ditentukan
  pilihanmu, atau lanjut ke saga berikutnya. Saga yang sudah dicapai bisa
  dimulai langsung dari menu **Pilih Saga**.
- **Koleksi akhir** dan rapor akhir dengan peringkat karier.
- **Autosave**, tombol **Simpan & Keluar**, auto-play, dan tiga kecepatan teks.
- **Profil pemain lokal**: beberapa orang dapat memakai perangkat yang sama
  dengan progres masing-masing.
- Mode klasik berisi bank soal, glosarium, dan referensi peraturan.
- Tampilan sinematik satu layar penuh: tokoh berhadapan di depan foto lokasi,
  suasana mengikuti jam kejadian, dan protagonis menua seiring kariernya.
- Barang bukti tampil sebagai foto di hasil keputusan dan di Papan Bukti.
- Seluruh aset dimuat lokal; tidak membutuhkan CDN atau koneksi internet.

## Tangkapan layar

| Visual novel | Dialog simpan (mobile) |
| --- | --- |
| ![Gameplay](docs/screenshots/gameplay.jpg) | ![Simpan dan keluar](docs/screenshots/pause-mobile.jpg) |

## Cara memainkan

### Versi web

Buka `index.html` melalui server statis. Jangan membuka file langsung dengan `file://`, karena penyimpanan lokal dan beberapa fitur browser memerlukan origin HTTP.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
# lalu buka http://127.0.0.1:8000
```

Atau gunakan skrip yang disediakan:

```bash
./scripts/serve.sh 8000
```

Skrip hanya mendengarkan localhost. Untuk menguji dari perangkat lain di jaringan
tepercaya, set `JAKSA_HOST=0.0.0.0` secara sadar; jangan buka server ke jaringan
publik karena folder repositori dapat memuat konfigurasi lokal.

### Versi Android

Halaman unduhan: **`download.html`**

APK yang saat ini tersimpan di repositori:

- Berkas: [`download/JAKSA-Penjaga-Keadilan-v11.0.4.apk`](download/JAKSA-Penjaga-Keadilan-v11.0.4.apk)
- Versi: **11.0.4** (`versionCode 54`), **masih berisi cerita lama** sebelum
  rombak total 12
- Minimum Android: **6.0 (API 23)**
- SHA-256: lihat [`download/JAKSA-Penjaga-Keadilan-v11.0.4.apk.sha256`](download/JAKSA-Penjaga-Keadilan-v11.0.4.apk.sha256)

Versi kode saat ini adalah **12.4.0** (`versionCode 59`). Build ulang APK dengan
`./scripts/build-apk.sh` (lihat **Build APK**) agar paket berisi cerita baru;
workflow CI juga menghasilkan APK 12.4.0 sebagai artifact.

APK saat ini ditandatangani dengan sertifikat debug untuk pengujian. Untuk distribusi publik, gunakan keystore rilis sendiri (lihat bagian **Build APK**).

### Versi Windows

Aplikasi desktop Windows dibuat dengan Electron dan dibungkus sebagai **portable ZIP** (tanpa installer). Build dari source:

```bash
npm install
npm run build:windows
```

Hasil build:

```text
download/JAKSA-Penjaga-Keadilan-v12.4.0-windows-x64.zip
```

Ekstrak ZIP, lalu jalankan `JAKSA-Penjaga-Keadilan.exe`. Progres permainan disimpan di `localStorage` Electron, dipisahkan per profil pemain. Tautan peraturan eksternal dibuka di browser default.

Arsip Windows berukuran besar sehingga tidak di-commit ke Git. Build memerlukan Node.js 20+ dan Python 3.

## Struktur repositori

```text
.
├── index.html                 # Entry point visual novel
├── classic.html               # Mode klasik / kuis
├── vn.html                    # Redirect ke index.html
├── download.html              # Halaman unduhan APK
├── vn.css                     # Gaya visual novel
├── styles.css                 # Gaya mode klasik
├── unslop.css                 # Lapisan gaya tambahan
├── klasik.css                 # Warna, font, dan foto Mode Klasik
├── profile.css                # Gaya tombol dan dialog profil pemain
├── fonts/                     # Plus Jakarta Sans dan Marcellus (OFL 1.1)
├── img/
│   ├── tokoh/                 # Potret tokoh; kecil/ untuk daftar dan pohon
│   ├── latar/                 # Latar lokasi
│   └── bukti/                 # Foto barang bukti
├── js/
│   ├── vn.js                  # Mesin visual novel, save/load, audio
│   ├── vn-media.js            # Peta gambar: tempat, tokoh, dan bukti
│   ├── profile.js             # Profil pemain dan namespace progres lokal
│   ├── vn-data.js             # Data cerita hasil kompilasi (jangan diedit)
│   ├── game.js                # Mesin mode klasik
│   ├── data.js                # Bank soal dan referensi hukum
│   ├── audio.js               # Efek suara
│   └── color_arcs.js          # Visual mode klasik
├── story/
│   ├── README.md              # Format naskah
│   ├── 00-meta.txt            # Metadata, peringkat, glosarium, rujukan
│   └── 10-saga1a.txt … 71-saga7b.txt  # Naskah Saga I–VII
├── docs/
│   ├── screenshots/           # Gambar untuk dokumentasi
│   ├── ARCHITECTURE.md        # Catatan teknis dan skema save
│   └── STORY.md               # Rancangan cerita, tokoh, twist, peta akhir
├── download/                  # APK rilis terbaru + checksum
├── android/                   # Proyek Android WebView (Gradle)
├── desktop/                   # Wrapper Electron + ikon aplikasi Windows
├── package.json               # Metadata dan skrip build desktop
├── scripts/
│   ├── serve.sh               # Server statis lokal
│   ├── build-story.mjs        # Compiler story/*.txt -> js/vn-data.js
│   ├── check-story.mjs        # Validasi struktur + simulasi permainan
│   ├── check-media.mjs        # Setiap bab, tokoh, dan bukti punya gambar
│   ├── check_links.py         # Pemeriksaan tautan lokal dan checksum APK
│   ├── build-apk.sh           # Build + salin APK + checksum
│   └── build-windows.sh       # Build ZIP portable Windows
├── .github/workflows/         # CI validasi web, cerita, dan build APK
├── README.md
├── LICENSE                    # Lisensi kode (Apache-2.0)
├── NOTICE                     # Atribusi kode
└── CONTENT-LICENSE.md         # Lisensi naskah dan aset cerita
```

Folder `legal/` berisi PDF peraturan berukuran besar dan **tidak di-commit**. Tautan resmi tetap tersedia di dalam game dan di `js/data.js`.

## Build APK

Prasyarat:

- JDK 21
- Android SDK dengan **platform 35** dan **build-tools 35.0.0**
- Gradle wrapper sudah disertakan; tidak perlu memasang Gradle global

```bash
cd android
./gradlew assembleRelease
```

Hasil build:

```text
android/app/build/outputs/apk/release/app-release.apk
```

Gradle otomatis menyalin aset web dari root repositori ke `app/build/generated/webAssets/www` sebelum packaging. Tidak ada duplikasi aset web yang perlu di-commit.

Untuk menyalin hasil build ke folder unduhan dan membuat checksum:

```bash
./scripts/build-apk.sh
```

## Menulis dan memeriksa cerita

Naskah ditulis di `story/*.txt` dengan format yang dijelaskan di
[`story/README.md`](story/README.md), lalu dikompilasi:

```bash
npm run build:story   # story/*.txt -> js/vn-data.js
npm run check:story   # validasi + simulasi permainan
npm run check:media   # setiap bab, tokoh, dan bukti punya gambar
```

`check:story` memastikan `js/vn-data.js` tidak basi, memeriksa struktur
(target, opsi, ending cadangan, sambungan antarsaga), lalu menyimulasikan
ribuan permainan dengan strategi terbaik, terburuk, acak, campuran, bertahan,
dan integritas rendah. Pemeriksaan ini juga menghitung ulang jawaban setiap
teka-teki langsung dari tabelnya (`scripts/check-puzzles.mjs`) dan menjaga agar
jawaban terbaik tidak bisa ditebak dari panjang teksnya. Perkenalan tokoh juga
dijaga: nama dan jabatan tidak dijelaskan dua kali, dan "Jaksa Muda" hanya
dipakai sebagai pangkat (III/d). Pada versi 12.4.0
seluruh 217 bab dan 73 akhir dapat dicapai, dan jalur terbaik dari Saga I sampai
akhir final bernilai 2699/2699 poin.

### Tanda tangan rilis

Tanpa konfigurasi tambahan, build rilis memakai **debug keystore** agar APK tetap bisa dipasang untuk pengujian. Untuk memakai keystore sendiri:

1. Salin `android/keystore.properties.example` menjadi `android/keystore.properties`.
2. Isi path keystore dan kata sandi.
3. Jalankan `./gradlew assembleRelease` lagi.

File `keystore.properties`, `*.jks`, dan `*.keystore` sudah dikecualikan dari Git.

## CI

Workflow `.github/workflows/ci.yml` akan:

1. Memeriksa sintaks JavaScript di `js/`.
2. Menjalankan `node scripts/check-story.mjs` (validasi dan simulasi cerita).
3. Memeriksa tautan lokal dan checksum APK.
4. Menyiapkan JDK 21 dan Android SDK, menjalankan `./gradlew assembleRelease`,
   lalu mengunggah APK sebagai artifact workflow.

Workflow berjalan pada push ke `main`, pull request, dan manual dispatch.

## Publikasi ke GitHub Pages

1. Upload repositori ke GitHub.
2. Buka **Settings → Pages**.
3. Pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/ (root)`.
5. Simpan. Halaman utama akan tersedia di `https://<user>.github.io/<repo>/`, halaman unduhan di `.../download.html`.

Jika tidak ingin menyimpan APK di Git, upload APK ke **GitHub Releases** lalu ubah tautan di `download.html`.

## Sumber hukum

Materi edukasi disusun dengan acuan antara lain:

- UU No. 16 Tahun 2004 jo. UU No. 11 Tahun 2021 tentang Kejaksaan RI
- UU No. 1 Tahun 2023 tentang KUHP
- UU No. 20 Tahun 2025 tentang KUHAP
- UU No. 1 Tahun 2026 tentang Penyesuaian Pidana
- Peraturan Kejaksaan No. 15 Tahun 2020
- UU tindak pidana korupsi, narkotika, lingkungan, perikanan, dan pencucian uang yang tercantum di dalam game
- UUD 1945 Pasal 7A, 7B, dan 8; UU Pelindungan Data Pribadi; UU ITE; UU Pemilu;
  UU Keimigrasian; UU Bantuan Timbal Balik dan Ekstradisi; UU Perjanjian
  Internasional; Konvensi Wina 1961/1963; UNCLOS; dan UNCAC

Tautan resmi tersedia di menu **Berkas → Referensi** pada game. Teks peraturan tetap milik negara dan tidak dilisensikan ulang oleh proyek ini.

## Lisensi

- **Kode sumber:** Apache License 2.0 — lihat [`LICENSE`](LICENSE) dan [`NOTICE`](NOTICE).
- **Naskah cerita, karakter, dunia fiksi, dan aset visual:** CC BY-NC-SA 4.0 — lihat [`CONTENT-LICENSE.md`](CONTENT-LICENSE.md).
- **Teks peraturan dan dokumen hukum:** hak dan kewenangan tetap pada penerbit resmi masing-masing.

## Kredit

Dibuat oleh **Irhas Abdul Rosyid**.

Kontribusi, laporan bug, dan saran cerita dipersilakan. Lihat [`CONTRIBUTING.md`](CONTRIBUTING.md).
