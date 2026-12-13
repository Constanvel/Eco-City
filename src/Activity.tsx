import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, Check, Medal } from "lucide-react";
import { pages, match, type Page } from "./catalog";
import {
  categories,
  challenges,
  complete,
  login,
  reset,
  rewards,
  stamp,
  sum,
  total,
  update,
  useDemo,
  type Data,
  type Post,
} from "./state";
import { samples } from "./Education";
import { Photo, Tracker } from "./Tracker";

const questions: [string, string[], number, string][] = [
  [
    "Apa langkah Reduce saat membeli minuman?",
    [
      "Membawa botol isi ulang",
      "Memilah botol setelah dipakai",
      "Mengumpulkan tutup botol",
    ],
    0,
    "Membawa botol sendiri mengurangi kebutuhan kemasan sejak awal.",
  ],
  [
    "Apa yang perlu dilakukan pada kardus untuk didaur ulang?",
    ["Basahi dahulu", "Jaga kering dan lipat", "Campur dengan sisa sayur"],
    1,
    "Kertas bersih dan kering lebih mudah diproses.",
  ],
  [
    "Sisa mana yang cocok untuk kompos nabati?",
    ["Kaleng", "Kaca", "Kulit pisang"],
    2,
    "Kulit pisang merupakan bahan organik yang dapat terurai.",
  ],
  [
    "Bagaimana menangani baterai bekas?",
    [
      "Cari titik pengumpulan khusus",
      "Masukkan ke kompos",
      "Campur dengan kertas",
    ],
    0,
    "Baterai perlu dipisahkan dari sampah biasa.",
  ],
  [
    "Contoh Reuse adalah…",
    [
      "Mengurangi belanja",
      "Memakai stoples bekas untuk alat tulis",
      "Mengolah kertas menjadi bubur kertas",
    ],
    1,
    "Reuse berarti menggunakan kembali barang yang masih layak.",
  ],
];
export const quizScore = (answers: number[]) =>
  answers.reduce((n, a, i) => n + (a === questions[i][2] ? 20 : 0), 0);
