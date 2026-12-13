import { useEffect, useRef, useState } from "react";
import maplibregl, { type StyleSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { X, MapPin } from "lucide-react";
import { match, reduced } from "./catalog";
import { categories } from "./state";

const facilities = [
  {
    name: "Bank Sampah Lestari",
    street: "Jl. Kenari 12, Eco Utara",
    hours: "Senin–Jumat · 08.00–14.00",
    materials: [1, 2],
    description:
      "Pos pemilahan kertas dan kemasan rumah tangga di kawasan permukiman.",
    x: -2,
    y: 2,
  },
  {
    name: "Rumah Daur Hijau",
    street: "Jl. Taman 3, Eco Barat",
    hours: "Sabtu · 09.00–12.00",
    materials: [0, 2],
    description: "Kebun komunitas dengan pengumpulan bahan kompos dan kardus.",
    x: -3,
    y: -2,
  },
  {
    name: "Bank Sampah Pelita",
    street: "Jl. Pelita 4, Eco Timur",
    hours: "Selasa–Kamis · 10.00–15.00",
    materials: [1, 3],
    description:
      "Titik pengumpulan kemasan dan baterai rumah tangga di dekat sekolah.",
    x: 3,
    y: 1,
  },
  {
    name: "Pos Sirkular",
    street: "Jl. Kawan 5, Eco Selatan",
    hours: "Minggu · 08.00–11.00",
    materials: [0, 1, 2],
    description: "Pos warga untuk sisa sayur, plastik terpilah, dan kertas.",
    x: 1,
    y: -2,
  },
];
type Facility = (typeof facilities)[number];
function coord(x: number, y: number): [number, number] {
  return [109.24 + x * 0.001, -7.42 + y * 0.001];
}
function style(): StyleSpecification {
  const features: import("geojson").Feature[] = [];
  function rect(
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
    height = 0,
  ) {
    features.push({
      type: "Feature" as const,
      properties: { color, height },
      geometry: {
        type: "Polygon" as const,
        coordinates: [
          [
            [x, y],
            [x + w, y],
            [x + w, y + h],
            [x, y + h],
            [x, y],
          ].map(([a, b]) => coord(a, b)),
        ],
      },
    });
  }
  for (let i = -10; i <= 10; i++)
    for (let j = -10; j <= 10; j++) {
      const x = i - 0.43,
        y = j - 0.43;
      const park = (i * 3 + j) % 7 === 0;
      rect(x, y, 0.86, 0.86, park ? "#bcdfac" : "#f1ede0");
      if (!park)
        for (let k = 0; k < 4; k++)
          rect(
            x + 0.06 + 0.41 * (k % 2),
            y + (j === 0 ? 0.13 : 0.06) + 0.41 * Math.floor(k / 2),
            0.2 + (Math.abs(i * 5 + j + 3 * k) % 4) * 0.03,
            0.19 + (Math.abs(j * 7 + i + 5 * k) % 4) * 0.03,
            "#d3d1bc",
            4 + Math.abs((i * 3 + j * 5 + k * 2) % 7) ** 2 * 1.25,
          );
    }
  rect(-11, -0.54, 22, 0.19, "#72cadd");
  for (let x = -10; x <= 10; x += 3)
    rect(x + 0.43, -0.61, 0.14, 0.3, "#fffef7");
  return {
    version: 8,
    sources: {
      district: {
        type: "geojson",
        data: { type: "FeatureCollection", features },
      },
    },
    layers: [
      {
        id: "roads",
        type: "background",
        paint: { "background-color": "#fffef7" },
      },
      {
        id: "blocks",
        type: "fill",
        source: "district",
        paint: { "fill-color": ["get", "color"] },
      },
      {
        id: "houses",
        type: "fill-extrusion",
        source: "district",
        filter: [">", "height", 0],
        paint: {
          "fill-extrusion-color": "#e3decc",
          "fill-extrusion-height": ["get", "height"],
        },
      },
    ],
  };
}
export default function MapView() {
  const container = useRef<HTMLDivElement>(null),
    map = useRef<maplibregl.Map | null>(null);
  const [q, query] = useState(""),
    [type, filter] = useState(""),
    [selected, select] = useState<Facility>(),
    [pitch, tilt] = useState(false),
    [error, fail] = useState(false);
  const rows = facilities.filter(
    (f) =>
      match(f.name + " " + f.street, q) &&
      (!type || f.materials.some((i) => categories[i] === type)),
  );
  const duration = reduced() ? 0 : 700;
  function focus(f?: Facility, three = pitch) {
    select(f);
    map.current?.easeTo({
      center: f ? coord(f.x, f.y) : coord(0, 0),
      zoom: f ? 17 : container.current!.clientWidth < 480 ? 14.7 : 15.8,
      pitch: three ? 56 : 0,
      bearing: three ? -20 : 0,
      duration,
    });
  }
  useEffect(() => {
    const div = container.current!;
    let instance: maplibregl.Map;
    try {
      instance = new maplibregl.Map({
        container: div,
        style: style(),
        center: coord(0, 0),
        zoom: div.clientWidth < 480 ? 14.7 : 15.8,
        minZoom: 14,
        maxZoom: 18,
        maxBounds: [coord(-11, -11), coord(11, 11)],
        attributionControl: false,
      });
      map.current = instance;
      instance.addControl(new maplibregl.NavigationControl(), "bottom-right");
      instance.on("error", () => fail(true));
    } catch {
      fail(true);
      return;
    }
    return () => {
      instance.remove();
      map.current = null;
    };
  }, []);
  useEffect(() => {
    if (!map.current) return;
    const markers = rows.map((f) => {
      const el = document.createElement("button");
      el.className = "map-pin" + (selected === f ? " picked" : "");
      el.setAttribute("aria-label", f.name);
      el.textContent = String(facilities.indexOf(f) + 1);
      el.onclick = () => focus(f);
      return new maplibregl.Marker({ element: el })
        .setLngLat(coord(f.x, f.y))
        .addTo(map.current!);
    });
    return () => markers.forEach((m) => m.remove());
  });
  return (
    <div className="stack">
      <p>
        Simulasi · Peta, fasilitas, alamat, kontak, jam, dan koordinat bersifat
        ilustratif.
      </p>
      <div className="map-layout">
        <div className="stack list">
          <input
            placeholder="Nama atau wilayah..."
            aria-label="Nama atau wilayah"
            value={q}
            onChange={(e) => {
              query(e.target.value);
              focus();
            }}
          />
          <select
            aria-label="Material"
            value={type}
            onChange={(e) => {
              filter(e.target.value);
              focus();
            }}
          >
            <option value="">Semua material</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          {rows.map((f) => (
            <button
              className={"answer " + (selected === f ? "selected" : "")}
              key={f.name}
              onClick={() => focus(f)}
            >
              <MapPin />
              {facilities.indexOf(f) + 1}. {f.name}
            </button>
          ))}
          {!rows.length && <p>Fasilitas tidak ditemukan.</p>}
        </div>
        <div className="map-area">
          <div className="map" ref={container} />
          {error ? (
            <p className="map-status">
              Peta tidak tersedia. Pilih lokasi dari daftar.
            </p>
          ) : (
            <button
              className="primary mode"
              onClick={() => {
                tilt(!pitch);
                focus(selected, !pitch);
              }}
            >
              {pitch ? "Lihat 2D" : "Lihat 3D"}
            </button>
          )}
          {selected && (
            <article className="panel stack detail">
              <div className="line">
                <small>Fasilitas demo</small>
                <button
                  className="round"
                  aria-label="Tutup detail"
                  onClick={() => focus()}
                >
                  <X />
                </button>
              </div>
              <h3>{selected.name}</h3>
              <img
                className="cover"
                src={selected.x === -3 ? "./park.webp" : "./houses.webp"}
                alt="Ilustrasi kawasan"
              />
              <p>
                {selected.street}
                <br />
                {selected.hours}
                <br />
                Kontak demo · {selected.x + 10}@eco.invalid
              </p>
              <p>{selected.description}</p>
              <b>{selected.materials.map((i) => categories[i]).join(" · ")}</b>
              <small>
                {coord(selected.x, selected.y)
                  .map((n) => n.toFixed(3))
                  .join(", ")}
              </small>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
