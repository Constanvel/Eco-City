import { useRef, useLayoutEffect, lazy, Suspense, useState } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Link, useLocation, useNavigate } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  Search,
  X,
  UserRound,
  Compass,
  BookOpen,
  Users,
  MapPin,
  Leaf,
  CircleHelp,
} from "lucide-react";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import { pages, routes, publicPages, match, type Page } from "./catalog";
import { useDemo } from "./state";
import Explorer from "./Explorer";
import Education, { Articles } from "./Education";
import "./style.css";
import "./pages.css";
import "./play.css";
import "./experience.css";
import "./hybrid.css";
import "./introduction.css";
import "./city-guide.css";
import Introduction from "./Introduction";
import { useOrientation, type Advance } from "./orientation";

const Activity = lazy(() => import("./Activity"));
const MapView = lazy(() => import("./MapView"));
const Login = lazy(() => import("./Login"));

function Brand() {
  return (
    <Link className="brand" to="/">
      <span>
        <Leaf size={31} strokeWidth={2.6} />
      </span>
      EcoCity
    </Link>
  );
}
function Directory({ all = false }: { all?: boolean }) {
  const [open, set] = useState(false),
    [q, query] = useState("");
  const results = routes.filter((k) =>
    match(pages[k][0] + " " + k + (k === "learn" ? " jalur belajar" : ""), q),
  );
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(v) => {
        set(v);
        query("");
      }}
    >
      <Dialog.Trigger
        aria-label={all ? "Semua fitur" : "Cari fitur"}
        className={all ? "more" : "round"}
      >
        {all ? (
          <>
            Semua fitur <ArrowUpRight size={17} />
          </>
        ) : (
          <Search />
        )}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content className="sheet" aria-describedby={undefined}>
          <div className="line">
            <Dialog.Title>Semua fitur</Dialog.Title>
            <Dialog.Close className="round" aria-label="Tutup">
              <X />
            </Dialog.Close>
          </div>
          <input
            placeholder="Cari fitur..."
            aria-label="Cari fitur"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
          <div className="directory">
            {results.map((k) => {
              const [label, Icon] = pages[k];
              return (
                <Link key={k} to={"/" + k} onClick={() => set(false)}>
                  <Icon />
                  {label}
                </Link>
              );
            })}
          </div>
          {!results.length && <p>Fitur tidak ditemukan.</p>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
function GuideHelp({ advance }: { advance: Advance }) {
  const leaving = useRef(false);
  const replay = (phase: "intro" | "tour") => {
    leaving.current = true;
    advance({ phase, step: 1 });
  };
  return (
    <Dialog.Root>
      <Dialog.Trigger
        className="round guide-help"
        aria-label="Panduan EcoCity"
        title="Panduan EcoCity"
      >
        <CircleHelp />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content
          className="sheet guide-sheet"
          onCloseAutoFocus={(event) => {
            if (leaving.current) event.preventDefault();
            leaving.current = false;
          }}
        >
          <div className="line">
            <Dialog.Title>Panduan EcoCity</Dialog.Title>
            <Dialog.Close aria-label="Tutup" className="round">
              <X />
            </Dialog.Close>
          </div>
          <Dialog.Description>
            Pilih penanda kota atau cari nama tempat untuk membuka aktivitas.
            Jalur Belajar bisa kamu coba sebagai tamu.
          </Dialog.Description>
          <p>Mengulang panduan tidak mengubah profil atau XP.</p>
          <Dialog.Close className="primary" onClick={() => replay("tour")}>
            Ulangi panduan kota <Compass />
          </Dialog.Close>
          <Dialog.Close className="secondary" onClick={() => replay("intro")}>
            Ulangi perkenalan
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Home({ step, advance }: { step: number; advance: Advance }) {
  return (
    <>
      <Explorer step={step} advance={advance} />
      <div className="wrap home">
        <div className="line">
          <h2>Akses Cepat</h2>
          <Directory all />
        </div>
        <div className="quick">
          {routes.slice(1, 9).map((k) => {
            const [label, Icon] = pages[k];
            return (
              <Link key={k} to={"/" + k}>
                <span>
                  <Icon />
                </span>
                {label}
              </Link>
            );
          })}
        </div>
        <div className="promos">
          <Link to="/sorting">
            <small>Belajar memilah</small>
            <h2>Ke mana bungkus makan siangmu?</h2>
            <span>
              Buka panduan <ArrowRight />
            </span>
          </Link>
          <Link to="/challenge">
            <small>Eco Challenge</small>
            <h2>Satu hari membawa botol sendiri</h2>
            <span>
              Ambil tantangan <ArrowRight />
            </span>
          </Link>
        </div>
        <div className="line">
          <h2>Artikel & Eco Tips</h2>
          <Link className="more" to="/articles">
            Lihat semua <ArrowUpRight />
          </Link>
        </div>
        <Articles preview />
      </div>
    </>
  );
}
function App() {
  const location = useLocation();
  const path = location.pathname.slice(1);
  const page = routes.find((k) => k === path) ?? "home";
  const { journey, advance } = useOrientation(
    (path === "" || path === "home") && !location.search,
  );
  const user = useDemo((s) => s.active),
    navigate = useNavigate();
  const restricted =
    !user &&
    (!publicPages.includes(page) ||
      (page === "learn" && location.search === "?session=demo"));
  const nav = [
    ["home", "Jelajahi", Compass],
    ["learn", "Belajar", BookOpen],
    ["bank", "Bank Sampah", MapPin],
    ["community", "Komunitas", Users],
  ] as const;
  useLayoutEffect(() => {
    document.title = pages[page][0] + " — EcoCity";
    window.scrollTo(0, 0);
    document.querySelector(".viewport")?.scrollTo(0, 0);
  }, [page, restricted, location.search]);
  const active = (key: Page) =>
    page === key ||
    (key === "learn" &&
      ["ideas", "sorting", "impact", "articles", "categories"].includes(page));
  if (journey.phase === "intro")
    return <Introduction step={journey.step} advance={advance} />;
  const profile = user ? "profile" : "dashboard";
  return (
    <>
      <div className="viewport">
        <header>
          <div className="wrap">
            <Brand />
            <nav>
              {nav.map(([k, label, Icon]) => (
                <Link
                  className={active(k) ? "active" : ""}
                  key={k}
                  to={"/" + k}
                >
                  <Icon />
                  {label}
                </Link>
              ))}
            </nav>
            <div className="actions">
              {(path === "" || path === "home") && !location.search && (
                <GuideHelp advance={advance} />
              )}
              <Directory />
              <Link className="primary" to={"/" + profile}>
                <UserRound />
                {user ? "Profil" : "Masuk"}
              </Link>
            </div>
          </div>
        </header>
        <main>
          {page === "home" ? (
            <Home
              step={journey.phase === "tour" ? journey.step : 0}
              advance={advance}
            />
          ) : !restricted && page === "bank" ? (
            <div className="bank-page view-bank" key={page}>
              <Suspense
                fallback={
                  <p className="bank-loading">Memuat penjelajah peta…</p>
                }
              >
                <MapView />
              </Suspense>
            </div>
          ) : (
            <div
              className={"wrap inner view-" + (restricted ? "auth" : page)}
              key={page}
            >
              <div className="line">
                <button
                  className="more"
                  onClick={() =>
                    history.state?.idx ? navigate(-1) : navigate("/")
                  }
                >
                  <ChevronLeft /> Kembali
                </button>
                <Directory all />
              </div>
              <h1 tabIndex={-1}>
                {restricted
                  ? "Masuk ke EcoCity"
                  : page === "learn"
                    ? "Jalur Belajar"
                    : pages[page][0]}
              </h1>
              <Suspense fallback={<p>Membuka halaman…</p>}>
                {restricted ? (
                  <Login />
                ) : publicPages.includes(page) || page === "saved" ? (
                  <Education page={page} />
                ) : (
                  <Activity page={page} />
                )}
              </Suspense>
            </div>
          )}
        </main>
        <footer>
          <div className="wrap line">
            <Brand />
            <span>SDG 11 · Sustainable Cities and Communities</span>
            <Link to="/about">Tentang EcoCity</Link>
          </div>
          <p className="wrap developer-credits">
            <strong lang="en">Created by</strong>
            Constantine Rainer · Nilna · Akselle
          </p>
        </footer>
      </div>
      <nav className="dock">
        {[
          ...nav.slice(0, 2),
          ["bank", "Peta", MapPin] as const,
          nav[3],
          [profile as Page, user ? "Profil" : "Masuk", UserRound] as const,
        ].map(([k, label, Icon]) => (
          <Link className={active(k) ? "active" : ""} key={k} to={"/" + k}>
            <Icon />
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
