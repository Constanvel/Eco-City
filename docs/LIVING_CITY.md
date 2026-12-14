# Living City di EcoCity

[Beranda proyek](../README.md) · [Arsitektur](TECHNICAL.md) · [Jalur Belajar](HYBRID.md) · [Tur kota](ONBOARDING.md) · [QA sebelumnya](QA.md)

14 Desember 2026 · Pembanding `origin/main` pada `5f349fe1f43de2c09a6f769d0958c4f6df9c06f7` setelah penggabungan PR #7.

## Tur dua menit

1. Buka Jelajahi dan cari Bank Sampah. Perhatikan paket yang dibawa warga, lalu putar kamera perlahan di depan lantai atas. Periksa juga warna di tepi jendela dan garis di bawah pelat.
2. Pilih Jeda animasi kota. Kamera, pencarian, penanda dan tautan tetap dapat dipakai. Lanjutkan, aktifkan Mode hemat grafis dan perhatikan jumlah warga.
3. Cari Pusat Pemilahan untuk melihat tiga tempat sampah dan petugas. Buka Panduan Memilah. Kembali ke kota dan ikuti jalur pelajar antara Pusat Edukasi dan Pusat Daur Ulang.
4. Buka Kebun Warga untuk melihat progres profil. Gerak warga bersifat ilustratif. Tidak ada transaksi, laporan otomatis, perubahan XP, pencapaian atau kenaikan tahap kebun akibat simulasi.

![Kota dan kontrol jeda](living-city/desktop.webp)

## Temuan rendering

| Area | Diagnosis dan cara membedakan masalah | Perubahan |
| --- | --- | --- |
| Kaca Bank Sampah | Generator atap menaruh ruang utilitas di bawah sayap atas. Sisi depannya berada di Z = 8,6 + 2,4 / 2 = 9,8. Muka kaca juga di Z = 7 + (6 − 0,4) / 2 = 9,8. Bercak berganti ketika sudut berubah, termasuk tanpa bayangan. | Jenis atap `terrace` membiarkan dek bebas untuk sayap atas yang mulai di Y = 2,76. Tes menghitung satu permukaan di depan titik X = −3,64 dan Y = 3,15. |
| Gerigi di bawah pelat | Pola periodik mengikuti arah bayangan. Perbandingan tanpa shadow map memisahkannya dari konflik kaca. | Filter PCF lembut, peta statis 2048 × 2048, bidang ±68, far 180, normalBias 0,064 dan bias −0,0002. Bayangan dihitung ulang saat model berubah. |
| Tepi atap dan kusen | Tiang melewati pelat. Saat orbit, perubahan detail ikut menyembunyikan kusen. Panel bawaan juga mengisi area susunan surya khusus. | Modul lantai 1,32 unit, kusen berakhir 0,14 unit di bawah puncak pelat dan tetap terlihat selama orbit. Atap `solar` memakai satu susunan khusus. |
| Trotoar, kanal dan pintu | Rumput melampaui tepi kanal, pohon memotong kanopi, garis jalan bertumpuk dan ruang kepala sempit. | Pangkas lapisan di dermaga dan marka di persimpangan, kosongkan koridor dan naikkan kanopi ke Y = 1,42. |
| Pusat Pemilahan | Gudang barat mendekati badan jalan. Kamera lama mengarah melalui menara, meskipun panel terbuka dengan benar. | Tiga gudang berada di petak yang sama. Pusat penanda di (38, −7), kamera mendekat dengan offset (−7, 15, 15) melalui jalan terbuka. |

Gunakan X/Z sebagai bidang tanah dan Y sebagai tinggi. Posisi Y pada fungsi pembuat balok adalah dasar balok. Pisahkan fungsi tiap lapisan sejak pembuatan geometri. Kaca bangunan menggunakan material Lambert opak. Tidak ada indikasi urutan transparansi atau penyaringan tekstur sebagai pemicu bercak tersebut. Rumah kaca dan bayangan kontak memakai material terpisah. Kamera perspektif memakai near 1 dan far 280, sebelumnya 0,5 dan 320. Orbit dibatasi pada jarak 16–104. Pengaturan ini memperbaiki distribusi presisi kedalaman. Dua bidang berimpit tetap harus dipisahkan di model.

