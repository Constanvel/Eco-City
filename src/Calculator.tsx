import { useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { Item, Seed, palette, tint } from "./Art";
import { Link, useSearchParams } from "react-router-dom";
import { categories, sum, useDemo } from "./state";
import { samples } from "./materials";

export default function Calculator() {
  const records = useDemo((s) => s.profiles[s.active].records);
  const [params] = useSearchParams();
  const fromTracker = params.get("records") === "all";
  const [weights, set] = useState(() =>
    categories.map((c) =>
      fromTracker ? String(sum(records.filter((r) => r.category === c))) : "",
    ),
  );
  const grams = weights.map((w) => Math.round(Number(w || 0) * 1000));
  const total = sum(grams.map((g) => ({ weight: g / 1000 })));
  const parts = grams.map((g) => (total ? g / (total * 10) : 0));
  const largest = grams.indexOf(Math.max(...grams));
  function change(i: number, v: string) {
    if (!/^\d{0,10}([.,]\d{0,3})?$/.test(v)) return;
    const value = v.replace(",", ".");
    if (Number(value) > Math.max(100000, Number(weights[i]))) return;
    set((values) =>
      values.map((w, index) =>
        i === index ? (value === "." ? "0." : value) : w,
      ),
    );
  }
  return (
    <div className="calculator">
      <div className="weigh">
        <div className="line">
          <h2>Berat per kategori</h2>
          <button
            className="more"
            disabled={!total && weights.every((v) => !v)}
            onClick={() => set(categories.map(() => ""))}
          >
            <RotateCcw />
            Kosongkan
          </button>
        </div>
        <p>Ketik berat atau gunakan tombol untuk mengubah 0,1 kg.</p>
        {fromTracker && (
          <Link className="more" to="/tracker">
            Salinan semua catatan · Perubahan hanya di kalkulator →
          </Link>
        )}
        {categories.map((c, i) => (
          <div className="weight" key={c} style={tint(i)}>
            <div className="swatch">
              <Item id={i} />
            </div>
            <label htmlFor={"kg" + i}>{c}</label>
            <div className="counter">
              <button
                aria-label={"Kurangi " + c}
                disabled={!grams[i]}
                onClick={() =>
                  change(i, String(Math.max(0, grams[i] - 100) / 1000))
                }
              >
                <Minus />
              </button>
              <input
                id={"kg" + i}
                aria-label={c + " (kg)"}
                inputMode="decimal"
                placeholder="0"
                value={weights[i]}
                onChange={(e) => change(i, e.target.value)}
              />
              <span>kg</span>
              <button
                aria-label={"Tambah " + c}
                disabled={grams[i] >= 100000000}
                onClick={() =>
                  change(i, String(Math.min(100000000, grams[i] + 100) / 1000))
                }
              >
                <Plus />
              </button>
            </div>
          </div>
        ))}
      </div>
      <section className="composition">
        <h2>Komposisi sampah</h2>
        <div className="donut">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="50" stroke="#ddeae5" />
            {parts.map((part, i) => (
              <circle
                key={i}
                cx="60"
                cy="60"
                r="50"
                pathLength="100"
                stroke={palette[i]}
                strokeDasharray={part + " 100"}
                strokeDashoffset={-parts.slice(0, i).reduce((a, b) => a + b, 0)}
              />
            ))}
          </svg>
          <output aria-live="polite" key={total}>
            Total <b>{total} kg</b>
          </output>
        </div>
        {total > 0 ? (
          <div className="legend">
            {categories.map((c, i) => (
              <div key={c} style={tint(i)}>
                {c}
                <b>{Number(parts[i].toFixed(1))}%</b>
              </div>
            ))}
          </div>
        ) : (
          <div className="coach">
            <Seed />
            <p>
              Masukkan berat pertama untuk melihat persentase tiap kategori.
            </p>
          </div>
        )}
      </section>
      {total > 0 && (
        <div className="coach">
          <Seed happy />
          <div>
            <h3>
              {categories[largest]} · {grams[largest] / 1000} kg
            </h3>
            <p>{samples[largest][1]}</p>
          </div>
        </div>
      )}
    </div>
  );
}
