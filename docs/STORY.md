# Rancangan Cerita — JAKSA: Penjaga Keadilan (v13)

> **Peringatan: dokumen ini membocorkan seluruh cerita**, termasuk pelaku, twist,
> jabatan, dan akhir. Bacalah setelah tamat, atau bila kamu ikut menulis naskah.

Dokumen ini adalah *story bible*: pegangan penulis untuk alur, tokoh, twist,
jenjang jabatan, dan peta cabang. Naskah lengkap ada di `story/*.txt` dan
dikompilasi ke `js/vn-data.js` dengan `npm run build:story`.

> Semua tokoh, tempat, perusahaan, negara asing, dan organisasi dalam cerita
> adalah fiksi. Lembaga negara Indonesia (Kejaksaan, Polri, KPK, PPATK, BPK,
> LPSK, MA, MK, DPR, Presiden) disebut sebagai institusi, bukan orang nyata.

## Metafora besar: dari akar ke kanopi

Perkara yang tampak kecil adalah **akar serabut**. Sebagian benar-benar berdiri
sendiri, sebagian ternyata tersambung ke **akar tunggang**. Akar tunggang
menghidupi **batang** di provinsi, batang bercabang menjadi **dahan** di tingkat
nasional, dahan menopang **mahkota** kekuasaan tertinggi negeri, dan mahkota itu
dinaungi **kanopi** internasional. Di ujung cerita, kanopi menyiapkan **benih**
untuk menanam tatanan dunia baru.

| Saga | Judul | Tingkat | Wilayah | Jabatan protagonis |
| --- | --- | --- | --- | --- |
| I | Akar Serabut | Dasar | Kejari Lembah Sari → Kejari Waringin | Calon jaksa → Jaksa Pidum → Jaksa Pidsus → Kasubsi Penyidikan (Yuana Wira Jaksa → Muda Wira Jaksa) |
| II | Akar Tunggang | Menengah | Kejari Tanjung Sela → Kejari Bukit Kemuning | Kasi Pidsus (Madya Wira Jaksa → Sena Wira Jaksa) → Plt. Kajari → Kajari |
| III | Batang | Sulit | Kejati Nusa Karya → Kejati Kepulauan Sagara → Kejati Nusa Karya | Aspidsus → Wakajati → Plt. Kajati → Kajati |
| IV | Dahan | Sangat Sulit | Kejaksaan Agung (Gedung Bundar) | Direktur Penyidikan → Plt. JAM Pidsus → JAM Pidsus |
| V | Mahkota | Ekstrem | Jakarta, pusat kekuasaan | Wakil Jaksa Agung → Plt. Jaksa Agung → Jaksa Agung |
| VI | Kanopi | Global | Lintas negara | Jaksa Agung Republik Indonesia |
| VII | Benih | Puncak | Konvensi dunia di Jakarta | Jaksa Agung Republik Indonesia |

Pangkat mengikuti Pasal 17 dan 18 PP 46/2026: Yuana Wira Jaksa (III/a), Muda
Wira Jaksa (III/b), Madya Wira Jaksa (III/c), Sena Wira Jaksa (III/d), Adi Wira
Jaksa (IV/a), Nindya Wira Jaksa (IV/b), Muda Pati Jaksa (IV/c), Madya Pati Jaksa
(IV/d), Nindya Pati Jaksa (IV/e), dan Adhyaksa Utama untuk Jaksa Agung. Sebutan
lama (Ajun Jaksa Madya sampai Jaksa Utama) sekarang nama jenjang jabatan
fungsional, bukan pangkat. Jabatan struktural naik bertahap: seksi di
Kejari, pimpinan Kejari, asisten dan pimpinan Kejati, direktur dan Jaksa Agung
Muda di Kejaksaan Agung, Wakil Jaksa Agung, lalu Jaksa Agung yang diangkat
Presiden. Setelah menjadi Jaksa Agung tidak ada gelar karangan: tantangan
naik, jabatan tetap.

Tangga lengkapnya 17 jenjang (`@@JENJANG` di `story/00-meta.txt`): calon
jaksa, jaksa fungsional Pidum, jaksa fungsional Pidsus, Kasubsi Penyidikan,
Kasi Pidsus, Plt. Kajari, Kajari, Aspidsus, Wakajati, Plt. Kajati, Kajati,
Direktur Penyidikan, Plt. JAM Pidsus, JAM Pidsus, Wakil Jaksa Agung, Plt.
Jaksa Agung, dan Jaksa Agung. Setiap jenjang punya keputusan yang memakai
wewenang khasnya, misalnya batas mandat seorang Plt. (UU 30/2014), Jaksa
Pengacara Negara yang menolak kuasa karena benturan kepentingan, supervisi
Aspidsus atas Kejari, pengawasan disiplin oleh Wakajati, pemilahan kerugian
negara dan kerugian lingkungan oleh Direktur Penyidikan, pemeriksaan jaksa
tanpa izin Jaksa Agung setelah Putusan MK 15/PUU-XXIII/2025, serta
pengesampingan perkara dan kasasi demi kepentingan hukum oleh Jaksa Agung.

Kenaikan jabatan disertai mutasi: Kejari Lembah Sari (satuan kerja
pertama sebagai calon jaksa), Badiklat Kejaksaan (PPPJ), Kejari Waringin, Kejari Tanjung Sela, Kejari Bukit Kemuning, Kejati Nusa
Karya, Kejati Kepulauan Sagara, kembali ke Kejati Nusa Karya, lalu Kejaksaan
Agung. Bila tokoh bertahan di satuan kerja yang sama
(Kasubsi di Waringin, Plt. Kajati dan Kajati di Nusa Karya), cerita menyebut
alasannya sebagai pengecualian.

