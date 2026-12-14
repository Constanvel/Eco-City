export type MaterialId =
  | "plastik"
  | "kertas"
  | "logam"
  | "organik"
  | "kaca"
  | "elektronik";

export type MaterialFilter = "semua" | MaterialId;

export type FacilityCategoryId =
  | "bank-sampah"
  | "rumah-kompos"
  | "pos-pilah"
  | "drop-point-b3";

export type FacilityCategoryFilter = "semua" | FacilityCategoryId;

export type WasteFacility = {
  id: string;
  name: string;
  category: FacilityCategoryId;
  area: string;
  address: string;
  coordinates: [number, number];
  hours: string;
  demoContact: string;
  description: string;
  materials: MaterialId[];
  sortingTips: string[];
  highlights: string[];
  isDemo: true;
};

export type MaterialMeta = {
  id: MaterialId;
  label: string;
  color: string;
  tint: string;
  ecoCategory: string;
  prepTip: string;
};

export type CategoryMeta = {
  id: FacilityCategoryId;
  label: string;
  shortLabel: string;
  accent: string;
  tint: string;
  description: string;
};

export const MATERIAL_ORDER: MaterialId[] = [
  "plastik",
  "kertas",
  "logam",
  "organik",
  "kaca",
  "elektronik",
];

export const MATERIALS: Record<MaterialId, MaterialMeta> = {
  plastik: {
    id: "plastik",
    label: "Plastik",
    color: "#1e78c8",
    tint: "#e7f3fd",
    ecoCategory: "Anorganik",
    prepTip:
      "Bilas, keringkan, dan pipihkan botol atau kemasan plastik sebelum disetor.",
  },
  kertas: {
    id: "kertas",
    label: "Kertas",
    color: "#c97b14",
    tint: "#fef4e2",
    ecoCategory: "Kertas",
    prepTip:
      "Jaga tetap kering, bebas minyak, dan lipat kardus agar hemat ruang.",
  },
  logam: {
    id: "logam",
    label: "Logam",
    color: "#496574",
    tint: "#ebf1f4",
    ecoCategory: "Anorganik",
    prepTip:
      "Kosongkan kaleng minuman atau makanan dan bilas bagian dalamnya hingga bersih.",
  },
  organik: {
    id: "organik",
    label: "Organik",
    color: "#1b874b",
    tint: "#e5f6ec",
    ecoCategory: "Organik",
    prepTip:
      "Pisahkan sisa sayur, buah, dan daun kering tanpa mencampur kantong plastik.",
  },
  kaca: {
    id: "kaca",
    label: "Kaca",
    color: "#0b7e86",
    tint: "#e3f6f7",
    ecoCategory: "Anorganik",
    prepTip:
      "Bersihkan botol atau toples kaca utuh; bungkus aman dengan kertas jika retak.",
  },
  elektronik: {
    id: "elektronik",
    label: "Elektronik",
    color: "#c8493c",
    tint: "#fdece9",
    ecoCategory: "B3 rumah tangga",
    prepTip:
      "Tanyakan kepada pengelola setempat tentang layanan khusus baterai, lampu, dan perangkat kecil.",
  },
};

export const FACILITY_CATEGORY_ORDER: FacilityCategoryId[] = [
  "bank-sampah",
  "rumah-kompos",
  "pos-pilah",
  "drop-point-b3",
];

export const FACILITY_CATEGORIES: Record<FacilityCategoryId, CategoryMeta> = {
  "bank-sampah": {
    id: "bank-sampah",
    label: "Bank Sampah Unit",
    shortLabel: "Bank Sampah",
    accent: "#106446",
    tint: "#e4f5ec",
    description:
      "Fasilitas penimbangan dan pencatatan sampah anorganik terpilah tingkat warga.",
  },
  "rumah-kompos": {
    id: "rumah-kompos",
    label: "Rumah Kompos",
    shortLabel: "Kompos",
    accent: "#2f8a3d",
    tint: "#eaf6e5",
    description:
      "Pengolahan sisa organik nabati, ampas kopi, dan dedaunan menjadi kompos.",
  },
  "pos-pilah": {
    id: "pos-pilah",
    label: "Pos Pemilahan Warga",
    shortLabel: "Pos Pilah",
    accent: "#0b7d85",
    tint: "#e3f5f6",
    description:
      "Titik kumpul lingkungan untuk memilah kemasan bersih dan sisa organik harian.",
  },
  "drop-point-b3": {
    id: "drop-point-b3",
    label: "Drop Point B3 & E-Waste",
    shortLabel: "B3 & E-Waste",
    accent: "#c95a22",
    tint: "#fef0e7",
    description:
      "Titik edukasi dan pengumpulan khusus baterai bekas, lampu, dan elektronik kecil.",
  },
};

