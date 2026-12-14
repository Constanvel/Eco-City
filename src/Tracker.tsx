import { Item, Seed, tint } from "./Art";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Camera, Trash2, Pencil } from "lucide-react";
import { categories, update, sum, type RecordItem } from "./state";
import { match } from "./catalog";

export function Photo({
  value,
  change,
}: {
  value: string;
  change: (url: string) => void;
}) {
  const [pending, busy] = useState(false);
  return (
    <div>
      <label className="upload">
        <Camera /> Foto lokal (opsional)
        <input
          type="file"
          accept="image/*"
          disabled={pending}
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            e.target.value = "";
            busy(true);
            try {
              const img = await createImageBitmap(file);
              const canvas = document.createElement("canvas"),
                scale = Math.min(640 / Math.max(img.width, img.height), 1);
              canvas.width = img.width * scale;
              canvas.height = img.height * scale;
              canvas
                .getContext("2d")!
                .drawImage(img, 0, 0, canvas.width, canvas.height);
              img.close();
              change(canvas.toDataURL("image/jpeg", 0.72));
            } catch {
              alert("Gambar tidak dapat dibaca. Pilih foto lain.");
            } finally {
              busy(false);
            }
          }}
        />
      </label>
      {pending && <p>Memproses foto…</p>}
      {value && (
        <>
          <img className="cover" alt="Pratinjau" src={value} />
          <button type="button" onClick={() => change("")}>
            Hapus foto
          </button>
        </>
      )}
    </div>
  );
}
export function Tracker({ records }: { records: RecordItem[] }) {
  const [draft, edit] = useState<RecordItem>(),
    [q, search] = useState(""),
    [category, filter] = useState("");
  const rows = records.filter(
    (r) =>
      (!category || category === r.category) && match(r.name + " " + r.note, q),
  );
  const today = new Date().toLocaleDateString("sv-SE");
  return (
    <div className="grid reading">
      <section className="stack">
        <div className="line tally">
          <Item id={category ? categories.indexOf(category) : 10} />
          <h2>{sum(rows)} kg</h2>
          <span>{rows.length} catatan</span>
        </div>
        {records.length > 0 && (
          <Link className="more" to="/calculator?records=all">
            Lihat komposisi semua catatan →
          </Link>
        )}
        <input
          aria-label="Cari catatan"
          placeholder="Cari catatan..."
          value={q}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label="Filter kategori"
          value={category}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">Semua kategori</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        {!rows.length && (
          <div className="empty">
            <Seed />
            <h3>
              {records.length
                ? "Tidak ada yang cocok"
                : "Catat sampah pertamamu"}
            </h3>
            <p>
              {records.length
                ? "Coba ubah kata kunci atau kategori."
                : "Isi nama benda dan beratnya untuk melihat total di sini."}
            </p>
            <button
              className="secondary"
              onClick={() =>
                document
                  .querySelector<HTMLInputElement>("input[name=name]")
                  ?.focus()
              }
            >
              Tambah catatan
            </button>
          </div>
        )}
        {rows.map((r) => (
          <div
            className="panel stack record"
            key={r.id}
            style={tint(categories.indexOf(r.category))}
          >
            <div className="line">
              <h3>
                {r.name} · {r.weight} kg
              </h3>
              <div className="actions">
                <button
                  className="round"
                  title="Ubah"
                  onClick={() => {
                    edit(r);
                    document
                      .querySelector("form")
                      ?.scrollIntoView({ block: "center" });
                  }}
                >
                  <Pencil />
                </button>
                <button
                  className="round"
                  title="Hapus"
                  onClick={() => {
                    if (
                      confirm("Hapus catatan ini?") &&
                      update({
                        records: records.filter((item) => item.id !== r.id),
                      }) &&
                      draft?.id === r.id
                    )
                      edit(undefined);
                  }}
                >
                  <Trash2 />
                </button>
              </div>
            </div>
            <small>
              {r.date} · {r.category}
            </small>
            <p>{r.note}</p>
            {r.photo && <img className="cover" src={r.photo} alt={r.name} />}
          </div>
        ))}
      </section>
      <form
        className="panel stack"
        key={draft?.id || "new"}
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget,
            fields = new FormData(form),
            name = String(fields.get("name")).trim();
          if (!name) return alert("Isi nama sampah.");
          const item = {
            name,
            id: draft?.id || crypto.randomUUID(),
            category: String(fields.get("category")),
            date: String(fields.get("date")),
            note: String(fields.get("note")),
            weight: Number(fields.get("weight")),
            photo: draft?.photo ?? "",
          };
          if (
            update({
              records: draft?.id
                ? records.map((r) => (r.id === item.id ? item : r))
                : [item, ...records],
            })
          ) {
            form.reset();
            edit(undefined);
            search("");
            filter("");
          }
        }}
      >
        <h3>{draft?.id ? "Ubah catatan" : "Tambah catatan"}</h3>
        <label>
          Nama sampah
          <input
            name="name"
            required
            maxLength={80}
            defaultValue={draft?.name}
          />
        </label>
        <label>
          Kategori
          <select name="category" defaultValue={draft?.category}>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Berat (kg)
          <input
            name="weight"
            type="number"
            min=".001"
            max="100000"
            step=".001"
            required
            defaultValue={draft?.weight}
          />
        </label>
        <label>
          Tanggal
          <input
            type="date"
            name="date"
            required
            max={today}
            defaultValue={draft?.date ?? today}
          />
        </label>
        <label>
          Catatan
          <textarea name="note" maxLength={400} defaultValue={draft?.note} />
        </label>
        <Photo
          value={draft?.photo ?? ""}
          change={(photo) =>
            edit({
              id: "",
              name: "",
              category: categories[0],
              date: today,
              weight: 0,
              note: "",
              ...draft,
              photo,
            })
          }
        />
        <button className="primary">Simpan catatan</button>
        {draft?.id && (
          <button type="button" onClick={() => edit(undefined)}>
            Batal
          </button>
        )}
      </form>
    </div>
  );
}