| No. | Jenjang | Satuan kerja di cerita | Wewenang yang diuji |
| --- | --- | --- | --- |
| 1 | Calon Jaksa | Kejari Lembah Sari, lalu Badiklat Kejaksaan (PPPJ) | Belum berwenang; berita acara, daftar hadir, praktik kerja lapangan, calo penempatan, dan sumpah jaksa |
| 2 | Jaksa Fungsional Seksi Tindak Pidana Umum | Kejari Waringin | Prapenuntutan, dakwaan, tuntutan, diversi, keadilan restoratif |
| 3 | Jaksa Fungsional Seksi Tindak Pidana Khusus | Kejari Waringin (rotasi antarseksi) | Penyelidikan dan penyidikan korupsi dana desa |
| 4 | Kepala Subseksi Penyidikan dan Pengendalian Operasi | Kejari Waringin | Rencana penyidikan, memimpin tim, rantai barang bukti |
| 5 | Kepala Seksi Tindak Pidana Khusus | Kejari Tanjung Sela | Seluruh perkara tindak pidana khusus satu kabupaten; tim gabungan dengan Seksi Tindak Pidana Umum dan penyidik Polri untuk perkara sungai dan tanah |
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

### Garis waktu karier

Kenaikan pangkat mengikuti jarak yang wajar bagi pegawai negeri: reguler sekitar empat tahun,
pilihan struktural sesudah sedikitnya satu tahun dalam pangkat dan satu tahun dalam jabatan, dan
pelaksana tugas paling lama tiga bulan yang hanya dapat diperpanjang tiga bulan lagi. "T10·b3"
berarti tahun ke-10 bulan ke-3 sejak cerita dimulai.

| Waktu | Jabatan | Pangkat |
| --- | --- | --- |
| T0·b7 | Calon jaksa, Kejari Lembah Sari | Yuana Wira Jaksa (III/a) |
| T1·b2 | Jaksa, Kejari Waringin | |
| T3·b2 | | Muda Wira Jaksa (III/b) |
| T5·b3 | Kasubsi Penyidikan, Kejari Waringin | |
| T6·b1 | Kasi Tindak Pidana Khusus, Kejari Tanjung Sela | Madya Wira Jaksa (III/c) |
| T8·b1 | | Sena Wira Jaksa (III/d) |
| T9·b10–T10·b3 | Plt. Kajari Tanjung Sela | |
| T10·b3 | Kajari Bukit Kemuning | Adi Wira Jaksa (IV/a) |
| T11·b5 | Aspidsus Kejati Nusa Karya | |
| T13·b2 | | Nindya Wira Jaksa (IV/b) |
| T13·b11 | Wakajati Kepulauan Sagara | |
| T14·b11 | Wakajati Nusa Karya, merangkap Plt. Kajati sampai T15·b5 | |
| T15·b2 | | Muda Pati Jaksa (IV/c) |
| T15·b5 | Kajati Nusa Karya | |
| T16·b2 | Direktur Penyidikan | |
| T17·b8 | | Madya Pati Jaksa (IV/d) |
| T19·b5–T19·b11 | Plt. JAM Pidsus | |
| T20·b1 | JAM Pidsus | Nindya Pati Jaksa (IV/e) |
| T20·b7 | Wakil Jaksa Agung | |
| T21·b8 | Plt. Jaksa Agung | |
| T21·b10 | Jaksa Agung | Adhyaksa Utama |
| T27·b1 | Konvensi dan akhir cerita | |

Waktu pada `@time` di setiap bab tidak boleh mendahului baris ini, dan usia, masa kerja, serta
"bertahun-tahun yang lalu" di dialog dihitung dari sini.

### Yang tidak boleh bocor di layar

Pemain hanya melihat apa yang sudah dicapai tokohnya. Mesin menyembunyikan saga,
jabatan, tokoh, bukti, istilah, dan akhir yang belum terbuka, jadi teks yang tampil
**sebelum** sebuah bab dimainkan (intro, ringkasan saga, judul dan motif akta, judul
bab, fokus, dan teka-teki) juga harus bebas dari nama pelaku, tokoh yang belum
muncul, dan jabatan yang belum dicapai. `scripts/check-story.mjs` memeriksanya.

## Benang merah lintas saga

1. **Perkara yang benar-benar berdiri sendiri.** Dua Belas Kilo Cabai
   (Darto) dan Tas Sekolah Bagas (Om Jarot) tidak pernah tersambung ke jaringan
   mana pun. Pemain belajar bahwa tidak semua kejahatan adalah konspirasi.
2. **Perkara yang ternyata tersambung.** Arisan Berkah (Mira dan Rio) memakai
   rekening virtual **DanaKilat**. Dana desa Sukamaju (Tono dan Seno) memakai
   **CV Tunas Mandiri** yang aktanya dibuat **Notaris Wibisono**. Pembakar gudang
   bukti adalah penagih utang DanaKilat. Dua perkara "kecil" bertemu di satu
   benang.
3. **DanaKilat → Kilat Data → Meridian.** Aplikasi pinjaman kecil memanen data
   jutaan peminjam. Data itu dipakai untuk debitur fiktif Bank Karya (Saga III),
   wajah palsu protagonis (Saga IV), pemetaan pemilih dan pemerasan pejabat
   (Saga V), lalu menjadi bahan latih sistem penilai integritas **LUMEN** milik
   Kanopi (Saga VII).
4. **Notaris Wibisono → Jaringan Tunas → Wiratama Group.** Akta kecil di desa
   adalah pintu mesin pencucian uang konglomerat Baskara Wiratama.
5. **Merpati.** Amplop bercap merpati membantu protagonis sejak Saga I. Saga V
   membuka siapa pengirimnya dan mengapa setiap perkara yang dimenangkan selalu
   menyingkirkan saingan satu faksi.
6. **Endah Larasati.** Mentor pertama, Kajari Waringin, lalu Kajati. Gugur dalam
   bom mobil di Saga III. Saga VII membuka bahwa kematiannya direkayasa.
