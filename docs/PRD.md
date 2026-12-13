# Product Requirements Document EcoCity

- Tema — SDG 11 – Sustainable Cities and Communities
- Kelas — XI PPLG 3
- Tagline — “Small Actions, Cleaner Cities, Better Future.”

## 1. Pengenalan EcoCity

EcoCity merupakan sebuah website edukasi dan pengelolaan sampah yang dirancang untuk membantu masyarakat, khususnya generasi muda, agar lebih peduli terhadap kebersihan lingkungan dan keberlanjutan kota.

EcoCity hadir sebagai platform digital yang menyediakan informasi mengenai jenis-jenis sampah, cara memilah sampah, tips daur ulang, informasi lokasi bank sampah, serta berbagai aktivitas yang dapat mendorong pengguna menerapkan kebiasaan ramah lingkungan.

Website ini mengusung konsep Learn, Act, and Share, yaitu belajar mengenai lingkungan, melakukan tindakan nyata, dan berbagi pengalaman dengan pengguna lainnya.

EcoCity mendukung tujuan Sustainable Development Goals (SDG) 11, yaitu menciptakan kota dan permukiman yang inklusif, aman, tangguh, serta berkelanjutan.

## 2. Fitur-Fitur EcoCity

### A. Fitur Umum (Dapat Diakses Pengunjung)

1. Homepage

   Halaman utama yang menampilkan pengenalan EcoCity, slogan, informasi singkat, artikel terbaru, dan ajakan untuk menjaga lingkungan.

2. About Us

   Menampilkan latar belakang pembuatan EcoCity, tujuan, visi, misi, serta alasan pentingnya menjaga kebersihan lingkungan.

3. Waste Education

   Menyediakan materi edukasi mengenai sampah, dampaknya terhadap lingkungan, pengelolaan sampah, dan penerapan prinsip 3R (Reduce, Reuse, Recycle).

4. Waste Categories

   Menampilkan kategori sampah seperti organik, anorganik, kertas, sampah B3 rumah tangga, dan residu beserta contoh masing-masing.

5. Waste Sorting Guide

   Memberikan panduan langkah demi langkah untuk memilah dan membuang sampah sesuai kategorinya agar lebih mudah dikelola.

6. Articles & Eco Tips

   Menyediakan artikel dan tips sederhana mengenai gaya hidup ramah lingkungan, pengurangan sampah plastik, serta kebiasaan menjaga kebersihan.

7. Recycle Ideas

   Menampilkan ide kreatif untuk memanfaatkan kembali barang bekas menjadi barang yang lebih berguna.

8. Waste Bank Locator

   Membantu pengguna menemukan lokasi bank sampah berdasarkan nama atau wilayah. Informasi yang ditampilkan meliputi alamat, jam operasional, kontak, dan jenis sampah yang diterima. Fitur ini hanya memberikan informasi lokasi, bukan melakukan transaksi penyetoran sampah.

9. Waste Impact Information

   Memberikan informasi mengenai dampak sampah terhadap tanah, air, udara, kesehatan, dan ekosistem.

### B. Fitur Pengguna (Setelah Login/Register)

10. Login & Register

    Memungkinkan pengguna membuat akun, masuk ke website, dan mengakses fitur khusus pengguna.

11. User Dashboard

    Menampilkan ringkasan aktivitas pengguna, seperti jumlah sampah yang dicatat, hasil kuis, tantangan yang diselesaikan, poin, dan aktivitas komunitas.

12. Waste Quiz

    Kuis interaktif untuk menguji pengetahuan pengguna mengenai pengelolaan sampah dan lingkungan. Sistem akan menampilkan nilai serta pembahasan jawaban.

13. Eco Challenge

    Menyediakan tantangan ramah lingkungan, seperti membawa botol minum sendiri, mengurangi plastik sekali pakai, memilah sampah, dan membersihkan lingkungan. Pengguna dapat menandai tantangan sebagai selesai dan mengunggah bukti kegiatan. Penyelesaian dicatat berdasarkan laporan pengguna.

