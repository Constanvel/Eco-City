import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { Seed } from "./Art";
import type { Spot } from "./catalog";
import type { Advance } from "./orientation";

export type TourProps = { step: number; advance: Advance };
type Props = TourProps & {
  fallback: boolean;
  selected: Spot | null;
  moved: boolean;
  prepare: () => void;
};

function instructions({ step, fallback, moved, selected }: Props) {
  switch (step) {
    case 1:
      return [
        "Selamat datang di kotamu!",
        fallback
          ? "Kota 3D tidak tersedia. Kamu tetap bisa menjelajahi semua tempat lewat daftar lokasi."
          : "Ini kota 3D EcoCity. Lihat penandanya? Masing-masing membuka kegiatan yang bisa kamu coba.",
      ];
    case 2:
      if (fallback)
        return [
          "Temukan tempat di kota",
          "Ketik nama tempat di Cari lokasi atau saring daftar dengan tombol filter.",
        ];
      if (moved)
        return [
          "Nah, kameranya bergerak!",
          "Gunakan tombol panah melingkar untuk kembali ke sudut awal.",
        ];
      return [
        "Coba putar kota",
        matchMedia("(pointer: coarse)").matches
          ? "Geser dengan satu jari. Cubit dengan dua jari atau gunakan + dan − untuk zoom. Panah melingkar mengatur ulang kamera."
          : "Seret untuk memutar. Gulir atau gunakan + dan − untuk zoom. Panah melingkar mengatur ulang kamera.",
      ];
    case 3:
      if (selected)
        return [
          selected.title + " ditemukan!",
          "Buka aktivitas di panel lokasi untuk keluar dari tur, atau lanjutkan panduan bersamaku.",
        ];
      return [
        "Temukan satu tempat",
        fallback
          ? "Pilih Pusat Edukasi atau tempat lain dari daftar."
          : "Pilih penanda yang disorot atau ketik Pusat Edukasi di Cari lokasi. Panel tempat akan terbuka.",
      ];
    case 4:
      return [
        "Ikuti Jalur Belajar",
        "Belajar bertahap dengan profil demo untuk mengumpulkan XP, naik level, dan meraih lencana. Kebun Warga ikut tumbuh secara virtual.",
      ];
    default:
      return [
        "Kamu siap menjelajah!",
        "Coba pelajaran pertama atau berkeliling dulu. Panduan ini bisa diulang lewat ikon tanda tanya.",
      ];
  }
}

export default function CityGuide(props: Props) {
  const { step, advance, prepare } = props;
  const [title, description] = instructions(props);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = heading.current;
    el?.focus({ preventScroll: true });
    el?.closest("aside")?.scrollIntoView({ block: "nearest" });
  }, [step]);
  function go(next: number) {
    prepare();
    advance({ phase: "tour", step: next });
  }
  return (
    <aside className="city-guide" aria-label="Panduan kota">
      <div className="guide-body">
        <Seed
          happy={
            step === 5 ||
            (step === 3 && !!props.selected) ||
            (step === 2 && props.moved)
          }
        />
        <div className="guidance">
          <div className="guide-label">
            Eco Guide{" "}
            <span
              role="progressbar"
              aria-label="Langkah panduan"
              aria-valuemin={1}
              aria-valuemax={5}
              aria-valuenow={step}
            >
              {step} / 5
            </span>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <h2 ref={heading} tabIndex={-1} aria-describedby="guide-copy">
              {title}
            </h2>
            <p id="guide-copy">{description}</p>
          </div>
        </div>
        <div className="guide-actions">
          {step > 1 && (
            <button
              className="round"
              aria-label="Langkah sebelumnya"
              onClick={() => go(step - 1)}
            >
              <ArrowLeft />
            </button>
          )}
          {step < 5 ? (
            <>
              <button className="primary" onClick={() => go(step + 1)}>
                Lanjut <ArrowRight />
              </button>
              <button
                className="skip-tour"
                onClick={() => advance({ phase: "skipped" })}
              >
                Lewati tur
              </button>
            </>
          ) : (
            <>
              <Link
                className="primary"
                to="/learn"
                onClick={(e) => {
                  if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey)
                    advance({ phase: "completed" });
                }}
              >
                <BookOpen />
                Mulai Belajar
              </Link>
              <button
                className="secondary"
                onClick={() => advance({ phase: "completed" })}
              >
                Jelajahi Sendiri
              </button>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
