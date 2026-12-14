import { Seed, Item, Portrait, tint, Bin } from "./Art";
import "./activity.css";
import Calculator from "./Calculator";
import { Overview } from "./Dashboard";
import { Ranking, Points, levels } from "./Rewards";
import { createElement, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Heart, Check } from "lucide-react";
import { pages, match, type Page } from "./catalog";
import {
  categories,
  challenges,
  complete,
  login,
  reset,
  moment,
  milestones,
  sum,
  total,
  update,
  useDemo,
  type Data,
  type Post,
} from "./state";
import { missions } from "./course";
import { samples } from "./materials";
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
    <div className="exam stack narrow">
      <section className="panel stack">
        {done ? (
          <>
            <Seed happy />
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
            <Link to="/home?spot=garden">Lihat perkembangan kebun →</Link>
          </>
        ) : (
          <>
            <small>
              Soal {answers.length + 1} dari {questions.length}
            </small>
            <progress
              aria-label="Progres kuis"
              value={answers.length + Number(chosen !== undefined)}
              max={questions.length}
            />
            <div className="question" key={current[0]}>
              <Item id={[1, 2, 0, 3, 7][answers.length]} />
              <h2>{current[0]}</h2>
            </div>
            {current[1].map((text, i) => (
              <button
                key={text}
                disabled={chosen !== undefined}
                className={
                  "answer " +
                  (chosen === undefined
                    ? ""
                    : i === current[2]
                      ? "selected"
                      : chosen === i
                        ? "miss"
                        : "")
                }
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
                <p role="status">{current[3]}</p>
                <button
                  className="primary"
                  onClick={() => {
                    const next = [...answers, chosen];
                    if (
                      next.length === questions.length &&
                      !update({
                        scores: [
                          ...scores,
                          { score: quizScore(next), ...moment() },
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
  const [posted, announce] = useState<number>();
  return (
    <div className="missions stack">
      <h3>
        {reports.length} dari {challenges.length} tantangan selesai
      </h3>
      <progress
        aria-label="Tantangan selesai"
        value={reports.length}
        max={challenges.length}
      />
      <p>
        Penyelesaian berdasarkan laporan simulasi pengguna. Bukti tersimpan
        lokal tanpa verifikasi. Setiap tantangan memberi 25 poin sekali.
      </p>
      {posted !== undefined && (
        <div className="mission-success" role="status">
          <Seed happy />
          <div>
            <h3>+25 XP · {challenges[posted]}</h3>
            <p>Laporan tersimpan di profil demo.</p>
          </div>
          <Link to="/home?spot=garden">Lihat kebun</Link>
          <Link className="primary" to={"/community?mission=" + posted}>
            Bagikan cerita
          </Link>
        </div>
      )}
      <div className="mission-grid">
        {challenges.map((label, i) => {
          const report = reports.find((r) => r.id === i);
          return (
            <section
              className="panel stack"
              key={label}
              style={tint([1, 2, 0, 4, 2, 0][i])}
            >
              {i === 2 ? <Bin id={0} /> : <Item id={[1, 5, 6, 9, 8, 0][i]} />}
              <div className="line">
                <h3>{label}</h3>
                {report ? (
                  <small>
                    <Check /> Selesai · +25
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
              <div className="brief">
                <b>
                  {missions[i][0]} · {missions[i][1]}
                </b>
                <p>{missions[i][2]}</p>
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
                      if (complete(i, note.trim(), photo)) {
                        set(-1);
                        announce(i);
                        requestAnimationFrame(() =>
                          document
                            .querySelector(".mission-success")
                            ?.scrollIntoView({ block: "nearest" }),
                        );
                      }
                    }}
                  >
                    Laporkan selesai
                  </button>
                </>
              )}
            </section>
          );
        })}
      </div>
      <h3>Riwayat tantangan</h3>
      {!reports.length && <p>Belum ada laporan.</p>}
      {reports
        .slice()
        .reverse()
        .map((r) => (
          <div key={r.id} className="panel stack">
            <small role="status">{r.date} · +25 poin</small>
            <b>{challenges[r.id]}</b>
            {r.note}
            <Link className="more" to={"/community?mission=" + r.id}>
              Tulis cerita dari misi ini →
            </Link>
            {r.photo && (
              <img className="cover" src={r.photo} alt="Bukti simulasi" />
            )}
          </div>
        ))}
    </div>
  );
}
function Community({ posts, user }: { posts: Post[]; user: string }) {
  const [params, clear] = useSearchParams();
  const report = useDemo((s) =>
    s.profiles[user].reports.find(
      (r) => String(r.id) === params.get("mission"),
    ),
  );
  const [body, type] = useState(
      report ? challenges[report.id] + ". " + report.note : "",
    ),
    [photo, attach] = useState("");
  function patch(post: Post) {
    return update({ posts: posts.map((p) => (p.id === post.id ? post : p)) });
  }
  return (
    <div className="stack narrow">
      <aside className="forumIntro">
        <Seed />
        <p>
          Forum simulasi dengan warga fiktif. Postingan, foto, dan komentar
          hanya ada di profil lokal ini.
        </p>
      </aside>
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
            if (report) clear({}, { replace: true });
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
        {report && (
          <p>
            Draf dari misi. Periksa cerita sebelum membagikannya. Foto bukti
            tetap pribadi di profil demo.
          </p>
        )}
        <Photo value={photo} change={attach} />
        <button className="primary" disabled={!body.trim() && !photo}>
          Kirim postingan
        </button>
      </form>
      {!posts.length && (
        <p>Ceritakan aksi pertamamu untuk memulai percakapan.</p>
      )}
      {posts.map((p) => (
        <article className="panel stack" key={p.id}>
          <details className="author-info">
            <summary className="author">
              <Portrait id={p.id === "0" ? 0 : p.id === "1" ? 1 : 3} />
              {p.author}
              <small>
                {["0", "1"].includes(p.id) ? "Warga demo" : "Kamu"} ▾
              </small>
            </summary>
            {p.id === "0" ? (
              <p>
                Penggemar kerajinan dari karton.{" "}
                <Link to="/ideas">Temukan ide pakai ulang →</Link>
              </p>
            ) : p.id === "1" ? (
              <p>
                Anggota kelompok piknik Taman Eco.{" "}
                <Link to="/challenge">Pilih aksi bersama →</Link>
              </p>
            ) : (
              <Link to="/profile">Buka profil demo →</Link>
            )}
          </details>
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
function SearchCatalog() {
  const [q, query] = useState("");
  const rows = samples
    .map(([name, text], i) => ({ name, text, i }))
    .filter((r) => match(r.name + " " + categories[r.i], q));
  return (
    <div className="stack">
      <div className="search-strip">
        <div>
          <h2>Apa yang ingin kamu pilah?</h2>
          <input
            type="search"
            aria-label="Cari sampah"
            value={q}
            placeholder="Cari botol, baterai, tisu..."
            onChange={(e) => query(e.target.value)}
          />
          <div className="chips">
            {["Botol", "Kardus", "Daun", "Baterai"].map((v) => (
              <button
                aria-pressed={q === v}
                key={v}
                onClick={() => query(q === v ? "" : v)}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
        <Seed />
      </div>
      <div className="reference">
        {rows.map(({ name, text, i }) => (
          <section key={i} style={tint(i)}>
            <Item id={i} />
            <div>
              <h3>{categories[i]}</h3>
              <b>{name}</b>
              <p>{text}</p>
            </div>
          </section>
        ))}
      </div>
      {!rows.length && (
        <div className="empty">
          <h3>Belum ada di katalog lokal.</h3>
          <button onClick={() => query("")}>Lihat semua</button>
        </div>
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
  if (page === "calculator") return <Calculator />;
  if (page === "search") return <SearchCatalog />;
  if (page === "leaderboard") return <Ranking user={user} points={points} />;
  if (page === "points") return <Points data={data} />;
  return (
    <div className="stack narrow">
      {page === "dashboard" ? (
        <Overview data={data} user={user} />
      ) : (
        <div className="identity">
          <Portrait />
          <div>
            <h2>Halo, {user}</h2>
            <p>Profil demo · aktivitas lokal</p>
          </div>
          <Link to="/points">{points} poin</Link>
        </div>
      )}
      {page === "profile" ? (
        <section className="stack profile-box">
          <h3>Aktivitas pribadi</h3>
          <Link className="log" to="/saved">
            Bacaan tersimpan · {data.saved.length}
          </Link>
          <Link className="log" to="/points">
            Lencana terbuka ·{" "}
            {levels.filter((n) => points >= n).length +
              milestones(data).filter((b) => b.earned).length}
          </Link>
          <p>
            Keluar menyimpan aktivitas di browser ini. Reset Demo Data menghapus
            seluruh profil lokal dan mengembalikan akun awal Ayu.
          </p>
        </section>
      ) : (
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
              <small>
                {createElement(pages[k][1])}
                {pages[k][0]}
              </small>
              <h3>{v}</h3>
            </Link>
          ))}
        </div>
      )}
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
