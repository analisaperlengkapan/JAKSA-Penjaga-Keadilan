# Format Naskah JAKSA

Seluruh cerita visual novel ditulis di folder ini sebagai berkas teks biasa,
lalu dikompilasi menjadi `js/vn-data.js` (`window.VN_DATA`) yang dibaca mesin
`js/vn.js`. Jangan mengedit `js/vn-data.js` dengan tangan.

```bash
npm run build:story   # kompilasi story/*.txt -> js/vn-data.js, lalu perbarui sw.js
npm run check:story   # validasi + simulasi ribuan permainan
node scripts/build-story.mjs --check   # validasi saja, tanpa menulis
```

Berkas dibaca berurutan menurut nama (`00-meta.txt`, `10-saga1a.txt`, ...).
Satu saga boleh dipecah ke beberapa berkas: konteks saga dan akta berlanjut ke
berkas berikutnya. Contoh: Saga II ada di `20-saga2a.txt`, `21-saga2b.txt`, dan
`22-saga2c.txt`; Akta 16 ada di `30c-saga3-sagara.txt`, dibaca di antara
`30b-saga3-tenda.txt` dan `31-saga3b.txt`; Saga VII di `70-saga7a.txt` sampai `72-saga7c.txt`. Nomor
`@@ACT` harus berurutan di seluruh berkas, jadi menyisipkan akta di tengah
berarti menomori ulang akta sesudahnya.

Rancangan alur, tokoh, dan twist ada di [`docs/STORY.md`](../docs/STORY.md).

## Aturan isi

- Semua tokoh, perusahaan, negara asing, dan organisasi adalah **fiksi**.
  Lembaga negara Indonesia boleh disebut sebagai institusi, tidak sebagai orang
  nyata.
- Setiap pilihan wajib punya akibat (`>`) dan penjelasan hukum (`!`). Penjelasan
  merujuk aturan yang berlaku, antara lain UU 20/2025 (KUHAP), UU 1/2023
  (KUHP), dan UU 1/2026 (Penyesuaian Pidana).
- Pilihan terbaik bernilai 10 poin, pilihan cukup 4–7, pilihan buruk 0–3.

## Baris umum

| Bentuk | Arti |
| --- | --- |
| `// teks` | Komentar, diabaikan. |
| `META kunci: nilai` | Metadata game: `title`, `subtitle`, `tagline`, `intro`, `disclaimer`, `creator`, `defaultname`, `closing`. |
| `@@RANK 0.9 \| Nama \| Keterangan` | Peringkat akhir menurut persentase poin (0..1). |

## Blok

Blok dibuka dengan nama blok dan ditutup dengan `@@END`. Kolom dipisah `|`.

```text
@@CAST
kunci | Nama Lengkap | Inisial | Jabatan · Satuan | Label singkat | #warna | tampilan | Perkenalan satu kalimat.
@@END
```

Token **tampilan** (boleh lebih dari satu, dipisah spasi) adalah catatan
penampilan tokoh untuk pembuat gambar: `hijab`, `glasses`, `short`, `long`,
`bun`, `grey`, `bald`, `mustache`, `beard`, `cap`, `peci`, `suit`, `police`,
`child`, `shadow`, `blond`, `pale`.

Setiap tokoh baru butuh potret `img/tokoh/<kunci>.webp` (640×800, latar
transparan) dan `img/tokoh/kecil/<kunci>.webp` (256×256). Setiap bukti baru
didaftarkan pada satu foto di `js/vn-media.js`. Latar bab dipilih dari nama
`@place` dan jam di `@time`. Jalankan `node scripts/check-media.mjs` untuk
menemukan gambar yang belum ada.

| Blok | Isi per baris |
| --- | --- |
| `@@CAST` | Tokoh (8 kolom, lihat di atas). |
| `@@GLOSS` | `istilah @bab \| definisi` untuk glosarium. `@bab` adalah id bab pertama yang memakai istilah itu; istilah baru tampil setelah bab itu dibuka. |
| `@@REF` | `sumber @bab \| judul \| catatan` untuk rujukan hukum, dengan aturan `@bab` yang sama. |
| `@@JENJANG` | Tangga jabatan: `kunci \| jabatan \| tingkat \| pangkat \| tugas \| dasar hukum`, urut dari paling rendah ke paling tinggi. Tampil di tab **Karier** dan baris "Tugas jabatan" pada kartu bab. |
| `@@PENGHARGAAN` | Penghargaan di Rapor: `kunci \| nama \| alasan \| kapan diserahkan \| bab awal \| bab diterima \| predikat atau - \| syarat`. Syaratnya dihitung dari masa kerja antara kedua bab itu: `P` ketepatan selama masa itu, sedangkan `S`, `W`, dan jejak dibaca saat penghargaan diterima. |
| `@@JABATAN` | Jabatan yang berubah menurut waktu cerita: `kunci @bab [?syarat] \| jabatan · satuan \| label \| perkenalan`. Baris terakhir yang babnya sudah dibuka dan syaratnya cocok dipakai di papan nama dan tab Tokoh. Perkenalan boleh dikosongkan. `@bab` boleh diganti kunci akhir cerita untuk jabatan yang hanya berlaku di epilog itu. |
| `@@CALLBACKS` | Beat yang ditambahkan ke epilog setiap akhir saga dan akhir final, misalnya `bagas [?final_tiba ?bagas_pulih]: ...`. Beri syarat `?final_tiba` agar hanya tampil di akhir final. |

