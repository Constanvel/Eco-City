# Audit pengalaman belajar EcoCity

13 Desember 2026 · [README](../README.md) · [Panduan demo](TECHNICAL.md) · [Pengujian dan performa](QA.md)

## Perbandingan visual

Lihat [perbandingan kota dan kontrol jeda](LIVING_CITY.md) untuk perubahan setelah audit ini.

Lihat [perkenalan dan tur kota](ONBOARDING.md) untuk audit kunjungan pertama setelah integrasi kota 3D dan Jalur Belajar.

Perbandingan mencakup 20 rute katalog, dua tampilan akses profil dan detail artikel. Tangkapan layar menggunakan Edge dengan pengurangan gerak, profil fiktif dan data awal. Setiap gambar menampilkan area pertama yang terlihat pada ukuran yang sama. Versi awal berasal dari d46bc0c, dengan isi yang sama seperti hasil penggabungan PR #2.

| Tampilan | Desktop 1280 × 850 | Ponsel 390 × 844 |
| --- | --- | --- |
| Semua tampilan | [Awal](ux/before-1280.webp) · [Baru](ux/after-1280.webp) | [Awal](ux/before-390.webp) · [Baru](ux/after-390.webp) |
| Panduan Memilah | [Awal](ux/before-sorting-1280.webp) · [Baru](ux/after-sorting-1280.webp) | [Awal](ux/before-sorting-390.webp) · [Baru](ux/after-sorting-390.webp) |
| Kalkulator | [Awal](ux/before-calculator-1280.webp) · [Baru](ux/after-calculator-1280.webp) | [Awal](ux/before-calculator-390.webp) · [Baru](ux/after-calculator-390.webp) |
| Peringkat | [Awal](ux/before-leaderboard-1280.webp) · [Baru](ux/after-leaderboard-1280.webp) | [Awal](ux/before-leaderboard-390.webp) · [Baru](ux/after-leaderboard-390.webp) |

Lihat juga [jawaban latihan](ux/feedback.webp), [laporan tantangan](ux/mission.webp) dan grafik dengan masukan 2,57 kg di [desktop](ux/chart1440.webp), [tablet](ux/chart768.webp) serta [ponsel](ux/chart360.webp).

## Penilaian per tampilan

Skor 1–10 adalah penilaian desain internal. Pertimbangannya mencakup kejelasan tugas, hierarki teks, keterbacaan dan kepadatan, relevansi ilustrasi, umpan balik, akses keyboard serta penyesuaian lintas layar. Nilai ini belum diukur melalui studi pengguna. P1 berarti tugas utama perlu dirancang ulang, P2 berarti komposisi atau umpan balik perlu dibenahi, dan P3 berarti cukup menjaga konsistensi atau mempertahankan pengalaman yang sudah baik.

| Tampilan | Prioritas | Awal → baru | Temuan dan keputusan |
| --- | --- | --- | --- |
| Jelajahi | P3 | 8 → 8 | Kota sudah menjelaskan navigasi spasial. Pertahankan kamera, enam penanda, pencarian, akses cepat dan alternatif daftar lokasi. |
| Bank Sampah | P3 | 8 → 8 | Filter, daftar dan peta sudah saling mendukung. Pertahankan panel detail serta uji ulang dengan ruang navigasi ponsel. |
| Tentang EcoCity | P2 | 4 → 8 | Visi dan SDG 11 tersembunyi dalam panel lipat. Tampilkan berdampingan dengan panorama kota. |
| Edukasi | P1 | 4 → 8 | Bacaan 3R pasif. Setiap prinsip mendapat contoh, cek pemahaman dan progres tersendiri. |
| Panduan Memilah | P1 | 3 → 9 | Daftar lipat sulit dipraktikkan. Lima benda dan wadah memberi respons langsung, dengan panduan yang selalu dapat dibuka. |
| Kategori Sampah | P2 | 4 → 8 | Perbandingan antarjenis membutuhkan banyak klik. Tampilkan contoh dan panduan berilustrasi sekaligus. |
| Ide Daur Ulang | P2 | 4 → 8 | Foto sekolah berulang tidak menggambarkan proyek. Sajikan tiga hasil karya beserta langkah ringkas. |
| Dampak Sampah | P2 | 4 → 8 | Daftar dampak kurang mengarah pada tindakan. Pilihan topik kini menampilkan konteks dan tindakan terkait. |
| Artikel & Eco Tips | P2 | 6 → 8 | Gambar kota serupa membuat bacaan sulit dibedakan. Gunakan ilustrasi per topik dan pertahankan pencarian. |
| Detail artikel | P3 | 5 → 8 | Gambar generik menyita ruang baca. Gunakan sampul yang sama dengan katalog dan kolom baca terfokus. |
| Masuk | P3 | 5 → 8 | Formulir kecil di area kosong. Satukan pilihan profil dan penjelasan sesi dengan ilustrasi taman. |
| Daftar | P3 | 5 → 8 | Perbedaan dengan masuk kurang jelas. Pisahkan judul, aksi dan ekspresi pendamping. |
| Dashboard | P2 | 5 → 8 | Ringkasan identik dengan Profil. Tampilkan enam pintasan statistik dan saldo yang terhubung ke aktivitas. |
| Profil | P2 | 4 → 8 | Fokus pengelolaan akun hilang. Tampilkan identitas, simpanan, lencana dan konsekuensi reset lokal. |
| Kalkulator | P1 | 3 → 9 | Lima angka sulit dibandingkan. Gabungkan tombol langkah, input desimal, diagram donat, persentase dan saran kategori terbesar. |
| Kuis Sampah | P2 | 5 → 8 | Pertanyaan dan jawaban kurang berbeda. Tambahkan ilustrasi, penanda jawaban, penjelasan dan ringkasan kenaikan skor. |
| Eco Challenge | P2 | 4 → 8 | Baris misi identik. Beri ilustrasi tugas, status, progres dan riwayat laporan mandiri. |
| Eco Points | P2 | 4 → 8 | Saldo serta syarat lencana tenggelam dalam daftar. Pisahkan koleksi, progres, sumber dan riwayat poin. |
| Peringkat | P1 | 3 → 9 | Daftar nama sulit dipindai. Tambahkan podium, avatar, posisi sendiri dan progres ke lencana berikutnya. |
| Komunitas | P2 | 5 → 8 | Formulir mendorong percakapan jauh ke bawah. Pisahkan kolom menulis dan membaca di desktop serta bedakan penulis lewat avatar. |
| Cari Sampah | P2 | 4 → 8 | Input kosong minim petunjuk. Tambahkan contoh pencarian sekali ketuk dan hasil dengan gambar kategori. |
| Artikel Tersimpan | P2 | 3 → 7 | Saat kosong, tindakan berikutnya kurang jelas. Sediakan tautan ke katalog dan bedakan pencarian tanpa hasil. |
| Catatan Sampah | P2 | 5 → 8 | Total kurang menonjol. Tambahkan ringkasan, tanda kategori dan pintasan menuju formulir pertama. |

