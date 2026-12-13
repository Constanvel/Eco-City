# Pengujian dan performa EcoCity

13 Desember 2026 · [Panduan teknis](TECHNICAL.md) · [README](../README.md)

## Cakupan

Build statis Vite diuji pada Windows, Node.js 24.16.0 dan npm 12.2.0. Pengujian alur menggunakan Chromium headless dari Playwright dengan preferensi pengurangan gerak. Pengukuran orbit dilakukan terpisah di Edge dengan gerak aktif.

| Pemeriksaan | Hasil |
| --- | --- |
| ESLint dan TypeScript | Lolos |
| Vitest | 3 tes, termasuk skor kuis, bobot pecahan, pencegahan poin ganda, pemisahan profil dan reset |
| Playwright | 6 skenario, termasuk navigasi dan validasi data lokal |
| Vite | Build produksi berhasil dengan peringatan ukuran modul kota dan peta |

## Skenario browser

1. Masuk, buat catatan beserta foto, muat ulang, ubah, cari dan hapus. Hitung total berat, keluar, daftar profil baru dan reset.
2. Jawab kuis dua kali, kirim laporan tantangan, verifikasi poin, lalu uji postingan, like, unlike, komentar, penyimpanan artikel dan pencarian material.
3. Gunakan layar penuh, zoom, reset dan mode hemat. Cari landmark lalu buka peta dari Bank Sampah. Ganti 2D/3D, filter B3, pilih penanda dan periksa hasil kosong.
4. Kunjungi semua rute di katalog pada lebar 1440, 768, 390 dan 320 piksel. Bandingkan lebar dokumen terhadap viewport untuk mendeteksi overflow horizontal.
5. Pada emulasi sentuh 390 × 844, pilih penanda, buka detail peta, buka direktori dan gunakan Escape.
6. Nonaktifkan WebGL untuk memeriksa jalur alternatif melalui daftar lokasi.

Regresi yang ditemukan saat pengembangan mencakup efek tekan yang menggeser posisi penanda peta sebelum klik selesai, label fasilitas di bawah tombol kamera, dan pepohonan di kanal. Perbaikan mencakup pengecualian efek skala, pemeriksaan posisi layar, dan pembatasan vegetasi di tepi air.

## Profil performa

Satu sampel per mode pada build produksi menggunakan Edge 159.0.4402.55 headless, Intel UHD Graphics melalui ANGLE Direct3D 11, viewport 1440 × 940. Kamera diputar menggunakan drag horizontal selama sekitar lima detik. Skrip menghitung interval requestAnimationFrame yang memuat setidaknya satu drawElementsInstanced, lalu membandingkannya dengan perubahan posisi penanda.

| Mode | Interval dengan gambar | Waktu | Laju gambar terukur |
| --- | ---: | ---: | ---: |
| Standar | 245 | 5,004 detik | 49,0 per detik |
| Hemat | 180 | 5,014 detik | 35,9 per detik |

Angka ini mengukur pengiriman perintah render selama interaksi. Laju presentasi fisik layar, latensi input dan konsumsi daya belum diukur. Target 60 FPS belum tercapai dalam sampel tersebut. Mode hemat mengurangi resolusi, kompleksitas pohon, bayangan dan gerak latar. Hasil dipengaruhi beban mesin dan arah kamera. Pada uji awal Chromium dengan renderer perangkat lunak SwiftShader, orbit jauh lebih lambat, sekitar 2–4 interval per detik.

Untuk mengulang pengukuran pada Windows dengan Microsoft Edge, jalankan `npm run preview -- --host 127.0.0.1 --port 4181` setelah build, lalu `node scripts/profile-city.mjs` di terminal lain.

| Modul JavaScript | Minifikasi | Gzip |
| --- | ---: | ---: |
| Utama | 330,94 kB | 107,96 kB |
| Kota | 913,71 kB | 247,49 kB |
| Peta | 1.059,17 kB | 287,29 kB |

Kota dan peta dimuat pada rute berbeda. Model dibuat saat aplikasi berjalan. Empat pratinjau WebP berukuran total sekitar 500 kB. Gambar di bawah disimpan di dokumentasi dan berada di luar build aplikasi.

## Hasil visual

[Desktop](screenshots/desktop.webp) · [Ponsel](screenshots/mobile.webp) · [Fokus Bank Sampah](screenshots/landmark.webp) · [Peta perspektif](screenshots/map.webp)

Pengujian ini memakai emulasi ponsel. Performa di ponsel fisik, kompatibilitas Safari dan Firefox, serta pengujian pembaca layar lengkap masih perlu verifikasi. Cakupan otomatis berfokus pada alur utama. Pengujian visual dilakukan pada tampilan terpilih.
