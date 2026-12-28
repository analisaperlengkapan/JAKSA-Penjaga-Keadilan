/* Service worker JAKSA: game tetap bisa dimainkan tanpa internet.
   Halaman: jaringan dulu supaya versi terbaru selalu dipakai, lalu simpanan bila luring.
   Berkas inti (JS, CSS, font): disimpan saat pemasangan, satu tempat per versi.
   Gambar: disimpan ketika pertama kali tampil, atau semuanya sekaligus setelah game dipasang (lihat js/pwa.js).
   Daftar di antara tanda BERKAS ditulis oleh scripts/build-pwa.mjs; jangan disunting langsung. */
'use strict';
/* BERKAS:mulai */
const VERSI = '4f44b3b6';
const INTI = [
 "classic.html",
 "download.html",
 "fonts/marcellus.woff2",
 "fonts/plus-jakarta-sans.woff2",
 "ikon/ikon-192.png",
 "index.html",
 "js/audio.js?v=1f14feb6",
 "js/color_arcs.js?v=ab7072d5",
 "js/data.js?v=980431cc",
 "js/game.js?v=7104726f",
 "js/profile.js?v=7c8a32e1",
 "js/pwa.js?v=d7f9712e",
 "js/vn-data.js?v=4be939f7",
 "js/vn-media.js?v=f07bad67",
 "js/vn-rules.js?v=1564ed0b",
 "js/vn.js?v=3d467e7d",
 "klasik.css?v=040cfb5e",
 "profile.css?v=34fb9f20",
 "pwa.css?v=8820377d",
 "styles.css?v=bfe314a2",
 "unslop.css?v=6eb575f0",
 "vn.css?v=8c142262"
];
const GAMBAR = {
 "img/bukti/akta.webp": "954c2884",
 "img/bukti/amplop.webp": "e4fe4d27",
 "img/bukti/arbitrase.webp": "0bc7a0ae",
 "img/bukti/arsip-merah.webp": "fafd0b0b",
 "img/bukti/audio.webp": "3ff12056",
 "img/bukti/autopsi.webp": "cb86049c",
 "img/bukti/bagan-saham.webp": "eb154f98",
 "img/bukti/batch.webp": "cc2ef789",
 "img/bukti/buku-besar.webp": "47b614d7",
 "img/bukti/buku-nakhoda.webp": "3f6d8aca",
 "img/bukti/buku-tulis.webp": "9b739dc7",
 "img/bukti/cermin.webp": "132d1e12",
 "img/bukti/diska.webp": "c058d1be",
 "img/bukti/dna.webp": "ff67fa1f",
 "img/bukti/dokumen-niat.webp": "7c3ebd64",
 "img/bukti/dompet-digital.webp": "84b1bb89",
 "img/bukti/dosir.webp": "9de1b632",
 "img/bukti/draf.webp": "dfc1c167",
 "img/bukti/dua-ponsel.webp": "197eecbe",
 "img/bukti/faktur.webp": "6e751741",
 "img/bukti/flashdisk.webp": "6df6522d",
 "img/bukti/foto-lapangan.webp": "7b2416a6",
 "img/bukti/gps.webp": "97cb9810",
 "img/bukti/halaman-agenda.webp": "99948ea6",
 "img/bukti/hibah.webp": "1ae1384b",
 "img/bukti/identitas.webp": "49d37ae0",
 "img/bukti/indeks.webp": "b3099e4d",
 "img/bukti/infus.webp": "9446bbb4",
 "img/bukti/jam.webp": "efc12a19",
 "img/bukti/kabel.webp": "c75a8442",
 "img/bukti/kalender.webp": "f3261934",
 "img/bukti/kapal-kargo.webp": "10020783",
 "img/bukti/kapal-nelayan.webp": "69f70a0d",
 "img/bukti/kartu-akses.webp": "0b32fc46",
 "img/bukti/kartu-pegawai.webp": "76e26b78",
 "img/bukti/kesaksian.webp": "7b219e02",
 "img/bukti/kirana.webp": "fd5a1057",
 "img/bukti/kode.webp": "d0a6bdaa",
 "img/bukti/kotak-berkas.webp": "42d07382",
 "img/bukti/kotak-suara.webp": "bd62afc3",
 "img/bukti/kripto.webp": "fbb8384e",
 "img/bukti/kunci-kuno.webp": "05b7a1ad",
 "img/bukti/kunci-usb.webp": "420f2cf5",
 "img/bukti/laptop-bukti.webp": "794a6c4b",
 "img/bukti/lelang.webp": "c9e06395",
 "img/bukti/log-layar.webp": "f7e5f383",
 "img/bukti/manifes.webp": "e5c950fb",
 "img/bukti/memo.webp": "7a3fbfd3",
 "img/bukti/menara-sinyal.webp": "9a77f14d",
 "img/bukti/merpati.webp": "38501227",
 "img/bukti/nota.webp": "38e52853",
 "img/bukti/paket.webp": "0e29894d",
 "img/bukti/papan-jaringan.webp": "3964e085",
 "img/bukti/paspor.webp": "00a04a1b",
 "img/bukti/pelat-kapal.webp": "cd9f9949",
 "img/bukti/penyadap.webp": "7515a712",
 "img/bukti/perekam.webp": "2a950bb4",
 "img/bukti/perwalian.webp": "89f254f2",
 "img/bukti/peta-dunia.webp": "cd0793ae",
 "img/bukti/peta-lahan.webp": "52ac0f72",
 "img/bukti/podium.webp": "0f24757e",
 "img/bukti/ponsel.webp": "46d2be51",
 "img/bukti/putusan-lama.webp": "6fb688e7",
 "img/bukti/ransel.webp": "2d454e4c",
 "img/bukti/rekening.webp": "4039171a",
 "img/bukti/resi.webp": "5dac5558",
 "img/bukti/sampel-air.webp": "2eabd6b4",
 "img/bukti/sandi.webp": "d3a742f6",
 "img/bukti/satelit.webp": "a0108b6e",
 "img/bukti/server-bukti.webp": "a10e9b9c",
 "img/bukti/swafoto.webp": "9e31fa84",
 "img/bukti/tagihan.webp": "b816dc96",
 "img/bukti/tanda-tangan.webp": "870e47b9",
 "img/bukti/target.webp": "cfe50984",
 "img/bukti/tato.webp": "b95fbda4",
 "img/bukti/tenda.webp": "cbaea819",
 "img/bukti/tes-lab.webp": "145d892b",
 "img/bukti/timbangan.webp": "078126a3",
 "img/bukti/tongkang.webp": "6882a83e",
 "img/bukti/uang.webp": "3604d2a2",
 "img/bukti/utang.webp": "8c8c1d50",
 "img/bukti/warkah.webp": "26b8b551",
 "img/bukti/yayasan.webp": "b807333d",
 "img/latar/agung-malam.webp": "92fd8696",
 "img/latar/agung-siang.webp": "ae2b70ee",
 "img/latar/akhir-kelam.webp": "d108b274",
 "img/latar/akhir-terang.webp": "b204a028",
 "img/latar/analisis.webp": "b43957c4",
 "img/latar/anjungan.webp": "f2e34eb0",
 "img/latar/arbitrase.webp": "cb18b61d",
 "img/latar/arsip-malam.webp": "ea64b28a",
 "img/latar/arsip-siang.webp": "c46aa439",
 "img/latar/atap.webp": "8bd072ef",
 "img/latar/aula.webp": "ee99268c",
 "img/latar/balai-desa.webp": "dd3bff5d",
 "img/latar/bandara.webp": "b828d745",
 "img/latar/bekas-gedung.webp": "2b9ee141",
 "img/latar/blok-sel.webp": "9089cbf3",
 "img/latar/bundaran.webp": "6cd93669",
 "img/latar/den-haag.webp": "1dfc7875",
 "img/latar/dermaga-malam.webp": "ea2f94fc",
 "img/latar/desa-siang.webp": "58681006",
 "img/latar/gudang.webp": "3fb965cc",
 "img/latar/halaman.webp": "2c964067",
 "img/latar/hotel-kamar.webp": "17376248",
 "img/latar/hotel-malam.webp": "825afc80",
 "img/latar/istana-malam.webp": "7ec97537",
 "img/latar/istana.webp": "029c5cb7",
 "img/latar/jalan-lintas.webp": "f2eeba3d",
 "img/latar/jalan-malam.webp": "99f21e47",
 "img/latar/judul.webp": "b20c70a3",
 "img/latar/kantor-malam.webp": "2301ef5b",
 "img/latar/kantor-siang.webp": "8c07bf9f",
 "img/latar/kapal-palka.webp": "05390449",
 "img/latar/kedai-pelabuhan.webp": "a56ff0dd",
 "img/latar/kos.webp": "4de4f292",
 "img/latar/kotak-deposit.webp": "ebe682db",
 "img/latar/laut-malam.webp": "540b0f7d",
 "img/latar/lobi.webp": "3c61aac7",
 "img/latar/mahkamah.webp": "a8614e5f",
 "img/latar/makam.webp": "be2504df",
 "img/latar/masjid.webp": "ba253df5",
 "img/latar/menara.webp": "8160727e",
 "img/latar/muara.webp": "0d000311",
 "img/latar/parlemen.webp": "d6012e8e",
 "img/latar/pasar-siang.webp": "1ca07cd7",
 "img/latar/pasar-subuh.webp": "0cb57774",
 "img/latar/pelabuhan-malam.webp": "853728ba",
 "img/latar/pelabuhan.webp": "d0a23ddd",
 "img/latar/pendopo.webp": "b0815553",
 "img/latar/periksa.webp": "215ed152",
 "img/latar/pesisir.webp": "17747def",
 "img/latar/pleno.webp": "5927ace9",
 "img/latar/posko-malam.webp": "8cfed093",
 "img/latar/posko.webp": "c8e7030b",
 "img/latar/rapat-agung.webp": "f117e2ca",
 "img/latar/rs-kamar.webp": "80c463dc",
 "img/latar/rs-lab.webp": "b0d9ab96",
 "img/latar/rs-lorong.webp": "fe7b7115",
 "img/latar/ruang-keluarga.webp": "334967ae",
 "img/latar/ruang-kepala.webp": "863f87fd",
 "img/latar/ruang-perang.webp": "dd4e7a98",
 "img/latar/ruang-rapat.webp": "afca7bbf",
 "img/latar/ruang-tunggu.webp": "138031ca",
 "img/latar/rumah-jahit.webp": "a521b52a",
 "img/latar/rumah-malam.webp": "853be422",
 "img/latar/server.webp": "f7f30ddf",
 "img/latar/sidang.webp": "407dce03",
 "img/latar/smelter.webp": "0a0d97d2",
 "img/latar/tahanan.webp": "377539d5",
 "img/latar/tekstur-gabus.webp": "872d9c0c",
 "img/latar/terminal.webp": "aae64ecb",
 "img/latar/tinggi-malam.webp": "e6afd1c2",
 "img/latar/tinggi-siang.webp": "c681722f",
 "img/latar/vila-danau.webp": "f1cb2f12",
 "img/latar/vila-pinus.webp": "42771046",
 "img/latar/warung.webp": "86952c60",
 "img/tokoh/agus.webp": "3269f00a",
 "img/tokoh/aldo.webp": "91afe2dc",
 "img/tokoh/andi.webp": "16881a5a",
 "img/tokoh/arief.webp": "38ab4750",
 "img/tokoh/arifin.webp": "eea1884f",
 "img/tokoh/ashdown.webp": "fa9b241c",
 "img/tokoh/auditor.webp": "efa6cbb3",
 "img/tokoh/ayu.webp": "84e33a12",
 "img/tokoh/bagas-2.webp": "23989e65",
 "img/tokoh/bagas.webp": "2a4baed1",
 "img/tokoh/bantuan-toga.webp": "7b9c4de9",
 "img/tokoh/bantuan.webp": "41a2f7e4",
 "img/tokoh/baskara.webp": "3cc68e49",
 "img/tokoh/benny.webp": "9f6c22e1",
 "img/tokoh/bondan.webp": "fb518eb6",
 "img/tokoh/boni.webp": "5b7f8e94",
 "img/tokoh/brenner.webp": "f357d3e0",
 "img/tokoh/bupati.webp": "352fde17",
 "img/tokoh/citra.webp": "fb7aca86",
 "img/tokoh/danakilat.webp": "3b3010e4",
 "img/tokoh/darmi.webp": "f1acdba4",
 "img/tokoh/darsa.webp": "4688e48e",
 "img/tokoh/darto.webp": "faf14d8e",
 "img/tokoh/delaine.webp": "b586cefb",
 "img/tokoh/dimas-2.webp": "9ae0fc00",
 "img/tokoh/dimas-3.webp": "c9f0962e",
 "img/tokoh/dimas-4.webp": "8564be74",
 "img/tokoh/dimas.webp": "e49ae34e",
 "img/tokoh/dodi.webp": "4bd9fc7e",
 "img/tokoh/endah-2.webp": "147e2db1",
 "img/tokoh/endah-wakajati.webp": "cd545493",
 "img/tokoh/endah.webp": "a60f5472",
 "img/tokoh/fadli.webp": "95a8f082",
 "img/tokoh/fajar.webp": "d54452bd",
 "img/tokoh/ferdinand.webp": "9ff4299d",
 "img/tokoh/fikri.webp": "b3b33e5d",
 "img/tokoh/forensik.webp": "439ed427",
 "img/tokoh/galang.webp": "08f3bdb5",
 "img/tokoh/garda.webp": "c0a0d1cf",
 "img/tokoh/gubernur.webp": "2e1fd0b1",
 "img/tokoh/gunadi.webp": "2d30b164",
 "img/tokoh/hadi-toga.webp": "668eaca9",
 "img/tokoh/hadi.webp": "3d7f9809",
 "img/tokoh/hakim.webp": "b5d4c6f3",
 "img/tokoh/hartono.webp": "ddf8f51c",
 "img/tokoh/harun-sipil.webp": "061ebed8",
 "img/tokoh/harun.webp": "2cbcdf7c",
 "img/tokoh/hasan.webp": "e6f4539a",
 "img/tokoh/hendarto.webp": "0a5f2c88",
 "img/tokoh/hendra.webp": "707e190b",
 "img/tokoh/heru.webp": "549399a4",
 "img/tokoh/ibu.webp": "a2d9eb1d",
 "img/tokoh/irawati.webp": "7ca587e1",
 "img/tokoh/iskandar.webp": "be6d3c84",
 "img/tokoh/iyah.webp": "cde8949e",
 "img/tokoh/jarot.webp": "5f59cca6",
 "img/tokoh/johan-tahanan.webp": "2283ed68",
 "img/tokoh/johan.webp": "11d7bc5c",
 "img/tokoh/jurukunci.webp": "a39a3d34",
 "img/tokoh/kael.webp": "85e4ce35",
 "img/tokoh/kaswadi.webp": "c1be8533",
 "img/tokoh/kecil/agus.webp": "e627d119",
 "img/tokoh/kecil/aldo.webp": "907223aa",
 "img/tokoh/kecil/andi.webp": "398b55d7",
 "img/tokoh/kecil/arief.webp": "047369b7",
 "img/tokoh/kecil/arifin.webp": "1323cccd",
 "img/tokoh/kecil/ashdown.webp": "38276f4c",
 "img/tokoh/kecil/auditor.webp": "68c9f623",
 "img/tokoh/kecil/ayu.webp": "21d652b9",
 "img/tokoh/kecil/bagas-2.webp": "0aa57bcb",
 "img/tokoh/kecil/bagas.webp": "38292b20",
 "img/tokoh/kecil/bantuan.webp": "c36b9abc",
 "img/tokoh/kecil/baskara.webp": "5851db86",
 "img/tokoh/kecil/benny.webp": "d4b5adf8",
 "img/tokoh/kecil/bondan.webp": "f0cc7cfc",
 "img/tokoh/kecil/boni.webp": "9a422227",
 "img/tokoh/kecil/brenner.webp": "d22a01db",
 "img/tokoh/kecil/bupati.webp": "a26cc632",
 "img/tokoh/kecil/citra.webp": "520d8bfd",
 "img/tokoh/kecil/danakilat.webp": "6fed6518",
 "img/tokoh/kecil/darmi.webp": "68917e1e",
 "img/tokoh/kecil/darsa.webp": "9d71de69",
 "img/tokoh/kecil/darto.webp": "707e83a8",
 "img/tokoh/kecil/delaine.webp": "e79a36a1",
 "img/tokoh/kecil/dimas-2.webp": "92535fab",
 "img/tokoh/kecil/dimas-3.webp": "92535fab",
 "img/tokoh/kecil/dimas-4.webp": "92535fab",
 "img/tokoh/kecil/dimas.webp": "92535fab",
 "img/tokoh/kecil/dodi.webp": "e5eb06e5",
 "img/tokoh/kecil/endah-2.webp": "ea94f2c0",
 "img/tokoh/kecil/endah-wakajati.webp": "5f6ff09c",
 "img/tokoh/kecil/endah.webp": "5f6ff09c",
 "img/tokoh/kecil/fadli.webp": "8f0da21b",
 "img/tokoh/kecil/fajar.webp": "de033d68",
 "img/tokoh/kecil/ferdinand.webp": "d778bd86",
 "img/tokoh/kecil/fikri.webp": "1ebfa760",
 "img/tokoh/kecil/forensik.webp": "a2c9fb1a",
 "img/tokoh/kecil/galang.webp": "106a14dd",
 "img/tokoh/kecil/garda.webp": "23bf5330",
 "img/tokoh/kecil/gubernur.webp": "63a3fcf4",
 "img/tokoh/kecil/gunadi.webp": "3761461f",
 "img/tokoh/kecil/hadi.webp": "a0e5cd63",
 "img/tokoh/kecil/hakim.webp": "f61cffe6",
 "img/tokoh/kecil/hartono.webp": "e702db10",
 "img/tokoh/kecil/harun.webp": "4db71cd9",
 "img/tokoh/kecil/hasan.webp": "5a44e669",
 "img/tokoh/kecil/hendarto.webp": "8e9c5d04",
 "img/tokoh/kecil/hendra.webp": "fc152178",
 "img/tokoh/kecil/heru.webp": "98c7d80d",
 "img/tokoh/kecil/ibu.webp": "0579d8f7",
 "img/tokoh/kecil/irawati.webp": "f8dad07b",
 "img/tokoh/kecil/iskandar.webp": "9fad1049",
 "img/tokoh/kecil/iyah.webp": "9d9d11bc",
 "img/tokoh/kecil/jarot.webp": "7dbfd991",
 "img/tokoh/kecil/johan.webp": "f14cb85d",
 "img/tokoh/kecil/jurukunci.webp": "0f717cb9",
 "img/tokoh/kecil/kael.webp": "0fe25ea3",
 "img/tokoh/kecil/kaswadi.webp": "d0aaa646",
 "img/tokoh/kecil/kirana.webp": "64b5a492",
 "img/tokoh/kecil/kobra.webp": "745504b7",
 "img/tokoh/kecil/kosim.webp": "8b6913dc",
 "img/tokoh/kecil/lamri.webp": "c484bd02",
 "img/tokoh/kecil/laras.webp": "12ff746a",
 "img/tokoh/kecil/lintang.webp": "78f9ccd6",
 "img/tokoh/kecil/marsh.webp": "44708fe5",
 "img/tokoh/kecil/maya-2.webp": "acd920f7",
 "img/tokoh/kecil/maya.webp": "9e90ccd2",
 "img/tokoh/kecil/meilani.webp": "6bc6a6d3",
 "img/tokoh/kecil/melinda.webp": "4bc6f384",
 "img/tokoh/kecil/merpati.webp": "54c346a9",
 "img/tokoh/kecil/metro.webp": "3db59a38",
 "img/tokoh/kecil/mira.webp": "2faaabf6",
 "img/tokoh/kecil/mirah.webp": "3b2a0900",
 "img/tokoh/kecil/nadia.webp": "435d1159",
 "img/tokoh/kecil/nakhoda.webp": "50635bc9",
 "img/tokoh/kecil/ningsih-2.webp": "f2deb7df",
 "img/tokoh/kecil/ningsih.webp": "0bb839c7",
 "img/tokoh/kecil/paulus.webp": "eee97399",
 "img/tokoh/kecil/penenun.webp": "ac77a6bf",
 "img/tokoh/kecil/pk.webp": "4657b559",
 "img/tokoh/kecil/pratiwi.webp": "350217d2",
 "img/tokoh/kecil/rangga.webp": "cb9ae666",
 "img/tokoh/kecil/ratih.webp": "d06ecae3",
 "img/tokoh/kecil/ratna.webp": "4f984249",
 "img/tokoh/kecil/ratri.webp": "cef6da77",
 "img/tokoh/kecil/rendra.webp": "d3ef3285",
 "img/tokoh/kecil/rennard.webp": "538769a3",
 "img/tokoh/kecil/reza.webp": "0d74999b",
 "img/tokoh/kecil/rinjani.webp": "33306403",
 "img/tokoh/kecil/rio.webp": "dfd2b4b0",
 "img/tokoh/kecil/rizal.webp": "613c265a",
 "img/tokoh/kecil/rudy.webp": "ccc8b640",
 "img/tokoh/kecil/rusdi.webp": "eef1a4c4",
 "img/tokoh/kecil/rusli.webp": "b107f5d2",
 "img/tokoh/kecil/saptono.webp": "b77eb146",
 "img/tokoh/kecil/sari.webp": "ad886b9c",
 "img/tokoh/kecil/sarpin.webp": "41bd4e13",
 "img/tokoh/kecil/sekar.webp": "e21cce86",
 "img/tokoh/kecil/seno.webp": "10f0217d",
 "img/tokoh/kecil/sinta.webp": "4b14a062",
 "img/tokoh/kecil/suara.webp": "44c01a57",
 "img/tokoh/kecil/supomo.webp": "2f0deedd",
 "img/tokoh/kecil/sutan.webp": "90e9b883",
 "img/tokoh/kecil/teddy.webp": "3dd4771f",
 "img/tokoh/kecil/teguh.webp": "f8a02b20",
 "img/tokoh/kecil/tiara.webp": "9e979613",
 "img/tokoh/kecil/tono.webp": "5afd9674",
 "img/tokoh/kecil/tuwo.webp": "82175329",
 "img/tokoh/kecil/udin.webp": "8e576314",
 "img/tokoh/kecil/utami.webp": "da6132de",
 "img/tokoh/kecil/vania.webp": "45ffe6ab",
 "img/tokoh/kecil/varga.webp": "f3aacbdb",
 "img/tokoh/kecil/vasq.webp": "992ceba1",
 "img/tokoh/kecil/wahyu.webp": "aa4e6316",
 "img/tokoh/kecil/wardah.webp": "ac9687a1",
 "img/tokoh/kecil/wexley.webp": "9921e38c",
 "img/tokoh/kecil/wibisono.webp": "4339cb1d",
 "img/tokoh/kecil/wulan.webp": "43770d38",
 "img/tokoh/kecil/yoga.webp": "4e120280",
 "img/tokoh/kecil/yudha.webp": "3f12e96f",
 "img/tokoh/kecil/yusran.webp": "5c8fb5b6",
 "img/tokoh/kirana.webp": "666a2167",
 "img/tokoh/kobra.webp": "b21517b8",
 "img/tokoh/kosim.webp": "eef15211",
 "img/tokoh/lamri.webp": "dd886def",
 "img/tokoh/laras.webp": "b61b8069",
 "img/tokoh/lintang.webp": "8c15081d",
 "img/tokoh/marsh.webp": "d43912f8",
 "img/tokoh/maya-2.webp": "112ebe58",
 "img/tokoh/maya.webp": "6165639f",
 "img/tokoh/meilani.webp": "6a447383",
 "img/tokoh/melinda.webp": "4fffe1ea",
 "img/tokoh/merpati.webp": "fb19be1d",
 "img/tokoh/metro.webp": "fe63437a",
 "img/tokoh/mira.webp": "ffe2fa1a",
 "img/tokoh/mirah.webp": "6c7d0418",
 "img/tokoh/nadia.webp": "9fe7cd3b",
 "img/tokoh/nakhoda.webp": "03ab4f68",
 "img/tokoh/ningsih-2.webp": "5ba3420a",
 "img/tokoh/ningsih.webp": "e2eb10e8",
 "img/tokoh/paulus.webp": "e28dc2ef",
 "img/tokoh/penenun.webp": "395744b8",
 "img/tokoh/pk.webp": "25b251a7",
 "img/tokoh/pratiwi.webp": "99439706",
 "img/tokoh/rangga.webp": "ec143e91",
 "img/tokoh/ratih.webp": "4b3f54a7",
 "img/tokoh/ratna.webp": "97efda56",
 "img/tokoh/ratri.webp": "d098841e",
 "img/tokoh/rendra.webp": "5cac7349",
 "img/tokoh/rennard.webp": "6817510f",
 "img/tokoh/reza.webp": "94451955",
 "img/tokoh/rinjani.webp": "d096e19f",
 "img/tokoh/rio.webp": "64606238",
 "img/tokoh/rizal.webp": "23925e10",
 "img/tokoh/rudy.webp": "42a666d2",
 "img/tokoh/rusdi.webp": "3eea48fd",
 "img/tokoh/rusli.webp": "ed0e9104",
 "img/tokoh/saptono.webp": "28e42835",
 "img/tokoh/sari.webp": "6665ebef",
 "img/tokoh/sarpin.webp": "572b7f4e",
 "img/tokoh/sekar.webp": "14c1d84c",
 "img/tokoh/seno.webp": "165a1fca",
 "img/tokoh/sinta.webp": "7f5abedc",
 "img/tokoh/suara.webp": "5d2efade",
 "img/tokoh/supomo.webp": "b64e794a",
 "img/tokoh/sutan.webp": "449eadd6",
 "img/tokoh/teddy.webp": "6dfb822b",
 "img/tokoh/teguh.webp": "69ac2fad",
 "img/tokoh/tiara.webp": "7407f942",
 "img/tokoh/tono.webp": "de15a424",
 "img/tokoh/tuwo.webp": "0b638572",
 "img/tokoh/udin.webp": "eee4c297",
 "img/tokoh/utami.webp": "a5bcb650",
 "img/tokoh/vania.webp": "d4905934",
 "img/tokoh/varga.webp": "909d5cc8",
 "img/tokoh/vasq.webp": "7fa41429",
 "img/tokoh/wahyu.webp": "57cd6e6d",
 "img/tokoh/wardah.webp": "556f0e48",
 "img/tokoh/wexley.webp": "9ba356bd",
 "img/tokoh/wibisono.webp": "f589e625",
 "img/tokoh/wulan.webp": "2e11d08a",
 "img/tokoh/yoga-sipil.webp": "cb9d183f",
 "img/tokoh/yoga.webp": "c8eb1bea",
 "img/tokoh/you-2-aspidsus.webp": "35de8b66",
 "img/tokoh/you-2-dirdik.webp": "d18dfb56",
 "img/tokoh/you-2-dirdik2.webp": "73d259f1",
 "img/tokoh/you-2-jam.webp": "22a59bc4",
 "img/tokoh/you-2-kajati.webp": "4ad2d1ed",
 "img/tokoh/you-2-plt.webp": "6a40b546",
 "img/tokoh/you-2-sagara.webp": "91fb7cee",
 "img/tokoh/you-2-sipil.webp": "366cbaa5",
 "img/tokoh/you-2-wakajati.webp": "ca1248bd",
 "img/tokoh/you-2.webp": "c83e8531",
 "img/tokoh/you-3-ja.webp": "39ab16d3",
 "img/tokoh/you-3-psl-waja.webp": "340179da",
 "img/tokoh/you-3-psl.webp": "29e5b86f",
 "img/tokoh/you-3-sipil.webp": "49dd09be",
 "img/tokoh/you-3-waja.webp": "eefe8009",
 "img/tokoh/you-ajun.webp": "db42c686",
 "img/tokoh/you-calon.webp": "cccaf421",
 "img/tokoh/you-kajari.webp": "eb806ca9",
 "img/tokoh/you-kasi.webp": "397dbe0a",
 "img/tokoh/you-kasi2.webp": "7bf398b8",
 "img/tokoh/you-kasubsi.webp": "8969b0e7",
 "img/tokoh/you-sipil.webp": "3d92ddf7",
 "img/tokoh/you-toga.webp": "16cac8f2",
 "img/tokoh/you.webp": "fea2fd27",
 "img/tokoh/yudha.webp": "365b74fc",
 "img/tokoh/yusran.webp": "7a7f68d1"
};
/* BERKAS:akhir */

