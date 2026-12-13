import type { Feature, Polygon, LineString } from "geojson";
import type {
  LayerSpecification,
  Map as MapLibreMap,
  StyleSpecification,
} from "maplibre-gl";

export const OPENFREEMAP_STYLE_URL =
  "https://tiles.openfreemap.org/styles/liberty";

export type MapMode = "2d" | "3d";
export type MapSourceKind = "openfreemap" | "local-fallback";

export type LoadedMapStyle = {
  style: StyleSpecification;
  source: MapSourceKind;
};

function setLayerPaint(
  layer: LayerSpecification,
  key: string,
  value: unknown,
): void {
  const paint = (layer.paint ?? {}) as Record<string, unknown>;
  paint[key] = value;
  (layer as { paint: Record<string, unknown> }).paint = paint;
}

function setLayerLayout(
  layer: LayerSpecification,
  key: string,
  value: unknown,
): void {
  const layout = (layer.layout ?? {}) as Record<string, unknown>;
  layout[key] = value;
  (layer as { layout: Record<string, unknown> }).layout = layout;
}

/**
 * Applies cohesive EcoCity cartography and crisp 2D/3D building modes
 * on top of OpenFreeMap Liberty without sacrificing street or label legibility.
 */
export function customizeLibertyStyle(
  raw: StyleSpecification,
  mode: MapMode,
): StyleSpecification {
  const cloned = structuredClone(raw);

  cloned.layers = cloned.layers.map((layer) => {
    switch (layer.id) {
      case "background":
        setLayerPaint(layer, "background-color", "#f4f6f1");
        break;
      case "park":
        setLayerPaint(layer, "fill-color", "#cde6c3");
        setLayerPaint(layer, "fill-opacity", 0.78);
        setLayerPaint(layer, "fill-outline-color", "#9ecb95");
        break;
      case "landcover_grass":
        setLayerPaint(layer, "fill-color", "#d9ebd1");
        break;
      case "landcover_wood":
        setLayerPaint(layer, "fill-color", "#c0dfb5");
        break;
      case "water":
        setLayerPaint(layer, "fill-color", "#9ed0e4");
        break;
      case "waterway_river":
      case "waterway_other":
        setLayerPaint(layer, "line-color", "#8cc5dc");
        break;
      case "building": {
        // Liberty hides 2D buildings past zoom 14; keep crisp footprints in 2D mode
        const next = { ...layer };
        delete (next as { maxzoom?: number }).maxzoom;
        next.minzoom = 13;
        setLayerPaint(next, "fill-color", "#e4e6dd");
        setLayerPaint(next, "fill-outline-color", "#cdd3c6");
        setLayerLayout(
          next,
          "visibility",
          mode === "2d" ? "visible" : "none",
        );
        return next;
      }
      case "building-3d": {
        const next = { ...layer };
        next.minzoom = 13.5;
        setLayerLayout(
          next,
          "visibility",
          mode === "3d" ? "visible" : "none",
        );
        setLayerPaint(next, "fill-extrusion-vertical-gradient", true);
        setLayerPaint(next, "fill-extrusion-opacity", 0.92);
        setLayerPaint(next, "fill-extrusion-base", [
          "coalesce",
          ["get", "render_min_height"],
          0,
        ]);
        // Use OSM height when tagged, with an illustrative 9.5m baseline for unmeasured footprints
        setLayerPaint(next, "fill-extrusion-height", [
          "interpolate",
          ["linear"],
          ["zoom"],
          13.5,
          0,
          14.2,
          ["max", ["coalesce", ["get", "render_height"], 9.5], 8],
        ]);
        setLayerPaint(next, "fill-extrusion-color", [
          "interpolate",
          ["linear"],
          ["max", ["coalesce", ["get", "render_height"], 9.5], 8],
          8,
          "#d8e0d6",
          18,
          "#c2d4c7",
          36,
          "#a8c4b4",
        ]);
        return next;
      }
      default:
        break;
    }
    return layer;
  });

  return cloned;
}