export const PURWOKERTO_CENTER: [number, number] = [109.2365, -7.4225];

export const FACILITIES: WasteFacility[] = [
  {
    id: "bank-lestari",
    name: "Bank Sampah Lestari",
    category: "bank-sampah",
    area: "Purwokerto Utara",
    address: "Simulasi · Kawasan Jl. HR Boenyamin No. 12, Bancarkembar",
    coordinates: [109.2422, -7.4098],
    hours: "Senin–Jumat · 08.00–14.00",
    demoContact: "lestari.demo@eco.invalid",
    description:
      "Pos pemilahan kertas, kemasan plastik bersih, dan kaleng rumah tangga di koridor permukiman utara Purwokerto.",
    materials: ["plastik", "kertas", "logam"],
    sortingTips: [
      "Pisahkan tutup botol dan lepaskan label jika mudah dilepas.",
      "Ikat kardus pipih dan tumpuk kertas kering agar mudah ditimbang.",
    ],
    highlights: ["Penimbangan warga", "Edukasi kemasan bersih"],
    isDemo: true,
  },
  {
    id: "rumah-daur-hijau",
    name: "Rumah Daur Hijau",
    category: "rumah-kompos",
    area: "Purwokerto Barat",
    address: "Simulasi · Kawasan Taman Mas Kemambang, Karangkobar",
    coordinates: [109.2226, -7.4195],
    hours: "Sabtu · 09.00–12.00",
    demoContact: "hijau.demo@eco.invalid",
    description:
      "Kebun komunitas dengan bak kompos aerob untuk sisa nabati dapur, daun kering taman, dan kardus cokelat polos.",
    materials: ["organik", "kertas"],
    sortingTips: [
      "Cacah sisa sayur atau buah menjadi ukuran kecil sebelum dikomposkan.",
      "Pastikan wadah organik bebas sendok plastik, karet, atau stiker.",
    ],
    highlights: ["Bak kompos komunal", "Zona kebun warga"],
    isDemo: true,
  },
  {
    id: "bank-pelita",
    name: "Bank Sampah Pelita",
    category: "drop-point-b3",
    area: "Purwokerto Timur",
    address: "Simulasi · Kawasan Jl. Dr. Angka & GOR Satria, Glempang",
    coordinates: [109.2496, -7.4218],
    hours: "Selasa–Kamis · 10.00–15.00",
    demoContact: "pelita.demo@eco.invalid",
    description:
      "Titik pengumpulan edukatif untuk kemasan terpilah, botol kaca, dan limbah elektronik kecil atau baterai rumah tangga.",
    materials: ["plastik", "elektronik", "kaca"],
    sortingTips: [
      "Baterai bekas termasuk B3 rumah tangga. Cari informasi layanan resmi bersama orang dewasa.",
      "Mintalah pendampingan orang dewasa saat membawa lampu atau perangkat B3.",
    ],
    highlights: ["Wadah khusus B3", "Dekat area sekolah"],
    isDemo: true,
  },
  {
    id: "pos-sirkular",
    name: "Pos Sirkular",
    category: "pos-pilah",
    area: "Purwokerto Selatan",
    address: "Simulasi · Kawasan Taman Andhang Pangrenan, Karangklesem",
    coordinates: [109.2408, -7.4372],
    hours: "Minggu · 08.00–11.00",
    demoContact: "sirkular.demo@eco.invalid",
    description:
      "Pos warga akhir pekan untuk menampung sisa organik nabati, plastik terpilah, serta kertas dan karton rumah tangga.",
    materials: ["organik", "plastik", "kertas"],
    sortingTips: [
      "Bawa bahan dengan kantong guna ulang agar tidak menambah sampah residu.",
      "Pisahkan kertas HVS, koran, dan karton bergelombang sesuai petunjuk pos.",
    ],
    highlights: ["Buka akhir pekan", "Pemilahan 3 kategori"],
    isDemo: true,
  },
  {
    id: "sentra-alun-alun",
    name: "Sentra Daur Alun-Alun",
    category: "bank-sampah",
    area: "Pusat Kota Purwokerto",
    address: "Simulasi · Kawasan Jl. Jend. Sudirman, Alun-Alun Purwokerto",
    coordinates: [109.2308, -7.4248],
    hours: "Senin–Sabtu · 08.30–15.30",
    demoContact: "sentra.demo@eco.invalid",
    description:
      "Titik pengenalan pemilahan anorganik empat material di pusat kota untuk botol plastik, kertas, kaca, dan kaleng logam.",
    materials: ["plastik", "kertas", "kaca", "logam"],
    sortingTips: [
      "Keringkan bagian dalam botol kaca dan plastik sebelum dimasukkan ke kotak pilah.",
      "Pisahkan kaleng aluminium dengan tutup plastik atau segel kertas.",
    ],
    highlights: ["Akses koridor pusat", "4 material anorganik"],
    isDemo: true,
  },
  {
    id: "kompos-kranji",
    name: "Kompos Taman Kranji",
    category: "rumah-kompos",
    area: "Purwokerto Timur",
    address: "Simulasi · Kawasan Jl. Kolonel Sugiono, Kranji",
    coordinates: [109.2374, -7.4284],
    hours: "Rabu & Sabtu · 07.30–11.30",
    demoContact: "kranji.demo@eco.invalid",
    description:
      "Unit komposter skala RW yang berfokus pada pengolahan daun gugur, kulit buah, dan ampas kopi warga sekitar.",
    materials: ["organik"],
    sortingTips: [
      "Hindari memasukkan sisa makanan berminyak berat atau tulang keras.",
      "Campurkan daun kering sebagai penyeimbang kelembapan kompos.",
    ],
    highlights: ["Khusus organik hijau", "Komposter RW"],
    isDemo: true,
  },
  {
    id: "titik-sokanegara",
    name: "Titik Kumpul Sokanegara",
    category: "pos-pilah",
    area: "Purwokerto Timur",
    address: "Simulasi · Kawasan Jl. Gatot Subroto, Sokanegara",
    coordinates: [109.2356, -7.4162],
    hours: "Senin, Rabu, Jumat · 09.00–14.00",
    demoContact: "sokanegara.demo@eco.invalid",
    description:
      "Pos pemilahan terpadu yang menerima empat jenis material kering dari rumah tangga dan pelajar sekitar koridor kota.",
    materials: ["plastik", "kertas", "logam", "kaca"],
    sortingTips: [
      "Pastikan kemasan minuman kotak sudah dikosongkan dan dilipat rata.",
      "Masukkan botol kaca tanpa tutup logam ke wadah khusus kaca.",
    ],
    highlights: ["Ramah pelajar", "4 jalur pilah kering"],
    isDemo: true,
  },
  {
    id: "pojok-grendeng",
    name: "Pojok E-Waste Grendeng",
    category: "drop-point-b3",
    area: "Purwokerto Utara",
    address: "Simulasi · Kawasan Jl. Prof. Dr. HR Boenyamin, Grendeng",
    coordinates: [109.2512, -7.4068],
    hours: "Selasa & Jumat · 10.00–16.00",
    demoContact: "grendeng.demo@eco.invalid",
    description:
      "Titik pengumpulan khusus perangkat elektronik kecil, kabel bekas, baterai, serta kemasan kaca dan logam bersih.",
    materials: ["elektronik", "kaca", "logam"],
    sortingTips: [
      "Jangan membongkar baterai atau layar perangkat yang sudah retak.",
      "Gulung kabel bekas dan simpan perangkat kecil dalam kantong kering terpisah.",
    ],
    highlights: ["Fokus e-waste kampus", "Penanganan aman B3"],
    isDemo: true,
  },
];

