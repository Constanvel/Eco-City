import { Link } from "react-router-dom";
import { ArrowRight, LockKeyhole, Check } from "lucide-react";
import { Badge, Park, Portrait, Seed } from "./Art";
import { total, rewards, type Data } from "./state";
const levels = [25, 100, 200];
const titles = ["Langkah pertama", "Sahabat kota", "Penjaga EcoCity"];
export function Ranking({ user, points }: { user: string; points: number }) {
  const ranks = [
    { name: "Nara", points: 175, id: 0 },
    { name: "Bayu", points: 90, id: 1 },
    { name: "Tari", points: 40, id: 2 },
    { name: user, points, id: 3 },
  ].sort((a, b) => b.points - a.points);
  const place = ranks.findIndex((r) => r.id === 3) + 1;
  const next = levels.find((n) => n > points);
  return (
    <div className="ranking">
      <div className="podium">
        <Park />
        {ranks.slice(0, 3).map((r, i) => (
          <div key={r.id} className={"winner rank" + i}>
            <Portrait id={r.id} />
            <b>
              {r.name}
              {r.id === 3 ? " · Kamu" : ""}
            </b>
            <span>{r.points} poin</span>
            <strong>{i + 1}</strong>
          </div>
        ))}
      </div>
      <div className="grid standings">
        <section>
          <h2>Warga EcoCity</h2>
          <p>Peringkat simulasi dengan profil fiktif.</p>
          {ranks.map((r, i) => (
            <div
              className={"position " + (r.id === 3 ? "mine" : "")}
              key={r.id}
            >
              <b>{i + 1}</b>
              <Portrait id={r.id} />
              <strong>
                {r.name}
                {r.id === 3 ? " (Kamu)" : ""}
              </strong>
              {levels.some((n) => n <= r.points) && (
                <Badge level={levels.filter((n) => n <= r.points).length - 1} />
              )}
              <b>{r.points} poin</b>
            </div>
          ))}
        </section>
        <aside className="personal stack">
          <small>Peringkatmu · #{place}</small>
          <h2>{points} poin</h2>
          <progress
            aria-label="Poin menuju lencana"
            value={points}
            max={next ?? 200}
          />
          <p>
            {next
              ? next -
                points +
                " poin lagi menuju lencana " +
                titles[levels.indexOf(next)] +
                "."
              : "Semua lencana sudah terbuka!"}
          </p>
          <Seed happy />
          <Link to="/points" className="primary">
            Koleksi lencana <ArrowRight />
          </Link>
        </aside>
      </div>
    </div>
  );
}
export function Points({ data }: { data: Data }) {
  const points = total(data);
  return (
    <div className="stack collection">
      <div className="score-banner">
        <Seed happy={points > 0} />
        <div>
          <small>Saldo Eco Points</small>
          <h2>{points} poin</h2>
        </div>
        <Link className="secondary" to="/leaderboard">
          Lihat peringkat <ArrowRight />
        </Link>
      </div>
      <h2>Koleksi lencana</h2>
      <div className="cards">
        {levels.map((n, i) => (
          <section
            className={"award " + (points >= n ? "unlocked" : "")}
            key={n}
          >
            <Badge level={i} />
            <h3>{titles[i]}</h3>
            <progress value={points} max={n} aria-label={titles[i]} />
            <small>
              {points >= n ? (
                <>
                  <Check />
                  Terbuka
                </>
              ) : (
                <>
                  <LockKeyhole />
                  {points} / {n} poin
                </>
              )}
            </small>
          </section>
        ))}
      </div>
      <div className="grid standings">
        <section className="stack">
          <h2>Riwayat poin</h2>
          {!points && (
            <p>Riwayat muncul setelah kuis atau tantangan pertamamu.</p>
          )}
          {rewards(data).map((r, i) => (
            <div key={i} className="line log">
              <span>
                {r.label}
                <small>{r.date}</small>
              </span>
              <b>+{r.points}</b>
            </div>
          ))}
        </section>
        <section className="stack">
          <h2>Sumber poin</h2>
          <Link className="line log" to="/quiz">
            Kuis · kenaikan skor terbaik <ArrowRight />
          </Link>
          <Link className="line log" to="/challenge">
            Tantangan · 25 poin per aksi pertama <ArrowRight />
          </Link>
        </section>
      </div>
    </div>
  );
}
