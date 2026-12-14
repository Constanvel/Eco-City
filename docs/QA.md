# Pengujian dan performa EcoCity

14 Desember 2026 · [Panduan teknis](TECHNICAL.md) · [README](../README.md) · [Audit visual](UX.md)

## Living City

Lihat [pengujian kota, perbandingan orbit dan rekaman visual](LIVING_CITY.md). Angka pada bagian selanjutnya adalah acuan sebelum penambahan warga.

## Cakupan sebelum Living City

Build statis Vite diuji pada Windows, Node.js 24.16.0 dan npm 12.2.0. Pengujian alur menggunakan Chromium headless dari Playwright dengan preferensi pengurangan gerak. Pengukuran orbit dilakukan terpisah di Edge dengan gerak aktif.

| Pemeriksaan | Hasil |
| --- | --- |
| ESLint dan TypeScript | Lolos |
| Vitest | 10 tes untuk kuis, catatan, fasilitas peta, filter, progres, hari beruntun, kegagalan penyimpanan, profil serta reset |
| Playwright | 18 skenario, termasuk navigasi dan validasi data lokal |
| Vite | Build produksi berhasil dengan peringatan ukuran modul kota dan peta |

## Skenario browser

1. Masuk, buat catatan beserta foto, muat ulang, ubah, cari dan hapus. Hitung total berat, keluar, daftar profil baru dan reset.
2. Jawab kuis dua kali, kirim laporan tantangan, verifikasi poin, lalu uji postingan, like, unlike, komentar, penyimpanan artikel dan pencarian material.
3. Gunakan layar penuh, zoom, reset dan mode hemat. Cari landmark lalu buka peta dari Bank Sampah. Ganti 2D/3D, filter B3, pilih penanda dan periksa hasil kosong.
4. Kunjungi semua rute di katalog pada lebar 1920, 1440, 1280, 1024, 851, 850, 768, 390, 360 dan 320 piksel. Bandingkan lebar dokumen dan area gulir terhadap viewport, periksa pergantian navigasi dan pastikan navigasi bawah berada di luar area gulir. Periksa satuan kg di kelima baris kalkulator.
5. Pada emulasi sentuh 390 × 844, pilih penanda, buka detail peta, buka direktori dan gunakan Escape. Ketuk wadah organik di latihan pemilahan.
6. Nonaktifkan WebGL untuk memeriksa jalur alternatif melalui daftar lokasi.
7. Buka panduan, coba jawaban keliru, seret satu benda dan pilah sisanya dengan Enter. Ulangi latihan dan selesaikan tiga cek pemahaman 3R.
8. Uji input koma dan titik, persentase, tombol penambah dan pengurang, lalu reset kalkulator. Selesaikan dua laporan untuk memeriksa perubahan podium, saldo 50 poin dan satu lencana poin terbuka.
9. Periksa daftar delapan fasilitas, pencarian wilayah, penyaringan bertingkat, hubungan antara penanda dan kartu, mode perspektif, detail serta panel geser ponsel.
10. Dari Pusat Edukasi, jawab salah lalu benar, ulangi tanpa poin tambahan, laporkan misi, kirim draf cerita dan periksa saldo 35 XP di dashboard dan peringkat.
11. Di viewport sentuh 360 × 740, coba latihan tamu, masuk, selesaikan 12 pelajaran dan periksa empat lencana serta 160 XP setelah muat ulang.
12. Buka profil versi lama tanpa riwayat pelajaran. Pastikan nilai kuis dan berat tersimpan tetap ada, kosongkan kalkulator tanpa mengubah catatan, lalu buka peta dengan filter organik dari materi.

Enam skenario tambahan menguji [perkenalan dan tur Eco Guide](ONBOARDING.md), termasuk pemulihan sesi, akses tamu, keyboard, sentuhan, perubahan layar, kompatibilitas profil, penyimpanan bermasalah dan WebGL yang tidak tersedia.