7. **Bagas.** Remaja yang diperalat pamannya di Saga I. Jika protagonis
   memperlakukannya sebagai anak korban eksploitasi, ia kembali di Saga IV
   sebagai analis forensik yang membongkar video palsu. Jika ia dituntut ke
   LPKA, ia kembali sebagai peretas bertanda tangan "bgs16" yang membuat video
   itu (Saga IV) atau menjual data di Saint Corvin (Saga VI), dan masih bisa
   ditarik pulang.
8. **Kael dan Meridian.** Direktur teknik smelter di Saga II yang kabur
   sebelum ditangkap muncul lagi di Saga VI sebagai perwira intelijen di kapal
   penyadap kabel. Meridian, pemegang saham smelter dan induk DanaKilat,
   ternyata anak usaha Halcyon Meridian Group yang menggugat Indonesia.
9. **Bukit Kemuning → PKDD → Cakra Survei → Istana.** Lembaga kajian dari ibu
   kota menguji model persuasi pemilih di pilkada kabupaten (Saga II), lalu
   berganti nama menjadi PT Cakra Survei Nusantara dan menjual model itu
   dengan harga murah kepada tim calon presiden (Saga VII). Kebun sawit yang
   melaporkan Mbah Darmi ternyata didaftarkan agen yang sama di Saint Corvin
   (Saga VI).
10. **Lapas → Koinara → Corvin Digital Custody.** Kurir narkoba yang
    dikendalikan dari dalam lapas (Saga III) dibayar dengan aset kripto atas
    nama Bu Ratih dari Saga I. Aset itu ditarik ke kustodian di Saint Corvin
    yang juga membayar Garda Holding, dan kelak menanam nama protagonis di
    Corvin Papers (Saga VI).
11. **Rio Pradana.** Operator arisan daring di Saga I memakai KTP palsu atas
    nama "R. Pradipta". Dua puluh satu tahun kemudian ia adalah petugas pendaftar
    T-114 di "pabrik nama" Saint Corvin (Saga VI).
12. **Kapal rampasan → Tunas → Lintang Timur.** Uang jaminan pembeli kapal
    rampasan di Kepulauan Sagara (Saga III) dibayar CV Tunas Keamanan di Bandar
    Karya. Pelat cetak nama "Lintang Timur" yang ditemukan di palka kapal induk
    baru terpasang pada kapal penyelundup bijih di Selat Damar (Saga IV). Awak
    yang diselamatkan atau hilang, dan kapal yang diserahkan kepada nelayan,
    kembali di epilog.
13. **Jam kanan Galang.** Juru ledak Simpang Lima mencatat waktu pembayarnya
    di jam kedua (Saga III). Selisih jamnya sama dengan jam di tangan Kael di
    anjungan *Aster Grey* (Saga VI).
14. **"Ada orang Kejaksaan juga."** Suara utusan di rekaman Hakim Agung Paulus
    (Saga IV) adalah kurir Sekretariat Pimpinan yang namanya kelak muncul di
    ponsel ajudan Wakil Jaksa Agung.
15. **Laci mesin jahit Ibu.** Ini benang yang mengikat semuanya; lihat bagian
    berikut.

## Benang inti: Karsono, Ibu, dan Endah

Bapak protagonis, **Karsono**, juru tulis gudang beras di Rengasgede. Ia meneken
tanda terima empat puluh ton beras yang tidak pernah ia lihat, "cuma formalitas",
lalu dipenjara delapan bulan ketika protagonis berumur delapan tahun. Sidang
putusannya berlangsung empat belas menit. Ia meninggal sebelum namanya
dipulihkan. Itu sebabnya permintaan pertama dalam cerita, meneken berita acara
yang tidak disaksikan, terasa lebih berat bagi protagonis daripada yang ia akui.

Penuntut umumnya **Endah Larasati**, waktu itu jaksa baru. Ia menang, lalu
menemukan buku timbang yang membuktikan kekeliruannya. Ia datang ke rumah, dan
**Ibu** (Sulastri, penjahit) memberinya sepiring nasi. Dari sana lahir pertanyaan
Ibu: "Sudah makan?" Endah berhenti percaya bahwa hukum manusia bisa memperbaiki
diri, dan itulah yang membawanya ke Kanopi dan LUMEN. LUMEN sendiri dilatih
dengan tujuh juta putusan lama, termasuk putusan Karsono yang keliru.

| Saga | Yang ditanam | Yang ditagih |
| --- | --- | --- |
| I | Ibu menjahit seragam dan bertanya "yang kamu tahan sudah makan belum?"; Endah pernah "salah menarik benang"; halaman pertama agendanya disobek; ia menanyakan Ibu yang tidak pernah kamu ceritakan. | |
| II | Orang berbahaya selalu tahu nama Ibu; catatan tangan di berkas kepegawaianmu: "Ibunya penjahit. Jangan diusik." | |
| III | Karsono muncul sebagai debitur fiktif nomor 3.118, dengan foto dari pindaian putusan lama; sopir Endah, Pak Marno, tewas; Ibu datang ke pemakaman: "Waktu itu dia makan sedikit sekali." | |
| IV | Johan bilang Endah meminta kamu dengan nama lengkap untuk Waringin. | Ibu yang pertama tahu video suap itu palsu: kancing ketiganya miring. |
| V | Mesin dilatih putusan lama; profil Ibu bertanda "Jangan disentuh. Perintah Meja."; alasan di surat usulan Endah: "Utang pribadi." | |
| VI | Bunga tanpa nama di rumah sakit: "Jahitan yang baik dilihat dari dalam" (6100). | Kalimat itu pernah diucapkan Endah di Saga I. |
| VII | | Laci dibuka (7106); Endah mengaku dan mengembalikan halaman pertama agenda (7306); sidang peninjauan kembali (7405); kalimat terakhir saga milik Ibu. |

Akhir benang ini bergantung pada pilihan. Bila Endah berbalik
(`endah_berbalik`), ia bersaksi di sidang peninjauan kembali yang diajukan Ibu
sebagai ahli waris, dan Karsono dibebaskan. Bila tidak, Ibu mencabut permohonan
itu sampai penulis halaman tersebut ditemukan. Protagonis boleh melaporkan
benturan kepentingannya (`konflik_dilaporkan`) atau menyimpannya
(`konflik_disimpan`); Varga memakai pilihan itu di sidang pleno (7402).

