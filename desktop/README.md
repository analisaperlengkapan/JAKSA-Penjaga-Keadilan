# Aplikasi Desktop Windows

Game web dibungkus dengan Electron agar bisa dijalankan sebagai aplikasi
Windows portable. Tidak ada installer; hasil build berupa ZIP yang diekstrak
lalu dijalankan lewat `JAKSA-Penjaga-Keadilan.exe`.

## Build

Prasyarat:

- Node.js 20 atau lebih baru
- Python 3 (untuk membuat ZIP dan checksum)
- Koneksi internet pada build pertama untuk mengunduh runtime Electron

Dari root repositori:

```bash
npm install
npm run build:windows
```

Hasil:

```text
download/JAKSA-Penjaga-Keadilan-v12.1.0-windows-x64.zip
download/JAKSA-Penjaga-Keadilan-v12.1.0-windows-x64.zip.sha256
```

## Menjalankan dari source

```bash
npm start
```

## Catatan

- Halaman dimuat lewat protokol `jaksa://app/` agar penyimpanan lokal punya
  origin yang stabil.
- `nodeIntegration` dimatikan; game hanya mendapat akses ke halaman web.
- Tautan peraturan eksternal dibuka di browser default.
- Progres disimpan di `localStorage` Electron dan dipisahkan per profil pemain.
- Ikon dan metadata versi ditanamkan ke executable Windows lewat
  `desktop/patch-exe.mjs` setelah proses packaging.
- Build belum ditandatangani secara digital. Windows SmartScreen dapat
  menampilkan peringatan saat berkas pertama kali dijalankan.
