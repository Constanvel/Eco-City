import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Recycle,
  X,
} from "lucide-react";
import {
  FACILITY_CATEGORIES,
  MATERIALS,
  type WasteFacility,
} from "./facilities";
import { FacilityIllustration } from "./FacilityArt";

type Props = {
  facility: WasteFacility;
  onBackToList: () => void;
  onClose: () => void;
};

export function FacilityDetail({ facility, onBackToList, onClose }: Props) {
  const [copied, setCopied] = useState(false);
  const category = FACILITY_CATEGORIES[facility.category];
  const coordText = `${facility.coordinates[1].toFixed(4)}, ${facility.coordinates[0].toFixed(4)}`;
  const hasB3 = facility.materials.includes("elektronik");

  async function handleCopyCoords() {
    try {
      await navigator.clipboard.writeText(coordText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="bank-detail" aria-label={`Detail ${facility.name}`}>
      <div className="bank-detail-bar">
        <button
          type="button"
          className="bank-detail-back"
          onClick={onBackToList}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Kembali ke daftar
        </button>
        <button
          type="button"
          className="round bank-detail-close"
          aria-label="Tutup detail"
          onClick={onClose}
        >
          <X size={18} />
        </button>
      </div>

      <div className="bank-detail-scroll">
        <figure className="bank-detail-hero">
          <FacilityIllustration category={facility.category} variant="banner" />
          <figcaption>Ilustrasi fasilitas · Data simulasi</figcaption>
        </figure>

        <div className="bank-detail-head">
          <div className="bank-card-meta">
            <span
              className="bank-cat-pill"
              style={{
                color: category.accent,
                backgroundColor: category.tint,
              }}
            >
              {category.label}
            </span>
            <span className="bank-demo-pill">Data simulasi</span>
          </div>
          <h2>{facility.name}</h2>
          <p className="bank-detail-desc">{facility.description}</p>
        </div>

        <dl className="bank-info-grid">
          <div className="bank-info-row">
            <dt>
              <MapPin size={15} aria-hidden="true" />
              Lokasi & Wilayah
            </dt>
            <dd>
              <strong>{facility.area}</strong>
              <span>{facility.address}</span>
            </dd>
          </div>

          <div className="bank-info-row">
            <dt>
              <Clock size={15} aria-hidden="true" />
              Jam Operasional (Simulasi)
            </dt>
            <dd>{facility.hours}</dd>
          </div>

          <div className="bank-info-row">
            <dt>
              <Mail size={15} aria-hidden="true" />
              Kontak Demo
            </dt>
            <dd>{facility.demoContact}</dd>
          </div>

          <div className="bank-info-row">
            <dt>Koordinat Referensi</dt>
            <dd className="bank-coord-row">
              <code>{coordText}</code>
              <button
                type="button"
                className="bank-copy-btn"
                onClick={handleCopyCoords}
              >
                {copied ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    Salin
                  </>
                )}
              </button>
            </dd>
          </div>
        </dl>

        <section className="bank-detail-section">
          <h3>Material yang Diterima & Cara Persiapan</h3>
          <ul className="bank-prep-list">
            {facility.materials.map((id) => {
              const mat = MATERIALS[id];
              return (
                <li key={id} className="bank-prep-item">
                  <span
                    className="bank-mat-tag"
                    style={{
                      color: mat.color,
                      backgroundColor: mat.tint,
                    }}
                  >
                    {mat.label}
                  </span>
                  <p>{mat.prepTip}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="bank-detail-section">
          <h3>Panduan Singkat Sebelum Menyetor</h3>
          <ul className="bank-tip-list">
            {facility.sortingTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>

          {hasB3 && (
            <div className="bank-b3-callout">
              <AlertTriangle size={16} aria-hidden="true" />
              <p>
                <strong>Perhatian B3 Rumah Tangga:</strong> baterai, lampu, dan
                elektronik kecil tidak boleh dibuang ke tempat sampah biasa.
                Pelajar disarankan meminta bantuan orang dewasa sebelum
                menyerahkan ke drop point resmi.
              </p>
            </div>
          )}

          <Link className="secondary bank-guide-link" to="/sorting">
            <Recycle size={16} aria-hidden="true" />
            Buka Panduan Memilah EcoCity
          </Link>
        </section>

        <aside className="bank-sim-notice">
          <Info size={16} aria-hidden="true" />
          <div>
            <strong>Pemberitahuan Simulasi Showcase</strong>
            <p>
              Fasilitas ini adalah data simulasi di atas peta referensi
              Purwokerto untuk demonstrasi SDG 11. EcoCity tidak melayani
              transaksi penyetoran sampah. Untuk informasi layanan persampahan
              resmi Banyumas, kunjungi{" "}
              <a
                href="https://dlh.banyumaskab.go.id"
                target="_blank"
                rel="noreferrer"
              >
                DLH Kabupaten Banyumas
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              .
            </p>
          </div>
        </aside>
      </div>
    </article>
  );
}
