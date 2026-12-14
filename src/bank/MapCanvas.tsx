import { useEffect, useMemo, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Compass, Layers, LocateFixed, Minus, Plus } from "lucide-react";
import { reduced } from "../catalog";
import {
  FACILITY_CATEGORIES,
  getFacilitiesBounds,
  PURWOKERTO_CENTER,
  type FacilityCategoryId,
  type WasteFacility,
} from "./facilities";
import {
  applyMapModeLayers,
  createPurwokertoFallbackStyle,
  loadEcoCityMapStyle,
  type MapMode,
  type MapSourceKind,
} from "./mapStyle";

type Props = {
  facilities: WasteFacility[];
  allCount: number;
  selected: WasteFacility | null;
  hoveredId: string | null;
  mode: MapMode;
  onSelect: (facility: WasteFacility | null) => void;
  onHover: (id: string | null) => void;
  onModeChange: (mode: MapMode) => void;
  fitTrigger: number;
  isMobile: boolean;
  detailOpen: boolean;
};

const CATEGORY_ICON_SVG: Record<FacilityCategoryId, string> = {
  "bank-sampah":
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>',
  "rumah-kompos":
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
  "pos-pilah":
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/></svg>',
  "drop-point-b3":
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>',
};

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function makeSelectedGeoJSON(facility: WasteFacility | null) {
  return {
    type: "FeatureCollection" as const,
    features: facility
      ? [
          {
            type: "Feature" as const,
            properties: {
              color: FACILITY_CATEGORIES[facility.category].accent,
            },
            geometry: {
              type: "Point" as const,
              coordinates: facility.coordinates,
            },
          },
        ]
      : [],
  };
}

function ensureSelectionHalo(
  map: maplibregl.Map,
  facility: WasteFacility | null,
) {
  const data = makeSelectedGeoJSON(facility);
  const existing = map.getSource("selected-facility-ring") as
    | maplibregl.GeoJSONSource
    | undefined;
  const visibility = facility ? "visible" : "none";

  if (existing) {
    existing.setData(data);
    if (map.getLayer("selected-halo-outer")) {
      map.setLayoutProperty("selected-halo-outer", "visibility", visibility);
    }
    if (map.getLayer("selected-halo-inner")) {
      map.setLayoutProperty("selected-halo-inner", "visibility", visibility);
    }
    return;
  }
  map.addSource("selected-facility-ring", {
    type: "geojson",
    data,
  });
  map.addLayer({
    id: "selected-halo-outer",
    type: "circle",
    source: "selected-facility-ring",
    layout: { visibility },
    paint: {
      "circle-radius": 28,
      "circle-color": ["coalesce", ["get", "color"], "#106446"],
      "circle-opacity": 0.16,
    },
  });
  map.addLayer({
    id: "selected-halo-inner",
    type: "circle",
    source: "selected-facility-ring",
    layout: { visibility },
    paint: {
      "circle-radius": 16,
      "circle-color": ["coalesce", ["get", "color"], "#106446"],
      "circle-opacity": 0.28,
      "circle-stroke-width": 2,
      "circle-stroke-color": "#ffffff",
    },
  });
}

