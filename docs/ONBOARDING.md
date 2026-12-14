# Eco Guide dan kunjungan pertama

[README](../README.md) · [Alur presentasi](HYBRID.md) · [Pengujian](QA.md)

Di beranda awal, pengguna langsung melihat kota, penanda, kontrol kamera, pencarian, kebun, dan pintasan belajar. Pada layar ponsel, sebagian penanda hanya menampilkan ikon. Pengunjung baru perlu tahu apa yang bisa dicoba dan bagaimana memulainya.

## Cara mencoba

Gunakan jendela privat baru agar data profil sehari-hari tetap utuh. Buka alamat dasar aplikasi. Empat bab berjalan sesuai kecepatan pembaca, tanpa hitung mundur atau formulir.

1. Eco Guide menyambut pengunjung dan memperkenalkan tujuan EcoCity.
2. Pilih satu dari lima tempat untuk mengganti ikon papan penunjuk dan membaca kegiatan dari katalog.
3. Ikuti cerita satu botol dari mengenali bahan, membawa botol isi ulang, hingga berbagi di komunitas.
4. Kenali kaitan pelajaran dan tantangan dengan XP, lencana, dan Kebun Warga virtual. Pilih Masuk ke EcoCity.

Tur beranda terdiri dari lima langkah. Kenali kota, coba kamera, pilih satu penanda, temukan Jalur Belajar, lalu pilih Mulai Belajar atau Jelajahi Sendiri. Tamu bisa mencoba pelajaran pertama. Hanya kegiatan yang memenuhi [aturan progres](HYBRID.md) yang mengubah profil. Perkenalan dan tur tidak memberi XP.

Pilih Lewati Perkenalan untuk langsung ke kota tanpa tur. Di tengah tur, pilih Lewati tur atau tekan Escape. Ikon tanda tanya di beranda utama membuka Panduan EcoCity dengan penjelasan singkat dan dua pilihan ulang. Tombol Kembali di dalam panduan mengubah langkah. Back dan Forward browser tetap mengikuti riwayat halaman.

## Riset dan keputusan

