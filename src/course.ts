// Append-only order: profile progress refers to the index in this course.
export const units = [
  {
    title: "Waste Explorer",
    label: "Mengenal sampah",
    place: "Pusat Edukasi",
    goal: "Kenali bahan sebelum memutuskan ke mana sampahmu pergi.",
    link: "categories",
    color: "#186444",
  },
  {
    title: "Sorting Master",
    label: "Seni memilah",
    place: "Pusat Pemilahan",
    goal: "Pilah berdasarkan bahan, kondisi dan layanan yang tersedia.",
    link: "sorting",
    color: "#136085",
  },
  {
    title: "The 3R Lab",
    label: "Praktik 3R",
    place: "Pusat Daur Ulang",
    goal: "Temukan cara mengurangi, memakai kembali dan mengolah bahan.",
    link: "ideas",
    color: "#954619",
  },
  {
    title: "EcoCity Guardian",
    label: "Menjaga kota",
    place: "Taman Eco",
    goal: "Hubungkan kebiasaan sehari-hari dengan pengelolaan sampah kota.",
    link: "impact",
    color: "#614496",
  },
];
export const course = [
  {
    title: "Sisa bekal",
    art: 0,
    question:
      "Ada kulit pisang dan bungkus plastik di kotak makan. Apa langkah pertama?",
    answers: [
      "Campur untuk kompos",
      "Pisahkan menurut bahan",
      "Masukkan ke wadah kertas",
    ],
    right: 1,
    why: "Kulit pisang berasal dari tumbuhan. Pisahkan plastik agar bahan kompos tetap bersih.",
  },
  {
    title: "Kenali bahan",
    art: 2,
    question:
      "Koran bekas yang bersih dan kering masuk kelompok apa di EcoCity?",
    answers: ["Kertas", "Organik dapur", "Residu"],
    right: 0,
    why: "Koran termasuk kertas. Jaga tetap kering agar bisa diterima pengolah kertas.",
  },
  {
    title: "Sudut kompos",
    art: 6,
    question: "Mana yang bisa bergabung dengan sisa sayur di kompos nabati?",
    answers: ["Botol plastik", "Kaleng minuman", "Daun kering"],
    right: 2,
    why: "Daun termasuk bahan organik yang dapat terurai. Botol dan kaleng masuk kelompok anorganik.",
  },
  {
    title: "Pilah kemasan",
    art: 1,
    question:
      "Botol plastik kosong dan kardus bersih akan dibawa ke bank sampah. Apa yang perlu diperiksa?",
    answers: [
      "Warna wadah saja",
      "Jenis bahan yang diterima",
      "Ukuran kendaraan",
    ],
    right: 1,
    why: "Setiap fasilitas memiliki daftar material sendiri. Pisahkan botol dari kardus dan cek daftar penerimaan.",
  },
  {
    title: "Kenali B3",
    art: 3,
    question: "Apakah baterai bekas masuk kelompok kertas dan plastik biasa?",
    answers: ["Benar", "Salah"],
    right: 1,
    why: "Baterai bekas termasuk B3 rumah tangga. Mintalah bantuan orang dewasa atau pengelola setempat untuk mencari layanan khusus.",
  },
  {
    title: "Sisa residu",
    art: 4,
    question: "Di mana tisu kotor dikelompokkan dalam panduan EcoCity?",
    answers: ["Residu", "Kertas bersih", "Kaleng"],
    right: 0,
    why: "Tisu kotor umumnya tidak diterima bersama kertas bersih. Ikuti aturan residu di wilayahmu.",
  },
  {
    title: "Reduce",
    art: 5,
    question: "Apa yang mengurangi kantong sekali pakai sejak awal?",
    answers: [
      "Mengumpulkan kantong setelah belanja",
      "Memilahnya berdasarkan warna",
      "Membawa tas belanja sendiri",
    ],
    right: 2,
    why: "Reduce mencegah timbulnya sampah. Tas yang sudah kamu punya bisa dipakai berkali-kali.",
  },
  {
    title: "Reuse",
    art: 8,
    question: "Kardus paket dijadikan penyekat laci. Prinsip apa yang dipakai?",
    answers: ["Reuse", "Recycle", "Pembuangan akhir"],
    right: 0,
    why: "Kardus digunakan kembali tanpa diolah menjadi bahan baru. Ini contoh Reuse.",
  },
  {
    title: "Recycle",
    art: 10,
    question: "Mana contoh daur ulang bahan?",
    answers: [
      "Meminjam buku",
      "Mengolah kertas bekas menjadi lembaran baru",
      "Mengisi ulang botol",
    ],
    right: 1,
    why: "Recycle mengolah kembali bahan. Meminjam dan mengisi ulang juga bermanfaat, dengan cara berbeda.",
  },
  {
    title: "Aliran sungai",
    art: 1,
    question:
      "Bagaimana kemasan yang tercecer di jalan bisa memengaruhi sungai?",
    answers: [
      "Bisa terbawa air melalui saluran",
      "Selalu terurai sebelum hujan",
      "Langsung menjadi kompos",
    ],
    right: 0,
    why: "Kemasan dapat menyumbat saluran dan terbawa ke sungai. Kelola sampah piknik sebelum pulang.",
  },
  {
    title: "Layanan kota",
    art: 9,
    question:
      "Lingkungan sekolah ingin mendukung SDG 11.6. Langkah mana yang sesuai?",
    answers: [
      "Membakar sampah campuran",
      "Menghitung jumlah poster saja",
      "Memilah dan mencari layanan pengelolaan yang sesuai",
    ],
    right: 2,
    why: "Target 11.6 mencakup pengelolaan sampah perkotaan. Memilah perlu diikuti penyaluran yang tepat.",
  },
  {
    title: "Aksi bersama",
    art: 7,
    question:
      "Kelasmu ingin belajar konsumsi yang bertanggung jawab. Apa yang bisa dilakukan bersama?",
    answers: [
      "Membeli wadah baru setiap hari",
      "Memakai ulang wadah layak dan berbagi caranya",
      "Mencampur semua hasil pilahan",
    ],
    right: 1,
    why: "Pencegahan, pemakaian ulang dan daur ulang selaras dengan SDG 12.5. Berbagi pengetahuan mendukung pembelajaran gaya hidup berkelanjutan pada target 12.8.",
  },
];
export const unitSize = course.length / units.length;
export const lessonXP = (id: number) => ((id + 1) % unitSize === 0 ? 20 : 10);
export const level = (xp: number) => 1 + Math.floor(xp / 50);
export const growth = [
  {
    title: "Kebun warga",
    next: "Selesaikan satu pelajaran atau kuis dengan jawaban benar.",
  },
  {
    title: "Kebun berbunga",
    next: "Laporkan satu Eco Challenge untuk membuka rumah kaca.",
  },
  {
    title: "Rumah kaca",
    next: "Tuntaskan dunia pertama untuk menumbuhkan pohon berbunga.",
  },
  {
    title: "Taman sakura",
    next: "Tuntaskan semua dunia dan dua misi untuk membuka festival.",
  },
  {
    title: "Festival balon",
    next: "Semua tahap kota terbuka. Jelajahi kebunmu!",
  },
];
export const missions = [
  ["Reduce", "Mudah", "Isi ulang botol yang kamu bawa saat beraktivitas."],
  ["Reduce", "Mudah", "Gunakan tas belanja sendiri saat membeli kebutuhan."],
  [
    "Pilah",
    "Menengah",
    "Pilah sisa dapur dan kemasan sesuai kategori setempat.",
  ],
  [
    "Komunitas",
    "Menengah",
    "Ajak teman merapikan halaman setelah kegiatan bersama.",
  ],
  ["Reuse", "Mudah", "Manfaatkan karton bekas sebagai penyekat laci."],
  [
    "Kebiasaan",
    "Menengah",
    "Periksa isi bekal dan catat sisa yang bisa dicegah besok.",
  ],
];