## Bukti dan pohon perkara

```text
@@CLUE b_buku_kas | Buku kas desa | Catatan tulisan tangan sekdes yang tidak cocok dengan laporan resmi.
@@NODE tono | Tono Sutisna | 1 | Sekdes, pemalsu laporan | ?b_buku_kas|b_ttd_tempel
@@LINK seno | tono | Adik ipar; faktur dibuat di kantor desa | ?b_invoice_tunas
```

- `@@CLUE id | nama | deskripsi`: bukti yang muncul di tab **Bukti** saat flag
  `id` diperoleh.
- `@@NODE id | nama | tingkat | peran | syarat`: simpul di tab **Pohon
  Perkara**. Tingkat 1 = akar serabut sampai 7 = kanopi.
- `@@LINK dari | ke | label | syarat`: garis antarsimpul. Kedua ujung harus
  berupa `@@NODE`.

## Saga, akta, dan bab

```text
@@SAGA 5 | Mahkota | Ekstrem | Jakarta, pusat kekuasaan. ...
@start 5101
@stats S=76 W=68 T=60
@flags b_akta_berkah bagas_pulih ...

@@ACT 18 | Merpati | Perempuan yang memilihkan musuh untukmu | Wakil Jaksa Agung · Jaksa Utama · Kejaksaan Agung
@summary Pengirim amplop merpati membuka wajahnya.
@promote Presiden mengangkatmu sebagai Wakil Jaksa Agung atas usul Jaksa Agung.
@jenjang wakilja
```

- `@@SAGA n | judul | tingkat | ringkasan`, lalu `@start` (bab pertama),
  `@stats` (Satya, Wicaksana, ancaman awal bila saga dimulai dari menu),
  dan `@flags` (jejak kanonik saga sebelumnya untuk pemain yang memulai dari
  tengah).
- `@@ACT n | judul | motif | jabatan · pangkat · satuan`, lalu `@jenjang`
  (kunci dari `@@JENJANG`, wajib) dan opsional `@summary`, `@promote`,
  `@difficulty`.
- `@promote` menceritakan **bagaimana** jabatan akta itu dicapai: mutasi,
  promosi, atau kenaikan pangkat, termasuk pindah satuan kerja. Teksnya tampil
  sebagai "Surat keputusan" di kartu bab pertama akta. Bila kosong dan jabatan
  berubah dari akta sebelumnya, kompiler mengisinya dengan "Jabatan baru: ...".
- Jenjang akta tidak boleh turun dari akta sebelumnya (galat kompilasi). Bab
  boleh menimpa jenjang aktanya dengan `@jenjang` bila tokoh menjabat sementara,
  misalnya Wakajati yang menjadi Plt. Kajati; pasangkan dengan `@echelon`.

### Tangga jabatan dan mutasi

Tujuh belas jenjang di `00-meta.txt` mengikuti pola karier jaksa: calon jaksa,
jaksa fungsional Pidum dan Pidsus, Kasubsi, Kasi, Plt. Kajari, Kajari,
Aspidsus, Wakajati, Plt. Kajati, Kajati, Direktur Penyidikan, Plt. JAM Pidsus,
JAM Pidsus, Wakil Jaksa Agung, Plt. Jaksa Agung, dan Jaksa Agung. Satuan kerja
(kolom ketiga jabatan akta) sebaiknya berganti saat jenjang naik, karena dalam
praktik kenaikan jabatan disertai mutasi (*tour of duty* dan *tour of area*).
Bila tokoh tetap di satuan kerja yang sama, jelaskan alasannya di `@promote`.

### Alur calon jaksa, pangkat, dan sanksi

Acuannya PP 46/2026 tentang Manajemen Kepegawaian Jaksa.