Lihat [galeri dan tur demo](HYBRID.md) untuk tangkapan layar dari browser. Sesi tangkapan layar menggunakan profil simulasi terpisah dari data pengguna.

Regresi yang ditemukan saat pengembangan mencakup efek tekan yang menggeser posisi penanda peta sebelum klik selesai, label fasilitas di bawah tombol kamera, dan pepohonan di kanal. Perbaikan mencakup pengecualian efek skala, pemeriksaan posisi layar, dan pembatasan vegetasi di tepi air.

## Profil performa sebelum perkenalan

Angka di bawah berasal dari pengujian kota hybrid sebelumnya. Untuk perbandingan pada mesin dan sesi pengembangan tur yang sama, lihat [pengukuran onboarding](ONBOARDING.md#performa).

Pengukuran pada build produksi menggunakan Edge 159.0.4402.55 headless, viewport 1440 × 940. Kamera diputar menggunakan drag horizontal selama sekitar lima detik. Skrip menghitung interval requestAnimationFrame yang memuat setidaknya satu drawElementsInstanced, lalu membandingkannya dengan perubahan posisi penanda.

| Mode | Interval dengan gambar | Waktu | Laju gambar terukur |
| --- | ---: | ---: | ---: |
| Standar | 256 | 5,014 detik | 51,1 per detik |
| Hemat | 299 | 5,007 detik | 59,7 per detik |

Tabel menampilkan sampel terakhir pada build akhir. Dua pengukuran sebelumnya setelah optimasi menghasilkan 13,8 dan 32,7 untuk mode standar serta 20,2 dan 48,7 untuk mode hemat. Kinerja 30 FPS belum konsisten. Skrip kini memilih titik awal pada kanvas dan memastikan posisi penanda berubah. Satu percobaan awal yang mengenai label dan tidak memutar kamera dikeluarkan dari pengukuran.

Angka ini mengukur pengiriman perintah render selama interaksi. Laju presentasi fisik layar, latensi input dan konsumsi daya belum diukur. Target 60 FPS belum tercapai dalam sampel tersebut. Mode hemat mengurangi resolusi, kompleksitas pohon, bayangan dan gerak latar. Hasil dipengaruhi beban mesin dan arah kamera. Pada uji awal Chromium dengan renderer perangkat lunak SwiftShader, orbit jauh lebih lambat, sekitar 2–4 interval per detik.

Untuk mengulang pengukuran pada Windows dengan Microsoft Edge, jalankan `npm run preview -- --host 127.0.0.1 --port 4181` setelah build, lalu `node scripts/profile-city.mjs` di terminal lain.

| Modul JavaScript | Minifikasi | Gzip |
| --- | ---: | ---: |
| Utama | 377,26 kB | 124,10 kB |
| Kota | 917,11 kB | 248,88 kB |
| Peta | 1.097,32 kB | 298,18 kB |

CSS utama berukuran 12,62 kB gzip. Tidak ada dependensi tambahan. Kota dan peta dimuat pada rute berbeda. Model dibuat saat aplikasi berjalan. Empat pratinjau WebP berukuran total sekitar 500 kB. Gambar di bawah disimpan di dokumentasi dan berada di luar build aplikasi.

## Hasil visual

[Perbandingan desain pada 23 tampilan](UX.md) memuat gambar desktop dan ponsel sebelum dan sesudah revisi. Tautan berikut mendokumentasikan pengalaman 3D pada PR #2.

[Desktop](screenshots/desktop.webp) · [Ponsel](screenshots/mobile.webp) · [Fokus Bank Sampah](screenshots/landmark.webp) · [Peta perspektif](screenshots/map.webp)

Pengujian ini memakai emulasi ponsel. Performa di ponsel fisik, kompatibilitas Safari dan Firefox, serta pengujian pembaca layar lengkap masih perlu verifikasi. Cakupan otomatis berfokus pada alur utama. Tangkapan layar 23 tampilan mencakup area awal halaman. Kondisi interaksi tambahan diperiksa pada latihan, grafik dan tantangan.