Ibu **tetap hidup** sampai akhir di semua jalur.

### Cara adegan ditulis

- Tokoh utama ikut bicara. Sebelum keputusan ia bertanya atau ragu; sikapnya baru
  terdengar di reaksi (`< `) supaya jawaban terbaik tidak tertebak.
- Hampir setiap opsi punya reaksi; teka-teki tidak, supaya jawabannya tidak
  tersirat. Bab ditutup adegan pendek bila akibat pilihannya belum cukup menarik
  ke bab berikutnya.
- Tiap tokoh punya cara bicara sendiri, dan lawan membawa argumen yang masuk akal.

## Ringkasan saga dan twist

### Saga I · Akar Serabut (Akta 1–5)

| Akta | Judul | Pelaku | Twist |
| --- | --- | --- | --- |
| 1 | Dua Belas Kilo Cabai | Darto, mandor pasar | Pelapor pencurian adalah pelaku pengurangan takaran; Bu Sumirah mengambil barang miliknya sendiri. |
| 2 | Tas Sekolah | Om Jarot | Kakak Bagas sendiri yang melapor; Bagas bukan pemakai, ia anak yang diperalat. |
| 3 | Arisan Berkah | Mira Kartika, Rio Pradana | Pemengaruh yang tampak menipu adalah wajah; suaminya operator, uang lewat DanaKilat. |
| 4 | Surat Merpati | Tono Sutisna, Seno Hartanto | Kepala desa Harun yang ditahan tidak bersalah; sekdes memalsukan laporan dan adik iparnya memasok faktur. Surat merpati pertama datang dari pengirim tanpa nama di luar perkara, yang kurirnya dibayar sebuah yayasan di ibu kota. |
| 5 | Api di Gudang Bukti | "Kobra", penagih utang | Pembakar gudang dibayar dari dua perkara berbeda: benang pertama antarpelaku. |

### Saga II · Akar Tunggang (Akta 6–10)

| Akta | Judul | Pelaku | Twist |
| --- | --- | --- | --- |
| 6 | Solar untuk Siapa | Haji Darsa, oknum dinas | Rekomendasi solar nelayan dipakai untuk kapal hantu; ketua koperasi nelayan ikut menandatangani karena terjerat utang. |
| 7 | Sungai Merah | PT Sela Nikel Perkasa | Hasil lab dipalsukan; insinyur yang "bunuh diri" dibunuh. Perusahaan patungan Wiratama dan Meridian. |
| 8 | Sertifikat Ganda | Mafia tanah, Notaris Wibisono | Notaris dari Saga I kembali; Seno mengatur dari luar atau dari balik jeruji. |
| 9 | Bupati di Ujung Dermaga | Bupati Hartawan Lubis | Kasi Intel yang paling ramah adalah pembocor. Ponsel bupati menyimpan panggilan ke "BW". |
| 10 | Kemuning Memilih | Tim calon Nomor 1, korlap Kaswadi, PKDD | Nenek pemungut brondolan dilaporkan kebun yang HGU-nya sudah habis. Amplop pilkada berbentuk saldo dompet elektronik, dan lembaga kajian ibu kota menguji model persuasi untuk "pelanggan nasional". |

### Saga III · Batang (Akta 11–16)

| Akta | Judul | Pelaku | Twist |
| --- | --- | --- | --- |
| 11 | Debitur Hantu | Direksi Bank Karya | Debitur fiktif memakai identitas peminjam DanaKilat, termasuk orang-orang dari Saga I. |
| 12 | Tenda yang Tak Pernah Tiba | Yayasan istri gubernur | Dana bencana dikorupsi; pertanyaan tuntutan pidana mati dalam keadaan tertentu. |
| 13 | Laut Sagara | CV Tunas Bahari, Asisten Pengawasan Yusran | Satu kapal rampasan dilelang tiga kali dengan nama berbeda dan selalu dibeli pemilik lamanya. Direktur pembelinya tukang becak yang namanya dipinjam. Orang yang memberi tahu jadwal patroli adalah pengawas yang datang paling pagi. |
| 14 | Simpang Lima | Profesional bayaran | Endah gugur sebelum bersaksi. Kelompok yang dituduh hanya kambing hitam. |
| 15 | Jaringan Tunas | Gubernur Surya Atmaja, Wibisono | Jaringan Tunas adalah mesin cuci uang Wiratama Group; perintah datang dari "Jalan Merdeka". |
| 16 | Dinding yang Berlubang | Kalapas Benny Tarigan, bandar "Pakde" | Mahasiswa kurir, sipir pengambil paket, dan dompet kripto atas nama Bu Ratih dari Saga I. Uangnya ditarik ke Corvin Digital Custody, yang juga membayar Garda Holding pembakar Waringin. |

### Saga IV · Dahan (Akta 17–20)

| Akta | Judul | Pelaku | Twist |
| --- | --- | --- | --- |
| 17 | Gedung Bundar | Pejabat kementerian | Kuota ekspor bijih dijual; sahabat lama Dimas punya utang budi pada Wiratama. |
| 18 | Kuota Bijih | Menteri Iskandar Mulya, Baskara Wiratama | Baskara menyerahkan bukti terhadap menteri: korban yang ia pilih adalah saingannya. |
| 19 | Harga Sebuah Palu | Makelar perkara | Putusan kasasi hendak dibeli; uang tunai menumpuk di rumah mantan pejabat pengadilan. Suara "orang Kejaksaan" di rekaman hakim agung adalah kurir Sekretariat Pimpinan. |
| 20 | Wajah Palsu | Wakil Jaksa Agung Johan Saputra | Video suap protagonis adalah rekayasa dari data Kilat Data; atasan sendiri yang memesannya. |

### Saga V · Mahkota (Akta 21–24)

