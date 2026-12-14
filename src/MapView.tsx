import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Cpu,
  FileText,
  Layers,
  Leaf,
  List,
  Map as MapIcon,
  Package,
  Search,
  Sparkles,
  Wine,
  Wrench,
  X,
} from "lucide-react";
import { reduced } from "./catalog";
import { Seed } from "./Art";
import {
  FACILITIES,
  FACILITY_CATEGORIES,
  FACILITY_CATEGORY_ORDER,
  filterFacilities,
  MATERIAL_ORDER,
  MATERIALS,
  type FacilityCategoryFilter,
  type MaterialFilter,
  type MaterialId,
  type WasteFacility,
} from "./bank/facilities";
import { FacilityIllustration } from "./bank/FacilityArt";
import { FacilityCard } from "./bank/FacilityCard";
import { FacilityDetail } from "./bank/FacilityDetail";
import MapCanvas from "./bank/MapCanvas";
import type { MapMode } from "./bank/mapStyle";
import "./bank/bank.css";

const MATERIAL_ICONS: Record<MaterialId, typeof Package> = {
  plastik: Package,
  kertas: FileText,
  logam: Wrench,
  organik: Leaf,
  kaca: Wine,
  elektronik: Cpu,
};

type SheetState = "collapsed" | "half" | "expanded";

