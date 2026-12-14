import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Sprout, Star } from "lucide-react";
import { course, growth, level, units, unitSize } from "./course";
import { milestones, rewards, stage, streak, total, type Data } from "./state";
import { Badge, Item, Portrait } from "./Art";
import { levels, titles } from "./Rewards";
import "./dashboard.css";

export function Overview({ user, data }: { user: string; data: Data }) {
  const xp = total(data),
    days = streak(data),
    count = data.lessons.length,
    phase = stage(data);
  const next = course[count],
    unit = units[Math.floor(count / unitSize)];
  const badges = milestones(data).filter((b) => b.earned);
  const recent = rewards(data).slice(0, 3);
  return (
    <>
      <div className="passport-hero">
        <div className="account-head">
          <Portrait />
          <div>
            <small>Profil demo · Level {level(xp)}</small>
            <h2>Halo, {user}</h2>
          </div>
        </div>
        <div className="xp-meter">
          <Link to="/points">
            <Star fill="#ffcf43" /> {xp} XP
          </Link>
          <span>{days} hari belajar beruntun</span>
          <progress value={xp % 50} max={50} aria-label="XP dalam level ini" />
          <span>
            {50 - (xp % 50)} XP menuju level {level(xp) + 1}
          </span>
        </div>
        <Link to="/home?spot=garden" className="garden-link">
          <small>
            <Sprout />
            Kota simulasi · Tahap {phase}/4
          </small>
          <h3>
            {growth[phase].title} <ArrowRight />
          </h3>
          <p>{growth[phase].next}</p>
        </Link>
      </div>
      <div className="progress-story">
        <section className="stack">
          <div className="line">
            <h3>Jalur Belajar</h3>
            <small>
              <BookOpen />
              {count}/{course.length} selesai
            </small>
          </div>
          <div className="segments">
            {units.map((w, i) => (
              <progress
                key={i}
                max={unitSize}
                value={Math.min(unitSize, Math.max(0, count - i * unitSize))}
                aria-label={w.title}
              />
            ))}
          </div>
          <Link to="/learn" className="recommend">
            <Item id={next?.art ?? 7} />
            <div>
              <small>{next ? unit.title : "Empat dunia selesai"}</small>
              <h3>{next ? next.title : "Ulangi pelajaran"}</h3>
            </div>
            <ArrowRight />
          </Link>
          <Link to="/points" className="trophies">
            {levels.map(
              (n, i) =>
                xp >= n && (
                  <span key={n} title={titles[i]} aria-label={titles[i]}>
                    <Badge level={i} />
                  </span>
                ),
            )}
            {badges.map((b) => (
              <span title={b.title} aria-label={b.title} key={b.title}>
                <Item id={b.art} />
              </span>
            ))}
            <b>
              {badges.length + levels.filter((n) => n <= xp).length} lencana ·
              Lihat koleksi →
            </b>
          </Link>
        </section>
        <section className="stack">
          <h3>Aktivitas XP terbaru</h3>
          {recent.length ? (
            recent.map((r, i) => (
              <div className="log" key={i}>
                <div>
                  {r.label}
                  <small>{r.date}</small>
                </div>
                <b>+{r.points} XP</b>
              </div>
            ))
          ) : (
            <p>
              Mulai dari sisa bekalmu. Jawab satu soal untuk menumbuhkan bunga
              pertama di Kebun Warga.
            </p>
          )}
          <Link className="more" to="/leaderboard">
            Peringkat simulasi <ArrowRight />
          </Link>
        </section>
      </div>
    </>
  );
}