| Akta | Judul | Pelaku | Twist |
| --- | --- | --- | --- |
| 21 | Merpati | Kirana Adiwangsa, kepala staf Wakil Presiden | Pengirim amplop merpati membuka wajahnya: setiap kemenangan protagonis menyingkirkan saingan faksinya. Buku kurir mencatat sebelas jaksa lain yang juga "dibantu", salah satunya "E. Larasati". |
| 22 | Data Rakyat | PT Kilat Data Nusantara | Data 80 juta peminjam DanaKilat diolah menjadi peta pemilih (Proyek Cermin) dan arsip pemerasan (Arsip Merah). Konsultan Kanopi membawa kunci "MEJA" berisi pesanan tujuh klien bernomor. Jaksa Agung Arief sendiri diperas dan mundur. |
| 23 | Kursi Kosong | Faksi Wakil Presiden, Lukas Brenner | Surat keterangan medis ditulis sebelum Presiden diperiksa, dan infusnya diganti atas perintah "Pak Lukas". Kirana berbalik dan menyerahkan Nota Kesepahaman Kanopi. |
| 24 | Mahkota | Wakil Presiden Hartono Sasmita, Lukas Brenner | Wapres menghadapi proses pemberhentian di DPR, MK, dan MPR; direktur Kanopi Advisory mencoba pulang dengan paspor diplomatik. Mahkota ternyata hanya "piring di meja yang lebih besar". |

### Saga VI · Kanopi (Akta 25–28)

| Akta | Judul | Pelaku | Twist |
| --- | --- | --- | --- |
| 25 | Arbitrase Senyap | Halcyon Meridian Group | Dibuka di rumah sakit: Ibu jatuh sakit, dan pemain memilih cuti dengan pelaksana harian atau membawa mejanya ke kamar rawat (6100). Gugatan arbitrase US$8,4 miliar untuk menghentikan penuntutan. Arbiter Adrian Wexley punya hubungan tersembunyi dengan penggugat; bukti suap bisa menggugurkan klaim. |
| 26 | Selat Damar | Edmund Kael, perwira intelijen Federasi Arvena | Kapal riset *Aster Grey* menyadap kabel bawah laut. Buron dari Saga II ada di anjungannya, dan datanya dikirim ke dua tujuan yang dibayar Corvin Futures. |
| 27 | Dua Bendera | Arvena dan Sorin | Dua negara yang saling mengancam memakai firma hukum yang sama. Tujuh dana perwalian di Saint Corvin; salah satunya, Weaver Trust, milik "E.L.". Corvin Papers menanam namamu lewat petugas T-114, yang ternyata Rio Pradana dari Saga I. |
| 28 | Meja Bundar | Dewan Kanopi, Dr. Ilse Varga | Otoritas Integritas Global dan mesin penilai LUMEN adalah wajah terhormat Kanopi. Kursi Asia Tenggara ditawarkan kepadamu, dan suara Penenun cocok 97% dengan Endah. |

### Saga VII · Benih (Akta 29–32)

| Akta | Judul | Pelaku | Twist |
| --- | --- | --- | --- |
| 29 | Penenun | Endah Larasati | Akta ditutup di rumah Ibu: nama penuntut umum di putusan Bapak adalah E. Larasati (7106). Makam Endah berisi orang lain: Sumarni, yang tewas di mobilnya. Endah hidup dengan paspor "Elena Laras" dan menduduki kursi Asia Tenggara Dewan Kanopi. |
| 30 | Konvensi | Dr. Ilse Varga, Rizal Fahmi, Lukas Brenner | Pasal 9 Konvensi menempatkan LUMEN di atas pengadilan setiap negara, dan LUMEN memberi skor merah kepada Presiden. Endah bisa berbalik bila ponsel Sumarni ditemukan. |
| 31 | Istana Kaca | Bondan Satria, PT Cakra Survei Nusantara | Presiden yang kamu selamatkan di Saga V menang dengan model persuasi yang dijual murah Kanopi: racun yang ditanam supaya LUMEN kelak bisa menilainya "merah". |
| 32 | Akar dan Kanopi | Seluruh jaringan | Penembak di balkon pleno, pemungutan suara Konvensi, sidang peninjauan kembali perkara Bapak (7405), dan pilihan terakhir: menolak atau menerima kewenangan tanpa batas (7406). |

## Struktur cabang

- **Cabang samping** membuka bukti tambahan lalu kembali ke alur utama.
  Bukti itu membuka opsi lebih baik di bab berikutnya (opsi bergembok bukti).
- **Cabang garpu** memecah alur menjadi dua jalur (senyap atau terbuka) selama
  beberapa bab, lalu bertemu kembali dengan flag berbeda.
- **Cabang berlapis** bercabang lagi di dalam cabang dan bisa berakhir lebih
  cepat (gugur, dimutasi, dibungkam, terbeli, mundur).
- **Rute bersyarat** memilih bab berikutnya berdasarkan flag, integritas,
  kepemimpinan, atau tingkat ancaman.
- **Akhir saga**: di ujung setiap saga, pemain bisa berhenti dengan akhir saga
  yang ditentukan pilihannya, atau lanjut ke saga berikutnya.
- **Jejak lintas saga**: flag dari saga awal mengubah bab dan epilog jauh di
  depan. Contoh: perlakuan terhadap Bagas (Saga I) menentukan siapa yang
  memeriksa video palsu (Saga IV) dan siapa yang kamu temui di Saint Corvin
  (Saga VI); keselamatan Kirana (Saga V) dan ponsel Sumarni (Saga VII)
  menentukan apakah Endah berbalik. Epilog akhir final memanggil kembali nasib
  tokoh-tokoh dari Saga I sampai VII.
- **Gema pilihan**: hampir setiap flag, termasuk yang tidak mengubah jalur,
  disinggung lagi sekurangnya sekali di bab sesudahnya lewat beat bersyarat.

Contoh cabang yang bergabung kembali dan bercabang lagi:

| Cabang | Dibuka oleh | Kembali ke | Akibat |
| --- | --- | --- | --- |
| 2551 Empat Puluh Dua Titik Merah | Pemaafan hakim untuk Mbah Darmi (2502) | 2503 | HGU kebun yang sudah habis; benih perkara Kemuning Agro. |
| 2552 → 2553 → 2554 | Sumber saldo amplop digital (2503) | 2504 atau 2554 | Cabang berlapis. Dari 2553, saksi PKDD bisa menyeberang langsung ke cabang serangan fajar (2554) yang biasanya dibuka dari 2504. |
| 3551 → 3552 | Mahasiswa kurir (3502) | 3503 | Penyerahan di bawah pengawasan; kurir bisa hilang (akhir **Kurir yang Hilang**). |
| 3651 Sandi di Bawah Kompor | Buku nakhoda (3602) | 3603 | Teka-teki sandi; menunjuk orang dalam yang membocorkan jadwal patroli. |
| 3652 → 3653 | Jadwal patroli jebakan (3604) | 3605 | Penyergapan di laut; anak buah kapal selamat atau hilang (akhir **Hilang di Laut**). |
| 4352 → 4353 | Rekaman Hakim Agung Paulus | 4303 | Pencocokan suara "orang Kejaksaan"; klarifikasi informal bisa berujung akhir **Kursi Staf Ahli**. Membuka opsi KPK di 4403 walau Bagas tidak bekerja sama. |
| 4451 bgs16 | Bagas dituntut ke LPKA (Saga I) | 4403 | Bagas bisa kembali (`bagas_kembali`), mengubah cabang 6351. |
| 5252 → 5253 | Tamu kedua di Ruang Dingin 7 | 5203 | Konsultan asing, hak konsuler, kunci "MEJA"; pemaksaan berujung akhir **Kunci yang Dipaksa**. |
| 6352 → 6353 | Kode agen di Corvin Papers | 6305 | Pabrik nama Saint Corvin dan Rio Pradana; tawaran deponering berujung akhir **Impunitas yang Ditawar**. |
| 7351 → 7352 | Pintu samping istana (7302) atau penundaan penyelidikan (7301) | 7303 atau 7304 | Cabang dari 7302 bisa menyeberang ke cabang 7352 yang juga dibuka dari 7301; bocoran dari Jenewa bisa menjatuhkan Jaksa Agung. |
| 5352 Rumah Aman | Ancaman ≥ 50 | 5305 | Kirana bisa selamat atau tewas; memengaruhi epilog final. |
| 6451 Kalimat Kunci | Pilihan di 6403 | 6404 | Rekaman Dewan dan suara Penenun, pembuka Saga VII. |
| 7451 Balkon Timur | Ancaman ≥ 66 | 7402 atau akhir | Pleno aman, protagonis terluka, atau gugur (akhir **Tumbang di Ujung**). |

## Teka-teki berlampiran

Lima belas keputusan menampilkan tabel data perkara. Jawabannya tidak bisa
ditebak dari nada kalimat; pemain harus menghitung atau mencocokkan sendiri.
Tingkatnya naik dari pembagian sederhana sampai kombinasi suara. Petunjuk boleh
dibuka tanpa mengurangi poin, dan layar akhir mencatat berapa yang terpecahkan
tanpa petunjuk.

| Bab | Teka-teki | Kemampuan yang diuji |
| --- | --- | --- |
| 1002 | Dokumen dalam berkas | Mencocokkan tanggal dan isi berita acara |
| 1103 | Berat yang sebenarnya | Perbandingan timbangan |
| 1402 | Laporan yang mustahil | Mencocokkan tanggal |
| 2202 | Sumber kromium | Membaca perubahan sepanjang sungai |
| 2504 | Desa kelima belas menit | Urutan rute dan waktu tempuh |
| 3103 | Uang yang berputar | Selisih masuk dan keluar tiap rekening |
| 3305 | Jam yang luntur | Koreksi selisih jam |
| 3601 | Kapal dengan nama lain | Memilih ciri yang tidak bisa diubah: lunas dan pelat galangan |
| 3651 | Sandi nakhoda | Kata dibalik dan digeser satu huruf |
| 3603 | Pendamping lelang | Pola penawaran satu persen |
| 4302 | Penerima yang sebenarnya | Urutan tanggal dan jumlah uang |
| 5103 | Cek yang hilang dari buku | Rekonsiliasi saldo |
| 6404 | Tujuh kursi Dewan | Logika tempat duduk |
| 7304 | Kapan Istana tahu | Metadata dokumen |
| 7403 | Menghitung suara | Koalisi dua pertiga suara |

## Perkara berdiri sendiri, menurut bidangnya

Empat belas bab utama menambah jenis perkara dan unit kerja yang belum pernah tampil. Alur
utama tidak bergantung padanya; sebagian meninggalkan satu benang yang ditagih belakangan.

