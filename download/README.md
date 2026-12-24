# Berkas Unduhan

Folder ini menyimpan APK rilis terbaru agar halaman `download.html` dapat
digunakan langsung di GitHub Pages.

## Berkas saat ini

- `JAKSA-Penjaga-Keadilan-v11.0.4.apk`
- `JAKSA-Penjaga-Keadilan-v11.0.4.apk.sha256`

APK ini masih berisi cerita versi 11. Kode sumber sudah versi 12.1.0 (rombak
total); jalankan skrip di bawah untuk membuat `JAKSA-Penjaga-Keadilan-v12.1.0.apk`.

## Membuat ulang

```bash
./scripts/build-apk.sh
```

Skrip tersebut membangun APK rilis, menyalinnya ke folder ini, dan membuat
checksum SHA-256. Setelah itu perbarui versi, ukuran, dan blok `<code>` SHA-256
di `download.html` bila nomor versi berubah.

## Catatan

APK ditandatangani dengan debug keystore bila `android/keystore.properties`
tidak tersedia. Untuk distribusi publik, gunakan keystore rilis sendiri dan
pertimbangkan mengunggah APK ke GitHub Releases alih-alih menyimpannya di Git.
