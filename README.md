# JAKSA: Penjaga Keadilan

Visual novel edukasi interaktif tentang tugas dan fungsi **Kejaksaan Republik
Indonesia**. Cerita dibuka ketika kamu masih **calon jaksa** di satuan kerja
pertamamu, dan diminta menandatangani berita acara pemusnahan yang tidak
pernah kamu saksikan. Jabatan, tempat, tokoh, dan perkara berikutnya baru
terungkap ketika kamu sampai di sana.

![Layar judul JAKSA](docs/screenshots/title.jpg)

> Cerita, nama, tempat, perusahaan, negara asing, dan organisasi dalam game ini
> adalah fiksi untuk edukasi. Game ini bukan produk resmi dan tidak berafiliasi
> dengan Kejaksaan RI.

## Ringkasan (versi 13.0.0)

- **7 saga**, **32 akta**, **238 bab** (186 bab utama dan 52 cabang)
- **17 jenjang jabatan**, dimulai dari calon jaksa, dengan mutasi antarsatuan
  kerja
- **427 keputusan** dengan **1.327 pilihan**, minimal tiga di setiap keputusan kecuali
  persimpangan karier dan penutup saga, masing-masing dengan akibat dan penjelasan hukum
- **26 pilihan alat bukti**: dari beberapa benda di meja, mana yang benar-benar
  menjawab apa yang harus dibuktikan
- **18 debat**: adu argumen lima sampai enam ronde melawan orang yang dalilnya masuk akal
- **Perkara dari banyak bidang**: pidana umum, korupsi, pencucian uang, narkotika,
  siber, tambang, kelautan, kehutanan, satwa, lingkungan, tanah, cukai, perbankan,
  asuransi, kesehatan, pemilu, perdagangan orang, koneksitas, perdata, dan lintas negara
- **15 teka-teki berlampiran**: tabel data asli perkara yang harus dihitung
  sendiri, dengan petunjuk opsional
- **75 akhir**: 46 akhir cepat, 20 akhir saga, dan 9 akhir final, masing-masing
  sebuah adegan dengan tempat, waktu, dan percakapannya sendiri
- **171 bukti**, **146 tokoh**, **102 istilah** glosarium, **42 rujukan** hukum
- Sekitar **178 ribu kata** naskah, ditulis dalam format teks di `story/`
- **Adegan yang menanggapi pilihanmu**: tokoh utama ikut bicara, lawan bicaranya
  menjawab, dan banyak bab ditutup kejadian yang menarik ke bab berikutnya
- **Pilihan lama yang kembali**: hampir setiap keputusan disinggung lagi di bab
  berikutnya, kadang jauh sesudah kamu melupakannya
- **Nilai yang bisa dibaca**: tiga indikator yang bisa naik dan turun, masing-masing
  dengan dampaknya, lalu nilai 0–100 dan predikat di setiap akhir cerita
- **Kembali ke keputusan lama**: pilihan yang keliru bisa diulang dari titik mana
  pun tanpa memulai dari awal
- **Ilustrasi realistis** satu layar penuh: potret semua tokoh, 108 latar lokasi,
  dan 136 foto barang bukti
- **Seragam, tanda pangkat, dan atribut Kejaksaan** mengikuti Peraturan
  Kejaksaan 4/2021, dan berganti sesuai jabatan serta adegan
- **Alur calon jaksa, nama pangkat, dan sanksi** mengikuti PP 46/2026 tentang
  Manajemen Kepegawaian Jaksa
- **Nama jabatan dan satuan kerja** mengikuti PER-006/A/JA/07/2017 yang terakhir
  diubah dengan Peraturan Kejaksaan 3/2024
- Mode **visual novel** dan **mode klasik** berbasis kuis
- Bisa **dipasang dari web (PWA)** di Android, iPhone, iPad, Windows, dan Mac,
  serta dimainkan tanpa internet; tersedia juga **APK Android** dan **aplikasi
  desktop Windows portable**

## Cerita