- Urutannya: diangkat dengan formasi calon jaksa dan bekerja di satuan kerja pertama,
  dipanggil PPPJ di Badiklat, lulus dan diangkat Jaksa Agung, mengucapkan sumpah, lalu
  ditempatkan (Pasal 30 sampai 36). Lama PPPJ berbeda tiap angkatan; di cerita enam bulan.
- Tanda pangkat calon jaksa satu balok dengan tulisan KEJAKSAAN RI. Papan PPPJ hanya
  dipakai selama diklat. Sesudah sumpah tetap satu balok, tulisannya JAKSA.
- Pangkat (Pasal 17 dan 18) dan jenjang jabatan (Pasal 12) punya nama yang berbeda.
  Kolom kedua `@@ACT` dan `@echelon` berisi pangkat, misalnya `Sena Wira Jaksa`.
- Sanksi kode perilaku ada di Pasal 47. Mutasi bukan sanksi. "Dibebastugaskan sementara"
  (Pasal 129) dipakai selama pemeriksaan; "diberhentikan sementara" (Pasal 128) dipakai
  antara lain bila jaksa ditahan. Keduanya wewenang Jaksa Agung.

### Penomoran bab

`id = saga × 1000 + akta-dalam-saga × 100 + urutan`. Urutan 01–49 untuk bab
utama, 51–99 untuk cabang. Urutan 00 dipakai untuk bab pembuka yang disisipkan
sebelum bab 01, misalnya prolog `1100` (calon jaksa) dan `3300` (hari pertama
Wakajati). Bab prolog lain memakai akta 0: `1001` sampai `1003` (diklat, praktik,
dan sumpah), dimainkan sesudah `1100`. Bab utama dimainkan menurut urutan di berkas, bukan menurut angka.
Akta yang disisipkan memakai ratusan yang masih kosong (`1601`, `2601`, `3701`, `4501`, `6501`).
Pengecualian: Akta 16 (Kejati Kepulauan Sagara) memakai `3601`–`3653` walau
letaknya sebelum `3300`, supaya id bab lama dan simpanan pemain tidak berubah.
Contoh: `5302` adalah bab utama kedua akta ketiga
Saga V; `5351` adalah cabang pertama akta itu.

### Bab

```text
=== 5302 | Infus yang Tertukar
@place RSPAD · Ruang VVIP
@time Tahun 12 · 02.10
@bg hospital
@focus Perintangan penyidikan; pembuktian ilmiah
@note Catatan berkas yang tampil di tab Berkas.
@puzzle Teka-teki yang tampil di kartu bab.
@prolog Satuan kerja pertama   // bab pembuka sebelum akta pertama; di luar hitungan bab
@echelon Jabatan khusus untuk bab ini (menimpa jabatan akta)
@jenjang plt_kajati     // jenjang khusus untuk bab ini (menimpa jenjang akta)
@branch 5302            // hanya untuk bab cabang: bab asal
@route T>=90 -> 5352    // rute bersyarat, diperiksa berurutan
@route ?b_pkdd_kemuning -> 7353   // syarat boleh berupa flag dari saga lain
@next 5303              // bab berikutnya (bawaan: bab utama berikutnya)
@end arsip_merah        // atau langsung ke ending
```

Nilai `@bg`: `office`, `archive`, `market`, `court`, `night`, `village`,
`school`, `harbor`, `smelter`, `hq`, `palace`, `crisis`, `summit`, `server`,
`sea`, `detention`, `hospital`, `road`, `foreign`, `agung`.

### Beat

```text
narrator: Teks narasi.
you: Ucapan protagonis (nama pemain).
maya [?b_server_kilat !maya_cuti]: Beat yang hanya tampil bila syarat terpenuhi.
endah @telepon: Ucapan lewat telepon; potretnya tampil dalam bingkai berlabel.
narrator @nakhoda: Narasi tentang seseorang yang ada di depanmu; potretnya ikut tampil.
narrator @-: Narasi tanpa potret siapa pun.
@place Lapas Kelas IIA Waringin · Gerbang
@time Tahun 6 · Bulan ke-5 · 16.40
narrator: Mulai baris ini latar dan keterangan tempatnya berganti.
```

**Siapa yang tampil.** Saat tokoh berbicara, potretnya tampil. Saat narasi, latar
tampil sendirian kecuali narasinya diberi `@kunci`. Tandai seseorang hanya bila ia
benar-benar hadir di tempat itu. Yang tidak hadir memakai salah satu jalur: `@telepon`,
`@pesan`, `@surat`, `@surel`, `@layar`, `@rekaman`, atau `@radio`.

