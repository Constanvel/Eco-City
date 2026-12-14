# EcoCity

Smart Waste Management & Education Platform

> “Small Actions, Cleaner Cities, Better Future.”

![Panorama EcoCity 3D](docs/living-city/desktop.webp)

Prototipe frontend interaktif untuk XI PPLG 3. Jelajahi tujuh lokasi di kota 3D atau pilih Semua fitur untuk membuka simulasi secara langsung. Sesi, foto, catatan, dan poin tersimpan di browser.

Di tepi kanal, ikuti warga yang membawa paket ke Bank Sampah. Tombol jeda di sebelah pencarian menghentikan aktivitas kota. Mode hemat tetap menampilkan warga dengan jumlah lebih sedikit. Aktivitas otomatis tidak memberi XP.

Mulai dari Pusat Edukasi untuk mencoba 12 pelajaran dalam empat dunia. Gunakan profil demo untuk menyimpan XP, laporkan misi, lalu kembali ke Kebun Warga untuk melihat perkembangan kota virtual.

[Jalur belajar dan panduan presentasi](docs/HYBRID.md) · [Tampilan ponsel](docs/hybrid/learn-390.webp)

## Daftar Isi

- [Menjalankan demo](#menjalankan-demo)
- [Perkenalan Eco Guide dan tur kota](docs/ONBOARDING.md)
- [Living City — rute warga, kontrol gerak dan perbandingan visual](docs/LIVING_CITY.md)
- [Arsitektur dan panduan demo](docs/TECHNICAL.md)
- [Pengujian dan performa](docs/QA.md)
- [Audit 23 tampilan dan perbandingan desain](docs/UX.md)

- [Project Overview](#project-overview)
- [Background & Problem Statement](#background--problem-statement)
- [Project Objectives](#project-objectives)
- [SDG 11 Alignment](#sdg-11-alignment)
- [Target Users](#target-users)
- [Core Concept — Learn, Act, and Share](#core-concept--learn-act-and-share)
- [Product Features](#product-features)
  - [Public Features](#public-features)
  - [Authenticated User Features](#authenticated-user-features)
- [User Roles & Access](#user-roles--access)
- [Website Navigation & User Flow](#website-navigation--user-flow)
- [Technology Stack](#technology-stack)
- [Project Scope & Limitations](#project-scope--limitations)
- [Development Status](#development-status)
- [Project Information](#project-information)

## Menjalankan demo

Lingkungan pengujian menggunakan Node.js 24 dan npm 12. Jalankan dari root repositori.

```sh
npm ci
npm run dev
```

Buka alamat lokal yang dicetak Vite. Pada kunjungan pertama, ikuti empat bab bersama Eco Guide atau pilih Lewati Perkenalan untuk langsung menjelajah. Ikon tanda tanya di beranda membuka panduan ulang.

Pilih Masuk, lalu Masuk demo sebagai Ayu. Pilih Profil → Reset Demo Data untuk memulai ulang seluruh profil di browser ini.

```sh
npm run lint
npm test
npm run build
npx playwright install chromium --only-shell
npm run e2e
npm run preview
```

Untuk hosting statis, gunakan perintah build dan direktori keluaran `dist`. HashRouter mendukung tautan langsung seperti `/#/bank` tanpa aturan rewrite. MapLibre mencoba memuat peta dasar OpenFreeMap dan menyediakan peta lokal jika layanan tidak tersedia.

## Project Overview

EcoCity adalah website edukasi dan pengelolaan sampah yang dirancang untuk membantu masyarakat memahami cara menangani sampah sehari-hari. Rancangan produk mencakup materi edukasi, informasi bank sampah, pencatatan sampah pribadi, tantangan ramah lingkungan, dan ruang berbagi pengalaman.

## Background & Problem Statement

EcoCity berangkat dari kebiasaan membuang sampah tanpa memilahnya, kurangnya pemahaman tentang jenis sampah dan cara mendaur ulang barang bekas, serta kesulitan menemukan informasi lokasi bank sampah. Materi edukasi yang kurang interaktif juga dapat menyulitkan generasi muda untuk terlibat dan menerapkan kebiasaan ramah lingkungan.

## Project Objectives

- Membantu pengguna mengenali kategori sampah, dampaknya, dan cara memilahnya sesuai kategori.
- Memudahkan akses ke informasi bank sampah dan ide pemanfaatan kembali barang bekas.
- Mendorong tindakan sehari-hari melalui tantangan ramah lingkungan dan pencatatan sampah pribadi.
- Mendukung pembelajaran melalui kuis dan menyediakan ruang untuk berbagi pengalaman menjaga lingkungan.

## SDG 11 Alignment

SDG 11 — Sustainable Cities and Communities bertujuan mewujudkan kota dan permukiman yang inklusif, aman, tangguh, dan berkelanjutan. EcoCity mendukung tujuan tersebut melalui edukasi pemilahan, informasi bank sampah, pencatatan sampah, dan tantangan yang mendorong kebiasaan mengelola sampah secara bertanggung jawab.

Fokus utama pada [target 11.6](https://sdgs.un.org/goals/goal11) meliputi pengelolaan sampah kota. [SDG 12 — Responsible Consumption and Production](https://sdgs.un.org/goals/goal12) mendukung materi 3R dan pencegahan sampah (12.5) serta edukasi gaya hidup berkelanjutan (12.8). Progres virtual tidak mengukur pencapaian target PBB.

## Target Users

EcoCity ditujukan bagi pelajar, mahasiswa, dan masyarakat umum. Fokus utamanya adalah generasi muda yang ingin mempelajari pengelolaan sampah dan mulai menerapkan kebiasaan ramah lingkungan dari lingkungan terdekat.

## Core Concept — Learn, Act, and Share

| Konsep | Penerapan |
| --- | --- |
| Learn | Mempelajari jenis sampah, cara memilah, dan dampaknya terhadap lingkungan. |
| Act | Mengikuti Eco Challenge dan mencatat sampah melalui My Waste Tracker. |
| Share | Berbagi pengalaman, informasi, dan ide melalui Community Sharing. |

## Product Features

Katalog berikut memuat 20 fitur dari PRD dalam bentuk simulasi frontend. Kolom cakupan menjelaskan fungsi dan batas tiap fitur. Status repositori dicatat di bagian [Development Status](#development-status).

### Public Features

| No. | Fitur | Akses | Fungsi dan batas cakupan |
| --- | --- | --- | --- |
| 1 | Homepage | Publik | Menampilkan pengenalan EcoCity, slogan, informasi singkat, artikel terbaru, dan ajakan menjaga lingkungan. |
| 2 | About Us | Publik | Menjelaskan latar belakang proyek, tujuan, visi, misi, dan alasan pentingnya menjaga kebersihan lingkungan. |
| 3 | Waste Education | Publik | Jalur Belajar, materi dan latihan bebas 3R (Reduce, Reuse, Recycle). Tamu dapat mencoba pelajaran pertama. Progres berurutan disimpan untuk profil demo. |
| 4 | Waste Categories | Publik | Menjelaskan kategori organik, anorganik, kertas, sampah B3 rumah tangga, dan residu beserta contoh masing-masing. |
| 5 | Waste Sorting Guide | Publik | Memberikan panduan langkah demi langkah untuk memilah dan membuang sampah sesuai kategorinya. |
| 6 | Articles & Eco Tips | Publik | Menyediakan artikel dan tips tentang gaya hidup ramah lingkungan, pengurangan sampah plastik, dan kebiasaan menjaga kebersihan. Penyimpanan bacaan memerlukan akun. |
| 7 | Recycle Ideas | Publik | Memberikan ide kreatif untuk memanfaatkan kembali barang bekas menjadi barang yang berguna. |
| 8 | Waste Bank Locator | Publik | Mencari bank sampah berdasarkan nama atau wilayah dan menampilkan lokasi, alamat, jam operasional, kontak, serta jenis sampah yang diterima. Cakupannya terbatas pada informasi. Transaksi penyetoran berada di luar cakupan. |
| 9 | Waste Impact Information | Publik | Menjelaskan dampak sampah terhadap tanah, air, udara, kesehatan, dan ekosistem. |

### Authenticated User Features

Login & Register berada dalam kelompok fitur akun pada PRD dan menjadi pintu masuk bagi pengunjung sebelum autentikasi. Fitur lain dalam kelompok ini memerlukan login.

| No. | Fitur | Akses | Fungsi dan batas cakupan |
| --- | --- | --- | --- |
| 10 | Login & Register | Pengunjung | Membuat akun atau masuk untuk membuka akses ke fitur khusus pengguna. |
| 11 | User Dashboard | Setelah login | Menampilkan ringkasan aktivitas pengguna, termasuk jumlah sampah yang dicatat, hasil kuis, tantangan yang diselesaikan, poin, dan aktivitas komunitas. |
| 12 | Waste Quiz | Setelah login | Menguji pengetahuan tentang pengelolaan sampah dan lingkungan melalui kuis interaktif yang menampilkan nilai dan pembahasan jawaban. |
| 13 | Eco Challenge | Setelah login | Menawarkan tantangan seperti membawa botol minum sendiri, mengurangi plastik sekali pakai, memilah sampah, dan membersihkan lingkungan. Pengguna dapat menandai tantangan selesai dan mengunggah bukti kegiatan. Penyelesaian dicatat berdasarkan laporan pengguna. |
| 14 | My Waste Tracker | Setelah login | Mencatat nama sampah, kategori, berat, tanggal, catatan, dan foto. Pengguna dapat menambah, melihat, mengubah, dan menghapus catatan sampahnya sendiri (CRUD). |
| 15 | Eco Points & Achievement | Setelah login | Memberikan XP dan lencana berdasarkan pelajaran, peningkatan rekor kuis dan laporan tantangan. Pengguna dapat melihat riwayat poin dan lencananya. |
| 16 | Community Sharing | Setelah login | Memungkinkan pengguna membuat postingan berisi foto, cerita, ide, atau pengalaman menjaga lingkungan, memberi like, dan menulis komentar. |
| 17 | Bookmark / Saved Articles | Setelah login | Menyimpan artikel atau tips lingkungan agar dapat dibuka kembali. |
| 18 | Smart Waste Search | Setelah login | Mencari informasi tentang jenis sampah dan cara penanganannya melalui kolom pencarian. |
| 19 | Waste Calculator | Setelah login | Menghitung total berat sampah berdasarkan data yang dimasukkan pengguna. |
| 20 | Eco Leaderboard | Setelah login | Menampilkan peringkat pengguna berdasarkan poin yang diperoleh untuk mendorong partisipasi dalam kegiatan ramah lingkungan. |

## User Roles & Access

| Akses | Cakupan |
| --- | --- |
| Pengunjung | Membuka fitur publik serta membuat akun atau masuk melalui Login/Register. |
| Pengguna terautentikasi | Mengakses fitur publik dan fitur akun, termasuk dashboard, catatan sampah pribadi, serta interaksi di Community Sharing. |

Pengelola website menyiapkan dan memperbarui data lokasi bank sampah serta konten informasi melalui proses pengembangan atau pembaruan data. Dashboard admin khusus berada di luar cakupan tahap awal.

## Website Navigation & User Flow

| Bagian | Rancangan menu |
| --- | --- |
| Menu utama | Home, About Us, Education, Waste Bank, Community, dan Login/Register |
| Submenu Education | Waste Categories, Waste Sorting Guide, Articles & Eco Tips, Recycle Ideas, dan Waste Impact Information |
| Setelah login | Dashboard, My Waste Tracker, Waste Quiz, Eco Challenge, Eco Points, Saved Articles, Community Sharing, dan Profile |

Community tercantum di menu utama, sementara Community Sharing memerlukan login. Profil menyediakan akses ke Dashboard, Keluar dan Reset Demo Data.

1. Pengunjung membuka Home dan dapat menjelajahi Education atau mencari informasi bank sampah melalui Waste Bank.
2. Pengunjung membuat akun atau masuk melalui Login/Register untuk mengakses fitur akun.
3. Pengguna terautentikasi dapat melihat ringkasan aktivitas di Dashboard, mencatat sampah, mengerjakan kuis, atau melaporkan penyelesaian tantangan.
4. Pengguna dapat melihat riwayat poin dan lencana, membuka bacaan yang disimpan, atau berinteraksi melalui Community Sharing.

## Technology Stack

| Teknologi | Fungsi dalam showcase |
| --- | --- |
| React, TypeScript, Vite, React Router | Antarmuka, pemeriksaan tipe, build statis, dan navigasi hash. |
| CSS, Plus Jakarta Sans, Radix Dialog, Lucide | Tata letak responsif, tipografi, dialog, dan ikon. |
| Three.js dan React Three Fiber | Kota prosedural, gerak kendaraan, turbin, kontrol kamera, dan pilihan fasilitas. |
| MapLibre GL JS dan GeoJSON lokal | Peta geografis, penanda fasilitas simulasi, pencarian, perspektif 3D dan peta cadangan. |
| Zustand dan LocalStorage | Profil simulasi dan aktivitas per browser. |
| Vitest, ESLint dan Playwright | Pengujian logika, pemeriksaan kode, dan pengujian browser. |

## Project Scope & Limitations

- Waste Bank Locator menyediakan informasi lokasi bank sampah. Transaksi penyetoran sampah berada di luar lingkup EcoCity.
- Status penyelesaian Eco Challenge mengikuti laporan pengguna. Pengguna dapat mengunggah bukti kegiatan.
- My Waste Tracker mencakup CRUD catatan sampah pribadi. Eco Points & Achievement menggunakan aktivitas pengguna sebagai dasar pemberian poin dan lencana.
- Pada tahap awal, pengelola memperbarui konten dan data bank sampah melalui proses pengembangan atau pembaruan data. Tahap ini tidak mencakup dashboard admin khusus.

## Development Status

Showcase mengimplementasikan 20 fitur sebagai simulasi lokal. Profil, leaderboard dan fasilitas bersifat fiktif. Berbagi di komunitas hanya berlaku pada profil aktif. Data bisa hilang saat penyimpanan situs dibersihkan. Lihat [hasil pengujian](docs/QA.md) untuk batas perangkat dan cakupan verifikasi.

## Project Information

| Informasi | Detail |
| --- | --- |
| Nama proyek | EcoCity |
| Nama lengkap | Smart Waste Management & Education Platform |
| Tagline | “Small Actions, Cleaner Cities, Better Future.” |
| Tema | SDG 11 — Sustainable Cities and Communities |
| Kelas | XI PPLG 3 |
| Konsep utama | Learn, Act, and Share |

- [Product Requirements Document](docs/PRD.md) memuat spesifikasi produk, daftar fitur, teknologi, dan rancangan menu.
- [Naskah Pitching](docs/PITCHING.md) memuat materi presentasi dari pembukaan hingga penutup.
