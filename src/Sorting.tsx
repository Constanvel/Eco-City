import { useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { Item, Park, Seed, Bin, tint } from "./Art";
import { categories } from "./state";
import { MATERIAL_ORDER, MATERIALS } from "./bank/facilities";
import { samples } from "./materials";

const names = [
  "Kulit pisang",
  "Botol plastik",
  "Koran bekas",
  "Baterai bekas",
  "Tisu kotor",
];
const sequence = [0, 2, 4, 1, 3];
export function Reference() {
  return (
    <div className="reference">
      {categories.map((category, i) => (
        <section key={category} style={tint(i)}>
          <Item id={i} />
          <div>
            <h3>{category}</h3>
            <b>{samples[i][0]}</b>
            <p>{samples[i][1]}</p>
            {MATERIAL_ORDER.filter(
              (id) => MATERIALS[id].ecoCategory === category,
            ).map((id) => (
              <Link
                className="material-link"
                key={id}
                to={"/bank?material=" + id}
              >
                Peta · {MATERIALS[id].label} <ArrowRight />
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
export default function Sorting() {
  const [step, advance] = useState(0),
    [guess, answer] = useState<number>(),
    [hover, drag] = useState<number>();
  const item = sequence[step],
    done = step === sequence.length,
    correct = guess === item && !done;
  const [guide, read] = useState(false);
  function next() {
    advance(done ? 0 : step + 1);
    answer(undefined);
    drag(undefined);
  }
  function sort(i: number) {
    if (!correct) answer(i);
    drag(undefined);
  }
  return (
    <>
      <div className="line task-intro">
        <p>Seret benda atau pilih tempat sampah yang sesuai.</p>
        <button
          className="secondary"
          onClick={() => read(!guide)}
          aria-expanded={guide}
        >
          <BookOpen />
          {guide ? "Kembali ke latihan" : "Buka panduan"}
        </button>
      </div>
      {guide ? (
        <>
          <h2>Kenali bahannya</h2>
          <p>
            Perhatikan bahan dan kondisi benda. Cocokkan dengan kategori berikut
            dan periksa ketentuan layanan setempat.
          </p>
          <Reference />
        </>
      ) : (
        <>
          <div className="playfield">
            <div className="scene">
              <Park />
              <div className="progress-pill">
                Terpilah <b>{done ? 5 : step + Number(correct)}/5</b>
                <progress
                  aria-label="Benda terpilah"
                  value={step + Number(correct)}
                  max="5"
                />
              </div>
              {done ? (
                <div className="end">
                  <Seed happy />
                  <h2>Semua benda terpilah!</h2>
                  <button className="primary" onClick={next}>
                    <RotateCcw />
                    Latihan lagi
                  </button>
                </div>
              ) : (
                <div
                  className="object"
                  key={item}
                  draggable={!correct}
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", String(item));
                    e.dataTransfer.effectAllowed = "move";
                  }}
                  onDragEnd={() => drag(undefined)}
                >
                  <Item id={item} />
                  <h2
                    tabIndex={-1}
                    ref={(node) => {
                      if (node && step > 0 && guess === undefined)
                        node.focus({ preventScroll: true });
                    }}
                  >
                    {names[item]}
                  </h2>
                </div>
              )}
            </div>
            {!done && (
              <div className="bins">
                {categories.map((category, i) => (
                  <button
                    key={i}
                    style={tint(i)}
                    className={
                      hover === i
                        ? "over"
                        : guess === i
                          ? correct
                            ? "right"
                            : "retry"
                          : ""
                    }
                    disabled={correct}
                    onDragOver={(e) => {
                      e.preventDefault();
                      drag(i);
                    }}
                    onDragLeave={() => drag(undefined)}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (e.dataTransfer.getData("text/plain") === String(item))
                        sort(i);
                    }}
                    aria-label={category}
                    onClick={() => sort(i)}
                  >
                    <Bin id={i} />
                    {i === 3 ? "B3" : category}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="coach" role="status">
            <Seed happy={correct || done} />
            <div>
              <h3>
                {done
                  ? "Siap menguji pengetahuanmu?"
                  : correct
                    ? "Tepat! " + categories[item]
                    : guess === undefined
                      ? "Ke mana benda ini dibuang?"
                      : "Coba tempat lain"}
              </h3>
              <p>
                {done
                  ? "Lanjutkan ke kuis atau buka panduan kapan saja."
                  : correct
                    ? samples[item][1]
                    : guess === undefined
                      ? "Cermati bentuk dan bahan " +
                        names[item].toLowerCase() +
                        "."
                      : names[item] +
                        " termasuk " +
                        categories[item].toLowerCase() +
                        ". " +
                        samples[item][1]}
              </p>
            </div>
            {correct && (
              <button autoFocus className="primary" onClick={next}>
                <CheckCircle2 />
                {step === 4 ? "Selesai" : "Lanjut"}
                <ArrowRight />
              </button>
            )}
            {done && (
              <Link className="primary" to="/quiz">
                Mulai kuis
                <ArrowRight />
              </Link>
            )}
          </div>
        </>
      )}
    </>
  );
}
