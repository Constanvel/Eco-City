import { Seed } from "./Art";

// Lightweight postcard. All coordinates share the same illustrated river valley.
function Tower({
  x,
  y,
  w,
  rows,
  trim,
}: {
  x: number;
  y: number;
  w: number;
  rows: number;
  trim: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M6 0v-13h${w - 18}V0`} fill="#84bd50" />
      <rect width={w} height={rows * 23} fill="#fff8db" />
      {Array.from({ length: rows }, (_, i) => (
        <g key={i} transform={`translate(0 ${i * 23})`}>
          <rect x="5" y="5" width={w - 10} height="14" fill="#438f98" />
          <path d={`M${w * 0.6} 5l-10 14h16l10 -14`} fill="#69b5c5" />
          <path d={`M${w / 3} 5v14m${w / 3} 0V5`} stroke="#fff8db" />
          <rect x="-4" y="-3" width={w + 8} height="7" rx="2" fill={trim} />
        </g>
      ))}
      <rect width={w * 0.24} height={23 * rows} fill="#0d594d30" />
    </g>
  );
}
function Grove({ y, scale }: { y: number; scale: number }) {
  return [8, 65, 124, 173, 230, 255, 370, 412, 480, 545, 586, 630].map(
    (x, i) => (
      <use
        key={x}
        href="#orchard"
        transform={`translate(${x} ${y + (i % 3) * 8}) scale(${scale * (0.65 + ((i * 3) % 5) * 0.13)})`}
      />
    ),
  );
}

export default function Skyline({ step }: { step: number }) {
  return (
    <div className="postcard" aria-hidden="true">
      <svg
        viewBox="0 0 640 560"
        className="valley"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="skies" x2="0" y2="1">
            <stop stopColor={step === 4 ? "#ffbd77" : "#78d3f4"} />
            <stop offset=".56" stopColor={step === 4 ? "#fff4ba" : "#e3fcff"} />
          </linearGradient>
          <g id="orchard">
            <ellipse cy="-57" rx="35" ry="48" fill="#188454" />
            <ellipse cx="8" cy="-67" rx="28" ry="38" fill="#4fbb59" />
            <path d="M1 -99Q36 -110 33 -66Q9 -70 1 -99" fill="#91d844" />
            <path
              d="M0 1v-65m0 37l-15 -20m15 8l15 -17"
              stroke="#41583b"
              style={{ strokeWidth: 6 }}
              fill="none"
              strokeLinecap="round"
            />
          </g>
          <path
            id="cloudbank"
            d="M0 0a24 24 0 0 1 28-23a38 38 0 0 1 73 5a21 21 0 0 1 32 18Z"
            fill="#ffffffdd"
          />
          <g id="bloom">
            <path
              d="M0 0q4-12 0-23M0-5q-13 2-13-10q10 0 13 10"
              stroke="#28894c"
              fill="#28894c"
            />
            <circle cy="-23" r="9" fill="currentColor" />
            <circle cy="-23" r="4" fill="#ffb232" />
          </g>
        </defs>
        <rect width="640" height="560" fill="url(#skies)" />
        <circle cx="425" cy="136" r="80" fill="#fff6ae60" />
        <circle cx="425" cy="136" r="60" fill="#ffdd68" />
        <g className="breeze">
          <use href="#cloudbank" x="19" y="166" />
          <use href="#cloudbank" transform="translate(260 118) scale(.62)" />
          <use href="#cloudbank" x="448" y="185" />
        </g>
        <path
          d="M0 285Q95 157 219 230T386 252Q538 171 640 214V430H0"
          fill="#75c7bc"
        />
        <path d="M0 288Q144 195 320 282Q516 170 640 287V430H0" fill="#4ba798" />
        <g transform="translate(178 100) scale(.76)" className="aerostat">
          <path d="M-15 52l7 23h16l7-23" stroke="#865038" fill="none" />
          <rect x="-10" y="71" width="20" height="14" fill="#915230" rx="4" />
          <path d="M-15 55C-125-70 125-70 15 55Z" fill="#ff7137" />
          <path d="M-7 55C-70-71 70-71 7 55Z" fill="#fffae7" />
        </g>
        <path
          d="M296 166q8-5 16 5q1-11 12-13m-65 15q6 0 9 6q1-7 9-9"
          stroke="#2b695f"
          style={{ strokeWidth: 4 }}
          strokeLinecap="round"
          fill="none"
        />
        {[240, 510].map((x) => (
          <g key={x} transform={`translate(${x} ${x === 240 ? 215 : 161})`}>
            <path d="M0 0l6 160h-13Z" fill="#fff" />
            {[15, 135, 255].map((r) => (
              <path
                key={r}
                transform={`rotate(${r})`}
                d="M0 0Q-11-17 0-68Q11-25 0 0"
                fill="white"
              />
            ))}
            <circle r="6" fill="#548896" />
          </g>
        ))}
        <Tower x={68} y={239} w={68} rows={5} trim="#ffc353" />
        <Tower x={145} y={282} w={91} rows={4} trim="#f8fbef" />
        <Tower x={378} y={222} w={55} rows={6} trim="#fffdf1" />
        <Tower x={455} y={269} w={108} rows={4} trim="#fa9153" />
        <path d="M0 322Q162 373 325 317Q560 281 640 333V560H0" fill="#8ad149" />
        <Grove y={356} scale={0.61} />
        <path
          d="M0 354Q265 407 400 340Q371 369 333 381L640 396V560H0"
          fill="#48c5c5"
        />
        <path
          d="M4 400h130m50 6h55m228-12h65m-95 14h42"
          stroke="#c8fdef"
          strokeLinecap="round"
          style={{ strokeWidth: 5 }}
        />
        <path d="M2 422Q127 355 271 406T640 360V560H0" fill="#c6e85f" />
        <path
          d="M430 396Q272 415 415 458T512 560H294Q382 520 330 471T430 396"
          fill="#ffecad"
        />
        <Grove y={440} scale={1.22} />
        <path d="M0 402Q151 490 318 473T640 429V560H0" fill="#87cf48" />
        {step === 4 &&
          [0, 1, 2].map((n) => (
            <g key={n} transform={`translate(${90 + 145 * n} 455)`}>
              <path d="M-53 0l21-45h95l-3 45" fill="#a66139" />
              <rect x="-53" width="113" height="14" fill="#ef994c" />
              {[0, 1, 2].map((i) => (
                <use
                  key={i}
                  href="#bloom"
                  color={["white", "#f86b4e", "#fff2ae"][i]}
                  transform={`translate(${i * 32 - 18} -6) scale(${0.65 + n * 0.76})`}
                />
              ))}
            </g>
          ))}
        <path
          d="M0 461Q60 422 99 488Q136 449 182 516Q405 565 479 486Q537 450 561 468Q587 411 640 430V560H0"
          fill="#249755"
        />
        {[22, 84, 118, 167, 213, 439, 504, 548, 613].map((x, i) => (
          <use
            key={x}
            href="#bloom"
            x={x}
            y={515 + (i % 3) * 16}
            color={i % 2 ? "#ff8363" : "white"}
          />
        ))}
      </svg>
      <div className="companion">
        <Seed happy={step === 1 || step === 4} />
      </div>
    </div>
  );
}