**Orang yang berbicara adalah tokoh.** Jangan menaruh ucapan orang di dalam narasi;
buat entri `@@CAST` dan potretnya. Suara tanpa wajah memakai tokoh `suara`. Narasi
hanya mengutip tulisan, pesan lama, dan ingatan.

**Pindah tempat.** `@place` dan `@time` boleh ditulis di antara beat, di antara reaksi,
sebelum keputusan, dan di penutup. Tempat itu berlaku sampai diganti atau sampai babnya
selesai, dan tokoh yang sedang tampil dibersihkan dari layar.

Beat sebelum keputusan pertama adalah **pembuka** bab. Beat juga boleh ditulis
sesudah opsi terakhir sebuah keputusan; adegan lalu berlanjut di sana:

- bila masih ada keputusan sesudahnya, beat itu menjadi **sambungan** yang dibaca
  sebelum keputusan berikutnya;
- bila tidak ada, beat itu menjadi **penutup** bab. Penutup hanya diputar ketika
  permainan berlanjut ke bab lain, bukan ketika opsi terakhir menuju akhir.

Semuanya boleh bersyarat (`[?flag]`), jadi sambungan dan penutup bisa menanggapi
pilihan yang baru saja diambil. Beat di antara pertanyaan dan opsi pertamanya
ditolak compiler.

### Keputusan

```text
? {A} Apa langkahmu?
* [10 s+2 w+1 ?b_infus +infus_disita ->5351] Label pilihan.
> Akibat yang dibaca pemain.
! Penjelasan hukum: mengapa pilihan ini tepat atau keliru.
* [3 s-4 END:kudeta_kertas] Pilihan lain.
< you: Ucapan atau kejadian tepat sesudah opsi ini dipilih.
< maya [?maya_cuti]: Tanggapan lawan bicara (boleh bersyarat).
> ...
! ...
narrator: Sambungan ke keputusan berikutnya, atau penutup bab.
```

Baris `< ` adalah **reaksi**: dibaca sesudah opsi dipilih dan sebelum akibat (`>`)
ditampilkan. Jangan mengulang akibatnya, dan jangan membocorkan nilai pilihan itu.
Ucapan tokoh utama (`you`) sebelum keputusan sebaiknya berupa pertanyaan atau
keraguan; sikap tegasnya ditaruh di reaksi supaya jawaban terbaik tidak tertebak.

Satu bab boleh memiliki beberapa keputusan berurutan. Setiap keputusan harus menampilkan
**minimal tiga pilihan yang bisa diambil** di setiap jalur, juga ketika sebagian opsinya
bersyarat; `check:story` memeriksanya saat menyimulasikan permainan. Kekecualiannya hanya
persimpangan karier dan penutup saga (opsi `FIN:` atau `END:`), yang memang cuma punya dua jalan.

Pilihan tambahan pada keputusan yang sudah pernah dirilis ditulis paling akhir dengan token
`baru`, misalnya `* [5 baru w+1] Label.` Opsi seperti itu tidak mengubah sidik bab, jadi
simpanan lama tetap berlaku.

Bila hasil sebuah pilihan mengubah keadaan (seseorang ditahan, pergi, atau meninggal),
beri tanda dan sesuaikan adegan berikutnya, termasuk di bab yang sama. Tanda baru pada
opsi lama dipasang sendiri ke simpanan pemain yang sudah melewatinya (`js/vn-save.js`).

### Teka-teki berlampiran

Keputusan yang dimulai dengan `??` menampilkan lampiran berisi tabel. Lampiran
ditulis sesudah pertanyaan dan sebelum opsi pertama.

```text
?? Berapa berat yang sebenarnya?
# Hasil uji timbangan
| Berat asli | Terbaca |
| 1 kg | 0,8 kg |
| 5 kg | 4 kg |
% Catatan di bawah tabel (opsional).
~ Petunjuk yang muncul bila pemain menekan "Buka petunjuk" (wajib).
* [10] Jawaban yang benar.
> Akibat.
! Cara memecahkannya.
```

| Awalan | Arti |
| --- | --- |
| `#` | Judul lampiran (wajib). |
| `\|` | Baris tabel. Baris pertama menjadi judul kolom; jumlah kolom harus sama. |
| `%` | Catatan. |
| `~` | Petunjuk (wajib). |

Teka-teki harus punya tepat satu jawaban terbaik. Setiap teka-teki juga butuh
pemecah di `scripts/check-puzzles.mjs` yang menghitung ulang jawabannya dari
tabel, jadi angka yang diubah tanpa memperbarui jawaban akan ketahuan.

### Memilih alat bukti

