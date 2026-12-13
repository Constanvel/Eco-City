import { ArrowRight, Check, Clock, MapPin } from "lucide-react";
import {
  FACILITY_CATEGORIES,
  MATERIALS,
  type WasteFacility,
} from "./facilities";
import { FacilityIllustration } from "./FacilityArt";

type Props = {
  facility: WasteFacility;
  selected: boolean;
  onSelect: (facility: WasteFacility) => void;
  onOpenDetail: (facility: WasteFacility) => void;
  onHover: (id: string | null) => void;
  cardRef?: (node: HTMLElement | null) => void;
};

export function FacilityCard({
  facility,
  selected,
  onSelect,
  onOpenDetail,
  onHover,
  cardRef,
}: Props) {
  const category = FACILITY_CATEGORIES[facility.category];

  return (
    <article
      ref={cardRef}
      className={`bank-card${selected ? " is-selected" : ""}`}
      onMouseEnter={() => onHover(facility.id)}
      onMouseLeave={() => onHover(null)}
    >
      <button
        type="button"
        className="bank-card-trigger"
        aria-pressed={selected}
        onClick={() => onSelect(facility)}
      >
        <div className="bank-card-thumb">
          <FacilityIllustration category={facility.category} />
          <span className="bank-art-tag">Ilustrasi</span>
        </div>

        <div className="bank-card-body">
          <div className="bank-card-meta">
            <span
              className="bank-cat-pill"
              style={{
                color: category.accent,
                backgroundColor: category.tint,
              }}
            >
              {category.shortLabel}
            </span>
            <span className="bank-demo-pill">Simulasi</span>
          </div>

          <h3>{facility.name}</h3>

          <p className="bank-card-loc">
            <MapPin size={14} aria-hidden="true" />
            <span>
              {facility.area} · {facility.address.replace(/^Simulasi · /, "")}
            </span>
          </p>

          <p className="bank-card-hours">
            <Clock size={14} aria-hidden="true" />
            <span>{facility.hours}</span>
          </p>

          <div className="bank-card-materials" aria-label="Material diterima">
            {facility.materials.map((id) => {
              const mat = MATERIALS[id];
              return (
                <span
                  key={id}
                  className="bank-mat-tag"
                  style={{
                    color: mat.color,
                    backgroundColor: mat.tint,
                  }}
                >
                  {mat.label}
                </span>
              );
            })}
          </div>
        </div>
      </button>

      <div className="bank-card-footer">
        <span className="bank-card-status">
          {selected ? (
            <>
              <Check size={14} aria-hidden="true" />
              Terpilih di peta
            </>
          ) : (
            facility.highlights[0]
          )}
        </span>

        <button
          type="button"
          className="bank-card-detail-btn"
          onClick={() => onOpenDetail(facility)}
        >
          Lihat detail
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