Kamu mulai dari perkara yang tampak kecil: dua belas kilogram cabai, tas sekolah
seorang anak, uang arisan. Sebagian perkara benar-benar berdiri sendiri. Sebagian
lagi ternyata menyambung ke sesuatu yang lebih besar, dan makin tinggi jabatanmu,
makin mahal harga setiap keputusan.

Di rumah, seorang penjahit yang menelepon setiap Minggu malam selalu bertanya
lebih dulu apakah orang yang kamu tahan sudah makan.

Cerita bercabang seperti akar dan ranting: cabang samping membuka bukti lalu
kembali ke alur utama, cabang berlapis bisa bercabang lagi (sampai tiga
tingkat), cabang yang satu bisa menyeberang ke cabang lain, dan banyak pilihan
berakhir lebih cepat. Jejak dari saga awal muncul lagi bertahun-tahun kemudian
dan mengubah akhir final.

> **Tanpa bocoran.** Game hanya menampilkan saga, jabatan, tokoh, bukti, istilah,
> dan akhir yang sudah kamu capai; sisanya tertulis "Belum terungkap". Rancangan
> lengkap ada di [`docs/STORY.md`](docs/STORY.md) dan **membocorkan seluruh
> cerita**, jadi sebaiknya dibaca setelah tamat.

## Fitur

