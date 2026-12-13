import type { FacilityCategoryId } from "./facilities";

type Props = {
  category: FacilityCategoryId;
  variant?: "card" | "banner";
  className?: string;
};

export function FacilityIllustration({
  category,
  variant = "card",
  className = "",
}: Props) {
  const isBanner = variant === "banner";
  return (
    <svg
      viewBox="0 0 320 180"
      className={`facility-art ${isBanner ? "is-banner" : "is-card"} ${className}`}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`sky-${category}`} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor={
              category === "drop-point-b3"
                ? "#fdebd7"
                : category === "rumah-kompos"
                  ? "#ddf4e4"
                  : category === "pos-pilah"
                    ? "#daf2f4"
                    : "#def2fa"
            }
          />
          <stop offset="100%" stopColor="#f6fbf5" />
        </linearGradient>
      </defs>

      <rect width="320" height="180" fill={`url(#sky-${category})`} />
      <circle
        cx="266"
        cy="38"
        r="20"
        fill={category === "drop-point-b3" ? "#ffd08a" : "#fff1a6"}
      />
      <path
        d="M36 42q0-11 16-11c7-13 27-13 34 2q15-1 15 11Z"
        fill="#ffffff"
        opacity="0.88"
      />
      <path
        d="M172 31q0-8 11-8c5-10 20-10 25 2q11-1 11 7Z"
        fill="#ffffff"
        opacity="0.72"
      />

      {/* Rolling hills */}
      <path
        d="M0 128Q74 96 164 124T320 112V180H0Z"
        fill={category === "drop-point-b3" ? "#cde4bd" : "#bfe3be"}
      />
      <path
        d="M0 144Q96 128 196 146T320 138V180H0Z"
        fill={category === "drop-point-b3" ? "#93c987" : "#7dc685"}
      />
      {/* Clean walkway */}
      <path d="M118 180L148 142H184L224 180Z" fill="#f3ebd2" />

      {/* Trees */}
      {[
        [44, 102, 0.92],
        [274, 100, 1.02],
      ].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <ellipse cx="0" cy="44" rx="18" ry="4" fill="#18473024" />
          <path
            d="M0 44V16"
            stroke="#5a4536"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="-11" cy="14" r="14" fill="#2c945d" />
          <circle cx="11" cy="15" r="13" fill="#4cb36f" />
          <circle cx="0" cy="3" r="16" fill="#63c375" />
        </g>
      ))}

      {category === "bank-sampah" && (
        <g>
          {/* Community waste bank pavilion */}
          <rect x="86" y="76" width="148" height="72" rx="10" fill="#ffffff" />
          <rect x="86" y="76" width="148" height="10" fill="#d9ece0" />
          <path
            d="M74 78L94 48H226L246 78Z"
            fill="#106446"
            stroke="#0b4b34"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="116" y="57" width="88" height="14" rx="7" fill="#e6f6ec" />
          <path
            d="M132 64H188"
            stroke="#106446"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Weighing counter & glass bay */}
          <rect
            x="100"
            y="95"
            width="64"
            height="34"
            rx="6"
            fill="#dff1fb"
            stroke="#9acbe6"
            strokeWidth="2"
          />
          <rect x="104" y="122" width="56" height="8" rx="3" fill="#177856" />
          {/* Door */}
          <rect x="176" y="95" width="42" height="53" rx="6" fill="#e8f3eb" />
          <rect x="183" y="102" width="28" height="22" rx="4" fill="#b7e2ce" />
          {/* Color sorted bins */}
          <rect x="94" y="132" width="18" height="20" rx="4" fill="#1e78c8" />
          <rect x="116" y="132" width="18" height="20" rx="4" fill="#e99a23" />
          <rect x="138" y="132" width="18" height="20" rx="4" fill="#496574" />
        </g>
      )}

      {category === "rumah-kompos" && (
        <g>
          {/* Timber & greenhouse compost pavilion */}
          <rect x="88" y="82" width="144" height="66" rx="10" fill="#fcfaf2" />
          <path
            d="M78 84Q160 44 242 84Z"
            fill="#2f8a3d"
            stroke="#1f632b"
            strokeWidth="2"
          />
          <circle cx="160" cy="68" r="11" fill="#e9f8e4" />
          <path
            d="M156 72Q160 61 168 62Q167 72 156 72Z"
            fill="#2f8a3d"
          />
          {/* Slatted wooden compost bays */}
          {[100, 140, 180].map((bx, idx) => (
            <g key={bx}>
              <rect
                x={bx}
                y="98"
                width="34"
                height="48"
                rx="5"
                fill={["#b47b47", "#9f6838", "#b47b47"][idx]}
              />
              <path
                d={`M${bx + 4} 110H${bx + 30}M${bx + 4} 122H${bx + 30}M${bx + 4} 134H${bx + 30}`}
                stroke="#f5dfb9"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d={`M${bx + 4} 98Q${bx + 17} 86 ${bx + 30} 98Z`}
                fill="#59b452"
              />
            </g>
          ))}
        </g>
      )}

      {category === "pos-pilah" && (
        <g>
          {/* Open neighborhood sorting canopy */}
          <rect x="92" y="86" width="10" height="62" rx="4" fill="#2d5f59" />
          <rect x="218" y="86" width="10" height="62" rx="4" fill="#2d5f59" />
          <rect x="102" y="96" width="116" height="44" rx="8" fill="#ffffff" />
          <path
            d="M76 86L96 58H224L244 86Z"
            fill="#0b7d85"
            stroke="#075c63"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="116" y="66" width="88" height="11" rx="5.5" fill="#d9f4f6" />
          {/* Four distinct sorting bins */}
          {[
            [112, "#24965d"],
            [138, "#1e78c8"],
            [164, "#e99a23"],
            [190, "#0b7e86"],
          ].map(([bx, color]) => (
            <g key={String(bx)}>
              <rect
                x={Number(bx)}
                y="112"
                width="20"
                height="34"
                rx="4"
                fill={String(color)}
              />
              <rect
                x={Number(bx) - 2}
                y="108"
                width="24"
                height="6"
                rx="3"
                fill="#1f3b38"
              />
              <circle cx={Number(bx) + 10} cy="128" r="5" fill="#ffffff" />
            </g>
          ))}
        </g>
      )}

      {category === "drop-point-b3" && (
        <g>
          {/* High-visibility safety drop station */}
          <rect x="92" y="74" width="136" height="74" rx="12" fill="#ffffff" />
          <path
            d="M84 76L100 50H220L236 76Z"
            fill="#c95a22"
            stroke="#9a3f12"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="118" y="58" width="84" height="12" rx="6" fill="#ffedd8" />
          {/* Safety lockers */}
          <rect
            x="104"
            y="88"
            width="52"
            height="50"
            rx="7"
            fill="#fff3eb"
            stroke="#f0b08a"
            strokeWidth="2"
          />
          <circle cx="130" cy="108" r="11" fill="#de535a" />
          <path d="M132 100L125 110H131L129 116L136 106H130Z" fill="#ffd447" />
          <rect x="166" y="88" width="48" height="22" rx="5" fill="#e6f5f6" />
          <rect x="166" y="116" width="48" height="22" rx="5" fill="#ebf1f4" />
          <circle cx="177" cy="99" r="5" fill="#0b7e86" />
          <circle cx="177" cy="127" r="5" fill="#496574" />
        </g>
      )}
    </svg>
  );
}