## Perilaku dan siklus hidup

- [footpaths.ts](../src/footpaths.ts) menyimpan enam sirkuit satu arah dengan dua tujuan per sirkuit. Tiap ruas menyimpan panjang, arah, selisih koordinat dan jarak kumulatif. Koridor sempit memiliki lajur pergi dan pulang. Penyeberangan pelajar berada di jalan tanpa kendaraan aktif. Tidak ada pencarian rute global atau deteksi kendaraan yang datang.
- [residents.ts](../src/residents.ts) membagi waktu keberangkatan secara merata. Kecepatan naik dan turun selama 0,42 detik. Jarak menentukan posisi dan fase langkah. Arah berputar melalui sudut terpendek saat mendekati simpang. Setelah berjalan (`walking`), warga berhenti (`idle`) atau beraktivitas (`working`) selama 2,1 detik, khusus pekebun 3 detik. Setelah itu mereka menuju tujuan berikutnya.
- [citizens.ts](../src/citizens.ts) menggambar seluruh populasi dengan tiga InstancedMesh untuk pakaian dan aksesori, wajah dan tangan, serta bayangan kaki. Matriks dan warna menggunakan kembali objek yang sama. Panjang langkah mengikuti kecepatan. Lengan berayun bergantian atau menyangga paket. Karakter dan angkutan tidak menerima raycast.
- [district.ts](../src/district.ts) memakai seed 7946. Ada 24 kendaraan dalam satu batch, termasuk dua truk pengangkut. Empat posisi per lajur selalu terpisah 54 unit. Kecepatan tetap per lajur. Tiga jalan dua arah terletak di Z = −36, −18 dan 0. Kendaraan berulang di batas luar ±108.
- [City.tsx](../src/City.tsx) menggunakan satu Canvas dengan `frameloop="demand"`. Timer meminta render setiap 50 atau 100 ms saat kota terlihat. Kamera dapat meminta frame tambahan. Jam simulasi mengabaikan jeda pertama sesudah kembali dan membatasi delta sampai 200 ms. IntersectionObserver, visibilitas dokumen, tombol jeda dan preferensi gerak mengendalikan pembaruan.
- [Explorer.tsx](../src/Explorer.tsx) menyimpan status jeda selama tampilan terpasang. Dengan pengurangan gerak, warga diam, tombol jeda disembunyikan dan fokus kamera langsung berpindah. Tanpa WebGL, gunakan daftar dan gambar pratinjau. Kontrol keyboard, tur dan pencarian tetap memakai jalur navigasi aplikasi.
- Saat berganti rute, timer, observer, listener dan OrbitControls dilepas. Model melepas instance, tekstur kontak, geometri dan material miliknya dengan deduplikasi. Mode dan tahap kebun dapat membentuk model baru. Jam warga tidak disimpan ke LocalStorage. Tidak ada dependensi baru maupun perubahan skema profil.

| Lokasi | Standar / hemat | Aktivitas yang dapat diamati |
| --- | --- | --- |
| Bank Sampah | 6 / 2 | Berkeliling dari pintu menuju sisi belakang. Sebagian membawa paket. |
| Pusat Edukasi dan Pusat Daur Ulang | 7 / 2 bersama | Pelajar beransel berhenti di kedua pintu dan melintasi penyeberangan berwarna. |
| Kebun Warga | 3 / 1 | Pekebun bertopi menghadap bedeng dan membungkuk. |
| Pusat Pemilahan | 3 / 1 | Petugas berompi berjalan di sepanjang wadah dan menggerakkan tangan di ujung jalur. |
| Balai Komunitas | 4 / 2 | Warga berkeliling dan melambaikan tangan. |
| Taman Eco | 4 / 1 | Pengunjung berjalan santai mengitari air mancur. |