- Alur bercabang dengan konsekuensi pada **poin, integritas, kepemimpinan, dan
  ancaman** (lihat [Indikator dan nilai](#indikator-dan-nilai)).
- **Opsi bergembok**: pilihan terbaik sering baru terbuka setelah kamu menemukan
  bukti di cabang sebelumnya, atau setelah integritas atau kepemimpinanmu cukup.
  Opsi yang terkunci tampil bertanda tanya beserta alasannya, tanpa isinya.
- **Ulangi keputusan**: di **Riwayat**, tab **Keputusan** mencatat semua pilihanmu;
  ketuk **Ulangi dari sini** untuk kembali ke salah satunya. Layar akhir cerita
  juga punya tombol untuk itu.
- **Kartu bukti**: pilih benda yang relevan, lalu baca mengapa setiap kartu mengena atau
  tidak.
- **Debat**: pengukur keyakinan bergerak menurut jawabanmu. Pilih cara berargumen, ajukan
  bukti, atau temukan celah di kalimat lawan; siasatnya dibuka sesudah kamu menjawab.
- **Kartu bab** dengan lokasi, waktu, fokus hukum, teka-teki, serta tugas jabatan
  yang sedang kamu pegang.
- **Rapor** berisi nilai sementara dan arti setiap indikator, bisa dibuka dengan
  mengetuk ketiga meter di layar.
- **Berkas** berisi catatan perkara, **Bukti**, **Pohon Perkara** yang
  menyambungkan pelaku lintas saga, **Karier**, **Tokoh**, **Glosarium**, dan
  **Riwayat** dialog.
- Akhir saga di ujung setiap saga: berhenti dengan akhir yang ditentukan
  pilihanmu, atau lanjut ke saga berikutnya. Saga yang sudah dicapai bisa
  dimulai langsung dari menu **Pilih Saga**.
- **Koleksi akhir** dan nilai akhir 0–100 dengan predikat, rincian, dan gelar.
- **Autosave**, tombol **Simpan & Keluar**, auto-play, dan tiga kecepatan teks.
- **Profil pemain lokal**: beberapa orang dapat memakai perangkat yang sama
  dengan progres masing-masing.
- Mode klasik berisi bank soal, glosarium, dan referensi peraturan.
- Tampilan sinematik satu layar penuh: tokoh dan latar mengikuti kejadian yang
  sedang diceritakan, penelepon tampil dalam bingkai, suasana mengikuti jam
  kejadian, dan jabatan serta seragam tokoh berubah seiring waktu cerita.
- Barang bukti tampil sebagai foto di hasil keputusan dan di Papan Bukti.
- Seluruh aset dimuat dari repositori ini, tanpa CDN.

## Indikator dan nilai

| Indikator | Naik bila | Turun bila | Dampak |
| --- | --- | --- | --- |
| **Integritas** | jujur, menolak imbalan, taat hukum acara | jalan pintas, menutupi kesalahan, janji di luar wewenang | Syarat sebagian pilihan dan akhir terbaik. Di bawah 40 kamu diperiksa Pengawasan; di bawah 20 kamu diberhentikan. |
| **Kepemimpinan** | membagi tugas, melindungi bawahan, bertanggung jawab | bertindak sendirian, menyalahkan bawahan, dan setiap pindah tugas | Syarat pilihan yang butuh tim solid. Mulai 70, tim memberi petunjuk teka-teki tanpa mengurangi nilai. |
| **Ancaman** | menyentuh orang kuat, gegabah, membuka rencana terlalu dini | melindungi saksi, melapor lewat jalur resmi, dan ketika perkara selesai | Membuka jalur berbahaya di beberapa bab. Mulai 75, integritas dan kepemimpinan tergerus di setiap berkas baru. |

Nilai akhir 0–100 dihitung dari ketepatan keputusan (60%), integritas (20%),
kepemimpinan (10%), dan keamanan, yaitu 100 dikurangi ancaman (10%). Predikatnya
Sangat Baik (85 ke atas), Baik (70), Butuh Perbaikan (55), Kurang (40), dan Sangat
Kurang. Nilai terbaik setiap saga tersimpan di menu **Pilih Saga**.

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

### Memasang dari web (PWA)

Buka [versi web](https://analisaperlengkapan.github.io/JAKSA-Penjaga-Keadilan/),
lalu ketuk **Pasang aplikasi** di layar judul, atau:

- **Android**: menu Chrome atau Samsung Internet, lalu **Instal aplikasi** atau
  **Tambahkan ke layar utama**.
- **iPhone dan iPad**: tombol **Bagikan**, lalu **Tambah ke Layar Utama**.
  Simpanan di Safari tidak ikut pindah ke aplikasi yang terpasang.
- **Windows, Mac, Linux**: ikon pasang di kolom alamat Chrome atau Edge, atau
  **File → Tambahkan ke Dock** di Safari.

Saat pertama kali dibuka sesudah dipasang, semua gambar (± 17 MB) disimpan ke
perangkat. Setelah itu seluruh game, termasuk Mode Klasik, berjalan tanpa
internet dan memperbarui diri sendiri setiap kali ada versi baru.

### Versi Android (APK)

Halaman unduhan: **`download.html`**

APK yang saat ini tersimpan di repositori:

- Berkas: [`download/JAKSA-Penjaga-Keadilan-v13.0.0.apk`](download/JAKSA-Penjaga-Keadilan-v13.0.0.apk) (± 18 MB)
- Versi: **13.0.0** (`versionCode 66`), isinya sama dengan versi web
- Minimum Android: **6.0 (API 23)**
- SHA-256: lihat [`download/JAKSA-Penjaga-Keadilan-v13.0.0.apk.sha256`](download/JAKSA-Penjaga-Keadilan-v13.0.0.apk.sha256)

APK 12.5.0 sampai 12.9.1 bisa langsung diperbarui dengan APK ini. Versi 11 harus dihapus dulu:
sertifikatnya berbeda sehingga Android menolak pembaruan langsung. Simpanan di
aplikasi lama ikut terhapus. Untuk membuat APK sendiri, jalankan `./scripts/build-apk.sh` (lihat
**Build APK**).

APK saat ini ditandatangani dengan sertifikat debug untuk pengujian. Untuk distribusi publik, gunakan keystore rilis sendiri (lihat bagian **Build APK**).

### Versi Windows

Aplikasi desktop Windows dibuat dengan Electron dan dibungkus sebagai **portable ZIP** (tanpa installer). Build dari source:

```bash
npm install
npm run build:windows
```

Hasil build:

```text
download/JAKSA-Penjaga-Keadilan-v13.0.0-windows-x64.zip
```

Ekstrak ZIP, lalu jalankan `JAKSA-Penjaga-Keadilan.exe`. Progres permainan disimpan di `localStorage` Electron, dipisahkan per profil pemain. Tautan peraturan eksternal dibuka di browser default.

Arsip Windows berukuran besar sehingga tidak di-commit ke Git. Build memerlukan Node.js 20+ dan Python 3.

## Struktur repositori

```text
.
├── index.html                 # Entry point visual novel
├── classic.html               # Mode klasik / kuis
├── vn.html                    # Redirect ke index.html
├── download.html              # Halaman pemasangan (PWA dan APK)
├── manifest.webmanifest       # Identitas aplikasi untuk pemasangan dari web
├── sw.js                      # Service worker: simpanan luring dan pembaruan
├── ikon/                      # Ikon aplikasi dan tangkapan layar manifest
├── vn.css                     # Gaya visual novel
├── styles.css                 # Gaya mode klasik
├── unslop.css                 # Lapisan gaya tambahan
├── klasik.css                 # Warna, font, dan foto Mode Klasik
├── profile.css                # Gaya tombol dan dialog profil pemain
├── pwa.css                    # Tombol dan petunjuk pemasangan
├── fonts/                     # Plus Jakarta Sans dan Marcellus (OFL 1.1)
├── img/
│   ├── tokoh/                 # Potret tokoh; kecil/ untuk daftar dan pohon
│   ├── latar/                 # Latar lokasi
│   └── bukti/                 # Foto barang bukti
├── js/
│   ├── vn.js                  # Mesin visual novel, save/load, audio
│   ├── vn-rules.js            # Aturan indikator dan nilai
│   ├── vn-media.js            # Peta gambar: tempat, tokoh, dan bukti
│   ├── pwa.js                 # Pemasangan dari web dan penyimpanan gambar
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
│   ├── build-pwa.mjs          # Tanda versi aset dan daftar berkas sw.js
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
npm run build:pwa     # tanda versi aset + daftar berkas luring di sw.js
npm run check:pwa     # memastikan langkah di atas tidak terlewat
```

Jalankan `npm run build:pwa` setiap kali HTML, CSS, JS, atau gambar berubah;
`build:story` sudah menjalankannya. `check:story` memastikan `js/vn-data.js` tidak basi, memeriksa struktur
(target, opsi, ending cadangan, sambungan antarsaga), lalu menyimulasikan
ribuan permainan dengan strategi terbaik, terburuk, acak, campuran, bertahan,
dan integritas rendah. Pemeriksaan ini juga menghitung ulang jawaban setiap
teka-teki langsung dari tabelnya (`scripts/check-puzzles.mjs`) dan menjaga agar
jawaban terbaik tidak bisa ditebak dari panjang teksnya. Perkenalan tokoh juga
dijaga: nama dan jabatan tidak dijelaskan dua kali, dan "Jaksa Muda" hanya
dipakai sebagai jenjang jabatan. Pada naskah saat ini
seluruh 237 bab dan 75 akhir dapat dicapai, dan jalur terbaik dari Saga I sampai
akhir final bernilai 3350/3350 poin.

### Tanda tangan rilis

Tanpa konfigurasi tambahan, build rilis memakai **debug keystore** agar APK tetap bisa dipasang untuk pengujian. Untuk memakai keystore sendiri:

1. Salin `android/keystore.properties.example` menjadi `android/keystore.properties`.
2. Isi path keystore dan kata sandi.
3. Jalankan `./gradlew assembleRelease` lagi.

File `keystore.properties`, `*.jks`, dan `*.keystore` sudah dikecualikan dari Git.

## CI

Workflow `.github/workflows/ci.yml` akan:

1. Memeriksa sintaks JavaScript di `js/` dan `sw.js`.
2. Menjalankan `node scripts/check-story.mjs` (validasi dan simulasi cerita).
3. Memeriksa gambar, manifest PWA, dan daftar berkas luring.
4. Memeriksa tautan lokal dan checksum APK.
5. Menyiapkan JDK 21 dan Android SDK, menjalankan `./gradlew assembleRelease`,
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