/**
 * Toggles 2D footprint vs 3D extruded buildings cleanly on a live MapLibre instance.
 */
export function applyMapModeLayers(map: MapLibreMap, mode: MapMode): void {
  if (map.getLayer("building")) {
    map.setLayoutProperty(
      "building",
      "visibility",
      mode === "2d" ? "visible" : "none",
    );
  }
  if (map.getLayer("building-3d")) {
    map.setLayoutProperty(
      "building-3d",
      "visibility",
      mode === "3d" ? "visible" : "none",
    );
  }
}

/**
 * Generates an organic, Purwokerto-referenced local GeoJSON basemap as an offline/error fallback.
 */
export function createPurwokertoFallbackStyle(
  mode: MapMode,
): StyleSpecification {
  const parks: Feature<Polygon>[] = [
    {
      type: "Feature",
      properties: { name: "Alun-Alun Purwokerto" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [109.2292, -7.4237],
            [109.2314, -7.4237],
            [109.2314, -7.4257],
            [109.2292, -7.4257],
            [109.2292, -7.4237],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Taman Mas Kemambang" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [109.2206, -7.4176],
            [109.2244, -7.4173],
            [109.2248, -7.4207],
            [109.2209, -7.4209],
            [109.2206, -7.4176],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Kompleks GOR Satria" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [109.2485, -7.4192],
            [109.2535, -7.4195],
            [109.2532, -7.4234],
            [109.2481, -7.4231],
            [109.2485, -7.4192],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Taman Andhang Pangrenan" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [109.2389, -7.4357],
            [109.2432, -7.4355],
            [109.2436, -7.4388],
            [109.2392, -7.4389],
            [109.2389, -7.4357],
          ],
        ],
      },
    },
  ];

  const waterways: Feature<LineString>[] = [
    {
      type: "Feature",
      properties: { name: "Kali Kranji" },
      geometry: {
        type: "LineString",
        coordinates: [
          [109.2328, -7.398],
          [109.2345, -7.407],
          [109.2358, -7.416],
          [109.2371, -7.425],
          [109.2395, -7.435],
          [109.2422, -7.446],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Kali Pelus" },
      geometry: {
        type: "LineString",
        coordinates: [
          [109.254, -7.399],
          [109.2555, -7.412],
          [109.2542, -7.426],
          [109.2518, -7.442],
        ],
      },
    },
  ];

  const roads: Feature<LineString>[] = [
    {
      type: "Feature",
      properties: { name: "Jl. Jend. Sudirman", kind: "primary" },
      geometry: {
        type: "LineString",
        coordinates: [
          [109.214, -7.4242],
          [109.228, -7.4246],
          [109.239, -7.4249],
          [109.256, -7.4244],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Jl. Prof. Dr. HR Boenyamin", kind: "primary" },
      geometry: {
        type: "LineString",
        coordinates: [
          [109.2405, -7.399],
          [109.2414, -7.409],
          [109.243, -7.418],
          [109.2442, -7.4248],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Jl. Gerilya", kind: "primary" },
      geometry: {
        type: "LineString",
        coordinates: [
          [109.215, -7.4368],
          [109.231, -7.4365],
          [109.245, -7.4375],
          [109.258, -7.4369],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Jl. Gatot Subroto", kind: "secondary" },
      geometry: {
        type: "LineString",
        coordinates: [
          [109.222, -7.4178],
          [109.234, -7.4169],
          [109.247, -7.4172],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Jl. Dr. Angka", kind: "secondary" },
      geometry: {
        type: "LineString",
        coordinates: [
          [109.2475, -7.409],
          [109.2484, -7.421],
          [109.2472, -7.435],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Jl. Karangkobar", kind: "secondary" },
      geometry: {
        type: "LineString",
        coordinates: [
          [109.2215, -7.406],
          [109.2228, -7.419],
          [109.2242, -7.433],
        ],
      },
    },
  ];

  // Corridor-aligned urban footprints for fallback 2D & 3D extrusion
  const anchors: [number, number, number][] = [
    [109.227, -7.423, 14],
    [109.233, -7.4232, 16],
    [109.236, -7.4262, 11],
    [109.242, -7.4235, 13],
    [109.245, -7.426, 15],
    [109.2405, -7.4112, 12],
    [109.2435, -7.4128, 10],
    [109.224, -7.4185, 9],
    [109.2342, -7.4152, 12],
    [109.2385, -7.4295, 10],
    [109.2498, -7.4205, 14],
    [109.2504, -7.408, 11],
    [109.2392, -7.4348, 12],
    [109.2288, -7.4342, 9],
    [109.231, -7.419, 13],
  ];

  const buildings: Feature<Polygon>[] = anchors.flatMap(
    ([lng, lat, height], idx) => {
      const w = 0.00055 + (idx % 3) * 0.00018;
      const h = 0.00042 + ((idx + 1) % 3) * 0.00014;
      const offset = 0.00075;
      return [0, 1].map((sub) => {
        const cx = lng + (sub === 0 ? -offset : offset * 0.7);
        const cy = lat + (sub === 0 ? 0.0003 : -0.00035);
        return {
          type: "Feature" as const,
          properties: { height: height + sub * 3 },
          geometry: {
            type: "Polygon" as const,
            coordinates: [
              [
                [cx, cy],
                [cx + w, cy],
                [cx + w, cy + h],
                [cx, cy + h],
                [cx, cy],
              ],
            ],
          },
        };
      });
    },
  );

  return {
    version: 8,
    sources: {
      parks: {
        type: "geojson",
        data: { type: "FeatureCollection", features: parks },
      },
      waterways: {
        type: "geojson",
        data: { type: "FeatureCollection", features: waterways },
      },
      roads: {
        type: "geojson",
        data: { type: "FeatureCollection", features: roads },
      },
      buildings: {
        type: "geojson",
        data: { type: "FeatureCollection", features: buildings },
      },
    },
    layers: [
      {
        id: "background",
        type: "background",
        paint: { "background-color": "#f3f5ef" },
      },
      {
        id: "park",
        type: "fill",
        source: "parks",
        paint: {
          "fill-color": "#cde6c3",
          "fill-outline-color": "#9ecb95",
        },
      },
      {
        id: "waterway_river",
        type: "line",
        source: "waterways",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": "#95cde2",
          "line-width": 7,
        },
      },
      {
        id: "road_casing",
        type: "line",
        source: "roads",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": "#d9dfd4",
          "line-width": [
            "match",
            ["get", "kind"],
            "primary",
            11,
            8,
          ],
        },
      },
      {
        id: "road_fill",
        type: "line",
        source: "roads",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": "#ffffff",
          "line-width": [
            "match",
            ["get", "kind"],
            "primary",
            8,
            5.5,
          ],
        },
      },
      {
        id: "building",
        type: "fill",
        source: "buildings",
        layout: { visibility: mode === "2d" ? "visible" : "none" },
        paint: {
          "fill-color": "#e2e5db",
          "fill-outline-color": "#cbd1c3",
        },
      },
      {
        id: "building-3d",
        type: "fill-extrusion",
        source: "buildings",
        layout: { visibility: mode === "3d" ? "visible" : "none" },
        paint: {
          "fill-extrusion-color": "#d9dfd6",
          "fill-extrusion-height": ["get", "height"],
          "fill-extrusion-opacity": 0.88,
        },
      },
    ],
  };
}

export async function loadEcoCityMapStyle(
  mode: MapMode,
  signal?: AbortSignal,
): Promise<LoadedMapStyle> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  const onParentAbort = () => controller.abort();
  signal?.addEventListener("abort", onParentAbort, { once: true });

  try {
    const response = await fetch(OPENFREEMAP_STYLE_URL, {
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const raw = (await response.json()) as StyleSpecification;
    return {
      style: customizeLibertyStyle(raw, mode),
      source: "openfreemap",
    };
  } catch {
    return {
      style: createPurwokertoFallbackStyle(mode),
      source: "local-fallback",
    };
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", onParentAbort);
  }
}
