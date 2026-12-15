# Riwayat Perubahan

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.1.0/).

## [4.8.1] - 2026-12-09

### Diperbaiki

- Keputusan yang sudah dinilai tidak lagi diterapkan ulang saat progres disimpan
  dari dialog Catatan Hukum lalu dilanjutkan; layar hasil keputusan ikut dipulihkan.
- Semua cabang opsional pada satu bab induk kini ditampilkan, bukan hanya cabang
  terakhir yang tercatat.
- Cabang yang bergabung kembali tidak lagi melompat ke bab utama yang sudah lewat.
- Tombol **Mulai Bab 1** meminta konfirmasi sebelum menimpa progres tersimpan.
- Pesan gagal simpan ditampilkan saat penyimpanan lokal diblokir, dengan pilihan
  keluar tanpa menyimpan.
- Auto-play berhenti saat dialog jeda atau Berkas Perkara terbuka, termasuk ketika
  teks masih mengetik.
- Enter/Space pada tombol yang sedang fokus tidak lagi memicu lanjut dialog.
- Cetak / Simpan PDF di APK Android memakai `PrintManager` melalui bridge WebView.
- `scripts/serve.sh` hanya mendengarkan `127.0.0.1` secara default; buka ke
  jaringan hanya dengan `JAKSA_HOST` secara sadar.

## [4.8.0] - 2026-12-09

### Ditambahkan

- Tombol **Simpan & Keluar** yang selalu terlihat saat membaca cerita.
- Dialog jeda dengan posisi terakhir dan pilihan **Simpan & Keluar ke Judul**
  atau **Lanjut Baca**.
- Keterangan autosave di layar judul dan tombol **Lanjutkan Bab**.
- Autosave pada epilog, pilihan, dan saat tab/aplikasi ditutup.
- Pause otomatis saat dialog simpan terbuka; auto-play lanjut setelah ditutup.
- Dokumentasi repositori, lisensi kode Apache-2.0, CI build APK, dan skrip build.
- Aplikasi desktop Windows portable berbasis Electron, lengkap dengan ikon
  aplikasi, metadata versi executable, dan skrip `scripts/build-windows.sh`.
- **Profil pemain lokal** untuk versi web dan desktop: progres visual novel dan
  mode klasik disimpan terpisah per profil di `localStorage`, sehingga beberapa
  orang dapat bergantian memakai browser/perangkat yang sama.
- Migrasi otomatis save lama `jaksa.vn.v2` dan `jaksa.v1` ke profil awal.

### Diperbaiki

- Posisi tombol simpan pada layar desktop dan mobile agar tidak menutupi footer.
- Fokus dialog jeda dipindahkan ke kartu dialog agar tidak terlihat seperti
  tombol utama yang terpilih.

## [4.7.0] - 2026-12-10

### Ditambahkan

- Perluasan cerita menjadi **245 bab utama**, **98 cabang**, **516 keputusan**,
  dan **178 akhir berbeda** dalam **15 akta**.
- Epilog lima belas tahun kemudian dengan **37 beat**.
- Glosarium **191 istilah** dan **21 referensi** hukum.

### Diperbaiki

- Auto-play epilog sekarang berlanjut sampai layar akhir.
- Posisi epilog tersimpan dan bisa dilanjutkan.
