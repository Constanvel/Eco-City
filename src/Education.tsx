import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Bookmark } from "lucide-react";
import { categories, update, useDemo } from "./state";
import { match, pages, type Page } from "./catalog";
const articles = [
  [
    "Bawa pulang lebih sedikit plastik",
    "Mulai dari barang yang paling sering kamu bawa pulang. Perhatikan isi tempat sampah setelah tiga kali belanja. Jika kantong plastik selalu ada, simpan tas lipat di dekat kunci rumah.",
    "Saat membeli makanan, tanyakan apakah wadah sendiri bisa dipakai. Cuci dan keringkan wadah setelah digunakan. Bandingkan isi tempat sampah pada akhir minggu.",
    "houses",
  ],
  [
    "Sudut pilah di ruang kelas",
    "Sepakati tiga wadah bersama teman sekelas. Tempelkan contoh benda pada label organik, kertas dan kemasan anorganik agar mudah dikenali.",
    "Sediakan tempat terpisah untuk residu. Jadwalkan pemeriksaan sebelum pulang dan tanyakan kepada pengelola sekolah ke mana hasil pilahan dibawa.",
    "school",
  ],
  [
    "Merawat taman setelah piknik",
    "Siapkan kantong untuk membawa pulang kemasan dan sisa makanan. Pilih peralatan makan yang bisa digunakan berulang kali.",
    "Sebelum pergi, periksa area di bawah tikar dan bangku. Pisahkan sisa makanan dari kemasan yang akan didaur ulang dan bawa pulang jika wadah yang sesuai belum tersedia.",
    "park",
  ],
];
export function Articles({ preview = false, savedOnly = false }) {
  const [params, set] = useSearchParams(),
    id = Number(params.get("id") ?? -1);
  const saved = useDemo((s) => s.profiles[s.active]?.saved);
  const [q, query] = useState("");
  const rows = articles
    .map(([title, lead, body, img], i) => ({ title, lead, body, img, i }))
    .filter(
      (a) =>
        (!savedOnly || saved?.includes(a.i)) &&
        match(a.title + " " + a.lead, q),
    );
  const selected = !preview && rows.find((a) => a.i === id);
  if (selected)
    return (
      <article className="panel stack narrow">
        <button onClick={() => set({})}>Kembali ke daftar</button>
        <img className="cover" alt="" src={"./" + selected.img + ".webp"} />
        <h2>{selected.title}</h2>
        <p>{selected.lead}</p>
        <p>{selected.body}</p>
        {saved ? (
          <button
            className="secondary"
            onClick={() => {
              if (
                update({
                  saved: saved.includes(id)
                    ? saved.filter((i) => i !== id)
                    : [...saved, id],
                }) &&
                savedOnly
              )
                set({});
            }}
          >
            <Bookmark />
            {saved.includes(id) ? "Hapus simpanan" : "Simpan artikel"}
          </button>
        ) : (
          <Link className="primary" to="/saved">
            Masuk untuk menyimpan
          </Link>
        )}
      </article>
    );
  return (
    <div className="stack">
      {!preview && (
        <input
          aria-label="Cari artikel"
          placeholder="Cari artikel..."
          value={q}
          onChange={(e) => query(e.target.value)}
        />
      )}
      {!rows.length && (
        <p>
          Belum ada bacaan yang cocok.{" "}
          <Link to="/articles">Jelajahi artikel</Link>
        </p>
      )}
      <div className="cards">
        {rows.map((a) => (
          <Link
            className="article"
            key={a.i}
            to={(savedOnly ? "/saved" : "/articles") + "?id=" + a.i}
          >
            <img className="cover" alt="" src={"./" + a.img + ".webp"} />
            <h3>{a.title}</h3>
            <small>
              Baca artikel <ArrowRight />
            </small>
          </Link>
        ))}
      </div>
      {!preview && (
        <Link to={savedOnly ? "/articles" : "/saved"}>
          {savedOnly ? "Semua artikel" : "Artikel tersimpan"} →
        </Link>
      )}
    </div>
  );
}
export const samples = [
  [
    "Kulit pisang, sisa sayur, daun kering, ampas kopi",
    "Pisahkan dari plastik dan stiker. Kumpulkan bahan nabati untuk kompos.",
  ],
  [
    "Botol plastik, kaleng, kaca, kemasan minuman",
    "Kosongkan, bersihkan dan keringkan. Kelompokkan menurut material lalu cek penerimaan bank sampah.",
  ],
  [
    "Kardus, koran, buku, majalah",
    "Jaga tetap kering. Lepas selotip dan lipat rata agar hemat ruang.",
  ],
  [
    "Baterai, lampu, cat, perangkat elektronik",
    "Pisahkan dari sampah biasa dan cari titik pengumpulan khusus sesuai arahan pengelola setempat.",
  ],
  [
    "Tisu kotor, bungkus berminyak, popok",
    "Kumpulkan dalam wadah tertutup untuk pengangkutan sampah residu.",
  ],
];
const lessons = {
  learn: [
    [
      "Reduce",
      "Kurangi sampah dari sumbernya. Bawa tempat makan saat membeli bekal.",
    ],
    [
      "Reuse",
      "Gunakan kembali barang yang masih layak, misalnya stoples untuk menyimpan kancing.",
    ],
    [
      "Recycle",
      "Pilah kertas, logam dan plastik yang dapat diterima pengolah agar bisa menjadi bahan baru.",
    ],
  ],
  categories: categories.map((v, i) => [
    v,
    samples[i][0] + ". " + samples[i][1],
  ]),
  sorting: [
    [
      "1. Kenali bahannya",
      "Periksa bahan setiap benda. Pisahkan komponen seperti tutup botol dan label.",
    ],
    ...samples.map(([name, detail], i) => [
      i + 2 + ". " + categories[i],
      name + ". " + detail,
    ]),
  ],
  impact: [
    [
      "Tanah",
      "Sampah yang bercampur membuat sisa organik sulit dimanfaatkan dan dapat mencemari tanah.",
    ],
    [
      "Air",
      "Kemasan yang terbawa air bisa menyumbat saluran dan masuk ke sungai.",
    ],
    [
      "Udara",
      "Pembakaran sampah menghasilkan asap yang mengganggu kualitas udara.",
    ],
    ["Kesehatan", "Sampah terbuka dapat menarik lalat dan tikus."],
    ["Ekosistem", "Satwa bisa menelan atau terjerat potongan plastik."],
  ],
  ideas: [
    [
      "Pot dari wadah bekas",
      "Pilih pot lama yang berlubang. Gunakan kaleng bersih sebagai pelindung luar, lalu hias dengan sisa kain.",
    ],
    [
      "Penyekat laci",
      "Ukur lebar laci dan susun beberapa kotak karton kecil. Rekatkan sisi kotak dan beri label sesuai isinya.",
    ],
    [
      "Buku saku",
      "Satukan kertas satu sisi yang masih kosong, lipat menjadi dua, lalu jepit bagian tepinya.",
    ],
  ],
  about: [
    [
      "Visi",
      "Kota yang lebih bersih melalui kebiasaan kecil yang dilakukan bersama.",
    ],
    [
      "Misi",
      "EcoCity menghubungkan materi pemilahan, pencatatan sampah dan komunitas agar pelajar dan masyarakat dapat belajar, bertindak, dan berbagi.",
    ],
    [
      "SDG 11 · Sustainable Cities and Communities",
      "Pemilahan dan pemanfaatan kembali barang membantu masyarakat ikut menjaga lingkungan permukiman. Prototipe XI PPLG 3 ini menggunakan fasilitas dan profil fiktif.",
    ],
  ],
};
export default function Education({ page }: { page: Page }) {
  if (page === "saved" || page === "articles")
    return <Articles savedOnly={page === "saved"} />;
  const items = lessons[page as keyof typeof lessons] ?? lessons.learn;
  return (
    <div className="grid reading">
      <section className="stack">
        <img
          className="cover"
          alt=""
          src={page === "impact" ? "./park.webp" : "./school.webp"}
        />
        {items.map(([title, text], i) => (
          <details className="panel" key={title} open={!i}>
            <summary>{title}</summary>
            <p>{text}</p>
          </details>
        ))}
      </section>
      <aside className="panel stack">
        <h3>Lanjut belajar</h3>
        {(
          [
            "learn",
            "categories",
            "sorting",
            "ideas",
            "impact",
            "articles",
            "search",
            "quiz",
          ] as Page[]
        )
          .filter((k) => k !== page)
          .map((k) => (
            <Link className="line" to={"/" + k} key={k}>
              {pages[k][0]}
              <ArrowRight />
            </Link>
          ))}
      </aside>
    </div>
  );
}