Keputusan yang dimulai dengan `?b N` menampilkan kartu berfoto. Pemain memilih tepat N kartu,
dan opsinya adalah **tingkat hasil** menurut jumlah kartu yang meleset.

```text
?b 3 Enam benda ada di meja. Mana tiga yang kamu ajukan?
# Yang harus dibuktikan, dalam satu kalimat.
= ponsel | Pesan pukul 23.05 | "Bilang saja jatuh." | ya | Mengapa kartu ini berguna.
= uang | Uang tunai di laci | Tiga juta rupiah. | tidak | Mengapa kartu ini tidak menjawab.
~ Petunjuk (wajib).
* [10 +terbukti] Semua tepat.
> Akibat.
! Penjelasan hukum.
* [5] Satu meleset.
* [2] Dua atau lebih meleset.
```

Kolom kartu: nama foto di `img/bukti/`, nama benda, keterangan, `ya` atau `tidak`, alasan.
Fotonya bisa diperbesar pemain, jadi isinya harus cocok dengan uraian kartu dan tidak memberi
tanda mana yang benar. Kalau foto buktinya sudah diberi lingkaran atau stabilo, pakai versi
tanpa tanda yang namanya berakhiran `-polos`.
Jumlah kartu `ya` harus sama dengan N, dan kartu pengecohnya harus masuk akal. Kalau kartunya
bukan bukti, tulis sebutannya: `?b 3 surat: ...`.

### Debat

Bab dengan `@debat lawan | siapa yang harus diyakinkan | penanda_menang` berisi minimal lima
ronde. Ada tiga jenis ronde, dan semuanya punya nama dalam kurung siku:

- `?d [Nama] pertanyaan`: pilih argumen. Setiap opsi diberi cara berargumen, yang tampil
  sebagai label kecil.
- `?db 2 [Nama] pertanyaan`: ajukan dua bukti. Kartunya ditulis seperti `?b`.
- `?dc [Nama] pertanyaan`: temukan celah. Opsinya kutipan dari kalimat lawan yang baru saja
  terdengar, tanpa cara berargumen. Kutipan harus sama persis dengan dialognya.

Debat boleh lima sampai tujuh ronde. Setiap ronde wajib punya `~ siasat: nama | penjelasan` (akal di balik kalimat lawan) atau
`~ ujian: nama | penjelasan` (yang sedang diuji hakim, saksi, atau kawan sendiri). Keduanya
baru dibuka sesudah ronde itu dijawab.

```text
@debat theo | majelis hakim | theo_terpatahkan
theo: Klien saya hanya mengetik, Yang Mulia. Ia tidak pernah masuk ke hutan.
?d [Hanya mengetik] Terdakwa disebut hanya mengetik. Apa jawabanmu?
~ siasat: Memperkecil perbuatan | Yang besar dipotong menjadi bagian-bagian yang tampak sepele.
* [10 #logika] Bandingkan tanggalnya.
* [5 #hukum] Jelaskan pasal penyertaan.
* [2 #rasa] Putar video yang mengharukan.
```

Cara berargumen: `#bukti`, `#hukum`, `#logika`, `#tanya`, `#akui`, `#gertak`, `#rasa`, `#tunda`.
Jangan membuat satu cara selalu benar; yang dinilai adalah apakah ia menjawab dalil lawan pada
ronde itu. Jawaban terbaik juga jangan selalu yang paling panjang. Kalimat terakhir sebelum
giliran pemain tampil lagi di atas pilihannya, jadi harus bisa dijawab tanpa membaca ulang.
Pengukur keyakinan dihitung `js/vn-rules.js`; pada 65% ke atas pemain menang dan mendapat
penandanya.

Token opsi:

| Token | Arti |
| --- | --- |
| `10` | Poin. |
| `s+2`, `w-1`, `t+5` | Ubah Satya, Wicaksana, ancaman (0–100, makin kecil geraknya di dekat ujung skala). |
| `+flag` | Beri flag. |
| `?flag`, `?a\|b`, `!flag` | Syarat: punya flag, punya salah satu, tidak punya. |
| `S>=80`, `W<50`, `A>=60`, `T>=90`, `P>=0.8` | Syarat statistik: Satya, Wicaksana, Adhi, ancaman; `P` adalah persentase poin (0..1). |
| `#3:a,b,c,d` | Syarat: minimal 3 dari daftar flag. |
| `->5351` | Pindah ke bab. |
| `END:id` | Langsung ke ending cepat. |
| `FIN:pool` | Pilih ending pertama yang cocok dari pool (`s5`, `final`, ...). |
| `syarat&syarat->target` | Rute bersyarat pada opsi. |
| `baru` | Opsi tambahan sesudah rilis; ditulis paling akhir dan tidak mengubah sidik bab. |
| `#bukti`, `#hukum`, ... | Cara berargumen, hanya di ronde `?d`. |

