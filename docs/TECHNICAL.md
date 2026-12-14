# Arsitektur showcase EcoCity

[README](../README.md) · [PRD](PRD.md) · [Laporan pengujian](QA.md)

[Jalur belajar, aturan progres dan galeri terkini](HYBRID.md)

## Alur presentasi

Untuk pengunjung baru, [Eco Guide](ONBOARDING.md) memperkenalkan kota lebih dulu. Statusnya berada di `ecocity-onboarding-v1` dan terpisah dari `ecocity-showcase-v1`. Reset Demo Data hanya memengaruhi data demo. Gunakan Panduan EcoCity di beranda untuk memulai tur lagi.

1. Di Jelajahi, seret kota untuk mengorbit, gunakan tombol zoom atau roda mouse, dan geser dengan tombol kanan untuk pan. Pada layar sentuh, gunakan satu jari untuk memutar dan dua jari untuk pan atau pinch. Ikon layar penuh memperluas kota hingga memenuhi viewport. Tombol panah melingkar mengembalikan kamera.
2. Pilih Bank Sampah di kota. Buka peta, aktifkan perspektif 3D, lalu pilih material dan penanda. Fasilitas, alamat, kontak, dan koordinat adalah data demo.
3. Di Belajar, coba jalur empat dunia. Di Latihan bebas, pilih salah satu prinsip 3R dan cocokkan dengan contoh. Buka Panduan Memilah, seret atau pilih wadah untuk setiap benda. Panduan referensi dapat dibuka sejak awal. Buka kuis, masuk sebagai Ayu, lalu jawab lima pertanyaan. Periksa poin di Dashboard, lalu buka Peringkat dan Koleksi lencana.
4. Pilih Catatan Sampah. Tambah, cari dan ubah catatan. Muat ulang halaman untuk memeriksa data lokal. Di Kalkulator, coba 0,125 kg organik dan 0,375 kg kertas. Grafik menunjukkan 25% dan 75%.
5. Pilih Eco Challenge, tulis laporan atau pilih foto. Periksa riwayat dan lencana. Buat postingan komunitas, lalu beri like dan komentar.
6. Buka Profil untuk keluar atau pilih Reset Demo Data dan konfirmasi. Reset mengembalikan semua profil ke kondisi awal dengan satu akun fiktif Ayu dan dua postingan contoh.

## Navigasi spasial

| Landmark | Tujuan | Akses |
| --- | --- | --- |
| Pusat Edukasi | Waste Education | Publik |
| Pusat Pemilahan | Waste Sorting Guide | Publik |
| Pusat Daur Ulang | Recycle Ideas | Publik |
| Bank Sampah | Waste Bank Locator | Publik |
| Balai Komunitas | Community Sharing | Sesi demo |
| Taman Eco | Eco Challenge | Sesi demo |
| Kebun Warga | Tahap kota, pelajaran, tantangan atau dashboard | Publik, aksi mengikuti akses tujuan |

Label disaring berdasarkan bidang pandang, tabrakan antarlabel, dan ruang kontrol. Gunakan kolom pencarian lokasi untuk memilih fasilitas di luar pandangan. Direktori Semua fitur tetap tersedia di luar penjelajah.

## Struktur aplikasi

| Berkas | Tanggung jawab |
| --- | --- |
| src/main.tsx, src/catalog.ts | HashRouter, menu, akses publik, tautan fitur dan landmark. |
| src/Explorer.tsx, src/City.tsx | Pencarian, penyaringan, panel lokasi, kontrol kamera, interpolasi dan proyeksi penanda ke layar. |
| src/district.ts | Geometri, vegetasi, jalan, bangunan, bayangan, lalu lintas dan turbin. |
| src/footpaths.ts, src/residents.ts, src/citizens.ts | Jaringan pejalan kaki, waktu kunjungan, pose dan instancing. Lihat [Living City](LIVING_CITY.md). |
| src/MapView.tsx, src/bank/ | MapLibre, OpenFreeMap, GeoJSON cadangan, filter fasilitas, penanda dan panel detail. |
| src/course.ts, src/Trail.tsx, src/Dashboard.tsx | Dunia, pelajaran, peta ilustrasi, tahapan kota, rekomendasi dan progres. |
| src/Education.tsx, src/Sorting.tsx, src/materials.ts | Materi 3R, latihan pemilahan, referensi kategori dan artikel. |
| src/Calculator.tsx, src/Rewards.tsx | Komposisi berdasarkan input, urutan peringkat dan koleksi lencana. |
| src/Art.tsx | Ilustrasi SVG untuk materi, wadah, avatar, lencana dan pendamping belajar. |
| src/state.ts, src/Login.tsx | Profil fiktif, sesi, riwayat, perhitungan poin dan reset. |
| src/Activity.tsx, src/Tracker.tsx | Alur aktivitas, formulir, statistik dan foto lokal. |
| src/style.css, src/pages.css, src/play.css, src/experience.css | Sistem visual, responsivitas, status interaksi dan preferensi gerak. |