function Quiz({ scores }: Pick<Data, "scores">) {
  const [answers, set] = useState<number[]>([]),
    [chosen, pick] = useState<number>();
  const current = questions[answers.length];
  const done = answers.length === questions.length;
  return (
    <div className="stack narrow">
      <section className="panel stack">
        {done ? (
          <>
            <h2>Nilai {quizScore(answers)} / 100</h2>
            <p>
              +
              {Math.max(
                0,
                quizScore(answers) -
                  Math.max(0, ...scores.slice(0, -1).map((s) => s.score)),
              )}{" "}
              poin dari peningkatan rekor.
            </p>
            <button className="primary" onClick={() => set([])}>
              Ulangi kuis
            </button>
            <Link to="/points">Lihat Eco Points →</Link>
          </>
        ) : (
          <>
            <small>
              Soal {answers.length + 1} dari {questions.length}
            </small>
            <progress
              value={answers.length + Number(chosen !== undefined)}
              max={questions.length}
            />
            <h2>{current[0]}</h2>
            {current[1].map((text, i) => (
              <button
                key={text}
                disabled={chosen !== undefined}
                className={"answer " + (chosen === i ? "selected" : "")}
                onClick={() => pick(i)}
              >
                {text}
              </button>
            ))}
            {chosen !== undefined && (
              <>
                <h3>
                  {chosen === current[2]
                    ? "Benar!"
                    : "Jawaban benar · " + current[1][current[2]]}
                </h3>
                <p>{current[3]}</p>
                <button
                  className="primary"
                  onClick={() => {
                    const next = [...answers, chosen];
                    if (
                      next.length === questions.length &&
                      !update({
                        scores: [
                          ...scores,
                          { score: quizScore(next), date: stamp() },
                        ],
                      })
                    )
                      return;
                    set(next);
                    pick(undefined);
                  }}
                >
                  {answers.length === 4 ? "Lihat hasil" : "Selanjutnya"}
                </button>
              </>
            )}
          </>
        )}
      </section>
      <h3>Riwayat kuis</h3>
      {!scores.length && <p>Selesaikan kuis untuk melihat hasil pertamamu.</p>}
      {scores
        .slice()
        .reverse()
        .map((s, i) => (
          <div className="line" key={i}>
            {s.date}
            <b>{s.score} / 100</b>
          </div>
        ))}
    </div>
  );
}
function Challenge({ reports }: Pick<Data, "reports">) {
  const [active, set] = useState(-1),
    [photo, attach] = useState(""),
    [note, write] = useState("");
  return (
    <div className="narrow stack">
      <h3>
        {reports.length} dari {challenges.length} tantangan selesai
      </h3>
      <progress value={reports.length} max={challenges.length} />
      <p>
        Penyelesaian berdasarkan laporan simulasi pengguna. Bukti tersimpan
        lokal tanpa verifikasi. Setiap tantangan memberi 25 poin sekali.
      </p>
      {challenges.map((label, i) => {
        const report = reports.find((r) => r.id === i);
        return (
          <section className="panel stack" key={label}>
            <div className="line">
              <h3>{label}</h3>
              {report ? (
                <small>
                  <Check /> Selesai
                </small>
              ) : (
                <button
                  className="secondary"
                  onClick={() => {
                    set(active === i ? -1 : i);
                    attach("");
                    write("");
                  }}
                >
                  {active === i ? "Batal" : "Pilih"}
                </button>
              )}
            </div>
            {active === i && !report && (
              <>
                <label>
                  Ceritakan aksimu
                  <textarea
                    maxLength={500}
                    value={note}
                    onChange={(e) => write(e.target.value)}
                  />
                </label>
                <Photo value={photo} change={attach} />
                <button
                  className="primary"
                  disabled={!photo && !note.trim()}
                  onClick={() => {
                    if (complete(i, note.trim(), photo)) set(-1);
                  }}
                >
                  Laporkan selesai
                </button>
              </>
            )}
          </section>
        );
      })}
      <h3>Riwayat tantangan</h3>
      {!reports.length && <p>Belum ada laporan.</p>}
      {reports
        .slice()
        .reverse()
        .map((r) => (
          <div key={r.id} className="panel stack">
            <small>{r.date} · +25 poin</small>
            <b>{challenges[r.id]}</b>
            {r.note}
            {r.photo && (
              <img className="cover" src={r.photo} alt="Bukti simulasi" />
            )}
          </div>
        ))}
    </div>
  );
}
function Community({ posts, user }: { posts: Post[]; user: string }) {
  const [body, type] = useState(""),
    [photo, attach] = useState("");
  function patch(post: Post) {
    return update({ posts: posts.map((p) => (p.id === post.id ? post : p)) });
  }
  return (
    <div className="stack narrow">
      <p>
        Forum simulasi dengan warga fiktif. Postingan, foto, dan komentar hanya
        ada di profil lokal ini.
      </p>
      <form
        className="panel stack"
        onSubmit={(e) => {
          e.preventDefault();
          if (
            update({
              posts: [
                {
                  id: crypto.randomUUID(),
                  author: user,
                  body: body.trim(),
                  photo,
                  likes: 0,
                  liked: false,
                  comments: [],
                },
                ...posts,
              ],
            })
          ) {
            type("");
            attach("");
          }
        }}
      >
        <label>
          Bagikan aksi hijaumu
          <textarea
            maxLength={800}
            value={body}
            onChange={(e) => type(e.target.value)}
          />
        </label>
        <Photo value={photo} change={attach} />
        <button className="primary" disabled={!body.trim() && !photo}>
          Kirim postingan
        </button>
      </form>
      {posts.map((p) => (
        <article className="panel stack" key={p.id}>
          <h3>{p.author}</h3>
          <p>{p.body}</p>
          {p.photo && (
            <img className="cover" src={p.photo} alt="Foto aktivitas" />
          )}
          <div className="line">
            <button
              aria-pressed={p.liked}
              onClick={() => patch({ ...p, liked: !p.liked })}
            >
              <Heart fill={p.liked ? "#ef735f" : "none"} />{" "}
              {p.likes + Number(p.liked)} Suka
            </button>
            {p.comments.length} komentar
          </div>
          {p.comments.map((text, i) => (
            <p key={i}>
              <b>{user}</b> {text}
            </p>
          ))}
          <form
            className="line"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget,
                comment = String(new FormData(form).get("comment")).trim();
              if (
                comment &&
                patch({ ...p, comments: [...p.comments, comment] })
              )
                form.reset();
            }}
          >
            <input
              name="comment"
              aria-label="Komentar"
              placeholder="Tulis komentar…"
              required
              pattern=".*\S.*"
              maxLength={300}
            />
            <button className="secondary">Kirim</button>
          </form>
        </article>
      ))}
    </div>
  );
}
function Tools({ search }: { search: boolean }) {
  const [q, query] = useState(""),
    [weights, set] = useState(categories.map(() => ""));
  const matches = samples
    .map(([name, text], i) => ({ name, text, category: categories[i] }))
    .filter((r) => match(r.name + " " + r.category, q));
  return (
    <div className="stack narrow">
      {search ? (
        <>
          <input
            aria-label="Cari sampah"
            placeholder="Contoh: botol, baterai, tisu"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
          {matches.map((r) => (
            <section key={r.category} className="panel stack">
              <small>{r.category}</small>
              <h3>{r.name}</h3>
              <p>{r.text}</p>
            </section>
          ))}
          {!matches.length && <p>Jenis sampah belum ada di katalog lokal.</p>}
        </>
      ) : (
        <>
          <h2>Total {sum(weights.map((w) => ({ weight: Number(w) })))} kg</h2>
          {categories.map((c, i) => (
            <label key={c}>
              {c} (kg)
              <input
                type="number"
                min="0"
                max="100000"
                step=".001"
                placeholder="0"
                value={weights[i]}
                onChange={(e) => {
                  if (e.target.validity.valid)
                    set(weights.map((v, j) => (i === j ? e.target.value : v)));
                }}
              />
            </label>
          ))}
          <button
            className="secondary"
            onClick={() => set(categories.map(() => ""))}
          >
            Kosongkan
          </button>
        </>
      )}
    </div>
  );
}
export default function Activity({ page }: { page: Page }) {
  const { active: user, profiles } = useDemo(),
    data = profiles[user];
  const navigate = useNavigate();
  const points = total(data);
  if (page === "tracker") return <Tracker records={data.records} />;
  if (page === "community") return <Community posts={data.posts} user={user} />;
  if (page === "challenge") return <Challenge reports={data.reports} />;
  if (page === "quiz") return <Quiz scores={data.scores} />;
  if (page === "calculator" || page === "search")
    return <Tools search={page === "search"} />;
  if (page === "leaderboard")
    return (
      <div className="stack narrow">
        <p>Peringkat simulasi · profil warga fiktif</p>
        {[
          { name: "Nara", points: 175 },
          { name: "Bayu", points: 90 },
          { name: "Tari", points: 40 },
          { name: user + " (Kamu)", points },
        ]
          .sort((a, b) => b.points - a.points)
          .map((r, i) => (
            <div className="panel line" key={i}>
              <b>
                {i + 1}. {r.name}
              </b>
              <small>{r.points} poin</small>
            </div>
          ))}
      </div>
    );
  if (page === "points")
    return (
      <div className="stack narrow">
        <h2>{points} poin</h2>
        <p>
          Poin kuis mengikuti rekor tertinggi. Setiap laporan tantangan pertama
          memberi 25 poin.
        </p>
        <Link to="/leaderboard">Lihat peringkat →</Link>
        {[
          ["Langkah pertama", 25],
          ["Sahabat kota", 100],
          ["Penjaga EcoCity", 200],
        ].map(([label, max]) => (
          <div key={label} className="panel stack">
            <div className="line">
              <Medal color={points >= Number(max) ? "#dd9512" : "gray"} />
              {label}
              <b>{points >= Number(max) ? "Terbuka" : points + " / " + max}</b>
            </div>
            <progress value={points} max={max} />
          </div>
        ))}
        <h3>Riwayat poin</h3>
        {!points && (
          <p>
            Belum ada poin. <Link to="/challenge">Pilih tantangan →</Link>
          </p>
        )}
        {rewards(data).map((r, i) => (
          <div key={i} className="line">
            <span>
              {r.label}
              <small>{r.date}</small>
            </span>
            <b>+{r.points}</b>
          </div>
        ))}
      </div>
    );
  return (
    <div className="stack narrow">
      <h2>Halo, {user}</h2>
      <p>Profil demo · aktivitas lokal</p>
      <div className="grid">
        {(
          [
            [
              "tracker",
              sum(data.records) + " kg · " + data.records.length + " catatan",
            ],
            ["points", points + " poin"],
            ["quiz", "Nilai terakhir " + (data.scores.at(-1)?.score ?? "—")],
            ["challenge", data.reports.length + " selesai"],
            [
              "community",
              data.posts.filter(
                (p) => p.author === user && !["0", "1"].includes(p.id),
              ).length + " postingan",
            ],
            ["saved", data.saved.length + " bacaan"],
          ] as [Page, string][]
        ).map(([k, v]) => (
          <Link className="panel stack" key={k} to={"/" + k}>
            <small>{pages[k][0]}</small>
            <h3>{v}</h3>
          </Link>
        ))}
      </div>
      <Link
        className="primary"
        to={page === "dashboard" ? "/profile" : "/dashboard"}
      >
        {page === "dashboard" ? "Profil" : "Dashboard"}
      </Link>
      <button
        className="secondary"
        onClick={() => {
          if (login("")) navigate("/");
        }}
      >
        Keluar
      </button>
      <button
        onClick={() => {
          if (
            confirm("Hapus semua profil dan aktivitas lokal EcoCity?") &&
            reset()
          )
            navigate("/");
        }}
      >
        Reset Demo Data
      </button>
    </div>
  );
}