14. My Waste Tracker

    Memungkinkan pengguna mencatat sampah yang dihasilkan, termasuk nama sampah, kategori, berat, tanggal, catatan, dan foto. Pengguna dapat menambah, melihat, mengubah, serta menghapus catatan.

15. Eco Points & Achievement

    Memberikan poin dan pencapaian berdasarkan aktivitas pengguna, seperti menyelesaikan kuis dan melaporkan penyelesaian tantangan. Pengguna juga dapat melihat riwayat poin dan lencana pencapaian.

16. Community Sharing

    Menjadi tempat bagi pengguna untuk berbagi foto, cerita, ide, dan pengalaman dalam menjaga lingkungan. Pengguna dapat membuat postingan, memberikan like, serta menulis komentar.

17. Bookmark / Saved Articles

    Memungkinkan pengguna menyimpan artikel atau tips lingkungan agar dapat dibaca kembali kapan saja.

18. Smart Waste Search

    Memudahkan pengguna mencari informasi mengenai jenis sampah dan cara penanganannya melalui kolom pencarian.

19. Waste Calculator

    Membantu pengguna menghitung total berat sampah berdasarkan data yang dimasukkan.

20. Eco Leaderboard

    Menampilkan peringkat pengguna berdasarkan poin yang diperoleh untuk memberikan motivasi agar semakin aktif melakukan kegiatan ramah lingkungan.

## 3. Konsep Utama EcoCity

EcoCity memiliki tiga konsep utama:

- LEARN: Pengguna mempelajari jenis sampah, cara memilah, dan dampaknya terhadap lingkungan.
- ACT: Pengguna melakukan tindakan nyata melalui Eco Challenge dan mencatat sampah melalui My Waste Tracker.
- SHARE: Pengguna berbagi pengalaman, informasi, dan ide positif melalui Community Sharing.

## 4. Teknologi dalam rancangan awal

Daftar berikut mendokumentasikan visi awal produk. Versi showcase menjalankan 20 fitur dalam bentuk simulasi frontend. Profil, data peta dan aktivitas menggunakan data lokal. Lihat [arsitektur showcase](TECHNICAL.md) untuk teknologi yang benar-benar dipakai.

- HTML: Membuat struktur halaman website.
- CSS: Mengatur tampilan dan desain website.
- JavaScript: Membuat website lebih interaktif.
- PHP / Laravel: Mengelola proses dan sistem website.
- MySQL: Menyimpan data pengguna, artikel, catatan sampah, kuis, dan aktivitas lainnya.
- Leaflet / OpenStreetMap: Menampilkan peta lokasi bank sampah.
- Chart.js: Menampilkan grafik statistik catatan sampah pengguna.

## 5. Rancangan Menu Website

Menu utama EcoCity terdiri dari Home, About Us, Education, Waste Bank, Community, dan Login/Register.

Di dalam menu Education terdapat Waste Categories, Waste Sorting Guide, Articles & Eco Tips, Recycle Ideas, dan Waste Impact Information.

Setelah login, pengguna dapat mengakses Dashboard, My Waste Tracker, Waste Quiz, Eco Challenge, Eco Points, Saved Articles, Community Sharing, dan Profile.

Website ini dirancang tanpa dashboard admin khusus pada tahap awal. Data lokasi bank sampah dan konten informasi perlu disiapkan serta diperbarui oleh pengelola website melalui proses pengembangan atau pembaruan data.

Naskah presentasi tersedia di [Naskah Pitching EcoCity](PITCHING.md).

## 6. Kesimpulan

EcoCity merupakan platform digital yang berfokus pada edukasi dan pengelolaan sampah dengan menggabungkan 20 fitur utama. Website ini diharapkan dapat meningkatkan pengetahuan, kepedulian, serta partisipasi masyarakat dalam menjaga kebersihan lingkungan.

Dengan konsep Learn, Act, and Share, EcoCity mendukung terciptanya masyarakat yang lebih sadar lingkungan dan sejalan dengan tujuan SDG 11, yaitu Sustainable Cities and Communities.