const AWALAN = 'jaksa-pk-'; // satu origin GitHub Pages bisa memuat proyek lain; hanya sentuh simpanan sendiri
const CACHE_INTI = AWALAN + 'inti-' + VERSI;
const CACHE_GAMBAR = AWALAN + 'gambar';
const AKAR = new URL('./', self.location.href);
const alamat = (jalur) => new URL(jalur, AKAR).href;
const alamatGambar = (jalur) => alamat(jalur + '?r=' + GAMBAR[jalur]);
const jalurDari = (url) => decodeURIComponent(url.pathname.slice(AKAR.pathname.length));

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE_INTI);
    // Alamat bertanda versi (?v=) isinya tidak pernah berubah, jadi boleh memakai simpanan peramban.
    await c.addAll(INTI.map((u) => new Request(alamat(u), { cache: u.includes('?v=') ? 'default' : 'no-cache' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const nama of await caches.keys()) {
      if (nama.startsWith(AWALAN) && nama !== CACHE_INTI && nama !== CACHE_GAMBAR) await caches.delete(nama);
    }
    // Buang gambar yang sudah berganti atau tidak dipakai lagi; sisanya tidak perlu diunduh ulang.
    const dipakai = new Set(Object.keys(GAMBAR).map(alamatGambar));
    const c = await caches.open(CACHE_GAMBAR);
    for (const r of await c.keys()) if (!dipakai.has(r.url)) await c.delete(r);
    await self.clients.claim();
  })());
});