export default function MapView() {
  const navigate = useNavigate();

  const [rawQuery, setRawQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [params] = useSearchParams();
  const [material, setMaterial] = useState<MaterialFilter>(
    () => MATERIAL_ORDER.find((id) => id === params.get("material")) ?? "semua",
  );
  const [category, setCategory] = useState<FacilityCategoryFilter>("semua");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [mode, setMode] = useState<MapMode>("2d");
  const [fitTrigger, setFitTrigger] = useState(0);
  const [sheetState, setSheetState] = useState<SheetState>("collapsed");
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 850 : false,
  );

  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const listScrollRef = useRef<HTMLDivElement | null>(null);
  const dragStartY = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 850px)");
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(rawQuery), 140);
    return () => clearTimeout(timer);
  }, [rawQuery]);

  const filteredFacilities = useMemo(
    () =>
      filterFacilities(FACILITIES, {
        query: debouncedQuery,
        material,
        category,
      }),
    [debouncedQuery, material, category],
  );

  const selected = useMemo(
    () => filteredFacilities.find((f) => f.id === selectedId) ?? null,
    [filteredFacilities, selectedId],
  );

  const hasActiveFilter =
    rawQuery.trim().length > 0 || material !== "semua" || category !== "semua";

  useEffect(() => {
    if (selectedId && !filteredFacilities.some((f) => f.id === selectedId)) {
      setSelectedId(null);
      setDetailOpen(false);
    }
  }, [filteredFacilities, selectedId]);

  function handleBack() {
    if (window.history.state?.idx) {
      navigate(-1);
    } else {
      navigate("/");
    }
  }

  function handleSelectFromMap(facility: WasteFacility | null) {
    if (!facility) {
      setSelectedId(null);
      setDetailOpen(false);
      return;
    }
    setSelectedId(facility.id);
    if (isMobile) {
      setDetailOpen(false);
      setSheetState("collapsed");
    } else {
      const list = listScrollRef.current;
      const card = cardRefs.current[facility.id];
      if (list && card) {
        const listRect = list.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();
        const top = list.scrollTop + (cardRect.top - listRect.top) - 12;
        list.scrollTo({
          top: Math.max(0, top),
          behavior: reduced() ? "auto" : "smooth",
        });
      }
    }
  }

  function handleSelectFromCard(facility: WasteFacility) {
    setSelectedId(facility.id);
    if (isMobile) {
      setSheetState("collapsed");
    }
  }

  function handleOpenDetail(facility: WasteFacility) {
    setSelectedId(facility.id);
    setDetailOpen(true);
    if (isMobile) {
      setSheetState("expanded");
    }
  }

  function handleCloseDetail() {
    setDetailOpen(false);
    if (isMobile) {
      setSheetState("collapsed");
    }
  }

  function handleBackToList() {
    setDetailOpen(false);
    if (isMobile) {
      setSheetState("half");
    }
  }

  function selectMaterialFilter(next: MaterialFilter) {
    setMaterial(next);
    setFitTrigger((n) => n + 1);
  }

  function selectCategoryFilter(next: FacilityCategoryFilter) {
    setCategory(next);
    setFitTrigger((n) => n + 1);
  }

  function handleResetFilters() {
    setRawQuery("");
    setDebouncedQuery("");
    setMaterial("semua");
    setCategory("semua");
    setSelectedId(null);
    setDetailOpen(false);
    setFitTrigger((n) => n + 1);
  }

  function handleSheetDragStart(e: React.PointerEvent<HTMLDivElement>) {
    dragStartY.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handleSheetDragEnd(e: React.PointerEvent<HTMLDivElement>) {
    if (dragStartY.current === null) return;
    const delta = e.clientY - dragStartY.current;
    dragStartY.current = null;

    if (Math.abs(delta) < 28) return;
    if (delta < 0) {
      setSheetState((prev) => (prev === "collapsed" ? "half" : "expanded"));
    } else {
      setSheetState((prev) => (prev === "expanded" ? "half" : "collapsed"));
    }
  }

  function renderMaterialChips(extraClass = "") {
    return (
      <div
        className={`bank-chip-group ${extraClass}`}
        role="group"
        aria-label="Filter jenis sampah"
      >
        <button
          type="button"
          className="bank-filter-chip"
          aria-pressed={material === "semua"}
          onClick={() => selectMaterialFilter("semua")}
        >
          <Sparkles size={14} aria-hidden="true" />
          Semua
        </button>

        {MATERIAL_ORDER.map((id) => {
          const meta = MATERIALS[id];
          const Icon = MATERIAL_ICONS[id];
          return (
            <button
              key={id}
              type="button"
              className="bank-filter-chip"
              style={{ ["--chip-color" as string]: meta.color }}
              aria-pressed={material === id}
              onClick={() =>
                selectMaterialFilter(material === id ? "semua" : id)
              }
            >
              <Icon size={14} aria-hidden="true" />
              {meta.label}
            </button>
          );
        })}
      </div>
    );
  }

  function renderCategoryTabs() {
    return (
      <div
        className="bank-cat-tabs"
        role="group"
        aria-label="Filter kategori fasilitas"
      >
        <button
          type="button"
          className="bank-cat-tab"
          aria-pressed={category === "semua"}
          onClick={() => selectCategoryFilter("semua")}
        >
          Semua jenis
        </button>
        {FACILITY_CATEGORY_ORDER.map((id) => (
          <button
            key={id}
            type="button"
            className="bank-cat-tab"
            aria-pressed={category === id}
            onClick={() =>
              selectCategoryFilter(category === id ? "semua" : id)
            }
          >
            {FACILITY_CATEGORIES[id].shortLabel}
          </button>
        ))}
      </div>
    );
  }

  function renderFacilityList() {
    if (!filteredFacilities.length) {
      return (
        <div className="bank-empty">
          <Seed />
          <h3>Fasilitas tidak ditemukan</h3>
          <p>
            Tidak ada titik bank sampah yang cocok dengan kata kunci atau filter
            material saat ini.
          </p>
          <button
            type="button"
            className="primary"
            onClick={handleResetFilters}
          >
            Reset semua filter
          </button>
        </div>
      );
    }

    return filteredFacilities.map((facility) => (
      <FacilityCard
        key={facility.id}
        facility={facility}
        selected={selected?.id === facility.id}
        onSelect={handleSelectFromCard}
        onOpenDetail={handleOpenDetail}
        onHover={setHoveredId}
        cardRef={(node) => {
          cardRefs.current[facility.id] = node;
        }}
      />
    ));
  }

  return (
    <section
      className="bank-explorer"
      aria-label="Penjelajah Bank Sampah EcoCity"
    >
      {/* Desktop Split-View Discovery Panel */}
      {!isMobile && (
        <aside className="bank-sidebar" aria-label="Daftar dan filter fasilitas">
          {detailOpen && selected ? (
            <FacilityDetail
              facility={selected}
              onBackToList={handleBackToList}
              onClose={handleCloseDetail}
            />
          ) : (
            <>
              <div className="bank-sidebar-top">
                <div className="bank-header-row">
                  <button
                    type="button"
                    className="bank-back-btn"
                    onClick={handleBack}
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                    Kembali
                  </button>
                  <span className="bank-demo-pill">
                    <Layers size={12} aria-hidden="true" />
                    Simulasi SDG 11
                  </span>
                </div>

                <div className="bank-title-block">
                  <h1>Bank Sampah</h1>
                  <p>
                    Jelajahi titik pilah, kompos, dan daur ulang simulasi di
                    Purwokerto.
                  </p>
                </div>

                <div className="bank-search-box">
                  <Search aria-hidden="true" />
                  <input
                    type="search"
                    placeholder="Cari nama bank sampah, jalan, atau wilayah..."
                    aria-label="Cari bank sampah atau wilayah"
                    value={rawQuery}
                    onChange={(e) => setRawQuery(e.target.value)}
                  />
                  {rawQuery && (
                    <button
                      type="button"
                      className="bank-clear-btn"
                      aria-label="Hapus pencarian"
                      onClick={() => {
                        setRawQuery("");
                        setDebouncedQuery("");
                      }}
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>

                {renderMaterialChips()}
                {renderCategoryTabs()}

                <div className="bank-result-bar" aria-live="polite">
                  <span>
                    Menampilkan {filteredFacilities.length} dari{" "}
                    {FACILITIES.length} fasilitas simulasi
                  </span>
                  {hasActiveFilter && (
                    <button
                      type="button"
                      className="bank-reset-link"
                      onClick={handleResetFilters}
                    >
                      Reset filter
                    </button>
                  )}
                </div>
              </div>

              <div className="bank-list-scroll" ref={listScrollRef}>
                {renderFacilityList()}
              </div>
            </>
          )}
        </aside>
      )}

      {/* Interactive Map Area */}
      <div
        className={`bank-map-pane${selected && !detailOpen ? " has-preview" : ""}`}
      >
        {/* Mobile Floating Search & Material Chips */}
        {isMobile && (
          <div className="bank-mobile-top">
            <div className="bank-mobile-head">
              <button
                type="button"
                className="bank-mobile-back"
                aria-label="Kembali"
                onClick={handleBack}
              >
                <ArrowLeft size={17} />
              </button>
              <h1>Bank Sampah</h1>
              <span className="bank-demo-pill">Simulasi</span>
            </div>

            <div className="bank-search-box bank-mobile-search">
              <Search aria-hidden="true" />
              <input
                type="search"
                placeholder="Cari nama atau wilayah Purwokerto..."
                aria-label="Cari bank sampah di peta"
                value={rawQuery}
                onChange={(e) => setRawQuery(e.target.value)}
              />
              {rawQuery && (
                <button
                  type="button"
                  className="bank-clear-btn"
                  aria-label="Hapus pencarian peta"
                  onClick={() => {
                    setRawQuery("");
                    setDebouncedQuery("");
                  }}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {renderMaterialChips("bank-mobile-chips")}
          </div>
        )}

        <MapCanvas
          facilities={filteredFacilities}
          allCount={FACILITIES.length}
          selected={selected}
          hoveredId={hoveredId}
          mode={mode}
          onSelect={handleSelectFromMap}
          onHover={setHoveredId}
          onModeChange={setMode}
          fitTrigger={fitTrigger}
          isMobile={isMobile}
          detailOpen={detailOpen}
        />

        {/* Desktop Floating Selected Facility Preview */}
        {!isMobile && selected && !detailOpen && (
          <article
            className="bank-preview-card"
            aria-label={`Pratinjau ${selected.name}`}
          >
            <div className="bank-preview-thumb">
              <FacilityIllustration category={selected.category} />
            </div>

            <div className="bank-preview-content">
              <div className="bank-preview-top">
                <div className="bank-card-meta">
                  <span
                    className="bank-cat-pill"
                    style={{
                      color: FACILITY_CATEGORIES[selected.category].accent,
                      backgroundColor:
                        FACILITY_CATEGORIES[selected.category].tint,
                    }}
                  >
                    {FACILITY_CATEGORIES[selected.category].shortLabel}
                  </span>
                  <span className="bank-demo-pill">Simulasi</span>
                </div>
                <button
                  type="button"
                  className="round bank-preview-close"
                  aria-label="Tutup pratinjau"
                  onClick={() => setSelectedId(null)}
                >
                  <X size={15} />
                </button>
              </div>

              <h3>{selected.name}</h3>
              <p className="bank-preview-meta">
                {selected.area} · {selected.hours}
              </p>

              <div className="bank-preview-actions">
                <div className="bank-card-materials">
                  {selected.materials.slice(0, 3).map((id) => (
                    <span
                      key={id}
                      className="bank-mat-tag"
                      style={{
                        color: MATERIALS[id].color,
                        backgroundColor: MATERIALS[id].tint,
                      }}
                    >
                      {MATERIALS[id].label}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="primary bank-preview-open"
                  onClick={() => handleOpenDetail(selected)}
                >
                  Buka detail
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Mobile Bottom Sheet */}
        {isMobile && (
          <section
            className={`bank-sheet${selected && !detailOpen ? " has-preview" : ""}`}
            data-state={sheetState}
            aria-label="Daftar dan detail bank sampah"
          >
            <div
              className="bank-sheet-handle"
              onPointerDown={handleSheetDragStart}
              onPointerUp={handleSheetDragEnd}
            >
              <span className="bank-sheet-grip" aria-hidden="true" />
              <div className="bank-sheet-summary">
                <span>
                  {filteredFacilities.length} fasilitas simulasi ditemukan
                </span>
                <button
                  type="button"
                  className="bank-sheet-toggle"
                  onClick={() =>
                    setSheetState((prev) =>
                      prev === "collapsed" ? "half" : "collapsed",
                    )
                  }
                >
                  {sheetState === "collapsed" ? (
                    <>
                      <List size={14} aria-hidden="true" />
                      Daftar
                      <ChevronUp size={14} aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <MapIcon size={14} aria-hidden="true" />
                      Peta
                      <ChevronDown size={14} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {sheetState === "collapsed" && selected && !detailOpen ? (
              <div className="bank-sheet-preview">
                <div className="bank-sheet-preview-info">
                  <strong>{selected.name}</strong>
                  <span>
                    {FACILITY_CATEGORIES[selected.category].shortLabel} ·{" "}
                    {selected.area}
                  </span>
                </div>
                <div className="bank-sheet-preview-btns">
                  <button
                    type="button"
                    className="primary bank-preview-open"
                    onClick={() => handleOpenDetail(selected)}
                  >
                    Detail
                  </button>
                  <button
                    type="button"
                    className="round bank-preview-close"
                    aria-label="Tutup pilihan"
                    onClick={() => setSelectedId(null)}
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>
            ) : sheetState !== "collapsed" ? (
              <div className="bank-sheet-body">
                {detailOpen && selected ? (
                  <FacilityDetail
                    facility={selected}
                    onBackToList={handleBackToList}
                    onClose={handleCloseDetail}
                  />
                ) : (
                  <>
                    <div className="bank-sheet-filters">
                      {renderCategoryTabs()}
                    </div>
                    <div className="bank-sheet-list">
                      {renderFacilityList()}
                    </div>
                  </>
                )}
              </div>
            ) : null}
          </section>
        )}
      </div>
    </section>
  );
}