| Referensi | Prinsip | Penerapan di EcoCity |
| --- | --- | --- |
| [Apple](https://developer.apple.com/news/?id=jhkvppla) · [bahasa bentuk](https://blog.duolingo.com/shape-language-duolingos-art-style/) · [UI Lane](https://uilane.com/teardown/duolingo/) | Karakter yang mudah dikenali dan interaksi singkat | Tunas orisinal EcoCity menyapa dan bereaksi saat pengguna berhasil menggerakkan kamera. |
| [Townscaper](https://www.townscapergame.com/) | Rasa ingin tahu lewat bentuk dan warna kota | Ilustrasi memperkenalkan turbin, balon, bangunan dan pepohonan sebelum pengguna memutar kota sendiri. |
| [Finch](https://finchcare.com/) · [langkah kecil](https://finchcare.com/about-finch) | Pendamping yang mendukung tindakan kecil | Bahasa ajakan, tanpa penalti ketika melewati tur. |
| [Brilliant](https://brilliant.org/) · [metode](https://brilliant.org/about/) | Belajar melalui percobaan | Pengguna memilih tempat dan langsung melihat respons pada penanda serta panel lokasi sesungguhnya. |
| Nielsen Norman Group · [bantuan kontekstual](https://www.nngroup.com/articles/onboarding-tutorials/) · [onboarding seluler](https://www.nngroup.com/articles/mobile-app-onboarding/) · [dokumentasi](https://www.nngroup.com/articles/help-and-documentation/) | Bantuan sesuai konteks dan mudah dipanggil lagi | Bab singkat untuk tujuan produk, kontrol diajarkan di tempat pemakaian, bantuan bisa dibuka ulang. |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/) | Urutan fokus, alternatif gestur, reflow | Tombol asli, fokus pada judul, teks progres, pencarian dan jalur tanpa seret. |
| Playwright · [screenshot](https://playwright.dev/docs/screenshots) · [perbandingan visual](https://playwright.dev/docs/test-snapshots) | Kondisi visual yang dapat diulang | Kamera awal dan gerak dikurangi. Periksa gambar dan fungsi secara terpisah karena rasterisasi 3D bisa berbeda. |

[Duolingo](https://www.duolingo.com/) tidak menyajikan isi aplikasi melalui pembaca teks. Kajian memakai tulisan desain dan analisis alur di atas. Beranda produksi EcoCity diperiksa terpisah di Edge pada 1440 dan 390 px sebelum publikasi PR.

## Arsitektur

- `src/main.tsx` memilih perkenalan atau aplikasi melalui HashRouter. Hanya kunjungan awal ke alamat dasar, `#/` atau `#/home` tanpa parameter rute yang dapat memulai atau memulihkan panduan otomatis. Membuka tautan seperti `#/learn` atau `#/home?spot=garden` tetap menuju tujuan. Kembali dari tautan langsung dalam sesi yang sama tidak menyela pengguna.
- `src/orientation.ts` menyimpan fase dan nomor langkah pada `ecocity-onboarding-v1` per browser. Versi ada di nama kunci. `intro` menerima 1–4 dan `tour` menerima 1–5. Muat ulang memulihkan langkah, tanpa menyimpan kamera atau tempat pilihan. `completed` hanya dicatat setelah pilihan akhir. Melewati atau meninggalkan tur lewat navigasi mencatat `skipped`.
- Bila kunci panduan belum ada tetapi `ecocity-showcase-v1` sudah ada, pengunjung langsung masuk. Profil, XP, misi, lencana, catatan, dan kebun tetap dikelola oleh store lama. Reset Demo Data tidak menghapus status panduan. Data tidak valid dan kegagalan baca membuka beranda. Bila penulisan gagal, perubahan berlaku di memori dan muat ulang bisa kembali ke langkah tersimpan terakhir.
- `Introduction.tsx`, `Skyline.tsx` dan `introduction.css` memakai SVG, CSS, Plus Jakarta Sans serta ilustrasi dari `Art.tsx`. Kota dan peta tidak dipasang selama perkenalan. Ilustrasi kebun menggambarkan contoh perkembangan, tanpa pengukuran dampak nyata.
- `Explorer.tsx`, `City.tsx`, `CityGuide.tsx` dan `city-guide.css` memakai satu adegan. Perubahan OrbitControls setelah awal gestur dan tombol zoom memicu tanggapan. Penanda pertama yang lolos pemeriksaan visibilitas dan jarak tepi mendapat sorotan. Memilih penanda hanya membuka panel. Tautan aktivitas memerlukan tindakan terpisah.
- Jika penanda belum siap, pencarian tetap tersedia. Tanpa WebGL, gunakan daftar. Jika kamera layar penuh aktif, panduan menunggu sampai pengguna keluar. Kegagalan adegan mengembalikan tampilan biasa. Pengguna boleh menekan Lanjut tanpa mencoba gestur.
- Dialog Radix hanya untuk bantuan. Tur berupa area nonmodal di bawah kota. Tidak ada lapisan yang menangkap klik. Halaman kecil bisa digulir. Batas navigasi tetap 850/851 px, dengan ruang untuk dock dan safe area. Di ponsel, kontrol berpindah ke satu baris ketika detail tempat muncul. Sorotan mengikuti elemen asli.
- Fokus berpindah ke judul bab atau langkah, lalu kembali ke bantuan saat keluar di beranda. Perubahan pesan diumumkan melalui live region. Tab, Shift+Tab, Enter dan Escape tersedia. Escape mendahulukan dialog, pilihan tempat atau layar penuh. Preferensi pengurangan gerak menonaktifkan animasi CSS.

## Verifikasi

Jalankan `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build`, lalu `npm.cmd run e2e`. Untuk tes khusus, jalankan `npm.cmd run e2e -- tests/onboarding.spec.ts` sesudah build.

Pada Windows, basis `170d93f` lulus lint, build, 10 tes unit dan 12 skenario Playwright. Versi ini lulus lint, TypeScript, build, 10 tes unit dan 18 skenario Playwright. Enam skenario baru memeriksa alur, fokus keyboard, gestur sentuh, profil lama dan perpindahan profil, pemulihan, lewati, ulangi, navigasi browser, penyimpanan rusak atau diblokir, pemuatan modul tertunda, dan kegagalan WebGL. Data profil setelah mengulang panduan dibandingkan dengan salinan sebelum pengulangan. Cakupan regresi lintas fitur ada di [QA](QA.md).

Pengujian Chromium mencakup lebar 320, 360, 390, 768, 850, 851, 1024, 1280, 1440, 1920 px serta 844 × 390 dan 640 × 360. Pemeriksaan tambahan di Edge memakai 640 × 400, DPR 2, pembesaran visual 1,5× pada sambutan dan alur dengan animasi aktif pada skala normal. Ini belum mencakup semua tingkat zoom desktop, pembaca layar, Safari, Firefox atau ponsel fisik. Belum ada uji pemahaman dengan peserta atau audit kepatuhan WCAG penuh.

## Performa

Sampel dari build Vite lokal di Edge 159.0.4402.55 headless, konteks baru, gerak dikurangi. Pembacaan sekitar 1,6 detik setelah judul atau penanda terpasang. Jumlah sumber dan ukuran berasal dari Resource Timing, tanpa dokumen HTML. Ukuran setelah dekode tidak sama dengan transfer terkompresi. Pengunjung kembali memakai status skipped.

| Tampilan 1440 × 940 | Sumber | Total dekode | JavaScript | Canvas | Heap JS sesaat | Jumlah layout shift tanpa input |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Kota awal | 7 | 1.766.826 B | 1.294.377 B | 1 | 15,56 MB | 0,00320 |
| Sambutan | 3 | 471.894 B | 392.305 B | 0 | 3,67 MB | 0,00018 |
| Kota saat kembali | 7 | 1.793.408 B | 1.309.603 B | 1 | 15,92 MB | 0,00320 |

Pada 390 × 844, jumlah sumber, ukuran dan canvas sama. Sampel heap berturut-turut 14,86, 3,66 dan 14,83 MB. Heap ini perkiraan browser, tanpa memori GPU. Angka pergeseran berasal dari pengamatan singkat di lab. Tidak ada pengukuran Core Web Vitals lapangan.

Modul utama bertambah dari 377,26 menjadi 392,31 kB minifikasi (124,10 → 129,41 kB gzip). CSS utama naik dari 12,62 menjadi 15,38 kB gzip. Vite tetap memperingatkan ukuran kota (917,30 kB) dan peta (1.097,22 kB). Perkenalan menunda pemuatan kota sampai masuk beranda. Pengguna lama tetap mengunduh kode SVG dan panduan dalam modul utama.

Pengukuran orbit memakai [skrip kota](../scripts/profile-city.mjs) dengan gerak aktif dan seretan sekitar lima detik pada 1440 × 940. Angka menghitung interval animasi dengan perintah gambar instans per detik. Sampel awal 20,2 standar dan 19,8 hemat. Tiga pengukuran sesudah melewati perkenalan memberi 13,5–17,9 standar dan 14,5–20,6 hemat.

Untuk mengecek variasi, build basis dibuat ulang dari arsip Git dan diuji bergantian dengan versi baru dalam satu proses Edge, konteks terpisah, tur tidak aktif.

| Urutan | Standar | Hemat |
| --- | ---: | ---: |
| Basis 1 | 11,1 | 15,8 |
| Baru 1 | 13,2 | 15,4 |
| Basis 2 | 15,9 | 32,4 |
| Baru 2 | 23,9 | 21,4 |

Rentang tumpang tindih. Sampel belum cukup untuk menyimpulkan kenaikan atau penurunan yang konsisten. Target 30 gambar per detik belum konsisten, dan laju presentasi layar fisik tidak diukur.

## Bukti visual

Edge headless, profil tamu terisolasi, pengurangan gerak aktif. Ukuran 1440 × 940 dan 390 × 844. Pilih penanda yang disorot pada langkah ketiga, lanjutkan, pilih Jelajahi Sendiri, muat ulang, lalu buka ikon bantuan. Gambar WebP ada di dokumentasi dan tidak masuk build.

| Keadaan | Desktop | Ponsel |
| --- | --- | --- |
| Sebelum perubahan | [1440](onboarding/before-1440.webp) | [390](onboarding/before-390.webp) |
| Sambutan | [1440](onboarding/intro1-1440.webp) | [390](onboarding/intro1-390.webp) |
| Lokasi | [1440](onboarding/intro2-1440.webp) | [390](onboarding/intro2-390.webp) |
| Satu botol, tiga langkah | [1440](onboarding/intro3-1440.webp) | [390](onboarding/intro3-390.webp) |
| Kebun virtual | [1440](onboarding/intro4-1440.webp) | [390](onboarding/intro4-390.webp) |
| Orientasi | [1440](onboarding/tour1-1440.webp) | [390](onboarding/tour1-390.webp) |
| Kontrol kamera | [1440](onboarding/tour2-1440.webp) | [390](onboarding/tour2-390.webp) |
| Penanda | [1440](onboarding/tour3-1440.webp) | [390](onboarding/tour3-390.webp) |
| Setelah dipilih | [1440](onboarding/selected-1440.webp) | [390](onboarding/selected-390.webp) |
| Jalur Belajar | [1440](onboarding/tour4-1440.webp) | [390](onboarding/tour4-390.webp) |
| Pilihan akhir | [1440](onboarding/tour5-1440.webp) | [390](onboarding/tour5-390.webp) |
| Kunjungan ulang | [1440](onboarding/return-1440.webp) | [390](onboarding/return-390.webp) |
| Panduan EcoCity | [1440](onboarding/help-1440.webp) | [390](onboarding/help-390.webp) |

Pada 320 × 568, [pilihan lokasi](onboarding/intro2-320.webp) direkam sepanjang halaman agar tombol yang dicapai dengan menggulir ikut terlihat. [Tur di layar pendek](onboarding/tour3-320.webp) menunjukkan posisi panduan dan dock pada viewport aktual.