## Keputusan desain

- Warna hijau, biru, jingga, merah dan ungu menghubungkan organik, anorganik, kertas, B3 rumah tangga dan residu di seluruh latihan dan grafik. Teks, bentuk dan angka tetap tersedia. Palet ini khusus untuk pembelajaran EcoCity. Periksa aturan pengelola di daerah masing-masing.
- Bentuk sederhana dan ekspresi pendamping terinspirasi dari [bahasa bentuk Duolingo](https://blog.duolingo.com/shape-language-duolingos-art-style/) dan [Finch](https://finchcare.com/). Ilustrasi biji bertunas, lanskap, potret dan benda dibuat dalam SVG di proyek ini.
- Contoh pendek yang langsung bisa dicoba mengikuti prinsip pembelajaran aktif di [Brilliant](https://brilliant.org/). Indikator kemajuan mengambil inspirasi dari [penguasaan materi Khan Academy](https://support.khanacademy.org/hc/en-us/articles/115002552631-What-are-Course-and-Unit-Mastery) dan [Apple Fitness+](https://www.apple.com/apple-fitness-plus/). Kategori dan artikel tetap bisa dibaca dalam urutan bebas.
- Pencarian benda dan fasilitas tetap terpisah seperti di [Recycle Now](https://www.recyclenow.com/). Untuk baterai bekas, panduan mengarahkan pengguna ke orang dewasa atau layanan khusus. Lihat [Permen LHK 9 Tahun 2024](https://jdih.menlhk.go.id/kiosk/files/PERMEN%20LHK_9_2024.pdf#page=13).
- MitraDarat memberi acuan navigasi ponsel. [React Bits](https://reactbits.dev/) dan [Awwwards](https://pwa-book.awwwards.com/chapter-1) menjadi referensi transisi dan pengalaman aplikasi. Perubahan diagram, respons tombol serta kemunculan lencana menggunakan CSS dengan dukungan pengurangan gerak.
- Kamera dan penanda 3D tetap menjadi pintu masuk. Pusat Pemilahan membuka latihan, Pusat Edukasi membuka 3R, Pusat Daur Ulang membuka ide, dan Taman Eco membuka tantangan. Menu Semua fitur menyediakan jalur langsung.

## Iterasi dan batas

Pratinjau ponsel pertama memperlihatkan navigasi menghalangi masukan. Area gulir kini berakhir sebelum navigasi bawah. Pada tablet, diagram dipindah ke atas masukan agar hasil terlihat sejak awal. Pemeriksaan berikutnya menemukan satuan kg terpecah di baris B3 pada layar sempit. Kontrol kini menjaga kesatuan angka dan satuan.

Progres latihan bebas hanya berlaku selama halaman terbuka. Poin profil tetap berasal dari peningkatan skor terbaik dan laporan pertama per tantangan. Peringkat bersifat opsional. Data warga lain bersifat fiktif. Grafik menunjukkan masukan pengguna, tanpa estimasi emisi atau klaim daur ulang.