## Data dan batas simulasi

Zustand menyimpan profil aktif dan data per profil. Perubahan ditulis sebagai JSON di LocalStorage dengan kunci `ecocity-showcase-v1`. Bila penyimpanan penuh, aplikasi memberi peringatan dan mempertahankan data sebelumnya. Gunakan satu tab untuk presentasi. Profil simulasi tidak memiliki kata sandi atau sinkronisasi antarperangkat.

Foto diubah ukurannya hingga sisi terpanjang 640 piksel lalu dikodekan sebagai JPEG. Kapasitas mengikuti kuota browser. Komentar dan like berlaku pada salinan forum milik profil tersebut. Berat menggunakan kilogram dengan ketelitian 0,001 kg.

Kuis memberi 20 poin per jawaban benar. Hanya peningkatan nilai tertinggi yang menambah poin total. Enam laporan tantangan memberi masing-masing 25 poin sekali berdasarkan ID tantangan. Lencana poin terbuka pada 25, 100 dan 200 poin. Empat lencana dunia dan satu lencana aksi mengikuti riwayat. Setiap dunia memberi 40 XP. Angka ini merupakan aturan demonstrasi.

## Sistem visual dan interaksi

- Plus Jakarta Sans menggunakan bobot 500–800. Warna utama hijau #106446 dan tinta #102F27 di atas latar #F8FAF7. Warna penanda mengikuti jenis fasilitas.
- Konten memakai lebar maksimal 1340 piksel, jarak dasar 8 piksel, dan grid pintasan delapan atau empat kolom. Dialog dan panel memakai radius sekitar 20 piksel. Bayangan membedakan lapisan interaktif dari permukaan kota.
- Lucide menyertai label teks. Fokus keyboard memakai garis biru, filter aktif memakai latar hijau, dan kartu informasi muncul dalam 280 ms. Preferensi pengurangan gerak menonaktifkan animasi dekoratif dan perpindahan kamera bertahap.
- Warna kategori, ilustrasi dan pengaturan gerak dirinci di [audit desain](UX.md). Progres latihan 3R, pilihan wadah dan input kalkulator hanya bertahan selama tampilan aktif. Ketiganya tidak menghasilkan poin.
- Navigasi bawah muncul hingga lebar 850 piksel dan mendapat ruang tersendiri di luar area gulir. Peta menampilkan detail sebagai panel bawah pada layar kecil.

## Aset dan hosting

Kota dibuat langsung dengan Three.js menggunakan tata letak deterministik, instancing per zona dan tekstur bayangan yang dibuat di browser. Pergantian rute melepaskan sumber daya kota sebelum peta digunakan. Mode hemat menurunkan resolusi, menyederhanakan vegetasi, menonaktifkan shadow map dan menghentikan turbin serta balon. Sembilan warga dan lalu lintas tetap bergerak dengan frekuensi lebih rendah. Gunakan Jeda animasi kota atau preferensi pengurangan gerak untuk menghentikan aktivitas otomatis. Jika WebGL gagal, kota memakai gambar pratinjau dan daftar tujuan. Peta menyediakan daftar fasilitas yang dapat dipilih.

Empat WebP di public merupakan render kota proyek. Untuk membuat ulang, jalankan Vite pada localhost port 5173 dan jalankan `node scripts/render-previews.mjs` setelah memasang Chromium Playwright. Kota dan data fasilitas simulasi dibuat di proyek ini. Peta dasar daring memakai OpenFreeMap, OpenMapTiles dan OpenStreetMap dengan atribusi di layar. Distribusi statis menggunakan isi dist. Vercel dapat menggunakan preset Vite dengan build `npm run build` dan output `dist`. Aplikasi berjalan tanpa konfigurasi layanan peta atau variabel lingkungan.

## Referensi desain

- Tangkapan layar MitraDarat dari pemilik proyek menjadi acuan pintasan, pengelompokan layanan, dan navigasi bawah.
- Interaksi spasial dan pengaturan kualitas mengikuti studi [Bruno Simon](https://bruno-simon.com/) dan [contoh Three.js](https://threejs.org/examples/). Strategi render mengacu pada [React Three Fiber](https://r3f.docs.pmnd.rs/advanced/scaling-performance).
- Pencarian titik, fokus kamera dan pergantian perspektif dipelajari dari [3D Area Explorer](https://developers.google.com/maps/architecture/3d-area-explorer), [MapLibre](https://maplibre.org/maplibre-gl-js/docs/examples/) dan [Jakarta Satu](https://jakartasatu.jakarta.go.id/).
- Pemisahan pencarian material dan pencarian tempat mengikuti pola [Recycle Now](https://www.recyclenow.com/). Referensi transisi dan komposisi berasal dari [React Bits](https://reactbits.dev/) dan [Awwwards](https://www.awwwards.com/).
