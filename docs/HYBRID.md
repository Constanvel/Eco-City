# EcoCity — Kota 3D dan Jalur Belajar

[README](../README.md) · [PRD](PRD.md) · [Teknis](TECHNICAL.md) · [Pengujian](QA.md)

[Living City](LIVING_CITY.md) menambahkan aktivitas warga pada tujuh lokasi. Animasi terpisah dari XP dan empat tahap Kebun Warga.

## Tur presentasi

Mulai dari beranda setelah perkenalan. Pilih Jelajahi Sendiri di akhir [tur Eco Guide](ONBOARDING.md) untuk mengikuti skenario ini.

1. Pilih Masuk → Masuk demo sebagai Ayu. Kembali ke Jelajahi dan pilih Pusat Edukasi di kota. Gunakan pencarian jika penanda berada di luar layar.
2. Buka Jalur Belajar dan pilih Sisa bekal. Coba jawaban salah untuk membaca penjelasan, lalu pilih pemisahan menurut bahan. Pelajaran pertama memberi 10 XP dan menumbuhkan bunga.
3. Pilih Lihat kebun 3D lalu Ambil misi. Laporkan satu kebiasaan dengan catatan atau foto lokal. Setiap laporan pertama memberi 25 XP. Rumah kaca muncul di kebun.
4. Pilih Bagikan cerita untuk menyunting draf di Komunitas. Foto bukti tidak disalin. Hanya tombol Kirim postingan yang menambahkan cerita ke forum simulasi.
5. Periksa Dashboard dan Peringkat. Profil baru yang menyelesaikan contoh ini memiliki 35 XP. Progres bertahan setelah muat ulang. Reset Demo Data di Profil memerlukan konfirmasi dan menghapus semua profil di penyimpanan aplikasi ini.

## Audit dan keputusan

Basis kerja adalah `fa78b9c` setelah PR #1–#5 digabungkan. Audit mencakup 20 rute katalog serta keadaan masuk, daftar dan detail artikel di desktop dan ponsel. Jalur akun menggunakan formulir yang sama pada rute terbatas. Kredit tim dan penjelajah bank sampah dari dua PR terakhir dipertahankan.

React, TypeScript, Vite, npm, HashRouter, CSS, Radix Dialog dan Zustand tetap digunakan. Three.js berjalan melalui React Three Fiber. MapLibre menangani geografi secara terpisah. Tidak ada dependensi atau layanan aplikasi baru. Komponen kota dan peta dimuat sesuai rute. Peta dapat meminta gaya dan ubin publik, tanpa menyertakan catatan atau foto profil.

| Temuan awal | Keputusan desain dan interaksi |
| --- | --- |
| Kota memiliki enam akses fitur tetapi tampil sama setelah belajar | Kebun Warga menjadi lokasi ketujuh. Model mengikuti progres profil dan panel menyarankan aktivitas berikutnya. |
| Edukasi berpusat pada tiga latihan 3R | Jalur dengan empat dunia, ilustrasi SVG, rute berkelok dan soal kontekstual. Latihan bebas dan bahan referensi tetap bisa diakses. |
| Poin kuis dan misi terpisah dari materi | Satu saldo, satu riwayat dan lencana yang berasal dari aktivitas. Tidak ada penalti saat berhenti. |
| Dashboard belum memberi arah belajar | Tampilkan pelajaran berikutnya, riwayat XP terbaru dan tautan langsung ke kebun. |
| Peta, kalkulator dan komunitas memerlukan pengisian ulang | Pilih bahan dari referensi kategori, salin berat seluruh catatan ke kalkulator, atau buat draf dari laporan misi. |

## Aturan progres lokal

Kunci `ecocity-showcase-v1` tetap dipakai. Profil lama menerima larik pelajaran kosong saat dibaca. Riwayat kuis, laporan, postingan, catatan dan simpanan lama tetap tersedia. Waktu aktivitas baru dicatat dalam milidetik. Rekaman lama dengan tanggal teks tetap dihitung untuk XP, tetapi tidak digunakan untuk menghitung hari beruntun.

| Dunia | Materi | Akses lanjutan |
| --- | --- | --- |
| Waste Explorer | Sisa bekal, kenali bahan, sudut kompos | Kategori Sampah |
| Sorting Master | Pilah kemasan, kenali B3, sisa residu | Panduan Memilah |
| The 3R Lab | Reduce, Reuse, Recycle | Ide Daur Ulang |
| EcoCity Guardian | Aliran sungai, layanan kota, aksi bersama | Dampak Sampah |

- Tamu dapat mencoba pelajaran pertama dan latihan bebas. Masuk untuk menyelesaikan jalur. Jawaban benar membuka langkah berikutnya. Pengulangan tidak menggandakan XP.
- Satu Eco Point setara satu XP. Urutan hadiah tiap dunia adalah 10, 10 dan 20 XP. Empat dunia memberi maksimal 160 XP. Kuis memberi selisih skor terbaik hingga 100 XP. Enam laporan unik memberi maksimal 150 XP. Total tersedia 410 XP.
- Level awal 1, naik tiap 50 XP. Lencana poin terbuka pada 25, 100 dan 200 XP. Setiap dunia yang tuntas dan laporan pertama juga membuka lencana. Profil pembanding di podium bersifat fiktif.
- Hari belajar beruntun menghitung tanggal lokal dengan kuis selesai atau pelajaran baru. Hari ini masih bisa dipakai untuk melanjutkan rangkaian kemarin. Jeda tidak mengurangi level, XP, akses atau lencana.
- Tahap 1 menampilkan bunga setelah pelajaran pertama atau kuis dengan skor positif. Tambahkan satu laporan untuk tahap 2, rumah kaca. Dengan dunia pertama selesai dan satu laporan, tahap 3 menampilkan pohon berbunga. Keempat dunia dan dua laporan membuka tahap 4, festival balon. Tahap dihitung dari riwayat sehingga urutan misi dan belajar bebas.
- Semua perubahan kota bersifat ilustratif. Tidak ada verifikasi aksi, transaksi, autentikasi produksi, pengukuran emisi, atau sinkronisasi antarperangkat.

