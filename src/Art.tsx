import type { CSSProperties } from "react";

export const palette = ["#24965d", "#2988da", "#e99a23", "#de535a", "#7868bb"];
export const tint = (index: number) =>
  ({ "--tone": palette[index] }) as CSSProperties;

export function Park() {
  return (
    <svg
      className="park"
      viewBox="0 0 1100 340"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path fill="#cceffa" d="M0 0H1100V340H0z" />
      <circle cx="914" cy="87" r="57" fill="#fff3ae" />
      {[
        [64, 54, 1],
        [714, 76, 0.69],
        [988, 133, 1],
        [269, 112, 0.65],
        [525, 39, 0.5],
      ].map(([x, y, s]) => (
        <path
          key={x}
          transform={"translate(" + x + " " + y + ") scale(" + s + ")"}
          d="M0 30Q0 10 27 10C37 -17 81 -17 92 13Q126 11 125 30Z"
          fill="#fff"
          opacity=".87"
        />
      ))}
      <path
        fill="#9adad8"
        d="M0 172Q74 94 158 146T337 161T534 180T731 173T891 146T1100 126V340H0Z"
      />
      {Array.from({ length: 30 }, (_, i) => {
        const x = 16 + i * 38,
          y = 121 + ((i * 17) % 69);
        return (
          <g key={i} transform={"translate(" + x + " " + y + ")"}>
            <path d="M0 98V0H31V98" fill="#89cacf" />
            <path d="M0 98V0H11V98" fill="#76bbc3" />
            <path
              d="M17 10H26M17 20H26M17 30H26M17 40H26"
              stroke="#b3e2df"
              strokeWidth="5"
            />
          </g>
        );
      })}
      <path
        fill="#72c896"
        d="M0 156Q172 151 332 221Q508 242 698 193T1100 177V340H0Z"
      />
      <path fill="#b7dc66" d="M0 223Q153 165 401 222T768 218T1100 210V340H0Z" />
      <path fill="#8fce57" d="M0 285Q194 209 415 254Q714 205 1100 295V340H0Z" />
      <path
        d="M685 232C935 253 380 272 790 340H486C335 256 870 260 685 232"
        fill="#f9dfa0"
      />
      {[
        [10, 122, 1.5],
        [136, 162, 1],
        [220, 198, 0.54],
        [304, 194, 0.7],
        [968, 134, 1.23],
        [1051, 86, 1.67],
        [889, 178, 0.95],
        [784, 182, 0.63],
      ].map(([x, y, s]) => (
        <g
          key={x}
          transform={"translate(" + x + " " + y + ") scale(" + s + ")"}
        >
          <ellipse cx="1" cy="112" rx="42" ry="6" fill="#418d553b" />
          <path
            d="M-36 43Q-32-9 0-9T36 43Q48 88 0 88T-36 43"
            fill={x % 2 ? "#168968" : "#37a95e"}
          />
          <path
            d="M-35 40Q-28-8 0-9Q27-4 22 29Q21 57-22 64Q-36 65-35 40"
            fill={x % 2 ? "#47b57b" : "#75c643"}
          />
          <path
            d="M0 111V34M0 70L22 50M0 54L-14 41"
            fill="none"
            stroke="#39674b"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      ))}
      {[0, 1].map((i) => (
        <g key={i} transform={i ? "translate(1100) scale(-1 1)" : ""}>
          <path
            d="M0 252Q34 237 56 278Q90 218 140 282Q162 264 196 303Q277 288 331 340H0"
            fill="#298f5a"
          />
          <path
            d="M0 319Q15 276 58 303Q98 263 138 313Q182 288 240 340H0"
            fill="#126d53"
          />
          {[33, 80, 172, 214, 271, 350].map((x, j) => (
            <path
              key={x}
              d="M0 0q-9-22 16-24Q19-3 0 0"
              transform={
                "translate(" +
                x +
                " " +
                (307 + (j % 3) * 14) +
                ") rotate(" +
                (j % 2 ? 23 : -40) +
                ")"
              }
              fill="#b5e25a"
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
export function Seed({ happy = false }: { happy?: boolean }) {
  return (
    <svg className="seed" viewBox="0 0 160 165" aria-hidden="true">
      <ellipse cx="82" cy="151" rx="60" ry="9" fill="#14352824" />
      <g stroke="#492e23" strokeWidth="14" strokeLinecap="round">
        <path d="M57 131L52 148H46M100 131L105 148H111" />
        <path
          d={
            happy
              ? "M40 107Q18 113 10 79M120 109Q151 107 148 74"
              : "M40 101Q14 99 16 125M117 106Q143 113 148 90"
          }
          fill="none"
        />
      </g>
      <path
        d="M83 55Q58 19 89 7"
        stroke="#256442"
        strokeWidth="7"
        fill="none"
      />
      <path d="M79 39Q75 6 121 10Q121 48 79 39" fill="#0e9058" />
      <path d="M79 39Q42 49 34 7Q76 0 79 39" fill="#64bf42" />
      <path
        d="M44 17L77 38 109 19"
        stroke="#26693d"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M20 100C20 71 50 38 80 38S140 71 140 100Q140 144 80 144T20 100"
        fill="#f07c20"
      />
      <path
        d="M21 96C21 67 53 38 80 38S132 65 130 95Q124 134 70 131T21 96"
        fill="#ffb32d"
      />
      <path
        d="M42 72Q48 61 60 56"
        stroke="#ffdf81"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <g fill="#493123">
        {happy ? (
          <path
            d="M48 91q9-14 17 0m29 0q9-14 17 0"
            fill="none"
            stroke="#493123"
            strokeWidth="5"
            strokeLinecap="round"
          />
        ) : (
          <>
            <ellipse cx="57" cy="87" rx="5" ry="8" />
            <ellipse cx="103" cy="87" rx="5" ry="8" />
          </>
        )}
        <path d="M68 99Q80 103 92 99Q89 116 80 116Q71 116 68 99" />
      </g>
      <path d="M73 112Q79 105 87 112Q80 121 73 112" fill="#fa7261" />
      <path
        d="M39 100h12m58 0h12"
        stroke="#fa7261"
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function Item({ id }: { id: number }) {
  return (
    <svg viewBox="0 0 120 120" className="item" aria-hidden="true">
      <ellipse cx="60" cy="107" rx="41" ry="6" fill="#1237371c" />
      {
        [
          <g>
            <path
              d="M52 62Q66 36 57 15L72 12Q79 42 64 65L110 92Q95 106 60 78Q43 118 8 85Q31 91 52 62"
              fill="#db8121"
            />
            <path
              d="M55 54C63 39 60 23 58 15L69 12Q75 34 64 55C86 51 99 64 110 88Q89 91 63 68Q44 104 8 84Q30 81 55 54"
              fill="#ffcd34"
            />
            <path
              d="M57 55Q42 50 32 34Q24 64 49 68L61 59Q72 87 53 102Q81 98 81 76Q72 54 57 55"
              fill="#ffe479"
            />
            <path
              d="M61 59Q70 80 54 101Q76 94 76 78Q75 62 61 59M61 53Q79 51 108 87Q100 53 61 53"
              fill="#fff4bc"
            />
            <path
              d="M56 12l14-4 3 9-15 4zm-48 72 9-1-3 6zm96 1 8 3-5 5"
              fill="#744429"
            />
          </g>,
          <g transform="rotate(18 60 60)">
            <path
              d="M48 20H72V32Q90 42 86 55V93Q85 111 60 104Q35 111 34 93V55Q30 42 48 32"
              fill="#66c5ed"
              stroke="#2576ad"
              strokeWidth="3"
            />
            <rect x="45" y="8" width="30" height="16" rx="4" fill="#1364bb" />
            <path d="M36 53H84V85H36" fill="#217ede" />
            <path d="M63 57Q45 75 61 80Q78 75 63 57" fill="#e5f9ff" />
            <path
              d="M49 39L42 48V90"
              stroke="white"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity=".7"
            />
          </g>,
          <g transform="rotate(-11 60 60)">
            <rect x="27" y="19" width="78" height="89" rx="6" fill="#c7752c" />
            <rect x="20" y="12" width="78" height="90" rx="5" fill="#ffce72" />
            <rect
              x="15"
              y="8"
              width="77"
              height="89"
              rx="5"
              fill="#fff9eb"
              stroke="#d29b50"
              strokeWidth="3"
            />
            <path
              d="M25 23H81M25 80H81M57 40H81M57 52H81M57 64H81"
              stroke="#ba8343"
              strokeWidth="6"
            />
            <path d="M25 37H48V68H25" fill="#ee9c42" />
          </g>,
          <g transform="rotate(20 60 60)">
            <rect x="50" y="7" width="20" height="15" rx="5" fill="#3c4856" />
            <rect x="33" y="16" width="54" height="90" rx="9" fill="#303b53" />
            <path d="M33 52H87V25Q87 16 78 16H42Q33 16 33 25" fill="#f15a51" />
            <path
              d="M52 35H68M60 27V43M52 94H68"
              stroke="white"
              strokeWidth="5"
            />
            <path d="M62 55 47 76H58L55 87 73 65H62" fill="#ffcb36" />
            <path d="M41 24V96" stroke="#fff" opacity=".22" strokeWidth="6" />
          </g>,
          <g>
            <path
              d="M9 74 27 46 23 22 56 30 82 12 104 41 96 64 111 87 77 103 48 95 23 101Z"
              fill="#9c94c8"
            />
            <path
              d="M9 74 27 46 23 22 56 30 82 12 104 41 76 42 92 72 58 91 24 84"
              fill="#fff9ef"
            />
            <path
              d="M27 46 53 64 25 84 61 72 76 42 58 50 56 30M82 12 81 35 104 41M58 91 92 72 77 103"
              fill="#d0c9e8"
            />
            <path d="M35 52 50 58 41 66M74 64 83 61 81 68" fill="#b57f50" />
          </g>,
          <g>
            <path d="M24 47H96L90 106H30Z" fill="#f69e32" />
            <path
              d="M41 55V36Q60-4 79 36V55"
              fill="none"
              stroke="#8e5730"
              strokeWidth="8"
            />
            <path d="M72 60Q40 56 47 87Q75 94 72 60" fill="#fff8d7" />
            <path d="M40 95 61 74" stroke="#fff8d7" strokeWidth="5" />
          </g>,
          <g>
            <path d="M21 52H99L91 103H29Z" fill="#4db68a" />
            <rect x="18" y="47" width="84" height="17" rx="6" fill="#137960" />
            <path
              d="M58 49V27Q27 39 21 9Q52 2 58 27Q67 4 100 11Q96 40 64 33V49"
              fill="#78bb34"
            />
            <path d="M41 81H78" stroke="#fff" strokeWidth="6" />
          </g>,
          <g>
            <path d="M24 54H96L86 106H34Z" fill="#e37947" />
            <path
              d="M31 54 14 15 52 22 62 45 75 15 102 21 86 54"
              fill="#66b94a"
            />
            <rect x="18" y="47" width="84" height="17" rx="6" fill="#ffae69" />
            <path
              d="M47 79q14 16 27 0"
              stroke="#843c29"
              fill="none"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>,
          <g>
            <path fill="#b96e37" d="M7 39 69 22 113 40 108 91 48 111 8 88Z" />
            <path fill="#894729" d="M13 43 70 29 108 43 48 61Z" />
            <path fill="#ffcc7b" d="M8 39 49 56 113 40 108 91 48 111 8 88Z" />
            <path fill="#dd8847" d="M49 56 113 40 108 91 48 111Z" />
            <path
              d="M42 33 78 49M28 30 48 56 34 73 4 53 8 39M49 56 61 74 116 57 113 40"
              fill="#f2ae59"
              stroke="#fed082"
              strokeWidth="4"
            />
            <path d="M59 84 85 76" stroke="white" strokeWidth="8" />
          </g>,
          <g transform="rotate(30 60 60)">
            <rect x="54" y="3" width="12" height="72" rx="6" fill="#a56632" />
            <path d="M40 65H80L97 104Q60 114 23 104Z" fill="#eda322" />
            <path
              d="M46 75 37 104M55 75 51 108M65 75 69 108M74 75 84 104"
              stroke="#ffda72"
              strokeWidth="7"
            />
            <rect x="34" y="59" width="52" height="17" rx="7" fill="#128666" />
          </g>,
          <g>
            <rect x="27" y="14" width="68" height="90" rx="9" fill="#225e79" />
            <rect x="21" y="10" width="68" height="90" rx="9" fill="#439ddb" />
            <path d="M35 12V98" stroke="#a5dbf9" strokeWidth="6" />
            <path d="M45 33H79M45 45H70" stroke="white" strokeWidth="6" />
            <path d="M67 75 81 106 90 91 99 96 83 65" fill="#ffb733" />
          </g>,
        ][id]
      }
    </svg>
  );
}

export function Bin({ id }: { id: number }) {
  return (
    <svg
      className="bin"
      viewBox="0 0 104 116"
      aria-hidden="true"
      style={tint(id)}
    >
      <ellipse cx="52" cy="106" rx="44" ry="6" fill="#1922321c" />
      <path
        d="M25 97V103M79 97V103"
        stroke="#374f55"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M13 30H91L85 94Q84 101 76 101H28Q20 101 19 94"
        fill="var(--tone)"
      />
      <path d="M75 35H90L84 95Q83 101 73 101H30L72 95" opacity=".15" />
      <path
        d="M21 38 25 87"
        stroke="white"
        opacity=".3"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <g className="lid" fill="var(--tone)">
        <rect x="35" y="5" width="34" height="18" rx="6" />
        <rect x="41" y="10" width="22" height="7" rx="3" fill="white" />
        <path d="M7 23Q7 16 15 16H89Q97 16 97 23V30H7Z" />
        <rect x="6" y="26" width="92" height="7" rx="3" />
        <rect
          x="6"
          y="26"
          width="92"
          height="7"
          rx="3"
          fill="black"
          opacity=".17"
        />
        <path
          d="M15 20H86"
          stroke="white"
          strokeWidth="3"
          opacity=".4"
          strokeLinecap="round"
        />
      </g>
      <circle cx="52" cy="64" r="19" fill="white" opacity=".95" />
      <g
        stroke="var(--tone)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        fill="none"
      >
        <path
          d={
            [
              "M63 53Q38 52 44 71Q64 78 63 53M41 75 55 61",
              "M45 57H57V74H45ZM49 57V53H54V57M45 63H57M45 68H57",
              "M44 53H55L60 58V75H44ZM49 62H55M49 68H54",
              "M52 52 40 74H64L52 52M52 61V65M52 70V70.1",
              "M44 56 60 72M60 56 44 72",
            ][id]
          }
        />
      </g>
    </svg>
  );
}
export function Portrait({ id = 3 }: { id?: number }) {
  const skin = ["#feae7a", "#b96e46", "#f6a275", "#d28b59"][id];
  const hair = ["#433044", "#283551", "#7d3b34", "#293046"][id];
  return (
    <svg
      className="portrait"
      viewBox="0 0 100 100"
      aria-hidden="true"
      style={{ background: ["#ffe6ac", "#b8e2ff", "#f8c7de", "#b7edd2"][id] }}
    >
      <g fill={hair}>
        <rect
          x={id === 1 ? 22 : 15}
          y="14"
          width={id === 1 ? 56 : 70}
          height={id === 1 ? 51 : 78}
          rx="30"
        />
        {id === 0 && <circle cx="66" cy="15" r="15" />}
        {id === 2 && (
          <>
            <circle cx="14" cy="51" r="14" />
            <circle cx="86" cy="51" r="14" />
          </>
        )}
      </g>
      <path
        d="M9 103Q12 76 50 76T91 103"
        fill={["#e0682e", "#335ea5", "#97488e", "#188d71"][id]}
      />
      <g fill={skin}>
        <circle cx="24" cy="54" r="8" />
        <circle cx="76" cy="54" r="8" />
        <rect x="24" y="22" width="52" height="57" rx="25" />
        <rect x="42" y="68" width="16" height="18" rx="8" />
      </g>
      <path
        fill={hair}
        d={
          [
            "M19 49Q10 7 56 15Q90 21 80 48L61 30Q51 44 19 49",
            "M20 42Q7 32 24 23Q22 5 41 11Q51-2 66 12Q89 10 78 43L65 31 59 38 40 31Z",
            "M17 44Q15 11 52 12T81 44H47L42 34 40 44Z",
            "M20 44Q12 15 39 14Q69 2 80 31L78 44 65 31Q49 42 20 44",
          ][id]
        }
      />
      <path
        d="M39 51V55M61 51V55"
        stroke="#37292c"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M44 64Q50 71 56 64"
        stroke="#763830"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {id === 1 && (
        <g stroke="#1b3552" fill="none" strokeWidth="2">
          <circle cx="38" cy="54" r="9" />
          <circle cx="62" cy="54" r="9" />
          <path d="M47 53H53" />
        </g>
      )}
      {id === 3 && (
        <path
          d="M17 40Q18 8 51 8T83 40H17M10 38H83"
          fill="#32b383"
          stroke="#147655"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
export function Badge({ level }: { level: number }) {
  return (
    <svg className="badge" viewBox="0 0 110 120" aria-hidden="true">
      <path
        d="M24 63 12 115 35 105 45 118 56 77 70 118 80 104 99 114 84 59"
        fill={["#eb6848", "#4278db", "#0b9269"][level]}
      />
      <circle cx="55" cy="50" r="47" fill="#d48922" />
      <circle cx="55" cy="47" r="46" fill="#ffce45" />
      <circle
        cx="55"
        cy="47"
        r="37"
        fill="#fff3bb"
        stroke="#eca538"
        strokeWidth="4"
      />
      <path
        d={
          [
            "M60 72H52V49Q32 52 26 32Q50 24 55 43Q61 22 83 22Q86 48 60 49",
            "M55 16 64 36 87 39 70 54 74 76 55 65 36 76 40 54 23 39 46 36",
            "M55 19 82 29V46Q79 64 55 77Q31 64 28 46V29",
          ][level]
        }
        fill={["#42af64", "#398bd9", "#18825e"][level]}
      />
      {level === 2 && (
        <path
          d="M42 46 51 55 69 37"
          stroke="white"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