export default function MapCanvas({
  facilities,
  allCount,
  selected,
  hoveredId,
  mode,
  onSelect,
  onHover,
  onModeChange,
  fitTrigger,
  isMobile,
  detailOpen,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<
    Map<
      string,
      {
        marker: maplibregl.Marker;
        el: HTMLButtonElement;
        facility: WasteFacility;
      }
    >
  >(new Map());

  const [webglReady, setWebglReady] = useState(() => supportsWebGL());
  const [mapLoaded, setMapLoaded] = useState(false);
  const [sourceKind, setSourceKind] =
    useState<MapSourceKind>("openfreemap");
  const [bearing, setBearing] = useState(0);
  const [highZoom, setHighZoom] = useState(false);

  const modeRef = useRef(mode);
  const selectedRef = useRef(selected);
  const facilitiesRef = useRef(facilities);
  const lastFitRef = useRef(0);
  const onSelectRef = useRef(onSelect);
  const onHoverRef = useRef(onHover);

  modeRef.current = mode;
  selectedRef.current = selected;
  facilitiesRef.current = facilities;
  onSelectRef.current = onSelect;
  onHoverRef.current = onHover;

  const duration = reduced() ? 0 : 680;

  useEffect(() => {
    if (!webglReady || !containerRef.current) return;

    const abort = new AbortController();
    const div = containerRef.current;
    let instance: maplibregl.Map | null = null;
    let switchedToFallback = false;

    async function init() {
      const { style, source } = await loadEcoCityMapStyle(
        modeRef.current,
        abort.signal,
      );
      if (abort.signal.aborted) return;

      setSourceKind(source);

      try {
        instance = new maplibregl.Map({
          container: div,
          style,
          center: PURWOKERTO_CENTER,
          zoom: isMobile ? 12.6 : 13.4,
          minZoom: 11.5,
          maxZoom: 18.5,
          maxPitch: 68,
          pitch: modeRef.current === "3d" ? 56 : 0,
          bearing: modeRef.current === "3d" ? -18 : 0,
          attributionControl: false,
        });
      } catch {
        setWebglReady(false);
        return;
      }

      mapRef.current = instance;

      instance.on("load", () => {
        if (!instance || abort.signal.aborted) return;
        applyMapModeLayers(instance, modeRef.current);
        ensureSelectionHalo(instance, selectedRef.current);
        setMapLoaded(true);
      });

      instance.on("rotate", () => {
        if (instance) setBearing(instance.getBearing());
      });

      instance.on("zoom", () => {
        if (instance) setHighZoom(instance.getZoom() >= 15.1);
      });

      instance.on("error", () => {
        if (!instance || switchedToFallback || abort.signal.aborted) return;
        switchedToFallback = true;
        setSourceKind("local-fallback");
        instance.setStyle(createPurwokertoFallbackStyle(modeRef.current));
        instance.once("styledata", () => {
          if (!instance || abort.signal.aborted) return;
          applyMapModeLayers(instance, modeRef.current);
          ensureSelectionHalo(instance, selectedRef.current);
          setMapLoaded(true);
        });
      });
    }

    init();

    return () => {
      abort.abort();
      for (const item of markersRef.current.values()) {
        item.marker.remove();
      }
      markersRef.current.clear();
      if (instance) {
        instance.remove();
      }
      mapRef.current = null;
      setMapLoaded(false);
    };
    // Initialize MapLibre once per WebGL availability
  }, [webglReady]);

  // Keep markers synchronized with the filtered facilities list
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    const nextIds = new Set(facilities.map((f) => f.id));

    for (const [id, entry] of markersRef.current.entries()) {
      if (!nextIds.has(id)) {
        entry.marker.remove();
        markersRef.current.delete(id);
      }
    }

    for (const facility of facilities) {
      if (markersRef.current.has(facility.id)) continue;

      const meta = FACILITY_CATEGORIES[facility.category];
      const el = document.createElement("button");
      el.type = "button";
      el.className = "map-pin bank-marker";
      el.style.setProperty("--pin-color", meta.accent);
      el.setAttribute(
        "aria-label",
        `${facility.name} — ${meta.shortLabel} (${facility.area})`,
      );

      const head = document.createElement("span");
      head.className = "bank-marker-head";
      head.innerHTML = CATEGORY_ICON_SVG[facility.category];

      const label = document.createElement("span");
      label.className = "bank-marker-label";
      label.textContent = facility.name;

      el.append(head, label);

      el.addEventListener("click", (event) => {
        event.stopPropagation();
        onSelectRef.current(facility);
      });
      el.addEventListener("mouseenter", () => onHoverRef.current(facility.id));
      el.addEventListener("mouseleave", () => onHoverRef.current(null));

      const marker = new maplibregl.Marker({
        element: el,
        anchor: "bottom",
      })
        .setLngLat(facility.coordinates)
        .addTo(map);

      markersRef.current.set(facility.id, { marker, el, facility });
    }
  }, [facilities, mapLoaded]);

  // Update active/hover marker classes and ground halo without recreating DOM nodes
  useEffect(() => {
    for (const [id, entry] of markersRef.current.entries()) {
      const isSelected = selected?.id === id;
      const isHovered = hoveredId === id;
      entry.el.classList.toggle("is-selected", isSelected);
      entry.el.classList.toggle("is-hovered", isHovered);
      entry.el.classList.toggle("show-label", highZoom);
      entry.el.setAttribute("aria-pressed", String(isSelected));
    }
    if (mapRef.current && mapLoaded) {
      ensureSelectionHalo(mapRef.current, selected);
    }
  }, [selected, hoveredId, highZoom, mapLoaded]);

  // Smooth camera transition on facility selection
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded || !selected) return;

    const targetZoom = Math.max(map.getZoom(), isMobile ? 15.1 : 15.6);
    map.easeTo({
      center: selected.coordinates,
      zoom: targetZoom,
      pitch: mode === "3d" ? 56 : 0,
      bearing: mode === "3d" ? -18 : 0,
      padding: isMobile
        ? { top: 100, bottom: detailOpen ? 240 : 120, left: 16, right: 16 }
        : { top: 40, bottom: 110, left: 40, right: 60 },
      duration,
    });
  }, [selected, isMobile, detailOpen, duration, mapLoaded, mode]);

  // Toggle 2D/3D building extrusion layers and perspective camera cleanly
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    applyMapModeLayers(map, mode);
    const currentZoom = map.getZoom();
    map.easeTo({
      pitch: mode === "3d" ? 56 : 0,
      bearing: mode === "3d" ? -18 : 0,
      zoom: mode === "3d" ? Math.max(currentZoom, 14.4) : currentZoom,
      duration,
    });
  }, [mode, duration, mapLoaded]);

  // Fit bounds when requested via filter change or reset
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded || fitTrigger === 0 || fitTrigger === lastFitRef.current) {
      return;
    }
    lastFitRef.current = fitTrigger;

    const bounds = getFacilitiesBounds(facilitiesRef.current);
    map.fitBounds(bounds, {
      padding: isMobile
        ? { top: 120, bottom: 130, left: 32, right: 32 }
        : { top: 72, bottom: 72, left: 72, right: 80 },
      maxZoom: 15,
      pitch: modeRef.current === "3d" ? 52 : 0,
      bearing: modeRef.current === "3d" ? -18 : 0,
      duration,
    });
  }, [fitTrigger, isMobile, duration, mapLoaded]);

  const fallbackPoints = useMemo(() => {
    const minLng = 109.217;
    const maxLng = 109.257;
    const minLat = -7.442;
    const maxLat = -7.402;
    return facilities.map((facility) => {
      const [lng, lat] = facility.coordinates;
      const x = ((lng - minLng) / (maxLng - minLng)) * 100;
      const y = ((maxLat - lat) / (maxLat - minLat)) * 100;
      return {
        facility,
        left: `${Math.min(90, Math.max(10, x)).toFixed(1)}%`,
        top: `${Math.min(86, Math.max(14, y)).toFixed(1)}%`,
      };
    });
  }, [facilities]);

  function handleZoomIn() {
    mapRef.current?.zoomIn({ duration: reduced() ? 0 : 280 });
  }

  function handleZoomOut() {
    mapRef.current?.zoomOut({ duration: reduced() ? 0 : 280 });
  }

  function handleResetNorth() {
    mapRef.current?.easeTo({
      bearing: 0,
      pitch: mode === "3d" ? 50 : 0,
      duration: reduced() ? 0 : 420,
    });
  }

  function handleFitAll() {
    const map = mapRef.current;
    if (!map) return;
    const bounds = getFacilitiesBounds(facilities);
    map.fitBounds(bounds, {
      padding: isMobile
        ? { top: 120, bottom: 130, left: 32, right: 32 }
        : { top: 72, bottom: 72, left: 72, right: 80 },
      maxZoom: 15,
      pitch: mode === "3d" ? 52 : 0,
      bearing: mode === "3d" ? -18 : 0,
      duration,
    });
  }

  if (!webglReady) {
    return (
      <div className="bank-map-shell is-fallback">
        <div className="bank-fallback-canvas" role="region" aria-label="Peta skematis Purwokerto">
          <svg
            viewBox="0 0 800 520"
            className="bank-fallback-svg"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="800" height="520" fill="#f3f6ef" />
            {/* Parks */}
            <rect x="260" y="245" width="58" height="44" rx="10" fill="#cde6c3" />
            <rect x="112" y="168" width="68" height="54" rx="14" fill="#cde6c3" />
            <rect x="615" y="192" width="84" height="62" rx="14" fill="#cde6c3" />
            <rect x="448" y="395" width="76" height="52" rx="14" fill="#cde6c3" />
            {/* Rivers */}
            <path
              d="M342 0 Q375 180 412 310 T474 520"
              fill="none"
              stroke="#9ed0e4"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d="M710 0 Q725 190 704 340 T675 520"
              fill="none"
              stroke="#9ed0e4"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Purwokerto Arterial Roads */}
            <path
              d="M40 264 Q260 270 460 272 T760 266"
              fill="none"
              stroke="#ffffff"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <path
              d="M480 20 Q495 160 520 272"
              fill="none"
              stroke="#ffffff"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <path
              d="M60 412 Q320 404 540 418 T760 410"
              fill="none"
              stroke="#ffffff"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <path
              d="M140 165 Q360 155 620 160"
              fill="none"
              stroke="#ffffff"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M598 90 Q610 250 595 415"
              fill="none"
              stroke="#ffffff"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <text x="248" y="240" fill="#4f6b5a" fontSize="12" fontWeight="700">
              Alun-Alun Purwokerto
            </text>
            <text x="108" y="160" fill="#4f6b5a" fontSize="11" fontWeight="700">
              Mas Kemambang
            </text>
            <text x="615" y="184" fill="#4f6b5a" fontSize="11" fontWeight="700">
              GOR Satria
            </text>
          </svg>

          {fallbackPoints.map(({ facility, left, top }) => {
            const meta = FACILITY_CATEGORIES[facility.category];
            const isSelected = selected?.id === facility.id;
            return (
              <button
                key={facility.id}
                type="button"
                className={`map-pin bank-marker bank-fallback-pin${isSelected ? " is-selected" : ""}`}
                style={{
                  left,
                  top,
                  ["--pin-color" as string]: meta.accent,
                }}
                aria-label={`${facility.name} — ${meta.shortLabel}`}
                aria-pressed={isSelected}
                onClick={() => onSelect(facility)}
              >
                <span
                  className="bank-marker-head"
                  dangerouslySetInnerHTML={{
                    __html: CATEGORY_ICON_SVG[facility.category],
                  }}
                />
                <span className="bank-marker-label">{facility.name}</span>
              </button>
            );
          })}
        </div>

        <div className="bank-map-top-left">
          <span className="bank-map-badge">
            <Layers size={14} />
            Mode peta ringkas · Purwokerto (WebGL tidak tersedia)
          </span>
        </div>

        <div className="bank-attribution">
          <span>
            Peta skematis lokal Purwokerto · Data simulasi ({facilities.length}/{allCount})
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bank-map-shell">
      {!mapLoaded && (
        <div className="bank-wait" role="status">
          Menyiapkan peta Purwokerto…
        </div>
      )}
      <div
        className="bank-map-canvas"
        ref={containerRef}
        aria-label="Peta interaktif bank sampah wilayah Purwokerto"
      />

      <div className="bank-map-top-left">
        <span className="bank-map-badge">
          <Layers size={14} />
          Purwokerto · Data simulasi
          {sourceKind === "local-fallback" ? " · Peta lokal" : ""}
          {mode === "3d" ? " · 3D" : ""}
        </span>
      </div>

      <div className="bank-map-top-right">
        <div
          className="bank-mode-toggle"
          role="group"
          aria-label="Mode tampilan peta"
        >
          <button
            type="button"
            className={mode === "2d" ? "is-active" : ""}
            aria-pressed={mode === "2d"}
            onClick={() => onModeChange("2d")}
          >
            Peta 2D
          </button>
          <button
            type="button"
            className={mode === "3d" ? "is-active" : ""}
            aria-pressed={mode === "3d"}
            onClick={() => onModeChange("3d")}
          >
            Perspektif 3D
          </button>
        </div>
      </div>

      <div className="bank-map-controls" aria-label="Kontrol peta">
        <div className="bank-control-group">
          <button
            type="button"
            aria-label="Perbesar peta"
            title="Perbesar peta"
            onClick={handleZoomIn}
          >
            <Plus size={18} />
          </button>
          <button
            type="button"
            aria-label="Perkecil peta"
            title="Perkecil peta"
            onClick={handleZoomOut}
          >
            <Minus size={18} />
          </button>
        </div>

        <div className="bank-control-group">
          <button
            type="button"
            aria-label="Atur ulang orientasi utara"
            title="Atur ulang orientasi utara"
            onClick={handleResetNorth}
          >
            <Compass
              size={18}
              style={{ transform: `rotate(${Math.round(-bearing)}deg)` }}
            />
          </button>
          <button
            type="button"
            aria-label="Atur ulang tampilan peta"
            title="Atur ulang tampilan peta"
            onClick={handleFitAll}
          >
            <LocateFixed size={18} />
          </button>
        </div>
      </div>

      <div className="bank-attribution">
        {sourceKind === "openfreemap" ? (
          <span>
            ©{" "}
            <a
              href="https://openfreemap.org"
              target="_blank"
              rel="noreferrer"
            >
              OpenFreeMap
            </a>{" "}
            · ©{" "}
            <a
              href="https://openmaptiles.org"
              target="_blank"
              rel="noreferrer"
            >
              OpenMapTiles
            </a>{" "}
            · ©{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noreferrer"
            >
              OpenStreetMap
            </a>
          </span>
        ) : (
          <span>Peta vektor lokal Purwokerto · EcoCity</span>
        )}
      </div>
    </div>
  );
}