| Bab | Judul | Perkara dan unit | Isi dan benangnya |
| --- | --- | --- | --- |
| 1206 | Rumah Paling Rukun | Kekerasan dalam rumah tangga · Seksi Tindak Pidana Umum | Guntur Prakasa, pembicara "Keluarga Juara", memukul Safira. Pilih tiga bukti. |
| 1306 | Kardus Nomor Sembilan | Satwa dilindungi, penyidik kehutanan | Sembilan belas kukang di kardus kue kering. Debat pertama melawan advokat Theo Panjaitan, yang kembali di 2407. |
| 2106 | Rokok Tanpa Nama | Cukai · penyidik Bea dan Cukai | Pemilik warung dan distributor disangka sama berat. Pilih bukti bahwa Burhan, distributornya, tahu dan mengedarkan. |
| 2407 | Kuasa Khusus | Seksi Perdata dan Tata Usaha Negara | Jaksa Pengacara Negara menagih iuran 612 pekerja. Debat kedua melawan Theo, di meja mediasi. |
| 2506 | Sembilan Surat Sebelum Pukul Sembilan | Semua seksi dan subbagian Kejari | Disposisi sembilan surat: siapa mengurus apa. |
| 2507 | Hulu Rambai | Tambang emas tanpa izin, kawasan hutan, merkuri | Debat melawan Ketua DPRD Syahrial Tanjung, yang bicara atas nama dapur para penambang, di depan warga. |
| 3207 | Dua Ratus Dua Belas Operasi | Klaim jaminan kesehatan · penuntutan korupsi | Operasi katarak fiktif. Pilih bukti. |
| 3406 | Dua Seragam | Koneksitas · Asisten Pidana Militer | Bahan peledak tambang yang dipakai Galang di Simpang Lima dicuri seorang bintara dan dua pegawai sipil. Jam kanan Galang disebut lagi. |
| 3506 | Putaran Gratis | Judi daring | Empat puluh tujuh pemain dan satu admin; pilih bukti yang menghubungkan ke bandar. |
| 4305 | Polis Nomor Dua Belas Ribu | Asuransi dan pasar modal | Ratih dari perkara arisan (Akta 3) termasuk pemegang polis. Pilih bukti rekayasa harga saham. |
| 5406 | Sembilan Map di Meja Panjang | Semua bidang dan badan Kejaksaan Agung | Apa yang hanya boleh diputus Jaksa Agung sendiri. |
| 6306 | Syarat Seorang Hakim | Bantuan timbal balik, Jaksa Agung Muda Pembinaan selaku pusat koordinasi | Tiga lampiran untuk hakim Saint Corvin. |
| 7307 | Tiga Lampiran | Bukti untuk sidang internasional | Tiga bukti yang boleh ditunjukkan kepada delegasi tanpa membahayakan saksi. |
| 7407 | Hak Jawab | Debat pleno | Debat terakhir melawan Ilse Varga. |

## Pilih bukti dan debat

Dua puluh enam keputusan meminta pemain memilih kartu bukti: sembilan berdiri sendiri (1206,
2106, 2506, 3207, 3506, 4305, 5406, 6306, 7307) dan tujuh belas menjadi ronde di dalam debat.
Pengecohnya selalu benda yang wajar ada di perkara itu tetapi tidak menjawab apa yang harus
dibuktikan, atau diperoleh dengan cara yang membuatnya mudah ditolak.

Delapan belas bab berisi debat lima atau enam ronde. Setiap lawan membawa dalil yang benar
sebagian, dan setiap ronde membuka nama siasatnya sesudah dijawab. Dalam satu debat ada ronde
memilih argumen, biasanya satu ronde mengajukan bukti, dan satu ronde mencari kalimat lawan yang
membantah kalimatnya sendiri. Menang memberi penanda yang disebut lagi di adegan berikutnya;
kalah tidak pernah menutup cerita, hanya membuat jalannya lebih berat. Ronde bukti yang tepat
sering membuka barang bukti baru.

| Bab | Lawan | Yang harus diyakinkan | Pokoknya |
| --- | --- | --- | --- |
| 1004 | Dimas | majelis semu | Peradilan semu: mencuri tujuh potong jemuran |
| 1306 | Theo | majelis hakim | Penjual kukang yang mengaku hanya mengetik |
| 1405 | Hadi | majelis hakim | Jalan yang selesai di kertas |
| 2104 | Haji Darsa | wakil para nelayan | Utang yang tidak pernah habis |
| 2407 | Theo | pemilik perusahaan | Iuran 612 pekerja yang dipotong tetapi tidak disetor |
| 2502 | Sutan | camat dan dua kepala desa | Sembilan kilo brondolan |
| 2507 | Syahrial | warga di pendopo | Dapur penambang dan raksa di sungai |
| 3204 | Theo | majelis hakim | Tenda bantuan dan kematian anak-anak |
| 3404 | Hadi | hakim praperadilan | Sah tidaknya penetapan tersangka Gubernur |
| 4303 | Rizal | Komisi Hukum DPR | Bijih nikel yang dijual sebagai tanah |
| 4305 | Restu | tiga ahli pasar modal | Kapan kerugian menjadi kejahatan |
| 5303 | Hartono | dua puluh tiga menteri | Pasal 8 dan surat bertanggal kemarin |
| 5403 | Hadi | sembilan hakim konstitusi | Pendapat DPR tentang Wakil Presiden |
| 6103 | Ashdown | majelis arbiter | Investasi yang lahir dari suap |
| 6204 | Marsh | Menteri Luar Negeri | Kael sebagai alat tukar |
| 6402 | Varga | para tamu demonstrasi | Mesin yang katanya tidak bisa disuap |
| 7305 | Nadia | pers dari tiga puluh negara | Apakah Jaksa Agung bebas memeriksa Presiden |
| 7407 | Varga | para delegasi | Pasal 9 |
## Statistik

- **Integritas** (0–100): kejujuran dan kepatuhan prosedur.
- **Kepemimpinan** (0–100): kemampuan menggerakkan tim dan lembaga.
- **Ancaman** (0–100): seberapa besar lawan menganggapmu bahaya. Ancaman tinggi
  membuka bab berbahaya (serangan rumah aman di Saga V pada ancaman ≥ 50,
  balkon pleno di Saga VII pada ancaman ≥ 66) dan sebagian akhir tragis.
- **Poin**: kualitas keputusan; peringkat akhir dihitung dari poin dibanding
  poin maksimum pada jalur yang benar-benar kamu lalui.

## Peta akhir

Total **75 akhir**: 46 akhir cepat, 20 akhir saga (tiga atau empat per saga
I–VI), dan 9 akhir final. Akhir saga dan final dipilih dari yang paling khusus ke yang
paling umum; yang terakhir di setiap kelompok selalu tersedia.