export type FacilityFilterOptions = {
  query: string;
  material: MaterialFilter;
  category: FacilityCategoryFilter;
};

export function filterFacilities(
  list: WasteFacility[],
  { query, material, category }: FacilityFilterOptions,
): WasteFacility[] {
  const normalized = query.trim().toLowerCase();

  return list.filter((facility) => {
    if (material !== "semua" && !facility.materials.includes(material)) {
      return false;
    }
    if (category !== "semua" && facility.category !== category) {
      return false;
    }
    if (!normalized) return true;

    const categoryMeta = FACILITY_CATEGORIES[facility.category];
    const materialKeywords = facility.materials
      .map((id) => `${MATERIALS[id].label} ${MATERIALS[id].ecoCategory}`)
      .join(" ");

    const haystack = [
      facility.name,
      facility.area,
      facility.address,
      facility.description,
      categoryMeta.label,
      categoryMeta.shortLabel,
      materialKeywords,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export function getFacilitiesBounds(
  list: WasteFacility[],
): [[number, number], [number, number]] {
  const source = list.length ? list : FACILITIES;
  let minLng = Infinity;
  let minLat = Infinity;
  let maxLng = -Infinity;
  let maxLat = -Infinity;

  for (const item of source) {
    const [lng, lat] = item.coordinates;
    if (lng < minLng) minLng = lng;
    if (lat < minLat) minLat = lat;
    if (lng > maxLng) maxLng = lng;
    if (lat > maxLat) maxLat = lat;
  }

  const padLng = Math.max(0.006, (maxLng - minLng) * 0.18);
  const padLat = Math.max(0.005, (maxLat - minLat) * 0.18);

  return [
    [minLng - padLng, minLat - padLat],
    [maxLng + padLng, maxLat + padLat],
  ];
}