async function halaman(req) {
  const inti = await caches.open(CACHE_INTI);
  const simpanan = async () => (await inti.match(req, { ignoreSearch: true })) || (await inti.match(alamat('index.html')));
  const jaringan = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin', redirect: 'manual' });
  const batas = new Promise((ok) => setTimeout(ok, 4000)); // sinyal lemah: jangan biarkan layar kosong
  try {
    const res = await Promise.race([jaringan, batas]);
    if (res && res.status < 500) return res;
  } catch (err) { /* luring */ }
  jaringan.catch(() => {});
  return (await simpanan()) || jaringan;
}

async function gambar(jalur, e) {
  const kunci = alamatGambar(jalur);
  const c = await caches.open(CACHE_GAMBAR);
  const ada = await c.match(kunci);
  if (ada) return ada;
  let res;
  try {
    res = await fetch(kunci);
  } catch (err) {
    // Luring dan belum pernah tersimpan: beri gambar kosong supaya tidak muncul ikon gambar rusak.
    if (e.request.destination !== 'image') throw err;
    return new Response('<svg xmlns="http://www.w3.org/2000/svg" width="8" height="10"/>', { headers: { 'content-type': 'image/svg+xml' } });
  }
  if (res.ok) e.waitUntil(c.put(kunci, res.clone()).catch(() => {})); // ruang penuh: tampilkan saja tanpa menyimpan
  return res;
}

