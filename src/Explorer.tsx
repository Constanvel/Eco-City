import {
  Component,
  type ReactNode,
  useCallback,
  lazy,
  Suspense,
  useEffect,
  useState,
} from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Maximize,
  Minimize,
  SlidersHorizontal,
  Pause,
  Play,
  Plus,
  Minus,
  RotateCcw,
  Search,
  X,
  Mouse,
  MapPin,
  Layers,
  Sprout,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import { spots, pages, match, type Spot } from "./catalog";
import { stage, total, useDemo } from "./state";
import { course, growth as gardens, level } from "./course";
import CityGuide, { type TourProps } from "./CityGuide";
import { Seed } from "./Art";
class Boundary extends Component<{ children: ReactNode; fail: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.fail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
const City = lazy(() => import("./City"));
export type CameraAction = "reset" | "in" | "out" | Spot;
export interface SceneProps {
  action: { value: CameraAction };
  selected: Spot | null;
  choose: (spot: Spot) => void;
  visible: Spot[];
  fail: () => void;
  light: boolean;
  paused: boolean;
  growth: number;
  spotlight: boolean;
  onMove?: () => void;
}
export default function Explorer({ step, advance }: TourProps) {
  const [moved, setMoved] = useState(false);
  const report = useCallback(() => setMoved(true), []);
  function prepare() {
    setMoved(false);
    if (selected || menu || q || filter !== "Semua") reset();
  }
  const [params] = useSearchParams();
  const focus = spots.find((s) => s.key === params.get("spot")) ?? null;
  const data = useDemo((s) => s.profiles[s.active]);
  const growth = stage(data),
    garden = gardens[growth],
    xp = data ? total(data) : 0;
  const count = data?.lessons.length ?? 0;
  const [q, query] = useState(""),
    [filter, category] = useState("Semua"),
    [menu, show] = useState(false);
  const [full, expand] = useState(false),
    [selected, select] = useState<Spot | null>(focus);
  const [action, send] = useState<{ value: CameraAction }>({
    value: focus ?? "reset",
  });
  const [fallback, fail] = useState(false),
    [light, quality] = useState(false);
  const [paused, pause] = useState(false);
  const [still, reduce] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => reduce(preference.matches);
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  const unavailable = useCallback(() => {
    expand(false);
    fail(true);
  }, []);
  const visible = spots.filter(
    (s) =>
      (filter === "Semua" || filter === s.type) &&
      match(
        s.title + " " + (s.key === "garden" ? garden.title : pages[s.key][0]),
        q,
      ),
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
      if (
        e.key === "Escape" &&
        !e.defaultPrevented &&
        !document.querySelector('[role="dialog"]')
      ) {
        if (menu) show(false);
        else if (selected) reset();
        else if (full) expand(false);
        else if (step) advance({ phase: "skipped" });
      }
    };
    window.addEventListener("keydown", close);
    document.body.classList.toggle("immersive", full);
    return () => {
      window.removeEventListener("keydown", close);
      document.body.classList.remove("immersive");
    };
  }, [menu, full, selected, step, advance]);
  const scene = (
    <section
      data-tour={(!full && step) || undefined}
      className={
        "explorer" + (full ? " full" : "") + (fallback ? " fallback" : "")
      }
      aria-label="Kota interaktif"
    >
      <div
        className="world"
        data-stage={growth}
        onPointerDown={() => show(false)}
      >
        {!fallback && (
          <Boundary fail={unavailable}>
            <Suspense
              fallback={
                <div className="loading" role="status">
                  Menyiapkan kota…
                </div>
              }
            >
              <City
                {...{ action, selected, choose, visible, light, growth }}
                paused={paused || still}
                spotlight={step === 3 && !menu && !selected && !full}
                onMove={step === 2 && !moved ? report : undefined}
                fail={unavailable}
              />
            </Suspense>
          </Boundary>
        )}
      </div>
      {!menu && !selected && !full && !fallback && (
        <button className="garden-pill" onClick={() => choose(spots[6])}>
          <Sprout /> <span>{garden.title}</span>
          <b>{growth}/4</b>
          <ChevronRight />
        </button>
      )}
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
          {!fallback && !still && (
            <button
              title={paused ? "Lanjutkan animasi kota" : "Jeda animasi kota"}
              aria-pressed={paused}
              onClick={() => pause(!paused)}
            >
              {paused ? <Play /> : <Pause />}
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
          {selected.key === "garden" ? (
            <>
              <small>
                Tahap {growth}/4 · {garden.title}
              </small>
              <p>Perkembangan kota simulasi. {garden.next}</p>
              <Link
                className="primary"
                to={
                  growth === 1 || (count === course.length && growth === 3)
                    ? "/challenge"
                    : growth === 4
                      ? "/dashboard"
                      : "/learn"
                }
              >
                {growth === 1 || (count === course.length && growth === 3)
                  ? "Ambil misi"
                  : growth === 4
                    ? "Dashboard"
                    : "Buka jalur belajar"}{" "}
                <ArrowRight />
              </Link>
            </>
          ) : (
            <>
              <p>
                {selected.key === "learn"
                  ? (course[count]
                      ? "Berikutnya · " + course[count].title + " — "
                      : "") +
                    count +
                    " dari " +
                    course.length +
                    " pelajaran selesai."
                  : selected.text}
              </p>
              <Link className="primary" to={"/" + selected.key}>
                {selected.key === "learn"
                  ? "Jalur belajar"
                  : pages[selected.key][0]}{" "}
                <ArrowRight />
              </Link>
            </>
          )}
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
              <button
                title="Perbesar"
                onClick={() => {
                  send({ value: "in" });
                  if (step === 2) report();
                }}
              >
                <Plus />
              </button>
              <button
                title="Perkecil"
                onClick={() => {
                  send({ value: "out" });
                  if (step === 2) report();
                }}
              >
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
      {!fallback && !selected && !menu && !full && (
        <Link to="/learn" className="city-pass">
          <Seed happy={!!count} />
          <div>
            <small>
              <BookOpen /> Jalur belajar{" "}
              {data && " · Lv. " + level(xp) + " · " + xp + " XP"}
            </small>
            <strong>
              {count === course.length
                ? "Ulangi"
                : count
                  ? "Lanjutkan"
                  : "Mulai"}{" "}
              petualangan
            </strong>
          </div>
          <span>
            <ArrowRight />
          </span>
        </Link>
      )}
      {!fallback && !selected && !step && (
        <div className="hint">
          <Mouse /> Geser untuk memutar · Gulir untuk zoom
        </div>
      )}
    </section>
  );
  return (
    <>
      {scene}
      {step > 0 && !full && (
        <CityGuide {...{ step, advance, prepare, selected, moved, fallback }} />
      )}
    </>
  );
}