Opsi yang terkunci hanya karena kurang bukti, Satya (`S>=`), atau Wicaksana
(`W>=`) tetap ditampilkan beserta alasannya, tanpa isinya. Setiap keputusan wajib
punya pilihan lain yang tidak terkunci.

### Tiga indikator dan satu cermin

Aturannya ada di `js/vn-rules.js` dan dipakai bersama oleh mesin dan pemeriksa naskah. Rumusan
Tri Krama Adhyaksa mengikuti Instruksi Jaksa Agung 2/2021.

- **Satya** (`s`): kesetiaan pada kejujuran. Turun bila tokoh utama menutupi kesalahan, menerima
  imbalan, berbohong, atau mengambil jalan pintas yang ia tahu keliru. Fitnah, pindah tugas, dan
  nasib buruk tidak mengubahnya.
- **Adhi**: kesempurnaan dalam bertugas. Tidak punya token; mesin menghitungnya dari ketepatan dua
  puluh keputusan terakhir. Jangan memakai `s` atau `w` untuk menghargai jawaban yang sekadar tepat.
- **Wicaksana** (`w`): kebijaksanaan dalam tutur kata dan memakai kekuasaan. Turun bila ia
  mempermalukan orang, mengorbankan bawahan, atau berlebihan; naik bila ia adil kepada yang lemah
  maupun yang bersalah.
- **Ancaman** (`t`): seberapa keras lawan mengincarnya. Ia bukan nilai. Langkah yang benar sering
  menaikkannya.

Banyak keputusan yang baik menukar satu dengan yang lain, misalnya jujur tetapi melukai orang yang
tidak bersalah. Isi dua indikator hanya bila pilihannya benar-benar menguji keduanya.

Setiap keputusan menguji satu nilai Trapsila Adhyaksa BerAKHLAK, ditulis sesudah `?`:
`{P}` Berorientasi Pelayanan, `{A}` Akuntabel, `{K}` Kompeten, `{H}` Harmonis, `{L}` Loyal,
`{D}` Adaptif, `{B}` Kolaboratif. Teka-teki dan pilihan bukti otomatis `{K}`, ronde debat otomatis
`{D}`. Keputusan biasa tanpa kode ditolak compiler.

## Ending

```text
@@ENDING s5_mahkota_hukum | Mahkota di Bawah Hukum | saga:s5 | S>=80 ?mk_bukti_kuat #3:a,b,c,d
Deskripsi ending (boleh beberapa baris).
@place Gedung Bundar · Lobi
@time Dua tahun kemudian
epi narrator: Beat epilog.
epi citra [?citra_dilindungi]: Beat epilog bersyarat.
@place Rumah Ibu · Rengasgede
@time Minggu malam
@wear you-sipil
epi ibu: Beat berikutnya, di tempat lain.
```

Setiap akhir ditulis sebagai adegan, bukan ringkasan. `@place` dan `@time` ditulis
berpasangan sebelum beat pertama, dan boleh diganti di tengah epilog; semua beat
sesudahnya memakai tempat dan waktu itu. `@wear` mengganti pakaian tokoh utama
sejak baris itu (`@wear -` mengembalikan yang biasa). Ketiganya juga berlaku di
`@@CALLBACKS`. Latar dicari dari `@place` dengan cara yang sama seperti bab, dan
`check-media.mjs` menolak tempat yang tidak punya gambar.

Akhir cepat tidak boleh membocorkan kejadian, jabatan, atau pelaku yang baru
terungkap di bab sesudahnya.

Jenis ending:

- `early`: akhir cepat, dicapai lewat `END:id` atau `@end id`.
- `saga:pool`: akhir saga; dipilih lewat `FIN:pool` saat pemain berhenti di
  ujung saga.
- `final:pool`: akhir final game.

Mesin memilih ending **pertama** di pool yang syaratnya cocok, jadi urutkan
dari yang paling khusus ke yang paling umum. Ending terakhir di setiap pool
wajib tanpa syarat. Saat ending dimulai, mesin memberi flag `end_<id>`.

## Nama jabatan dan satuan kerja

Ikuti PER-006/A/JA/07/2017 yang terakhir diubah dengan Peraturan Kejaksaan 3/2024.
Pakai nama lengkap di `@place`, `@@ACT`, `@promote`, `@echelon`, `@@CAST`, dan
kalimat yang menjelaskan jabatan. Singkatan hanya untuk ucapan tokoh.