## Acuan dan pilihan desain

| Acuan | Prinsip yang diterapkan |
| --- | --- |
| [Townscaper](https://store.steampowered.com/app/1291340/) | Siluet miniatur dibaca dari jauh. Warna fasilitas, baju dan aksesori membedakan fungsi. |
| [Cities: Skylines II, warga](https://www.paradoxinteractive.com/games/cities-skylines-ii/features/citizen-simulation-lifepath) dan [layanan kota](https://www.paradoxinteractive.com/games/cities-skylines-ii/features/city-services-districts-policies) | Perjalanan memiliki tujuan. Titik berhenti, pintu dan jalur layanan mengikuti fasilitas. |
| [Animal Crossing, kegiatan pulau](https://animalcrossing.nintendo.com/new-horizons/explore/) | Jeda singkat untuk berkebun dan menyapa memberi ritme tenang. Semua karakter dibuat secara prosedural untuk EcoCity. |
| [Google Earth](https://support.google.com/earth/answer/148186) | Fokus lokasi, orientasi dan reset kamera membantu menemukan kembali tujuan. |
| [Kamera](https://threejs.org/manual/pages/cameras.html), [material](https://threejs.org/docs/pages/Material.html) dan [bayangan](https://threejs.org/manual/pages/shadows.html) | Periksa rentang kedalaman, lapisan fisik dan proyeksi bayangan secara terpisah. |
| [InstancedMesh](https://threejs.org/docs/pages/InstancedMesh.html), [WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html), R3F [pitfalls](https://r3f.docs.pmnd.rs/advanced/pitfalls), [scaling](https://r3f.docs.pmnd.rs/advanced/scaling-performance) dan [hooks](https://r3f.docs.pmnd.rs/api/hooks) | Batch berdasarkan bentuk, perbarui matriks di luar state React dan ukur panggilan render. |
| Playwright [screenshots](https://playwright.dev/docs/screenshots) dan [snapshots](https://playwright.dev/docs/test-snapshots) | Bandingkan posisi kamera terkendali pada mesin yang sama. Uji gerakan juga melalui matriks instance. |

## Bukti visual

![Enam posisi kamera, standar sebelum dan sesudah, lalu hemat sebelum dan sesudah](living-city/windows.webp)

Baca setiap baris dari kiri ke kanan. Dua baris pertama membandingkan standar lama dan baru. Dua baris terakhir membandingkan hemat lama dan baru. Bercak putih berubah bentuk pada kaca di bawah garis hijau dalam kedua baris lama. Pada dua baris baru, bidang itu tetap berwarna kaca. Ini sampel berurutan pada posisi terkontrol, bukan pengukuran semua frame yang mungkin.

Untuk mereproduksi, gunakan Edge 1440 × 940 dengan DPR 1, profil tamu baru, pengurangan gerak aktif, lewati perkenalan dan tunggu penanda. Untuk perbandingan terkontrol, pengamat Playwright mengambil renderer melalui event Three `observe`, mengkloning kamera, mengarahkan `lookAt` ke (−0,9, 2,65, 8) dan merender ke canvas dengan offset (9,75 + 0,1i, 7, 16), i dari 0 sampai 5. Potong bagian jendela setelah menormalkan lebar ke 1140 piksel. Buka tampilan biasa untuk memeriksa orbit dengan pointer. Foto detail menggunakan kamera diagnostik tanpa HUD, termasuk jarak lebih dekat daripada batas zoom UI. Bidang transparan di luar kota menggunakan latar biru muda pada gambar perbandingan. Tangkapan antarmuka utuh mencakup navigasi.

| Bukti | Cara membaca |
| --- | --- |
| [Bank sebelumnya](living-city/base-bank.webp) · [Bank sesudah](living-city/final-bank.webp) · [Bayangan dimatikan](living-city/shadow.webp) | Sudut miring yang sama, offset (10, 7, 16). Gambar berpasangan menampilkan versi lama di kiri. |
| [Orbit depan standar](living-city/standard.webp) · [hemat](living-city/economy.webp) | Atas sebelum, bawah sesudah. Target (−0,9, 2,4, 8), offset X 0,15 / 0,55 / 0,95 dengan Y 4,4 dan Z 16. |
| [Tiga sudut standar](living-city/standard-orbit.webp) · [hemat](living-city/economy-orbit.webp) | Kiri sebelum, kanan sesudah. Offset (14, 3,3, 8), (8, 19, 6), (13, 10, 28). |
| [Pusat Edukasi, Daur Ulang dan Pemilahan](living-city/campus.webp) · [kamera Pusat Pemilahan](living-city/focus.webp) | Bandingkan atap, panel surya, jalur pelajar dan keterlihatan tiga gudang. |
| [Kebun, Taman dan Balai](living-city/public.webp) · [Jalan, trotoar dan kanal](living-city/quay.webp) | Pasangan sebelum dan sesudah, dari kiri ke kanan. |
| [Perilaku standar](living-city/activity.webp) · [Hemat](living-city/light.webp) | Urutan baca per baris. Warga membawa paket, berbelok, berjalan menjauh. Warga lain berhenti di pintu dalam dua sampel. Pekebun menghadap bedeng. |
| [Panorama lama](living-city/base-city.webp) · [Desktop](living-city/desktop.webp) · [Ponsel](living-city/mobile.webp) · [Panel ponsel](living-city/mobile-bank.webp) | UI pada lebar 1440 dan 390. Panorama lama memakai pengurangan gerak. Tampilan akhir memperlihatkan kontrol jeda. |

## Pengukuran

Jalankan `npm.cmd run build`, lalu `npm.cmd run preview -- --host 127.0.0.1 --port 4181 --strictPort`. Di terminal kedua jalankan `node scripts/profile-city.mjs 4181 3`. Untuk membandingkan versi, jalankan profiler yang sama terhadap build acuan di port berbeda. Profil ini memerlukan Microsoft Edge lokal.

Pengukuran menggunakan Edge headless 159.0.4402.55 pada Windows, ANGLE Intel UHD Graphics D3D11, 1440 × 940, DPR perangkat 1, profil tamu baru per build, gerak aktif, tanpa progres. Tunggu 1,8 detik setelah penanda terlihat. Reset kamera dan tunggu 1,55 detik per putaran. Seret horizontal sinusoidal ±120 piksel selama 5 detik. Uji standar lalu hemat. DPR selama orbit 0,68 dan 0,55. Setelah 240 ms tanpa perubahan kamera, resolusi kembali sampai 1,5 atau 0,72.

| Tahap | Putaran per mode | Median interval kedua mode (ms) | P95 standar per putaran (ms) | P95 hemat per putaran (ms) |
| --- | ---: | ---: | --- | --- |
| Acuan | 3 | 16,7 | 18,1 / 17,3 / 17,1 | 17,3 / 17,3 / 17,3 |
| Fasad dan bayangan | 2 | 16,7 | 24,4 / 24,6 | 22,8 / 17,1 |
| Jalur dan warga | 2 | 16,7 | 17,4 / 17,3 | 17,1 / 17,2 |
| Angkutan dan detail jarak jauh | 3 | 16,7 | 18,1 / 17,2 / 18,3 | 18,7 / 17,5 / 17,6 |
| Akhir setelah koreksi fokus dan kanopi | 3 | 16,7 | 17,4 / 17,3 / 19,8 | 17,4 / 17,3 / 17,2 |

Metrik berikut memakai median dari tiga hasil per mode, kecuali rentang heap. Interval diukur di awal pemanggilan render. Angka ini tidak mengukur FPS fisik, waktu GPU atau daya.

| Metrik orbit | Standar awal → akhir | Hemat awal → akhir |
| --- | ---: | ---: |
| Warga aktif | 0 → 27 | 0 → 9 |
| P95 interval (ms) | 17,3 → 17,4 | 17,3 → 17,3 |
| Draw calls | 94 → 97 | 94 → 96 |
| Segitiga | 149.758 → 177.798 | 147.552 → 168.200 |
| Geometri / tekstur | 35 / 2 → 38 / 2 | 34 / 2 → 37 / 2 |
| Durasi CPU pemanggilan render (ms) | 0,9 → 1,0 | 0,9 → 0,8 |
| Durasi skrip CDP per 5 detik (ms) | 456 → 443 | 412 → 383 |
| Heap JS akhir sampel (MB) | 13,5–17,2 → 14,9–15,3 | 28,6–29,3 → 16,6–29,3 |

Selisih P95 median sekitar +0,6% dan 0%. Putaran standar terberat mencapai 19,8 ms. Fase fasad melampaui sasaran 10–15% dengan satu sampel 176 frame dan 1.992 ms waktu skrip. Beban mesin dan GC dapat bervariasi. Kenaikan itu tidak konsisten di tahap berikutnya. Kusen yang tetap terlihat serta karakter menambah segitiga saat orbit. Instancing membatasi panggilan tambahan dan dedaunan jauh selalu memakai geometri ringan. Mode hemat menonaktifkan shadow map, putaran balon dan turbin, sambil mempertahankan gerak warga dan kendaraan.

Uji CPU terpisah pada Node, dengan 200 pemanasan dan 1.000 panggilan `citizens(light).update` pada model yang sama per mode, menghasilkan median / P95 sebesar 0,067 / 0,161 ms untuk 27 warga dan 0,028 / 0,062 ms untuk 9 warga. Waktu ini hanya mencakup simulasi dan penyusunan matriks CPU. Tidak termasuk unggahan GPU, kendaraan, browser atau presentasi layar.

| Modul Vite | Ukuran awal → akhir (kB) | Gzip awal → akhir (kB) |
| --- | ---: | ---: |
| City | 917,30 → 925,10 | 248,89 → 252,61 |
| index | 392,31 → 393,09 | 129,41 → 129,60 |
| MapView | 1.097,22 → 1.097,22 | 298,14 → 298,14 |

Peringatan chunk di atas 500 kB untuk City dan MapView sudah ada di acuan. Keduanya dimuat di rute terpisah. Gambar QA di folder dokumentasi tidak diimpor ke aplikasi.

## Pengujian dan batas bukti

Jalankan dengan Node.js dan npm sesuai [README](../README.md), serta Chromium Playwright terpasang.

```powershell
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run e2e
```

| Pemeriksaan lokal | Acuan | Akhir |
| --- | --- | --- |
| ESLint, TypeScript dan Vite | Lulus | Lulus dengan peringatan ukuran chunk yang sama |
| Vitest | 10 tes proyek | 16 lulus, 5 berkas |
| Playwright Chromium headless | 18 lulus | 20 lulus, 1 worker, 2,7 menit |

Salinan kode pengukuran lama di folder lokal yang diabaikan Git sempat ikut terdeteksi Vitest saat pengukuran awal. Salinan dipindahkan ke folder sementara di luar proyek. Angka acuan hanya menghitung suite asli. Tidak ada ekspektasi tes lama yang dilonggarkan.

- [Tes rute](../src/residents.test.ts) memeriksa sambungan, populasi, kunjungan, determinisme dan 75 detik sampel pada 20 Hz. [Tes model](../src/district.test.ts) membaca matriks instance pada kebun tahap empat, memeriksa kaca dan ruang tubuh sepanjang jalur dengan langkah maksimal 0,1 unit. Radius bangunan besar diuji terpisah. Ini tidak menjamin setiap sudut aksesori bebas kontak pada semua pose.
- [Tes browser](../tests/living-city.spec.ts) mengamati instance Three tanpa API debug produksi. Periksa perubahan matriks, jeda, pengurangan gerak yang berubah saat runtime, jumlah 27 → 9, pembersihan instance, satu canvas saat kembali, dan tidak adanya penulisan profil tamu. Periksa tujuh tujuan dengan Enter pada 390 piksel dan pada desktop layar penuh dalam mode hemat. Tes baru memeriksa kesalahan console dan pageerror.
- Pemeriksaan tambahan Edge pada 1440 × 940 mencatat versi matriks 72 → 72 selama 650 ms saat canvas sepenuhnya di atas viewport, kemudian 87 → 96 dalam jendela pengukuran yang sama setelah kembali. Ini menguji scroll keluar dan kembali, belum mencakup setiap kebijakan suspensi tab.
- Uji ukuran 320, 360, 390, 768, 850, 851, 1024, 1280, 1440, 1920, serta lanskap 844 × 390 dan 640 × 360. Periksa lebar dokumen, canvas dan pencarian. Tinjau fokus lokasi secara visual karena tautan benar belum menjamin gedung terlihat.
- Regresi meliputi tur, keyboard, sentuh emulasi, fallback WebGL, kamera dan reset, Jelajahi → Belajar → Aksi → Berbagi, empat dunia, profil lama, XP, kebun, misi, kuis, peringkat, tracker, kalkulator, pencarian, bookmark, peta, komunitas dan reset demo.
- Chromium headless dikonfigurasi untuk mengizinkan SwiftShader. Pengukuran Edge mencatat adaptor Intel. Ukuran layar adalah emulasi browser. Perangkat Android dan iOS fisik, Firefox, Safari, pembaca layar, pemakaian berjam-jam, kehabisan memori GPU dan pemulihan setelah context loss belum divalidasi. Kamera bebas masih dapat melintas dekat gedung tinggi. Jalur warga bersifat lokal, aktivitas berulang dan kendaraan tidak merespons perubahan lalu lintas.

## Usulan berikutnya

Semua baris berikut merupakan usulan. Urutan mengutamakan akses dan kejelasan belajar.

| Prioritas | Kebutuhan dan manfaat | Arah desain dan pendekatan | Kompleksitas / beban | Dependensi dan risiko |
| --- | --- | --- | --- | --- |
| P1 | Pengunjung tanpa WebGL kehilangan cerita warga | Tambahkan rute ilustrasi dengan urutan aktivitas dan teks alternatif di daftar lokasi | Rendah / rendah | Data lokasi dan ilustrasi. Jaga informasi tetap selaras. |
| P1 | Pelajar belum mengetahui alasan warga memilah | Cerita singkat dan percakapan pilihan di panel, dengan tip dari materi lokal | Sedang / rendah | Review konten dan fokus keyboard. Hindari menutupi sasaran tur. |
| P2 | Sulit mengikuti perjalanan satu orang | Kamera ikuti dan opsi pandangan jalan terbatas dengan tombol kembali serta uji oklusi | Tinggi / sedang | Batas orbit, jalur dan kontrol gerak. Risiko kamera terhalang dan pusing. |
| P2 | Demonstrasi memerlukan sudut siap presentasi | Tur sinematik opsional dan mode foto dengan preset kamera dan ekspor lokal | Sedang / sedang | Preset lintas ukuran dan batas resolusi. Risiko memori saat ekspor. |
| P2 | Perjalanan antarfasilitas masih terpisah | Tambah sepeda dan halte, hubungkan graf hanya setelah aturan prioritas penyeberangan diuji | Tinggi / sedang | Jaringan jalan dan simulasi antrean. Risiko tabrakan. |
| P3 | Gestur cepat berulang | Pose tambahan saat berkebun dan festival warga lokal yang dapat diaktifkan untuk presentasi | Sedang / sedang | Anggaran instance dan variasi fase. Risiko kerumunan menutupi penanda. |
| P3 | Suasana kota belum berubah sepanjang hari | Preset siang dan malam, musim serta cuaca ringan dengan pencahayaan terukur | Tinggi / tinggi | Kontras, bayangan dan profil GPU perangkat. Risiko penurunan frame rate. |
| P3 | Fasilitas belum memiliki identitas audio | Suara lingkungan opsional, mati secara default dan berhenti saat tab tersembunyi | Sedang / rendah | Aset berlisensi dan persetujuan pengguna. Risiko gangguan audio. |