async function inti(req) {
  const c = await caches.open(CACHE_INTI);
  const ada = await c.match(req);
  if (ada) return ada;
  try {
    return await fetch(req);
  } catch (err) {
    return (await c.match(req, { ignoreSearch: true })) || Response.error();
  }
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== AKAR.origin || !url.pathname.startsWith(AKAR.pathname) || req.headers.has('range')) return;
  const jalur = jalurDari(url);
  if (jalur.startsWith('download/')) return; // berkas APK tidak ikut disimpan
  if (req.mode === 'navigate') e.respondWith(halaman(req));
  else if (GAMBAR[jalur]) e.respondWith(gambar(jalur, e));
  else e.respondWith(inti(req));
});

self.addEventListener('message', (e) => {
  if (!e.data || !e.ports[0]) return;
  // Apakah halaman yang terbuka sudah memakai berkas dari versi ini?
  if (e.data.jenis === 'cek-versi') {
    const punya = new Set(INTI.map(alamat));
    e.ports[0].postMessage(e.data.berkas.every((u) => punya.has(u)));
  }
  // Gambar apa saja yang belum tersimpan? Halaman lalu memintanya satu per satu.
  if (e.data.jenis !== 'gambar-kurang') return;
  e.waitUntil((async () => {
    const c = await caches.open(CACHE_GAMBAR);
    const ada = new Set((await c.keys()).map((r) => r.url));
    e.ports[0].postMessage(Object.keys(GAMBAR).filter((j) => !ada.has(alamatGambar(j))));
  })());
});
