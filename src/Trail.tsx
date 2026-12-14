import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import {
  X,
  LockKeyhole,
  Check,
  ArrowRight,
  MapPin,
  Star,
  RotateCcw,
  Sprout,
  BookOpen,
} from "lucide-react";
import { Item, Seed } from "./Art";
import { course, units, unitSize, lessonXP, level, growth } from "./course";
import { finishLesson, stage, total, useDemo } from "./state";
import "./trail.css";

// All node positions and the route curve share this landscape's normalised grid.
const stops = [
  [18, 60],
  [50, 33],
  [82, 57],
];
function Landscape({ world }: { world: number }) {
  const palette = [
    ["#c9eff8", "#9eca83", "#c5e596", "#51a36e"],
    ["#cef0ff", "#7ecabb", "#b7e6c3", "#238e87"],
    ["#ffebc0", "#efb565", "#ffda95", "#ce7444"],
    ["#e4dcff", "#9fb4c9", "#cdd9cc", "#656da1"],
  ][world];
  return (
    <svg
      className="terrain"
      aria-hidden="true"
      viewBox="0 0 800 400"
      preserveAspectRatio="none"
    >
      <rect width="800" height="400" fill={palette[0]} />
      <circle cx="654" cy="68" r="38" fill="#fff5b6" />
      {[
        [22, 46],
        [226, 75],
        [438, 28],
        [690, 98],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={"translate(" + x + " " + y + ")"}
          d="M0 15Q3 5 17 5Q23 -16 47 -5Q55 0 55 6Q73 2 81 15Z"
          fill="#fff"
          opacity=".9"
        />
      ))}
      <path
        fill={palette[1]}
        d="M0 110L73 43 157 121 218 90 335 158 496 80 552 119 617 99 728 37 800 111V400H0Z"
      />
      <path
        fill="#fff"
        opacity=".85"
        d="M43 70L73 43 103 71 80 64 68 73 63 64ZM684 62L728 37 765 75 735 61 726 68 716 59Z"
      />
      <path
        fill={palette[3]}
        d="M0 100Q78 95 169 137T450 145Q698 87 800 110V400H0Z"
      />
      <path fill={palette[2]} d="M0 136Q196 180 345 126T800 163V400H0Z" />
      <path
        fill={palette[1]}
        d="M0 360Q145 380 232 331T494 326Q674 390 800 323V400H0Z"
      />
      <path
        d="M557 122C572 148 518 161 523 201S696 257 525 312Q442 347 503 400H350Q323 336 484 284C637 238 497 242 499 204S568 146 548 121Z"
        fill="#53bedc"
        stroke="#9eeaf0"
        strokeWidth="5"
      />
      <path
        stroke="#dcfbff"
        strokeWidth="4"
        strokeLinecap="round"
        d="M430 342h40m-80 28h33m46-61h24m39-19h25m-46-114h13"
      />
      {Array.from({ length: 62 }, (_, i) => (
        <path
          key={i}
          d="M0 0l-3 -5m4 4l4 -6"
          stroke={palette[3]}
          opacity=".46"
          strokeWidth="3"
          strokeLinecap="round"
          transform={
            "translate(" +
            ((i * 127) % 800) +
            " " +
            (166 + ((i * 87) % 230)) +
            ")"
          }
        />
      ))}
      {[
        [91, 153, 1],
        [212, 142, 0.66],
        [725, 144, 0.84],
      ].map(([x, y, s]) => (
        <g
          key={x}
          transform={"translate(" + x + " " + y + ") scale(" + s + ")"}
        >
          <path fill="#fdfaf1" d="M-8 0L-4 -72H4L8 0Z" />
          {[24, 144, 264].map((a) => (
            <path
              key={a}
              transform={"translate(0 -72) rotate(" + a + ")"}
              d="M0 0L-6 -16 -1 -56 3 -18Z"
              fill="white"
            />
          ))}
          <circle cy="-72" r="6" fill="#468988" />
        </g>
      ))}
      {[
        [149, 165],
        [594, 148],
        [656, 160],
      ].map(([x, y]) => (
        <g key={x} transform={"translate(" + x + " " + y + ")"}>
          <path fill="#fff7e3" d="M-23 0V-28H23V0Z" />
          <path
            fill={world === 1 ? "#22649d" : "#ed7245"}
            d="M-31 -25L-15 -46H14L31 -25Z"
          />
          <path fill="#425f6d" d="M-17 -18H-5V-7H-17ZM5 0V-18H16V0Z" />
        </g>
      ))}
      <path
        d="M-20 300Q60 310 144 240C275 119 249 285 400 132C524 9 450 283 656 228Q790 166 837 286"
        stroke="#b59a64"
        opacity=".45"
        strokeWidth="35"
        fill="none"
      />
      <path
        d="M-20 300Q60 310 144 240C275 119 249 285 400 132C524 9 450 283 656 228Q790 166 837 286"
        stroke="#fff3ce"
        strokeWidth="28"
        fill="none"
      />
      <path
        d="M-20 300Q60 310 144 240C275 119 249 285 400 132C524 9 450 283 656 228Q790 166 837 286"
        stroke="#d5b978"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="5 12"
        fill="none"
      />
      {[
        [9, 207, 1.4],
        [53, 222, 1],
        [260, 168, 0.9],
        [298, 157, 0.6],
        [354, 360, 1],
        [302, 380, 1.4],
        [37, 410, 2],
        [95, 405, 1],
        [227, 395, 0.8],
        [543, 130, 0.6],
        [769, 190, 1],
        [795, 183, 1.4],
        [724, 392, 1.3],
        [792, 423, 2],
        [583, 372, 0.8],
      ].map(([x, y, s]) => (
        <g
          key={x}
          transform={"translate(" + x + " " + y + ") scale(" + s + ")"}
        >
          <ellipse rx="27" ry="7" fill="#193824" opacity=".15" />
          <path d="M0 0V-47" stroke="#846138" strokeWidth="8" />
          <path fill={palette[3]} d="M0 -98Q-60 -12 0 -15Q60 -12 0 -98" />
          <path fill="#083f40" opacity=".26" d="M0 -98V-15Q60 -12 0 -98" />
        </g>
      ))}
    </svg>
  );
}

