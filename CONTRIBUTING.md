# Panduan Kontribusi

Terima kasih sudah ingin membantu **JAKSA: Penjaga Keadilan**.

## Melaporkan bug

Sertakan:

- langkah yang dilakukan,
- hasil yang diharapkan dan hasil sebenarnya,
- perangkat/browser (misalnya Chrome Android 14 atau Firefox 128),
- tangkapan layar bila memungkinkan.

## Mengusulkan cerita atau koreksi hukum

- Jelaskan bab/adegan yang ingin diubah.
- Cantumkan dasar hukum atau sumber resmi bila koreksi menyangkut materi hukum.
- Ingat bahwa seluruh nama, tempat, dan peristiwa dalam cerita adalah fiksi.

## Mengembangkan kode

1. Fork repositori dan buat branch baru.
2. Jalankan server lokal:
   ```bash
   ./scripts/serve.sh 8000
   ```
3. Lakukan perubahan pada HTML/CSS/JS di root. Tidak ada proses build web.
4. Periksa sintaks JavaScript:
   ```bash
   for f in js/*.js; do node --check "$f"; done
   ```
5. Untuk perubahan Android:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```
6. Buka pull request dengan deskripsi perubahan dan langkah pengujian.

## Gaya penulisan

- Gunakan bahasa Indonesia yang jelas dan konsisten.
- Pertahankan nada cerita yang sudah ada: tenang, reflektif, dan tidak sensasional.
- Jangan menambahkan dependensi eksternal tanpa diskusi terlebih dahulu.
- Jangan meng-commit build output, keystore, atau berkas rahasia.

## Lisensi kontribusi

Dengan mengirim kontribusi, kamu menyetujui kontribusi tersebut dapat
didistribusikan di bawah lisensi yang sama dengan proyek ini.
