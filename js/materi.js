/* DAFTAR MATERI: judul, keterangan, kelompok, dan nama model soal */
const MATERI = [
 {
  "id": "silogisme",
  "judul": "Silogisme",
  "sub": "Menarik kesimpulan dari dua premis",
  "grup": "TIU Verbal",
  "model": [
   "Semua dan Semua",
   "Semua dan Sebagian",
   "Premis Negatif",
   "Jika dan Fakta",
   "Rantai Jika",
   "Atau dan Tanpa Kesimpulan"
  ],
  "jumlah": [
   9,
   8,
   8,
   8,
   8,
   9
  ]
 },
 {
  "id": "penalaran-induktif",
  "judul": "Penalaran Induktif",
  "sub": "Menarik pola umum dari beberapa contoh",
  "grup": "TIU Verbal",
  "model": [
   "Tren Angka",
   "Kesimpulan dari Tabel",
   "Aturan Sandi",
   "Sebab Akibat",
   "Generalisasi Sampel"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "penalaran-argumen",
  "judul": "Penalaran Argumen",
  "sub": "Menilai kuat lemahnya sebuah argumen",
  "grup": "TIU Verbal",
  "model": [
   "Memperkuat Argumen",
   "Memperlemah Argumen",
   "Asumsi",
   "Simpulan Bacaan",
   "Kesalahan Berpikir"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "penalaran-analitis-1",
  "judul": "Penalaran Analitis V1",
  "sub": "Menyusun urutan, posisi, dan jadwal dari petunjuk",
  "grup": "TIU Verbal",
  "model": [
   "Urutan Giliran",
   "Posisi Berjajar",
   "Meja Bundar",
   "Jadwal Harian",
   "Tabel Silang"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "penalaran-analitis-2",
  "judul": "Penalaran Analitis V2",
  "sub": "Dari denah dua sisi sampai membaca tabel data",
  "grup": "TIU Verbal",
  "model": [
   "Dua Sisi Jalan",
   "Urutan Ukuran",
   "Pasangan Data",
   "Memilih Tim",
   "Rute Tercepat",
   "Membaca Tabel"
  ],
  "jumlah": [
   9,
   8,
   8,
   8,
   8,
   9
  ]
 },
 {
  "id": "hitung-cepat",
  "judul": "Hitung Cepat",
  "sub": "Menghitung tanpa cara panjang",
  "grup": "TIU Numerik",
  "model": [
   "Sifat Distributif",
   "Persen dan Desimal Istimewa",
   "Urutan Operasi",
   "Selisih Kuadrat",
   "Operasi Pecahan",
   "Akar dan Pangkat"
  ],
  "jumlah": [
   9,
   8,
   8,
   8,
   8,
   9
  ]
 },
 {
  "id": "taksiran",
  "judul": "Taksiran",
  "sub": "Memperkirakan hasil hitungan dengan cepat",
  "grup": "TIU Numerik",
  "model": [
   "Taksiran Perkalian",
   "Taksiran Pembagian",
   "Taksiran Persen",
   "Taksiran Akar",
   "Hitungan Gabungan",
   "Taksiran Belanja"
  ],
  "jumlah": [
   9,
   8,
   9,
   8,
   9,
   7
  ]
 },
 {
  "id": "persamaan-nilai",
  "judul": "Persamaan Nilai",
  "sub": "Mencari nilai yang sama dan nilai variabel",
  "grup": "TIU Numerik",
  "model": [
   "Bentuk Senilai",
   "Persamaan Satu Variabel",
   "Dua Persamaan",
   "Nilai Bentuk Lain",
   "Perbandingan",
   "Operasi Simbol"
  ],
  "jumlah": [
   9,
   9,
   8,
   8,
   8,
   8
  ]
 },
 {
  "id": "pola-bilangan-1",
  "judul": "Pola Bilangan Tabel V1",
  "sub": "Dasar mencari bilangan yang hilang",
  "grup": "TIU Numerik",
  "model": [
   "Pola Baris",
   "Pola Kolom",
   "Deret Berjalan"
  ],
  "jumlah": [
   17,
   17,
   16
  ]
 },
 {
  "id": "pola-bilangan",
  "judul": "Pola Bilangan Tabel V2",
  "sub": "Mencari bilangan yang hilang di dalam tabel",
  "grup": "TIU Numerik",
  "model": [
   "Operasi Baris",
   "Operasi Kolom",
   "Tabel Empat Kolom",
   "Kuadrat dan Akar",
   "Deret dalam Tabel",
   "Dua Nilai Kosong"
  ],
  "jumlah": [
   9,
   8,
   9,
   8,
   8,
   8
  ]
 },
 {
  "id": "perbandingan-kuantitatif",
  "judul": "Perbandingan Kuantitatif",
  "sub": "Membandingkan dua atau tiga kuantitas",
  "grup": "TIU Numerik",
  "model": [
   "Operasi Hitung",
   "Persen dan Pecahan",
   "Perbandingan a : b : c",
   "Kuantitas dengan x",
   "Soal Cerita"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "kecukupan-data",
  "judul": "Kecukupan Data",
  "sub": "Menilai cukup tidaknya informasi",
  "grup": "TIU Numerik",
  "model": [
   "Nilai Bilangan",
   "Umur",
   "Bangun Datar",
   "Harga dan Rataan",
   "Jawaban Ya atau Tidak"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "optimasi-biaya",
  "judul": "Optimasi Biaya",
  "sub": "Memilih pengeluaran paling hemat",
  "grup": "TIU Numerik",
  "model": [
   "Kombinasi Paket",
   "Sewa Kendaraan",
   "Bandingkan Promo",
   "Tarif Tetap dan Tarif Pakai",
   "Pembagian Tugas",
   "Titik Impas"
  ],
  "jumlah": [
   9,
   8,
   8,
   8,
   8,
   9
  ]
 },
 {
  "id": "figural-serial",
  "judul": "Figural Serial",
  "sub": "Melanjutkan deret gambar",
  "grup": "TIU Figural",
  "model": [
   "Rotasi",
   "Perpindahan Titik",
   "Jumlah Unsur",
   "Siklus Bentuk dan Isian",
   "Gabungan Pola"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "figural-analogi",
  "judul": "Figural Analogi",
  "sub": "Mencari hubungan antar gambar",
  "grup": "TIU Figural",
  "model": [
   "Rotasi",
   "Pencerminan",
   "Tukar Luar dan Dalam",
   "Sisi dan Titik",
   "Gabungan Perubahan"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "figural-matriks",
  "judul": "Figural Matriks 3x3",
  "sub": "Melengkapi matriks gambar",
  "grup": "TIU Figural",
  "model": [
   "Rotasi per Baris",
   "Tiga Jenis per Baris",
   "Hitung Lingkaran",
   "Gabung Garis",
   "Hapus Garis Kembar"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "nasionalisme",
  "judul": "Nasionalisme",
  "sub": "Tentang sejarah, simbol, dan sikap kebangsaan",
  "grup": "TWK",
  "model": [
   "Tokoh dan Organisasi",
   "Paham yang Merusak",
   "Simbol Negara",
   "Urutan Peristiwa",
   "Studi Kasus Sikap"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "integritas",
  "judul": "Integritas",
  "sub": "Tentang kejujuran, antikorupsi, dan asas penyelenggaraan negara",
  "grup": "TWK",
  "model": [
   "Nilai Antikorupsi",
   "Bentuk Korupsi",
   "Asas Penyelenggaraan Negara",
   "Lembaga Pengawas",
   "Studi Kasus Integritas"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "empat-konsensus",
  "judul": "Empat Konsensus Kebangsaan",
  "sub": "Tentang Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika",
  "grup": "TWK",
  "model": [
   "Sila Pancasila",
   "Pasal UUD 1945",
   "Sejarah Konsensus",
   "Lembaga Negara",
   "Studi Kasus Konsensus"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "bela-negara",
  "judul": "Bela Negara",
  "sub": "Tentang nilai, konsep, dan praktik bela negara",
  "grup": "TWK",
  "model": [
   "Nilai Dasar",
   "Istilah Pertahanan",
   "Ketahanan Nasional",
   "Sejarah Perjuangan",
   "Studi Kasus Bela Negara"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "bahasa-indonesia",
  "judul": "Bahasa Indonesia",
  "sub": "Tentang kata baku, kalimat, ejaan, makna, dan bacaan",
  "grup": "TWK",
  "model": [
   "Kata Baku",
   "Kalimat Efektif",
   "Ejaan dan Tanda Baca",
   "Makna Kata",
   "Gagasan Utama"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "pelayanan-publik",
  "judul": "Pelayanan Publik",
  "sub": "Tentang sikap melayani warga dengan ramah, cepat, dan adil",
  "grup": "TKP",
  "model": [
   "Kebutuhan Khusus",
   "Menangani Keluhan",
   "Memperbaiki Layanan",
   "Adil dan Jujur",
   "Keadaan Darurat"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "jejaring-kerja",
  "judul": "Jejaring Kerja",
  "sub": "Tentang membangun kerja sama dan berbagi informasi",
  "grup": "TKP",
  "model": [
   "Kerja Tim",
   "Membangun Hubungan",
   "Berbagi Informasi",
   "Kolaborasi",
   "Mengelola Perselisihan"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "sosial-budaya",
  "judul": "Sosial Budaya",
  "sub": "Tentang bekerja dan hidup di tengah masyarakat yang beragam",
  "grup": "TKP",
  "model": [
   "Menyesuaikan Diri",
   "Toleransi Beragama",
   "Menghargai Perbedaan",
   "Merawat Budaya",
   "Menjaga Kerukunan"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "tik",
  "judul": "Teknologi Informasi dan Komunikasi",
  "sub": "Tentang memakai teknologi secara efektif, aman, dan etis",
  "grup": "TKP",
  "model": [
   "Belajar Teknologi Baru",
   "Meningkatkan Kinerja",
   "Keamanan Data",
   "Etika Digital",
   "Mengatasi Kendala"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "profesionalisme",
  "judul": "Profesionalisme",
  "sub": "Tentang tanggung jawab, disiplin, dan integritas dalam bekerja",
  "grup": "TKP",
  "model": [
   "Tanggung Jawab",
   "Disiplin",
   "Pengembangan Diri",
   "Bekerja di Bawah Tekanan",
   "Integritas Kerja"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 },
 {
  "id": "anti-radikalisme",
  "judul": "Anti Radikalisme",
  "sub": "Tentang mengenali, menolak, dan mencegah paham kekerasan",
  "grup": "TKP",
  "model": [
   "Mengenali Tanda Awal",
   "Setia pada Pancasila",
   "Bijak di Ruang Digital",
   "Mencegah Bersama",
   "Menghadapi Ancaman"
  ],
  "jumlah": [
   10,
   10,
   10,
   10,
   10
  ]
 }
];

/* Isi paket, terkunci. Terbuka hanya dengan kode akses yang benar */
const PAKET = {
 "LENGKAP": {
  "i": "UeYWMTrH2JyTQSpn",
  "d": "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"
 },
 "TWK": {
  "i": "awUESUIIO+lgt6bl",
  "d": "gY2eWxR5arSxn/5EgNi6nGXJg/FMi3D9AxCB1irBMvQ8oGSXxBNbFKrSuxWcWhLy75QzU0r5J+CBzI5zylby8AVn/o2IWjv42ih4yzeGlBFZCXPh1fpgsm4b/m8AvcLfsog3Tr0AJ9jrxfRFfM/MmHyqf6bPrlghoZEeNhh6h9Ppv1hYXeDbrGPr+ZbDiekyaIpyIIIL7JiZTPDfleDX+9MTHwDVFqcXKdMJ48euooz0/pkjhpY5Ev9RF7nbIVE4hWJEnKTmqRNsbSvgUDFrwNN3I2seRGAOD5lrrAwIfTU6XB1JCScQVTHEeG1tsvjfdjh6T4eq1TuIUGD/1zpAzLXIUyu+o/ECtIpvrG0lKvfU08ZTBL8ijmadz4BHm2k0t2c7ZZyu9QbppxHzpeSrrshhsI+AsdElqXD+D5yicfYukvh0uB4fP4ptQH9XBTTFUV59gLoQZI2zzRjCleulWgxQx5EA2mCS9XS3GDLnYYm43wI5"
 },
 "TIU": {
  "i": "Cd5A6CAVclUgdeEh",
  "d": "R1FeUFR2/6BCKu4BLi6gh2elexaL9sFXY7IIpakkK0eUZLcS3sWQPhjWBxbI8Edb0WhFzeG2OOX1DJDXTUfhz08eGFY/tIUTnsogkTa4uPGWkKGGD/Nou8JmSN4DN/sP2Y+cYuJhf70DogKzGc5dFeH0KuwkgvCUuCqcwvr2UH0A87B8qxRi/okZaeSkNhRdeTIwBn0V0XUul4H1UJbd/hhAlSDYtlzFWOkO0AR7IuJtpP7SmM+Fc3ZhwqHjyM0wJ20R2gv3tjdrP6ZrPfs9ZChAAIzJgfFTZCuvjOaekZlMennPUNT66W4+XLqMdNLtO6sBCcl//pGeoUFq/ekAp5NQqXZ2/GtKosvzrr4yqDzUC3Eqxi7vsOxCUFV4yw5c0l49Umc60sjBdTUgrhtmn06SFgidxXTz5CcS6+dB/+4bZosb3Cnq03QgCe4mVbjWUgjJl4EDV0/wbWEMMhEfnbhczeFP91jC4h8IH7uTTt0buC0V9K8a90gjA/+b7zSeZXvE0d4EOHlAcD6fvSCnntQuPJESb48LMAeb3iOFk6VNtD9RvRMq6gT1lGkUh5C8MbtxqAK0JY6OwQmKFZfiNSNVjyhvJ+OtSMQHykQSTUKzC3UHBm7Wt4YpjubOQvX7vKoOnvNNusxI3l47LCKZ4DPNKaeb24mRjYEW3D85pvxN71169iljkxXuw0vkY6ZlnTYPtErdTiI3cjqlZWFL9b7EW2GLn2gvVmJBK/HLRe/WKJzeDYDFoWf8SuqbsnvQ+cLNmBdQlE1izy0Pizth2cW7vMUFSnxExG926e5lFSrERuMYg6Qs19NfcxNpAPhnIPZwuYi15duPXaaplU7ZwHxbdJrtHyviyu4cX1Zi/fjHQrQaRSH3ZtrQA5bsQ/IYwaumqLNQJLEEJ30cHTgSSn4oi1l0JByo/fN+dNG8MPeKRgbS8zOu/KbeynJH8pWH6fgFz5g+5XTSiIIHHtI1lBW/vqBmZ69VwMJi3I5cy0Kh3fZwMKDG/MedJ6RyEEK15UHjk9brvhxctt2z/cIs/gmxWo9Vqxl0z+YBexvHRC8QFsZ5R4/LBgEp64tzEF15/Aw2AeaXwdseYUk+uQTGlFWar0LHyNOlzDmny0bRR1fmyWx5ZTwUWor3S1F7E9MlxLeql2bTMvycz7wNK98Ko3jhER8shcJtglDVJHkkhkeCpSX8lOyUWybs25ruP8sVavPJAixUqnyjwFz9EJVa66XXWy+b3w+BNyBNjWVrngMcspXUSjBJQc1D64EF7Ql72zgQfrSNemd1/PQJgeywPgR5YhcAVS95B+dzNdd9FOkwovE+C+2MjmTn8OptlXVvpBLCE2j1YNGDa1Se84Roo2N4YoLKGxgZvFbU2yOreXaBmb+Z9z4JCHcI7sn+nofBJxQf6LdDraGKJ9ON8MvI8qbtD3+rhCviP82PW0KDUVnE0JtqAA7J0YG0RaQ8sMbPpzPMUIzNNGsDkGR2K8P8I1ra7Q=="
 },
 "TKP": {
  "i": "w3ptpZ4r5s5Sr5Ly",
  "d": "vY10ti9MBOq5ispHwzLBOvbT0rdLjwFg5neFHvsyeAS7FRzCdvnxzkNd0LbEPMK+bx1o0wbisPi5aJ4rcRecjyCjICPQfRBzHP0nUbsm7AHuRjz/GaLkC+MnIXhJXTsn43geqmBh+Hr8Wzdf5KFXjOZGMgLeMcmbzXDlSnpVyrcxUwJYF3LQxAI/thwSjSpdC4j+BbqoSe9muJoI75stMHYJkhMZ9qqy889/1AwSzGl3SWFMd9/WMC8YKHwYxKXQfsLb8ec6Bjj6+3qLVj1HDh1I0VrkDhJz0oSJOkbqX562thtzKinoVi0TDmOOiZi00zls/6eq2sm/JMmg0OH4beVgYI7eSoTgvHqtzSOHp7VVb3eo/T2CTaLP228PGieme/G5qOS9ETnkO3jX4hse2IS9PlhiwrktylKjoaeBTGCOBaeehRNi9cgEky/eCRldH7R0Ti+Dyu9IGllOYMkVnC5zXQK7Lkqgk+vv3hDo7+Rb7skB1/JvBXMolSlXik4SdlTm6NHqn1QkVDBh4LqoboCrp7uIbrLG9WnttgqjAHhfNfmFABGAeQm+j7agNzeLY+cu5Rw="
 },
 "COBA": {
  "i": "kvfFhrVUOiBUSLiM",
  "d": "XYCDxS25C9Gi7HpPQU7IfgpHL+wPEAlwM/9/CVmAgravs31Se5BwIg8ffEKXF4aZHVbflZKKuDAjVmsDZU+0xPAAR4zL607Ih4ovGi3jvO9SIEOer71BVVcLTYbb1RDv+GncTwZxcdtTbEHoQNEqCQ21HwDQeOYf/1QJfbMQGq9LsuIxfXUy4FZyVFrrLeT1iLTCNW+cbM1NwKoq+P3e3I985nbSlipDr9bd+D8YVgn7pR8wfRvaPbyBCwBO9MsNS8tXg+kznxmcWijHzwDZUl/YkHw5ApoVa6qyzpNjguO/XUVB3LT/lMCzWuiuiko9QE/hm+9x3+tFkECA+zYpmaltLz+IdhK4Z8ErOrZyh7M="
 }
};