function Exercise({
  index,
  advance,
}: {
  index: number;
  advance: (i: number) => void;
}) {
  const data = useDemo((s) => s.profiles[s.active]);
  const question = course[index],
    end = (index + 1) % unitSize === 0;
  const [choice, pick] = useState<number>();
  const [earned, award] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.closest(".sheet")?.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    if (choice !== undefined)
      heading.current
        ?.closest(".sheet")
        ?.querySelector(".explanation")
        ?.scrollIntoView({ block: "nearest" });
  }, [choice]);
  const correct = choice === question.right;
  const completed = (data?.lessons.length ?? 0) > index;
  return (
    <div className="stack" key={index}>
      <div className="line">
        <small>
          Dunia {Math.floor(index / unitSize) + 1} · Pelajaran{" "}
          {(index % unitSize) + 1}/{unitSize}
        </small>
        <Dialog.Close aria-label="Tutup pelajaran" className="round">
          <X />
        </Dialog.Close>
      </div>
      <div className="question">
        <Item id={question.art} />
        <div>
          <Dialog.Title ref={heading} tabIndex={-1}>
            {question.title}
          </Dialog.Title>
          <Dialog.Description>{question.question}</Dialog.Description>
        </div>
      </div>
      {question.answers.map((a, i) => (
        <button
          key={a}
          className={
            "answer " + (choice === i ? (correct ? "selected" : "miss") : "")
          }
          disabled={correct}
          onClick={() => {
            if (i === question.right && data && !completed) {
              if (!finishLesson(index, i)) return;
              award(lessonXP(index));
            }
            pick(i);
          }}
        >
          <b>{String.fromCharCode(65 + i)}</b>
          {a}
          {choice === i && (correct ? <Check /> : <X />)}
        </button>
      ))}
      <div aria-live="polite">
        {choice !== undefined && (
          <div className="explanation stack">
            <h3>{correct ? "Tepat!" : "Coba lagi"}</h3>
            <p>{question.why}</p>
            {correct && earned > 0 && (
              <strong className="earned">
                <Star fill="#ffcd40" /> +{earned} XP{" "}
                {end &&
                  " · Lencana " + units[Math.floor(index / unitSize)].title}
              </strong>
            )}
            {correct && !data && (
              <p>Latihan tamu selesai. Masuk dan ulangi untuk menyimpan XP.</p>
            )}
            {correct && data && (
              <small>
                <Sprout />
                {growth[stage(data)].title} · Kota simulasi
              </small>
            )}
          </div>
        )}
      </div>
      {correct ? (
        !data ? (
          <LoginLink />
        ) : (
          <>
            {index + 1 < course.length && (
              <button className="primary" onClick={() => advance(index + 1)}>
                Pelajaran berikutnya <ArrowRight />
              </button>
            )}
            <div className="line">
              <Link to="/home?spot=garden">Lihat kebun 3D</Link>
              <Link className="secondary" to="/challenge">
                Ambil misi <ArrowRight />
              </Link>
            </div>
          </>
        )
      ) : (
        <small>
          {choice === undefined
            ? completed
              ? "Latihan ulang · XP sudah diperoleh"
              : data
                ? "Selesaikan untuk +" + lessonXP(index) + " XP"
                : "Mode latihan tamu"
            : "Pilih jawaban lain untuk mencoba lagi."}
        </small>
      )}
    </div>
  );
}
function LoginLink() {
  return (
    <Link to="/learn?session=demo" className="primary">
      Masuk untuk menyimpan progres <ArrowRight />
    </Link>
  );
}
export default function Trail() {
  const data = useDemo((s) => s.profiles[s.active]);
  const done = data?.lessons.length ?? 0;
  const xp = data ? total(data) : 0;
  const current = Math.min(units.length - 1, Math.floor(done / unitSize));
  const [world, select] = useState(current),
    [index, set] = useState<number>();
  const unit = units[world],
    start = world * unitSize,
    count = Math.min(unitSize, Math.max(0, done - start));
  const target = Math.min(start + unitSize - 1, Math.max(start, done));
  function launch(i: number) {
    select(Math.floor(i / unitSize));
    set(i);
  }
  return (
    <section className="trail-shell">
      <aside className="atlas">
        <div className="line">
          <h2>Dunia belajar</h2>
          <b>
            {done}/{course.length}
          </b>
        </div>
        <progress
          aria-label="Pelajaran selesai"
          value={done}
          max={course.length}
        />
        <div className="atlas-index">
          {units.map((w, i) => (
            <button
              key={w.title}
              onClick={() => select(i)}
              aria-pressed={i === world}
              aria-label={"Dunia " + (i + 1) + " · " + w.title}
            >
              <span style={{ background: w.color }}>
                {done >= (i + 1) * unitSize ? <Check /> : "0" + (i + 1)}
              </span>
              <div>
                <b>{w.title}</b>
                <small>{w.label}</small>
              </div>
              {i > current && <LockKeyhole />}
            </button>
          ))}
        </div>
        {data ? (
          <Link className="passport" to="/dashboard">
            <Star fill="#ffd045" />
            Level {level(xp)} · {xp} XP <ArrowRight />
          </Link>
        ) : (
          <LoginLink />
        )}
      </aside>
      <div className="itinerary" key={world}>
        <div className="unit-lead">
          <small style={{ color: unit.color }}>
            <MapPin />
            {unit.place} · Dunia 0{world + 1}
          </small>
          <h2>{unit.title}</h2>
          <p>{unit.goal}</p>
        </div>
        <div className="board">
          <Landscape world={world} />
          {stops.map(([x, y], i) => {
            const n = start + i,
              status = n < done ? "passed" : n === done ? "now" : "locked";
            return (
              <button
                key={n}
                disabled={n > done}
                aria-current={n === done ? "step" : undefined}
                style={{ left: x + "%", top: y + "%" }}
                className={"stop " + status}
                onClick={() => launch(n)}
              >
                {n < done ? (
                  <Check />
                ) : n === done ? (
                  <Star fill="white" />
                ) : (
                  <LockKeyhole />
                )}
                <span>{course[n].title}</span>
              </button>
            );
          })}
        </div>
        <div className="start-stop">
          <Seed happy={count === unitSize} />
          <div>
            <small>
              {world > current
                ? "Selesaikan dunia sebelumnya"
                : count === unitSize
                  ? "Dunia selesai · Lencana terbuka"
                  : "Pelajaran " +
                    ((target % unitSize) + 1) +
                    " dari " +
                    unitSize}
            </small>
            <h3>{count === unitSize ? unit.title : course[target].title}</h3>
          </div>
          {world > current ? (
            <button className="secondary" onClick={() => select(current)}>
              Dunia aktif
            </button>
          ) : (
            <button
              className="primary"
              onClick={() => launch(count === unitSize ? start : target)}
            >
              {count === unitSize ? (
                <>
                  <RotateCcw />
                  Ulangi
                </>
              ) : (
                <>
                  {count ? "Lanjutkan" : "Mulai"} <ArrowRight />
                </>
              )}
            </button>
          )}
        </div>
      </div>
      <Dialog.Root
        open={index !== undefined}
        onOpenChange={(v) => {
          if (!v) set(undefined);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="overlay" />
          <Dialog.Content
            className="sheet exercise"
            onOpenAutoFocus={(e) => e.preventDefault()}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              document
                .querySelector<HTMLButtonElement>(".start-stop button")
                ?.focus();
            }}
          >
            {index !== undefined && (
              <Exercise key={index} index={index} advance={launch} />
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <div className="trail-links">
        <Link to={"/" + unit.link}>
          <BookOpen />
          Materi dunia ini
        </Link>
        <Link to="/home?spot=garden">
          <Sprout />
          Kebun 3D
        </Link>
      </div>
    </section>
  );
}