| Tingkat | Unit | Pemimpinnya |
| --- | --- | --- |
| Kejaksaan Negeri | Seksi Tindak Pidana Umum | Kepala Seksi Tindak Pidana Umum (Kasi Pidum) |
| Kejaksaan Negeri | Seksi Tindak Pidana Khusus | Kepala Seksi Tindak Pidana Khusus (Kasi Pidsus) |
| Kejaksaan Negeri | Subseksi Penyidikan dan Pengendalian Operasi | Kepala Subseksi (Kasubsi) |
| Kejaksaan Negeri | Seksi Intelijen; Seksi Perdata dan Tata Usaha Negara | Kepala Seksi |
| Kejaksaan Negeri | Seksi Pemulihan Aset dan Pengelolaan Barang Bukti | Kepala Seksi |
| Kejaksaan Negeri | Subbagian Pembinaan | Kepala Subbagian Pembinaan |
| Kejaksaan Tinggi | Asisten Bidang Tindak Pidana Khusus (dan bidang lain) | Asisten Tindak Pidana Khusus (Aspidsus) |
| Kejaksaan Agung | Jaksa Agung Muda Bidang Tindak Pidana Khusus | Jaksa Agung Muda Tindak Pidana Khusus (JAM Pidsus) |
| Kejaksaan Agung | Direktorat Penyidikan | Direktur Penyidikan |
| Kejaksaan Agung | Badan Pemulihan Aset | Kepala Badan Pemulihan Aset |

`check:story` menolak "Pidana Umum" dan "Pidana Khusus" tanpa kata "Tindak".

### Siapa mengerjakan apa

Sebelum menulis adegan, cocokkan pekerjaannya dengan jabatannya. Bila tokoh utama
memerlukan pekerjaan bidang lain, tunjukkan ia memintanya ke bidang itu, atau
bentuk tim gabungan dengan surat perintah pimpinan. Pejabat yang mengerjakan urusan
seksi lain hanya boleh muncul bila keganjilan itu memang bagian dari cerita.

| Pekerjaan | Kejaksaan Negeri | Kejaksaan Tinggi / Agung | Dasar (Peraturan Kejaksaan 3/2024) |
| --- | --- | --- | --- |
| Rumah dinas, mobil dinas, gedung, inventaris, kepegawaian, keuangan | Subbagian Pembinaan | Asisten Bidang Pembinaan | Pasal 958-961; 794-795 |
| Penerangan hukum, Jaksa Masuk Sekolah, pencegahan ke luar negeri, pengamanan pembangunan | Seksi Intelijen | Asisten Bidang Intelijen | Pasal 963-966; 819 |
| Prapenuntutan dan penuntutan perkara dari Polri dan PPNS: pencurian, pembunuhan, pemalsuan surat, lingkungan hidup, narkotika, terorisme | Seksi Tindak Pidana Umum | Asisten Bidang Tindak Pidana Umum | Pasal 967-970; 851 |
| Penyelidikan dan penyidikan korupsi dan pencucian uang, penuntutan, eksekusi, sita eksekusi denda dan uang pengganti | Seksi Tindak Pidana Khusus | Asisten Bidang Tindak Pidana Khusus; Direktorat Penyidikan | Pasal 971-974; 873-877; 374-376 |
| Mewakili negara atau pemerintah dalam perkara perdata dan TUN, pertimbangan dan pelayanan hukum | Seksi Perdata dan Tata Usaha Negara | Asisten Bidang Perdata dan Tata Usaha Negara | Pasal 975-978 |
| Menelusuri, merampas, menyimpan, melelang, dan mengembalikan aset; gudang barang bukti | Seksi Pemulihan Aset dan Pengelolaan Barang Bukti | Asisten Bidang Pemulihan Aset; Badan Pemulihan Aset | Pasal 979-980; 908J-908O; 691A-691C |
| Memeriksa pelanggaran disiplin dan etik pegawai | Kepala Kejaksaan Negeri (pengawasan intern) | Asisten Bidang Pengawasan | Pasal 957; 909-910 |

#### Siapa turun ke lapangan

Makin tinggi jabatan tokoh utama, makin sedikit yang ia kerjakan dengan tangannya sendiri
dan makin besar yang ia tanggung.

| Jenjang | Peran dalam adegan |
| --- | --- |
| Calon jaksa sampai Kepala Seksi | Turun langsung: memeriksa, menggeledah, menyita, bersidang. |
| Kepala Kejaksaan Negeri sampai Kepala Kejaksaan Tinggi | Memimpin gelar perkara, menerbitkan surat perintah, menyetujui langkah, dan sesekali meninjau setelah keadaan aman. |
| Direktur sampai Jaksa Agung | Menentukan arah, sumber daya, dan risiko. Tim di lapangan melapor lewat `@layar`, `@radio`, atau `@telepon`. |

