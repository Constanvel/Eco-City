import { useCallback, lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Maximize,
  Minimize,
  SlidersHorizontal,
  Plus,
  Minus,
  RotateCcw,
  Search,
  X,
  Mouse,
  MapPin,
  Layers,
} from "lucide-react";
import { spots, pages, match, type Spot } from "./catalog";
const City = lazy(() => import("./City"));
export type CameraAction = "reset" | "in" | "out" | Spot;
export interface SceneProps {
  action: { value: CameraAction };
  selected: Spot | null;
  choose: (spot: Spot) => void;
  visible: Spot[];
  fail: () => void;
  light: boolean;
}
export default function Explorer() {
  const [q, query] = useState(""),
    [filter, category] = useState("Semua"),
    [menu, show] = useState(false);
  const [full, expand] = useState(false),
    [selected, select] = useState<Spot | null>(null);
  const [action, send] = useState<{ value: CameraAction }>({ value: "reset" });
  const [fallback, fail] = useState(false),
    [light, quality] = useState(false);
  const unavailable = useCallback(() => fail(true), []);
  const visible = spots.filter(
    (s) =>
      (filter === "Semua" || filter === s.type) &&
      match(s.title + " " + pages[s.key][0], q),
  );
  function choose(s: Spot) {
    select(s);
    show(false);
    send({ value: s });
  }
  function reset() {
    select(null);
    show(false);
    query("");
    category("Semua");
    send({ value: "reset" });
  }
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (menu) show(false);
        else if (selected) reset();
        else expand(false);
      }
    };
    window.addEventListener("keydown", close);
    document.body.classList.toggle("immersive", full);
    return () => {
      window.removeEventListener("keydown", close);
      document.body.classList.remove("immersive");
    };
  }, [menu, full, selected]);
  return (
    <section
      className={
        "explorer" + (full ? " full" : "") + (fallback ? " fallback" : "")
      }
      aria-label="Kota interaktif"
    >
      <div className="world" onPointerDown={() => show(false)}>
        {!fallback && (
          <Suspense
            fallback={
              <div className="loading" role="status">
                Menyiapkan kota…
              </div>
            }
          >
            <City
              {...{ action, selected, choose, visible, light }}
              fail={unavailable}
            />
          </Suspense>
        )}
      </div>
      <div className="intro">
        {!full && !selected && (
          <>
            <h1>
              Jelajahi <em>EcoCity</em>
            </h1>
            <p>Small Actions, Cleaner Cities, Better Future.</p>
          </>
        )}
        <div className="finder">
          <Search />
          <input
            aria-label="Cari lokasi"
            placeholder="Cari lokasi di kota..."
            value={q}
            onFocus={() => show(true)}
            onChange={(e) => {
              query(e.target.value);
              show(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && visible[0]) choose(visible[0]);
            }}
          />
          {q && (
            <button aria-label="Hapus pencarian" onClick={() => query("")}>
              <X />
            </button>
          )}
          <button
            className={filter === "Semua" ? "" : "selected"}
            aria-expanded={menu}
            aria-label="Filter lokasi"
            onClick={() => show(!menu)}
          >
            <SlidersHorizontal />
          </button>
        </div>
        {(menu || (fallback && !selected)) && (
          <div className="locations panel">
            <div className="chips">
              {["Semua", "Learn", "Act", "Share"].map((t) => (
                <button
                  key={t}
                  className={filter === t ? "selected" : ""}
                  onClick={() => category(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            {visible.map((s) => (
              <button key={s.key} onClick={() => choose(s)}>
                <s.icon color={s.color} />
                {s.title}
              </button>
            ))}
            {!visible.length && <p>Lokasi tidak ditemukan.</p>}
          </div>
        )}
      </div>
      {selected && !menu && (
        <div className="panel place" key={selected.key}>
          <div className="line">
            <small>
              <MapPin />
              {selected.type}
            </small>
            <button className="round" aria-label="Tutup lokasi" onClick={reset}>
              <X />
            </button>
          </div>
          <h2>{selected.title}</h2>
          <p>{selected.text}</p>
          <Link className="primary" to={"/" + selected.key}>
            {pages[selected.key][0]} <ArrowRight />
          </Link>
        </div>
      )}
      <div className="tools">
        <button
          title={full ? "Keluar layar penuh" : "Layar penuh"}
          onClick={() => expand(!full)}
        >
          {full ? <Minimize /> : <Maximize />}
        </button>
        {!fallback && (
          <>
            <div>
              <button title="Perbesar" onClick={() => send({ value: "in" })}>
                <Plus />
              </button>
              <button title="Perkecil" onClick={() => send({ value: "out" })}>
                <Minus />
              </button>
            </div>
            <button title="Atur ulang kamera" onClick={reset}>
              <RotateCcw />
            </button>
            <button
              className={light ? "selected" : ""}
              title="Mode hemat grafis"
              aria-pressed={light}
              onClick={() => quality(!light)}
            >
              <Layers />
            </button>
          </>
        )}
      </div>
      {!fallback && !selected && (
        <div className="hint">
          <Mouse /> Geser untuk memutar · Gulir untuk zoom
        </div>
      )}
    </section>
  );
}
