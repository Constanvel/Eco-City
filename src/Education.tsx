import { Item, Seed, tint } from "./Art";
import Trail from "./Trail";
import Sorting, { Reference } from "./Sorting";

import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Bookmark, Check } from "lucide-react";
import { update, useDemo } from "./state";
import { match, pages, type Page } from "./catalog";
const articles = [
  [
    "Bawa pulang lebih sedikit plastik",
    "Mulai dari barang yang paling sering kamu bawa pulang. Perhatikan isi tempat sampah setelah tiga kali belanja. Jika kantong plastik selalu ada, simpan tas lipat di dekat kunci rumah.",
    "Saat membeli makanan, tanyakan apakah wadah sendiri bisa dipakai. Cuci dan keringkan wadah setelah digunakan. Bandingkan isi tempat sampah pada akhir minggu.",
  ],
  [
    "Sudut pilah di ruang kelas",
    "Sepakati tiga wadah bersama teman sekelas. Tempelkan contoh benda pada label organik, kertas dan kemasan anorganik agar mudah dikenali.",
    "Sediakan tempat terpisah untuk residu. Jadwalkan pemeriksaan sebelum pulang dan tanyakan kepada pengelola sekolah ke mana hasil pilahan dibawa.",
  ],
  [
    "Merawat taman setelah piknik",
    "Siapkan kantong untuk membawa pulang kemasan dan sisa makanan. Pilih peralatan makan yang bisa digunakan berulang kali.",
    "Sebelum pergi, periksa area di bawah tikar dan bangku. Pisahkan sisa makanan dari kemasan yang akan didaur ulang dan bawa pulang jika wadah yang sesuai belum tersedia.",
  ],
];
export function Articles({ preview = false, savedOnly = false }) {
  const [params, set] = useSearchParams(),
    id = Number(params.get("id") ?? -1);
  const saved = useDemo((s) => s.profiles[s.active]?.saved);
  const [q, query] = useState("");
  const rows = articles
    .map(([title, lead, body], i) => ({ title, lead, body, i }))
    .filter(
      (a) =>
        (!savedOnly || saved?.includes(a.i)) &&
        match(a.title + " " + a.lead, q),
    );
  const selected = !preview && rows.find((a) => a.i === id);
  if (selected)
    return (
      <article className="story stack">
        <button onClick={() => set({})}>Kembali ke daftar</button>
        <div className="story-art" style={tint([1, 2, 0][id])}>
          <Item id={[5, 8, 7][id]} />
        </div>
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
        <div className="empty">
          <Seed />
          <h2>{q ? "Bacaan belum ditemukan" : "Rak bacaanmu masih kosong"}</h2>
          {q ? (
            <button onClick={() => query("")}>Hapus pencarian</button>
          ) : (
            <Link className="primary" to="/articles">
              Jelajahi artikel
            </Link>
          )}
        </div>
      )}
      <div className="cards">
        {rows.map((a) => (
          <Link
            className="article"
            key={a.i}
            to={(savedOnly ? "/saved" : "/articles") + "?id=" + a.i}
          >
            <div className="story-art" style={tint([1, 2, 0][a.i])}>
              <Item id={[5, 8, 7][a.i]} />
            </div>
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
      "Target 11.6 mencakup dampak lingkungan kota dan pengelolaan sampah. Latihan memilah dan peta fasilitas membantu mengenalkan cara menyalurkan sampah. Prototipe XI PPLG 3 ini menggunakan fasilitas dan profil fiktif.",
    ],
    [
      "SDG 12 · Responsible Consumption and Production",
      "Misi mengurangi kemasan, memakai ulang benda dan belajar daur ulang berkaitan dengan target 12.5. Berbagi cara hidup berkelanjutan mendukung edukasi pada target 12.8. Perubahan kota virtual hanya menggambarkan progres belajar.",
    ],
  ],
};
function Journey() {
  const [lesson, select] = useState(0);
  const [answers, record] = useState<(number | undefined)[]>([]);
  const checks = [
    "Membawa botol untuk mengurangi pembelian air kemasan.",
    "Memakai kaleng biskuit sebagai kotak jahit.",
    "Mengolah kertas bekas menjadi lembaran kertas baru.",
  ];
  const [title, text] = lessons.learn[lesson];
  const current = answers[lesson];
  return (
    <div className="journey">
      <section className="lesson stack">
        <div className="line">
          <small>Prinsip 3R</small>
          <b>{answers.filter((v, i) => v === i).length} dari 3 dipahami</b>
        </div>
        <div className="tabs">
          {lessons.learn.map(([t], i) => (
            <button
              key={t}
              aria-pressed={i === lesson}
              onClick={() => select(i)}
            >
              {answers[i] === i && <Check />}
              {t}
            </button>
          ))}
        </div>
        <div className="example" key={title}>
          <Item id={[5, 7, 2][lesson]} />
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        </div>
        <h3>Termasuk prinsip yang mana?</h3>
        <p>{checks[lesson]}</p>
        <div className="options">
          {[1, 2, 0].map((i) => (
            <button
              key={i}
              aria-pressed={current === i}
              className="answer"
              onClick={() => {
                const values = answers.slice();
                values[lesson] = i;
                record(values);
              }}
            >
              {lessons.learn[i][0]}
            </button>
          ))}
        </div>
        <div role="status">
          {current !== undefined &&
            (current === lesson ? (
              <div className="line">
                <b>Tepat! Itu contoh {title}.</b>
                {lesson < 2 ? (
                  <button
                    className="primary"
                    onClick={() => select(lesson + 1)}
                  >
                    Lanjut <ArrowRight />
                  </button>
                ) : (
                  <Link to="/sorting" className="primary">
                    Latihan memilah
                  </Link>
                )}
              </div>
            ) : (
              <p>Perhatikan lagi tujuan tindakan itu. {text}</p>
            ))}
        </div>
      </section>
      <aside>
        <h2>Jelajahi materi</h2>
        <div className="trail">
          {(
            [
              "categories",
              "sorting",
              "ideas",
              "impact",
              "articles",
              "search",
              "quiz",
            ] as Page[]
          ).map((k, i) => {
            const [label, Icon] = pages[k];
            return (
              <Link key={k} to={"/" + k} style={tint(i % 5)}>
                <span>
                  <Icon />
                </span>
                {label}
                <ArrowRight />
              </Link>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
function Impact() {
  const [index, select] = useState(0);
  const suggestions = [
    "Pilih sisa sayur untuk bahan kompos.",
    "Bawa kembali kemasan saat piknik.",
    "Cari layanan pengangkutan sampah di lingkunganmu.",
    "Gunakan tempat sampah tertutup.",
    "Kurangi kemasan sekali pakai.",
  ];
  return (
    <div className="impact">
      <div className="tabs">
        {lessons.impact.map(([name], i) => (
          <button
            key={name}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid" key={index}>
        <img
          className="cover"
          alt="Ruang hijau dan kawasan kota EcoCity"
          src={
            [
              "./park.webp",
              "./overview.webp",
              "./school.webp",
              "./houses.webp",
              "./park.webp",
            ][index]
          }
        />
        <div className="stack">
          <h2>{lessons.impact[index][0]}</h2>
          <p>{lessons.impact[index][1]}</p>
          <div className="coach">
            <Seed />
            <div>
              <small>Yang bisa kamu lakukan</small>
              {suggestions[index]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function Education({ page }: { page: Page }) {
  if (page === "articles" || page === "saved")
    return <Articles savedOnly={page === "saved"} />;
  if (page === "sorting") return <Sorting />;
  if (page === "learn")
    return (
      <>
        <Trail />
        <h2 className="extra-heading">Latihan bebas</h2>
        <Journey />
      </>
    );
  return (
    <>
      {page === "categories" ? (
        <>
          <p>
            Kenali contoh dan cara pengelolaan setiap kelompok. Ikuti ketentuan
            fasilitas di wilayahmu.
          </p>
          <Reference />
        </>
      ) : page === "ideas" ? (
        <div className="projects">
          {lessons.ideas.map(([title, text], i) => (
            <section key={title} style={tint([0, 2, 1][i])}>
              <Item id={[7, 8, 10][i]} />
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
      ) : page === "impact" ? (
        <Impact />
      ) : (
        <section className="about">
          <img
            src="./overview.webp"
            className="cover"
            alt="Kota EcoCity dengan jembatan dan taman"
          />
          <div className="stack">
            {lessons.about.map(([title, text]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </section>
            ))}
          </div>
        </section>
      )}
      <div className="line paths">
        <Link to="/learn" className="secondary">
          Materi 3R
        </Link>
        <Link to="/sorting" className="primary">
          Latihan memilah <ArrowRight />
        </Link>
      </div>
    </>
  );
}