## Status 20 fitur PRD

Seluruh fitur berikut berfungsi dalam simulasi frontend. Kolom terakhir membatasi apa yang bisa ditunjukkan.

| No. | Fitur | Rute | Fungsi dan batas demo |
| --- | --- | --- | --- |
| 1 | Homepage | `/home` | Kota interaktif, pilihan lokasi, pencarian, pintasan dan artikel. Pratinjau serta daftar tersedia tanpa WebGL. |
| 2 | About Us | `/about` | Visi, misi, SDG 11.6, 12.5 dan 12.8. |
| 3 | Waste Education | `/learn` | 12 pelajaran, percobaan ulang, latihan bebas dan progres profil. |
| 4 | Waste Categories | `/categories` | Lima kategori dan tautan ke filter material yang tersedia. |
| 5 | Waste Sorting Guide | `/sorting` | Seret, ketuk atau pilih wadah lewat keyboard. Referensi dapat dibuka langsung. |
| 6 | Articles & Eco Tips | `/articles` | Cari dan baca tiga artikel lokal. |
| 7 | Recycle Ideas | `/ideas` | Tiga proyek pemanfaatan ulang. |
| 8 | Waste Bank Locator | `/bank` | Delapan fasilitas simulasi, filter, detail, peta geografis 2D dan perspektif 3D, tanpa transaksi. |
| 9 | Waste Impact Information | `/impact` | Lima topik dampak dan saran kebiasaan. |
| 10 | Login & Register | Rute akun | Ayu atau nama samaran, tanpa kata sandi. |
| 11 | User Dashboard | `/dashboard` | Progres dunia, kebun, XP, lencana, riwayat dan statistik profil. |
| 12 | Waste Quiz | `/quiz` | Lima soal, pembahasan, nilai dan riwayat. |
| 13 | Eco Challenge | `/challenge` | Enam misi dengan kategori, kesulitan, laporan dan bukti lokal opsional. |
| 14 | My Waste Tracker | `/tracker` | Tambah, baca, ubah, hapus, foto, cari, filter dan salin berat ke kalkulator. |
| 15 | Eco Points & Achievement | `/points` | Riwayat XP dan delapan lencana. |
| 16 | Community Sharing | `/community` | Cerita, foto, profil contoh, suka, komentar dan draf misi pada profil lokal. |
| 17 | Bookmark / Saved Articles | `/saved` | Simpan, buka dan lepas artikel. |
| 18 | Smart Waste Search | `/search` | Cari contoh dan kategori di katalog lokal. |
| 19 | Waste Calculator | `/calculator` | Berat per kategori, diagram, persentase dan saran. Perubahan tidak mengedit catatan. |
| 20 | Eco Leaderboard | `/leaderboard` | Podium dan posisi profil aktif terhadap tiga profil fiktif. |

## Galeri browser

| Tampilan | Desktop 1440 px | Ponsel 390 px |
| --- | --- | --- |
| Kota | [Awal](hybrid/explore-1440.webp) | [Tahap akhir](hybrid/explore-390.webp) |
| Jalur Belajar | [Dunia pertama](hybrid/learn-1440.webp) | [Pilihan dunia](hybrid/learn-390.webp) |
| Jawaban | [Lencana](hybrid/reward-1440.webp) | [XP pertama](hybrid/reward-390.webp) |
| Kebun Warga | [Bunga](hybrid/flowers-1440.webp) · [Festival](hybrid/festival-1440.webp) | [Festival](hybrid/festival-390.webp) |
| Dashboard | [Aktivitas](hybrid/activity-1440.webp) | [Aktivitas](hybrid/activity-390.webp) |

[Forum lokal](hybrid/community-1440.webp) · [Peta geografis](hybrid/map-1440.webp)

## Referensi desain

- [Duolingo](https://blog.duolingo.com/duolingo-101-how-to-learn-a-language-on-duolingo/) dan [AWorld](https://www.aworld.org/platform/gamification) menginspirasi urutan langkah pendek, misi dan umpan balik. EcoCity menghubungkan hasilnya ke kebun.
- [Townscaper](https://store.steampowered.com/app/1291340/Townscaper/) dan [Google Earth](https://support.google.com/earth/answer/148186) menjadi acuan untuk siluet kota tepi air dan perpindahan fokus spasial. Geometri dan ilustrasi dibuat dalam kode proyek.
- [Recycle Coach](https://www.recyclecoach.com/solutions/key-features/education), [Google Maps](https://support.google.com/maps/answer/3092445), [Airbnb](https://www.airbnb.com/help/article/39) dan [MapLibre](https://maplibre.org/maplibre-gl-js/docs/examples/) menjadi acuan hubungan antara pencarian, pemilihan bahan dan lokasi.
- Materi merujuk pada [SDG 11](https://sdgs.un.org/goals/goal11) dan [SDG 12](https://sdgs.un.org/goals/goal12). Target dipakai untuk konteks pembelajaran.
