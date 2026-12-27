# Panduan Kontribusi

Terima kasih sudah ingin membantu **JAKSA: Penjaga Keadilan**.

## Melaporkan bug

Sertakan:

- langkah yang dilakukan,
- hasil yang diharapkan dan hasil sebenarnya,
- perangkat/browser (misalnya Chrome Android 14 atau Firefox 128),
- tangkapan layar bila memungkinkan.

## Mengusulkan cerita atau koreksi hukum

- Jelaskan bab/adegan yang ingin diubah, sebutkan nomor babnya (misalnya
  `5302`) bila ada.
- Cantumkan dasar hukum atau sumber resmi bila koreksi menyangkut materi hukum.
- Ingat bahwa seluruh nama, tempat, dan peristiwa dalam cerita adalah fiksi.

## Mengembangkan kode

1. Fork repositori dan buat branch baru.
2. Jalankan server lokal:
   ```bash
   ./scripts/serve.sh 8000
   ```
3. Lakukan perubahan pada HTML/CSS/JS di root. Cerita ditulis di `story/*.txt`
   (format: `story/README.md`); jangan mengedit `js/vn-data.js` langsung.
4. Kompilasi dan periksa:
   ```bash
   npm run build:story
   npm run check:story
   npm run build:pwa
   for f in js/*.js; do node --check "$f"; done
   python3 scripts/check_links.py
   ```
5. Untuk perubahan Android:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```
6. Buka pull request dengan deskripsi perubahan dan langkah pengujian.

## Gaya penulisan

- Gunakan bahasa Indonesia yang jelas dan konsisten.
- Jaga nada cerita: menegangkan tetapi tidak sensasional, dan prosedurnya
  akurat menurut peraturan yang berlaku.
- Jangan memakai nama orang, perusahaan, atau negara nyata untuk tokoh fiksi.
- Jangan menambahkan dependensi eksternal tanpa diskusi terlebih dahulu.
- Jangan meng-commit build output (kecuali `js/vn-data.js` hasil
  `npm run build:story`), keystore, atau berkas rahasia.

## Lisensi kontribusi

Dengan mengirim kontribusi, kamu menyetujui kontribusi tersebut dapat
didistribusikan di bawah lisensi yang sama dengan proyek ini.