Dasarnya Perpres 38/2010 yang terakhir diubah dengan Perpres 45/2026: Pasal 6 (Jaksa
Agung), Pasal 41 dan Pasal 46 (Kajati dan Kajari mengendalikan pelaksanaan tugas di daerah
hukumnya), serta Pasal 67 (setiap pimpinan satuan memimpin, mengoordinasikan, dan memberi
petunjuk kepada bawahan).

Adegan lapangan tetap boleh menegangkan. Tulis tempatnya sebagai
`@place Siaran Langsung · <tempat>` supaya latarnya tetap tempat kejadian, beri nama orang
yang berdiri di sana, lalu letakkan ketegangannya pada keputusan: gambar yang terpotong,
waktu yang habis, anak buah dalam bahaya, dan nama siapa yang tertulis di kolom "atas
perintah". Anak buah punya pertimbangan sendiri dan boleh meminta perintah itu tertulis.

Pimpinan hadir sendiri bila memang ia yang diminta (saksi atau tersangka yang hanya mau
bicara kepadanya), pada acara kenegaraan, sidang, dan pertemuan antarpimpinan, dalam urusan
pribadi, atau ketika kehadirannya itu justru kesalahan yang sedang diceritakan.

Nomor pasal pada tabel pertama untuk Kejaksaan Negeri tipe A; tipe B diatur dengan pola yang
sama pada Pasal 986-1010.

## Gema pilihan

Flag yang diberikan sebuah opsi sebaiknya muncul lagi setidaknya sekali di bab
berikutnya: satu atau dua beat bersyarat (`narrator [?flag]: ...`) yang menunjukkan
akibatnya lewat kejadian kecil. Letakkan di tempat yang tidak memutus tanya jawab,
dan pastikan beat sesudahnya tetap nyambung bila gema itu tidak tampil.

## Pemeriksaan otomatis

Compiler **menolak** naskah bila ada:

- id bab, tokoh, bukti, atau ending ganda; nomor saga/akta tidak berurutan;
- target bab, ending, atau pool yang tidak ada; tokoh beat yang tidak dikenal;
- bab tanpa `@place`, `@time`, `@focus`, `@note`, beat, atau keputusan;
  bab buntu tanpa bab berikut, ending, atau rute;
- keputusan dengan kurang dari dua opsi atau tanpa opsi tanpa syarat;
- opsi tanpa `>` atau `!`; reaksi tanpa opsi; beat di antara pertanyaan dan opsi
  pertamanya; `@bg` yang tidak dikenal;
- flag yang dipakai sebagai syarat tetapi tidak pernah diberikan;
- teka-teki tanpa judul, tabel, atau petunjuk, jumlah kolom yang tidak sama,
  atau jawaban terbaik lebih dari satu;
- pilihan bukti yang jumlah kartu `ya`-nya tidak cocok, atau debat tanpa `@debat`.

Compiler **memperingatkan** bila ada bab atau ending yang tidak terjangkau,
bukti yang tidak pernah diberikan, atau pool ending yang ending terakhirnya
masih bersyarat. Naskah yang dirilis sebaiknya tanpa peringatan.

`scripts/check-story.mjs` lalu menyimulasikan permainan dengan strategi
terbaik, terburuk, acak, campuran, bertahan, dan Satya rendah. Pemeriksaan
gagal bila ada jalan buntu, data basi, ending cepat yang tidak tercapai,
teka-teki yang jawabannya tidak cocok dengan tabelnya, keputusan yang di salah satu
jalur menampilkan kurang dari tiga pilihan, atau jawaban terbaik yang
terlalu sering paling panjang atau paling pendek (batas 60%).
Pemeriksaan juga gagal bila naskah memakai "jaksa muda" dengan huruf kecil
(rancu dengan jenjang jabatan Jaksa Muda; tulis "jaksa baru"), atau bila
perkenalan tokoh berulang. Papan nama sudah menampilkan nama dan jabatan, jadi
keterangan tokoh di `@@CAST` dan kalimat pertamanya harus menambah hal baru.

Pemeriksaan yang sama menolak **bocoran**: `META intro` dan `tagline`, ringkasan
saga, judul dan motif akta, serta judul, fokus, dan teka-teki bab tidak boleh
menyebut tokoh yang belum muncul atau jabatan yang belum dicapai. Cerita juga wajib
dibuka dengan bab `@prolog` pada jenjang terendah.
Bab atau ending saga/final yang tidak tercapai dilaporkan sebagai peringatan.
