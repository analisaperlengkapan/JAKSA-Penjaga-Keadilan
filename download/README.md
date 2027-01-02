# Berkas Unduhan

Folder ini menyimpan APK rilis terbaru agar halaman `download.html` dapat
digunakan langsung di GitHub Pages.

## Berkas saat ini

- `JAKSA-Penjaga-Keadilan-v13.1.0.apk`
- `JAKSA-Penjaga-Keadilan-v13.1.0.apk.sha256`

Isinya sama dengan versi web 13.1.0 dan bisa dipasang langsung di atas APK
12.5.0 sampai 12.9.1. APK versi 11 harus dihapus dulu dari perangkat karena
ditandatangani dengan sertifikat yang berbeda.

## Membuat ulang

```bash
./scripts/build-apk.sh
```

Skrip tersebut membangun APK rilis, menyalinnya ke folder ini, dan membuat
checksum SHA-256. Setelah itu perbarui versi, ukuran, dan blok `<code>` SHA-256
di `download.html` bila nomor versi berubah.

## Catatan

APK ditandatangani dengan debug keystore bila `android/keystore.properties`
tidak tersedia. Setiap komputer membuat debug keystore sendiri, jadi APK dari
komputer lain tidak bisa dipasang sebagai pembaruan. Untuk distribusi publik,
gunakan keystore rilis sendiri dan pertimbangkan mengunggah APK ke GitHub
Releases alih-alih menyimpannya di Git.
