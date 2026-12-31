import { friendship, scenes, type Pen } from "../pets";
import { Portrait } from "./animals";
const palettes = [
  ["#bde9f1", "#fff7c7", "#9ec893", "#bcdc88", "#99cb75", "#569768"],
  ["#ffdae1", "#fff3dc", "#edafbb", "#d2e99d", "#b7d484", "#e97d9f"],
  ["#8ddce9", "#fff5bc", "#4cbec2", "#f9df9e", "#edcd82", "#56ae7d"],
  ["#b0d4ed", "#fff1ed", "#9cb9cf", "#f8fcff", "#dcebf7", "#488978"],
  ["#272958", "#9a88bd", "#545887", "#667ea1", "#536892", "#304d69"],
];
function Scenery({ pen }: { pen: Pen }) {
  const index = scenes.findIndex(([n]) => n === pen.scene);
  const [sky, haze, hill, turf, edge, tree] = palettes[index];
  const has = (n: string) => pen.placed.includes(n);
  const snow = index === 3,
    night = index === 4,
    beach = index === 2;
  const crown = has("Autumn grove") ? "#e88b50" : tree;
  const flags = Object.keys(pen.friends).filter(
    (n) => friendship(pen.friends[n].minutes).level >= 10,
  );
  return (
    <svg
      viewBox="0 0 900 440"
      preserveAspectRatio="none"
      className="terrain"
      aria-hidden
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor={sky} />
          <stop offset="1" stopColor={haze} />
        </linearGradient>
        <linearGradient id="lawn" x2=".2" y2="1">
          <stop stopColor={turf} />
          <stop offset="1" stopColor={edge} />
        </linearGradient>
        <g id="tree">
          <ellipse cy="2" rx="57" ry="10" fill="#234336" opacity=".17" />
          <path d="M-9 0L-6-92H8L11 0Z" fill="#966547" />
          <path d="M0-30L30-64M0-37L-23-58" stroke="#966547" strokeWidth="8" />
          <path
            fill={crown}
            d="M-48-55Q-91-69-55-114Q-52-175 4-165Q42-172 54-121Q96-69 43-53Q13-34-48-55"
          />
          <path
            fill={snow ? "white" : "#fff697"}
            opacity={snow ? 1 : 0.29}
            d="M-57-107Q-47-174 6-165Q48-168 54-115Q22-136 7-111Q-26-133-57-107"
          />
          {has("Orchard") &&
            [-32, 0, 32].map((x, i) => (
              <circle key={x} cx={x} cy={i ? -87 : -112} r="9" fill="#ee6450" />
            ))}
        </g>
        <g id="post" stroke="#966641" strokeWidth="2">
          <rect x="-8" y="-46" width="16" height="51" rx="4" fill="#d89c65" />
          <rect
            x="-9"
            y="-49"
            width="18"
            height="11"
            rx="4"
            fill={snow ? "white" : "#ffdfab"}
          />
        </g>
        <g id="bloom">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} transform={`rotate(${a})`} cy="-7" rx="4" ry="7" />
          ))}
          <circle r="4" fill="#f5a842" />
        </g>
      </defs>
      <path fill="url(#sky)" d="M0 0H900V210H0Z" />
      <circle cx="662" cy="63" r="38" fill={night ? "#fff6c8" : "#ffda71"} />
      {night ? (
        <circle cx="680" cy="50" r="35" fill="#494477" />
      ) : (
        <g fill="#fffdf1" opacity=".87">
          {[175, 522, 732].map((x, i) => (
            <path
              key={x}
              transform={`translate(${x} ${i === 1 ? 43 : 69})`}
              d="M0 0Q6-19 27-13Q46-56 75-15Q104-22 111 0Z"
            />
          ))}
        </g>
      )}
      <path fill={hill} d="M0 138Q128 29 291 105T580 97Q762 19 900 92V220H0Z" />
      {beach ? (
        <path fill="#63cdd3" d="M0 100H900V200H0Z" />
      ) : (
        <path
          fill={crown}
          opacity=".67"
          d="M0 88Q170 165 336 116T664 124T900 79V201H0Z"
        />
      )}
      <path fill="url(#lawn)" d="M0 155Q200 118 455 143T900 125V440H0Z" />
      {[-5, 67, 842, 919].map((x, i) => (
        <use
          key={x}
          href="#tree"
          transform={`translate(${x} ${i % 2 ? 184 : 201}) scale(${i % 2 ? 0.86 : 1.16})`}
        />
      ))}
      {has("Cozy cottage") && (
        <g transform="translate(165 121)" stroke="#834f3b" strokeWidth="3">
          <path fill="#ffebc3" d="M-54 30V-48L0-90 60-48V30Z" />
          <path fill="#d77652" d="M-74-42L0-108 76-42 59-36 0-86-57-36Z" />
          <path fill="#a66d4d" d="M-36 30V1a16 16 0 0 1 32 0V30Z" />
          <circle cx="29" r="15" fill="#ffdc67" />
        </g>
      )}
      {has("Lily pond") && (
        <g transform="translate(74 310) rotate(-62)">
          <ellipse
            rx="83"
            ry="37"
            fill="#8edbd8"
            stroke="#79aaa1"
            strokeWidth="7"
          />
          <ellipse rx="19" ry="12" fill="#539567" />
          <use href="#bloom" fill="pink" />
        </g>
      )}
      {has("Reading bench") && (
        <g
          transform="translate(464 114)"
          fill="#b6794a"
          stroke="#734d35"
          strokeWidth="3"
        >
          <path d="M-36 24V-17M36 24V-17" strokeWidth="8" />
          <rect x="-48" y="-20" width="96" height="21" rx="4" />
          <rect x="-52" y="7" width="104" height="9" rx="4" />
        </g>
      )}
      {Array.from({ length: 54 }, (_, i) => (
        <path
          key={i}
          d={`M${(i * 79) % 891} ${164 + ((i * 43) % 262)}l4 6 3-9`}
          stroke={night || snow || beach ? "white" : "#6ba855"}
          strokeWidth="3"
          opacity=".52"
          fill="none"
        />
      ))}
      {[0, 1].map((i) => (
        <path
          key={i}
          d={`M20 ${378 + i * 19}L155 ${135 + i * 14}H745L880 ${378 + i * 19}`}
          stroke="#bf8757"
          strokeWidth="11"
          fill="none"
        />
      ))}
      {Array.from({ length: 11 }, (_, i) => (
        <use key={i} href="#post" x={155 + 59 * i} y="162" />
      ))}
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <g key={n}>
          {[155 - 22 * n, 745 + 22 * n].map((x) => (
            <use key={x} href="#post" x={x} y={161 + 41 * n} />
          ))}
        </g>
      ))}
      {flags.map((n, i) => (
        <g key={n} transform={`translate(${216 + 41 * i} 108)`}>
          <path d="M0 32V-8" stroke="#734d35" strokeWidth="3" />
          <path d="M0-8H31L25 4 31 16H0Z" fill="#ffce69" />
          <text x="8" y="11" fontSize="18" fill="#64422b">
            {n[0]}
          </text>
        </g>
      ))}
      <path d="M0 386H900M0 411H900" stroke="#bb8156" strokeWidth="14" />
      <path d="M0 381H900M0 406H900" stroke="#ffdb9c" strokeWidth="5" />
      {Array.from({ length: 13 }, (_, i) => (
        <use
          key={i}
          href="#post"
          transform={`translate(${i * 72 + 18} 425) scale(1.27)`}
        />
      ))}
      {Array.from(
        { length: index === 1 || has("Wildflowers") ? 66 : 21 },
        (_, i) => (
          <use
            key={i}
            href="#bloom"
            fill={i % 3 ? "#fffbed" : "#f69493"}
            transform={`translate(${(i * 157) % 900} ${i % 4 ? 420 + ((i * 13) % 20) : 361 - (i % 8)}) scale(${0.6 + (i % 4) * 0.24})`}
          />
        ),
      )}
      {(snow || night) &&
        Array.from({ length: 60 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 139) % 900}
            cy={(i * 37) % (snow ? 400 : 112)}
            r={1 + (i % 3)}
            fill="white"
          />
        ))}
    </svg>
  );
}
export function Habitat({
  pen,
  open,
}: {
  pen: Pen;
  open: (name: string) => void;
}) {
  const names = Object.keys(pen.friends);
  return (
    <div
      className={
        "habitat " +
        (names.length > 4 ? "crowded" : names.length === 1 ? "solo" : "group")
      }
    >
      <Scenery pen={pen} />
      {names.map((name, i) => {
        const cols = Math.ceil(names.length / Math.ceil(names.length / 4)),
          rows = Math.ceil(names.length / cols);
        const row = Math.floor(i / cols),
          count = Math.min(cols, names.length - row * cols);
        const slot = pen.layout ? count - 1 - (i % cols) : i % cols;
        const x =
          50 +
          (slot - (count - 1) / 2) *
            (count <= 2 ? 33 : count === 3 ? 25 : 18 + row * 1.5);
        const bottom =
          (rows === 1 ? 25 : rows === 2 ? 43 - row * 25 : 52 - row * 17) +
          (pen.layout && rows === 1 ? (i % 2 ? -4 : 6) : 0);
        const width =
          rows === 1
            ? count < 3
              ? 19
              : 14
            : rows === 2
              ? 11 + row
              : 8.3 + row * 0.42;
        const f = pen.friends[name];
        return (
          <button
            key={name}
            aria-label={"Visit " + name}
            className={
              "resident " + (friendship(f.minutes).level >= 3 ? "hop" : "")
            }
            style={{
              left: x + "%",
              bottom: bottom + "%",
              width: width + "%",
              animationDelay: -i * 2.3 + "s",
            }}
            onClick={() => open(name)}
          >
            <Portrait name={name} friend={f} />
            <span>{name}</span>
          </button>
        );
      })}
    </div>
  );
}
