import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Footprints,
  Leaf,
  MessagesSquare,
  Sprout,
} from "lucide-react";
import { spots, type Spot } from "./catalog";
import { Item, Portrait, Badge } from "./Art";
import type { Advance } from "./orientation";
import Skyline from "./Skyline";

const chapters = [
  ["Kenalan dulu", "Selamat datang", "di EcoCity!", "Mulai Petualangan"],
  ["Jelajahi kota", "Setiap sudut kota", "punya cerita.", "Lanjut"],
  ["Learn, Act, and Share", "Satu botol,", "tiga langkah.", "Lanjut"],
  [
    "Kebun Warga",
    "Petualangan hijaumu",
    "dimulai sekarang.",
    "Masuk ke EcoCity",
  ],
];

function Discover({
  current,
  select,
}: {
  current: Spot;
  select: (spot: Spot) => void;
}) {
  return (
    <>
      <p>Pilih tempat untuk melihat kegiatan di sana.</p>
      <div className="sights" role="group" aria-label="Tempat di EcoCity">
        {[0, 5, 1, 2, 4].map((index) => {
          const spot = spots[index];
          return (
            <button
              key={spot.key}
              aria-pressed={spot === current}
              onClick={() => select(spot)}
            >
              <spot.icon color={spot.color} />
              {spot.title}
            </button>
          );
        })}
      </div>
      <p className="tip" role="status">
        {current.text}
      </p>
    </>
  );
}
function Story({ step }: { step: number }) {
  if (step === 1)
    return (
      <>
        <p>
          Hai, aku Eco Guide! Ayo jelajahi kota 3D ini, belajar memilah sampah,
          dan coba kebiasaan ramah lingkungan dari rumah.
        </p>
        <p className="motto" lang="en">
          Small Actions, Cleaner Cities, Better Future.
        </p>
      </>
    );

  if (step === 3)
    return (
      <ol className="tale">
        <li>
          <BookOpen />
          <div>
            <strong>Learn · Belajar</strong>Kenali bahan botol dan coba pilah
            sampahnya.
          </div>
        </li>
        <li>
          <Footprints />
          <div>
            <strong>Act · Bertindak</strong>Ikuti tantangan membawa botol isi
            ulang dan catat sampahmu.
          </div>
        </li>
        <li>
          <MessagesSquare />
          <div>
            <strong>Share · Berbagi</strong>Ceritakan pengalamanmu di Balai
            Komunitas.
          </div>
        </li>
      </ol>
    );
  return (
    <>
      <p>
        Ikuti Jalur Belajar dan coba tantangan. Dengan profil demo, kamu bisa
        menyimpan XP dan membuka lencana.
      </p>
      <p className="tip">
        Pelajaran pertamamu bisa membuat Kebun Warga berbunga. Kebun virtual ini
        menunjukkan progresmu di EcoCity.
      </p>
    </>
  );
}

export default function Introduction({
  step,
  advance,
}: {
  step: number;
  advance: Advance;
}) {
  const [current, select] = useState<Spot>(spots[0]);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [step]);
  const [label, title, end, action] = chapters[step - 1];
  const skip = () => advance({ phase: "skipped" });
  return (
    <main
      className="arrival"
      data-chapter={step}
      onKeyDown={(e) => {
        if (e.key === "Escape") skip();
      }}
    >
      <div className="chapter-bar">
        <span className="brand">
          <span>
            <Leaf aria-hidden="true" strokeWidth={2.6} />
          </span>
          EcoCity
        </span>
        <div
          role="progressbar"
          aria-label="Bab perkenalan"
          aria-valuemin={1}
          aria-valuemax={4}
          aria-valuenow={step}
          className="trailhead"
        >
          {chapters.map(([name], i) => (
            <span
              key={name}
              className={i + 1 === step ? "here" : i < step ? "past" : ""}
            >
              {i + 1 === step ? <Sprout /> : i < step ? <Check /> : i + 1}
            </span>
          ))}
        </div>
        <button onClick={skip}>Lewati Perkenalan</button>
      </div>
      <div className="chapter" key={step}>
        <div className="scenery">
          <Skyline step={step} />
          {step === 2 && (
            <span className="waypost" aria-hidden="true">
              <current.icon
                key={current.key}
                style={{ background: current.color }}
              />
            </span>
          )}
          {step === 3 && (
            <div className="thoughts" aria-hidden="true">
              <Item id={1} />
              <Portrait id={0} />
            </div>
          )}
          {step === 4 && (
            <span className="prize" aria-hidden="true">
              <Badge level={1} />
            </span>
          )}
        </div>
        <div className="narrative">
          <div className="chapter-label">
            0{step} / 04 <span />
            {label}
          </div>
          <h1
            tabIndex={-1}
            ref={heading}
            aria-label={`Bab ${step} dari 4. ${title} ${end}`}
          >
            {title} <em>{end}</em>
          </h1>
          {step === 2 ? (
            <Discover current={current} select={select} />
          ) : (
            <Story step={step} />
          )}
          <div className="departure">
            {step > 1 && (
              <button
                className="round"
                aria-label="Bab sebelumnya"
                onClick={() => advance({ phase: "intro", step: step - 1 })}
              >
                <ArrowLeft />
              </button>
            )}
            <button
              className="primary"
              onClick={() =>
                advance(
                  step === 4
                    ? { phase: "tour", step: 1 }
                    : { phase: "intro", step: step + 1 },
                )
              }
            >
              {action}
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
