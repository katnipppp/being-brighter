import { Pip } from "./art";
import { catalog, friendship, type Friend } from "../pets";
const coats = [
  "#fffaf0",
  "#a5d87e",
  "#ffcf57",
  "#fff9ee",
  "#8dd56e",
  "#ef9458",
  "#ffc48c",
  "#bd865d",
  "#ad97ce",
  "#db9f68",
  "#78bce2",
  "#94daca",
];
const ink = "#503d37",
  milk = "#fff4dd";
function Body({ i }: { i: number }) {
  const c = coats[i];
  if (!i) return <Pip />;
  return (
    <g
      stroke={ink}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3"
      fill={c}
    >
      <ellipse
        cx="98"
        cy="181"
        rx="79"
        ry="10"
        fill="#304839"
        stroke="none"
        opacity=".18"
      />
      {i === 1 && <ellipse cx="111" cy="135" rx="69" ry="45" fill="#548d65" />}
      {i === 2 && (
        <g fill="#ecfbff">
          <ellipse
            cx="37"
            cy="121"
            rx="28"
            ry="43"
            transform="rotate(-25 37 121)"
          />
          <ellipse
            cx="152"
            cy="121"
            rx="28"
            ry="43"
            transform="rotate(25 152 121)"
          />
        </g>
      )}
      {[5, 6, 7, 11].includes(i) && (
        <path d="M119 165Q169 162 158 120C150 99 180 87 181 118Q191 171 138 179Z" />
      )}
      {i === 10 && (
        <path d="M119 131Q154 149 152 107Q139 90 156 77L166 95Q185 78 189 94Q188 105 173 112Q177 159 131 175Z" />
      )}
      {i === 11 && (
        <path
          d="M51 160Q7 157 6 99L42 119M139 160Q183 157 184 99L148 119"
          fill="#baa5ea"
        />
      )}
      <ellipse cx="94" cy="138" rx="54" ry="44" />
      <ellipse cx="94" cy="149" rx="36" ry="31" fill={milk} stroke="none" />
      {i === 2 && (
        <path d="M44 143q50 14 100 0l-4 14q-47 12-92 0Z" fill={ink} />
      )}
      {i !== 10 &&
        [0, 1].map((n) => (
          <g key={n} transform={n ? "translate(188) scale(-1 1)" : ""}>
            <ellipse cx="55" cy="171" rx="22" ry="14" />
            <ellipse
              cx="52"
              cy="139"
              rx="13"
              ry="21"
              transform="rotate(-34 52 139)"
            />
          </g>
        ))}
      {[0, 1].map((n) => (
        <g key={n} transform={n ? "translate(188) scale(-1 1)" : ""}>
          {[5, 6, 8].includes(i) && (
            <>
              <path d="M31 78L29 18Q32 8 76 49Z" />
              <path d="M40 61L39 33 62 52Z" fill="#ffb2a6" stroke="none" />
            </>
          )}
          {i === 7 && <circle cx="44" cy="51" r="20" />}
          {[3, 9, 11].includes(i) && (
            <path d="M52 75Q11 84 12 38Q43 34 59 57Z" />
          )}
          {i === 9 && (
            <path
              d="M66 57L54 28 54 10M54 29L37 19"
              stroke="#845435"
              strokeWidth="8"
              fill="none"
            />
          )}
          {i === 11 && <path d="M49 50L60 10 80 43" fill="#f4ca65" />}
          {i === 2 && (
            <>
              <path d="M72 55Q72 18 49 20" fill="none" />
              <circle cx="48" cy="20" r="7" fill={ink} />
            </>
          )}
        </g>
      ))}
      <path d="M25 92Q26 38 94 38Q161 38 163 92Q172 141 94 140Q16 141 25 92Z" />
      {i === 3 && (
        <path
          fill="#f1c998"
          d="M48 85Q50 54 94 60Q143 54 140 93Q145 136 94 136Q41 136 48 85Z"
        />
      )}
      {i === 3 && (
        <path d="M43 73Q16 64 33 42Q29 19 60 26Q72 3 94 20Q120 2 130 26Q165 20 155 49Q170 68 145 76Q130 87 116 69Q95 88 74 69Q56 87 43 73Z" />
      )}
      {i === 5 && (
        <path
          d="M26 99Q70 77 94 112Q119 77 162 99Q161 139 94 138Q28 138 26 99"
          fill={milk}
          stroke="none"
        />
      )}
      {[7, 9, 1].includes(i) && (
        <ellipse cx="94" cy="112" rx="31" ry="21" fill={milk} stroke="none" />
      )}
      {i === 6 && (
        <path
          d="M78 42l5 17m11-19v22m16-20-5 17"
          stroke="#ce8153"
          strokeWidth="7"
        />
      )}
      {i === 10 && (
        <>
          <path
            d="M94 44Q64 26 83 15L96 33Q110 10 120 20L101 45"
            fill="#bce8fc"
            stroke="none"
          />
          <path
            d="M38 122Q92 104 150 122Q95 152 38 122"
            fill={milk}
            stroke="none"
          />
        </>
      )}
      {[61, 127].map((x) => (
        <g key={x}>
          {i === 4 && <circle cx={x} cy={57} r="28" />}
          {i === 8 && <circle cx={x} cy="86" r="31" fill={milk} />}
          <ellipse cx={x} cy={i === 4 ? 59 : 91} rx="5" ry="7" fill={ink} />
          <ellipse
            cx={x - 1}
            cy={i === 4 ? 57 : 89}
            rx="2"
            ry="2.5"
            fill="white"
            stroke="none"
          />
          <ellipse
            cx={x < 90 ? 46 : 142}
            cy="105"
            rx="10"
            ry="5"
            stroke="none"
            fill="#f79789"
            opacity=".77"
          />
        </g>
      ))}
      {i === 8 ? (
        <path d="M85 101l9 13 9-13Z" fill="#fac355" />
      ) : (
        <path d="M84 106q5 8 10 0 5 8 10 0" fill="none" />
      )}
      {[3, 5, 6, 7, 9].includes(i) && (
        <path d="M88 100q6-4 12 0l-6 6Z" fill={ink} />
      )}
    </g>
  );
}
export function Animal({ name, friend }: { name: string; friend?: Friend }) {
  const i = Math.max(
    0,
    catalog.findIndex(([n]) => n === name),
  );
  const level = friendship(friend?.minutes || 0).level;
  return (
    <g className={level >= 15 && friend?.glow !== false ? "radiant" : ""}>
      <Body i={i} />
      {level === 20 && (
        <g transform="translate(150 149)" stroke="#995e27" strokeWidth="2">
          <path fill="#d66a53" d="M-10 4L-15 29 0 21 15 29 10 4Z" />
          <circle r="18" fill="#ffda64" />
          <path
            fill="#fff8df"
            d="M0 10Q-16-1-9-7Q-4-11 0-5Q4-11 9-7Q16-1 0 10Z"
          />
        </g>
      )}
      {friend?.hat && level >= 5 && (
        <g
          transform={`translate(95 ${i === 0 ? 35 : i === 3 ? 16 : 30}) rotate(-7)`}
          stroke={ink}
          strokeWidth="2.4"
          fill="#fbc555"
        >
          {friend.hat === "Bow" ? (
            <>
              <path
                fill="#f3888d"
                d="M0 0L-24-14Q-32 0-24 14L0 0 24 14Q32 0 24-14Z"
              />
              <circle r="7" />
            </>
          ) : i === 0 ? (
            <>
              <path d="M-21 0Q-20-35 0-30Q20-35 21 0Z" />
              <ellipse rx="32" ry="7" />
            </>
          ) : (
            <text textAnchor="middle" stroke="none" fontSize="39" y="10">
              {
                [
                  "",
                  "🌿",
                  "🌸",
                  "🎀",
                  "🪷",
                  "🔥",
                  "🍑",
                  "🐚",
                  "🌙",
                  "🌼",
                  "⭐",
                  "👑",
                ][i]
              }
            </text>
          )}
        </g>
      )}
    </g>
  );
}
export function Portrait({ name, friend }: { name: string; friend?: Friend }) {
  return (
    <svg viewBox="-5 -16 200 216" aria-hidden>
      <Animal name={name} friend={friend} />
    </svg>
  );
}