| Saga | Akhir cepat | Akhir saga (terbaik → cadangan) |
| --- | --- | --- |
| I | Jaksa Stempel, Amplop Pertama, Umpan Terakhir, Jalan Lintas, Jaksa Titipan | Akar yang Terbaca → Jaksa Kampung → Benang yang Terputus |
| II | Wakaf Haji Darsa, Sungai yang Dibeli, Tahanan yang Lepas, Karangan Bunga, Mobil dari Pendopo, Calon yang Dijebak, Kajari Viral | Akar Tunggang → Kemuning yang Jernih → Kajari Pesisir → Kota yang Tenang |
| III | Debitur yang Dikorbankan, Tenda yang Kosong, Setia di Lantai Tujuh, Tanda Tangan Keempat, Hilang di Laut, Penjaga Laut, Kambing Hitam, Bukit Pinus, Kurir yang Hilang, Dompet yang Raib | Batang yang Kokoh → Dinding yang Runtuh → Kajati Nusa Karya → Batang yang Retak |
| IV | Sahabat yang Dilindungi, Palu yang Dibeli, Wajah yang Runtuh, Kursi Staf Ahli | Dahan yang Teguh → Jaksa Agung Muda → Dahan yang Patah |
| V | Sangkar Emas, Arsip Merah, Kudeta Selembar Kertas, Kekebalan yang Dilanggar, Kunci yang Dipaksa | Mahkota di Bawah Hukum → Jaksa Agung → Mahkota yang Utuh |
| VI | Damai yang Dibeli, Tawanan yang Ditukar, Bukti Curian, Kursi Ketujuh, Impunitas yang Ditawar | Kanopi Tersingkap → Jaksa di Panggung Dunia → Kanopi yang Rapat |
| VII | Murid Sang Penenun, Algoritma yang Berkuasa, Kanopi yang Berpindah, Skor yang Dikubur, Kaca yang Pecah, Surat Pengunduran Diri, Istana yang Berutang, Istana yang Kosong | — |
| Semua | Majelis Kehormatan (integritas di bawah 20 sampai Akta 22), Selembar Keputusan Presiden (sesudahnya) | — |

Akhir final (urutan pemeriksaan):

1. **Tumbang di Ujung**: protagonis gugur di balkon pleno.
2. **Penenun Baru**: menyimpan kunci Penenun untuk mengawasi semua orang.
3. **Kursi yang Terlalu Tinggi**: menerima kewenangan khusus tanpa batas waktu.
4. **Kedaulatan Tanpa Kawan**: menarik diri dari seluruh kerja sama antikorupsi.
5. **Hukum yang Bisa Dikoreksi**: akhir terbaik; integritas ≥ 85, Konvensi
   dikoreksi, Endah berbalik, kewenangan ditolak, dan minimal tiga jejak kunci.
6. **Istana Kaca**: integritas ≥ 82, Presiden diperiksa secara terbuka
   (`istana_kaca`), kewenangan ditolak, dan Konvensi dikoreksi atau ditunda.
7. **Benih di Tangan Rakyat**: integritas ≥ 75, kewenangan ditolak, dan
   Konvensi dikoreksi, ditunda, atau ditolak.
8. **Akar yang Tumbuh Kembali**: integritas ≥ 76 dan kepemimpinan ≥ 58.
9. **Kanopi Menaungi Dunia**: cadangan bila terlalu banyak celah.

## Dasar hukum yang dipakai

UU 16/2004 jo. UU 11/2021 tentang Kejaksaan; UU 1/2023 tentang KUHP (berlaku 2
Januari 2026); UU 20/2025 tentang KUHAP (berlaku 2 Januari 2026, antara lain
keadilan restoratif Pasal 79–88, pengakuan bersalah Pasal 78, perjanjian
penundaan penuntutan bagi korporasi Pasal 328); UU 1/2026 tentang Penyesuaian
Pidana; UU 31/1999 jo. UU 20/2001 tentang Tipikor; UU 8/2010 tentang TPPU;
UU 11/2012 tentang SPPA; UU 35/2009 tentang Narkotika; UU 31/2014 tentang
Perlindungan Saksi dan Korban; UU 32/2009 tentang PPLH; UU 27/2022 tentang
Pelindungan Data Pribadi; UU ITE (UU 11/2008 jo. UU 19/2016 jo. UU 1/2024);
UU 7/2017 tentang Pemilu (Sentra Gakkumdu); UU 1/2015 jo. UU 8/2015 jo. UU 10/2016
tentang Pilkada (politik uang, Pasal 187A); UU 22/2022 tentang Pemasyarakatan;
Pedoman Jaksa Agung 18/2021 (rehabilitasi penyalah guna narkotika); UU 4/2023
dan POJK 27/2024 (pengawasan aset kripto oleh OJK); UU 6/2011 tentang Keimigrasian;
UU 21/2007 tentang Pemberantasan TPPO (korban tidak dipidana, Pasal 18);
UU 31/2004 jo. UU 45/2009 tentang Perikanan; PMK 122/2023 (lelang) dan PMK
145/PMK.06/2021 (barang rampasan negara); UU 1/2006 tentang Bantuan Timbal Balik; UU 1/1979 tentang Ekstradisi; UU 24/2000
tentang Perjanjian Internasional; Perpres 13/2018 tentang pemilik manfaat;
UU 23/2004 tentang Penghapusan KDRT (Pasal 55); UU 5/1990 jo. UU 32/2024 tentang
Konservasi; UU 11/1995 jo. UU 39/2007 jo. UU 7/2021 tentang Cukai dan PP 54/2023; UU 3/2020
tentang Minerba (Pasal 158); UU 41/1999 dan UU 18/2013 tentang Kehutanan; Perpres 5/2025
tentang Penertiban Kawasan Hutan; UU 24/2011 tentang BPJS; UU 20/2025 Pasal 170–172
(koneksitas); UU 1/2023 Pasal 426–427 (perjudian); UU 26/2000 tentang Pengadilan HAM;
UUD 1945 Pasal 7A, 7B, dan 8 (pemberhentian dan penggantian Presiden/Wakil
Presiden); Konvensi Wina 1961 dan 1963; UNCLOS (UU 17/1985); UNCAC.
