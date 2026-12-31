export function Logo() {
  return (
    <svg width="42" height="42" viewBox="0 0 48 48" aria-hidden>
      <g stroke="#eaa341" strokeWidth="3.2" strokeLinecap="round">
        {[-80, -54, -27, 0, 27, 54, 80].map((a) => (
          <path key={a} transform={`rotate(${a} 24 25)`} d="M24 4v4" />
        ))}
      </g>
      <path fill="#f7b84e" d="M10 27a14 14 0 0 1 28 0Z" />
      <path fill="#548667" d="M2 26q22-2 34 14Q12 46 2 26" />
      <path fill="#8fb57a" d="M24 30q10-7 23-5-2 8-10 13Z" />
    </svg>
  );
}

export const moods = ["Rough", "Low", "Okay", "Good", "Great"];
const colors = ["#f4a398", "#f9bc87", "#f8d570", "#acd799", "#8ccdc3"];
export function Face({ value }: { value: number }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden>
      <path
        fill={colors[value - 1]}
        d="M32 2C51 2 62 16 62 34S48 62 31 62 2 52 2 34 13 2 32 2"
      />
      <g fill="#ef816e" opacity=".52">
        <ellipse cx="15" cy="38" rx="5" ry="3" />
        <ellipse cx="49" cy="38" rx="5" ry="3" />
      </g>
      <g fill="none" stroke="#393e33" strokeWidth="3.1" strokeLinecap="round">
        {value === 5 ? (
          <path d="M16 31q5-10 10 0m12 0q5-10 10 0" />
        ) : value === 1 ? (
          <path d="m17 27 7 4-7 2m30-6-7 4 7 2" />
        ) : (
          <path strokeWidth="4.6" d="M21 28v3m22-3v3" />
        )}
        <path
          d={
            [
              "M25 44q7-10 14 0",
              "M27 42q5-5 10 0",
              "M27 40h10",
              "M25 38q7 10 14 0",
              "M24 37q8 16 16 0Z",
            ][value - 1]
          }
          fill={value === 5 ? "#514239" : "none"}
        />
      </g>
    </svg>
  );
}

export function Pip() {
  return (
    <g
      stroke="#544637"
      strokeWidth="2.7"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="#fffaf0"
    >
      <ellipse
        cx="103"
        cy="182"
        rx="90"
        ry="11"
        fill="#597947"
        opacity=".22"
        stroke="none"
      />
      <circle cx="160" cy="154" r="17" />
      <path d="M66 105C43 113 36 151 48 172Q91 196 151 173C161 146 149 110 129 103Z" />
      <path d="M56 57C36 15 60-15 77 17Q85 32 86 47L104 46C104 19 118-3 131 5Q147 17 131 54C153 64 164 92 152 112C137 138 54 141 34 113Q13 82 56 57Z" />
      <path
        fill="#f9bdb0"
        stroke="none"
        d="M62 49C52 20 61 6 69 24L76 46Zm51-3q5-36 14-30 5 4-4 33Z"
      />
      <g fill="#493a30" stroke="none">
        <ellipse cx="65" cy="89" rx="4.4" ry="6" />
        <ellipse cx="118" cy="89" rx="4.4" ry="6" />
        <path d="M87 93q4-3 9 0l-5 5Z" />
      </g>
      <path fill="none" strokeWidth="2.2" d="M83 98q3 7 8-1 5 8 9 1" />
      <g fill="#f7ab9e" stroke="none" opacity=".74">
        <ellipse cx="49" cy="101" rx="10" ry="5.5" />
        <ellipse cx="134" cy="101" rx="10" ry="5.5" />
      </g>
      <path d="M47 130v-11q23-1 45 13 16-13 44-13v10" />
      <path
        fill="#de8050"
        d="M41 125q36 3 51 13 22-11 51-13l-5 44q-24 0-46 11-22-10-46-11Z"
      />
      <path d="M92 139v39" fill="none" />
      <path
        fill="#ffdb89"
        stroke="none"
        d="M114 144q4 7 9 7-7 3-9 9-2-6-8-7 6-3 8-9"
      />
      <path d="M42 134c-17 8 1 30 15 18 9-10-6-22-15-18Zm101 0c20 5 4 28-11 19-12-8 2-22 11-19Z" />
      <ellipse cx="49" cy="171" rx="19" ry="14" transform="rotate(27 49 171)" />
      <ellipse
        cx="139"
        cy="171"
        rx="19"
        ry="14"
        transform="rotate(-27 139 171)"
      />
    </g>
  );
}

export function Meadow({ children }: { children?: React.ReactNode }) {
  return (
    <svg className="meadow" viewBox="0 0 800 224" aria-hidden>
      <defs>
        <g id="daisy">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              transform={`rotate(${a})`}
              cy="-6"
              rx="3.6"
              ry="6"
              fill="#fffdf0"
            />
          ))}
          <circle r="4" fill="#f9ba42" />
        </g>
        <g
          id="grass"
          fill="none"
          stroke="#70965c"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <path d="m-5 0-4-6m9 5 1-10m4 10 5-6" />
        </g>
        <g id="spray">
          <path
            d="M0 0Q3-67 38-107"
            fill="none"
            stroke="#527e59"
            strokeWidth="3"
          />
          {[0, 1, 2, 3].map((i) => (
            <g
              key={i}
              transform={`translate(${i * i * 2.7} ${-12 - i * 24}) rotate(${i * 5})`}
            >
              <ellipse
                cx="-11"
                cy="-17"
                rx="9"
                ry="22"
                fill="#65966b"
                transform="rotate(-33 -11 -17)"
              />
              <ellipse
                cx="18"
                cy="-10"
                rx="9"
                ry="22"
                fill="#79a971"
                transform="rotate(60 18 -10)"
              />
            </g>
          ))}
        </g>
      </defs>
      <circle className="sun" fill="#ffe6a1" cx="333" cy="92" r="52" />
      <g fill="#fffef4" opacity=".94">
        <path d="M110 79q7-16 26-14 16-38 50-14 8 6 8 14 23-3 29 14Z" />
        <path d="M565 50q5-15 26-14 23-42 49 0 20-4 27 14Z" />
        <path d="M261 107q8-12 20-10 17-25 35 1 14-3 17 9Z" />
      </g>
      <path
        fill="#c3d9b3"
        d="M0 173Q90 160 165 125T334 128Q388 145 471 124T612 106Q670 113 800 70V224H0Z"
      />
      <path
        fill="#a3c494"
        d="M0 142Q100 123 227 170T568 138Q694 84 800 108V224H0Z"
      />
      <g fill="#729e72">
        {[660, 691, 722, 765, 798].map((x, i) => (
          <ellipse key={x} cx={x} cy={147 - i * 9} rx={25} ry={i * 8 + 29} />
        ))}
      </g>
      <path fill="#d3e4a7" d="M0 168Q150 127 298 152T603 159T800 146V224H0Z" />
      <path fill="#b5d58a" d="M0 225Q173 209 339 166T800 167V224Z" />
      <path fill="#97bf7b" d="M581 225Q731 160 800 176V225Z" />
      <g
        className="birds"
        fill="none"
        stroke="#628269"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <path d="M227 38q10-1 13 7 2-9 12-11m-42 23q6-1 9 4 2-6 8-7" />
      </g>
      <use
        href="#spray"
        transform="translate(753 215) rotate(-24) scale(.92)"
      />
      <use href="#spray" transform="translate(789 218) scale(-.7 .7)" />
      <use href="#spray" transform="translate(389 190) scale(-.43 .43)" />
      <g transform="translate(392 13)">{children ?? <Pip />}</g>
      <g transform="translate(616 165)" stroke="#6d542f" strokeWidth="2">
        <ellipse
          cy="21"
          rx="26"
          ry="4"
          stroke="none"
          fill="#799f60"
          opacity=".5"
        />
        <path d="M-6 15v7m11-7v7" />
        <path
          fill="#ffcf59"
          d="M-20 4a19 19 0 0 1 36-10l10-2q-1 28-31 26-16-1-15-14Z"
        />
        <path fill="#f29841" d="m-19-2-8 4 8 2Z" />
        <circle cx="-10" cy="-3" r="2.4" fill="#493927" stroke="none" />
        <path d="M1 4q7 10 15-1" fill="#f7ad44" strokeWidth="1.5" />
      </g>
      {[
        [200, 197, 0.6],
        [297, 177, 0.8],
        [350, 207, 1.1],
        [392, 184, 0.68],
        [575, 209, 0.72],
        [679, 168, 0.64],
        [706, 196, 1.1],
        [779, 186, 0.8],
        [138, 212, 0.7],
        [655, 220, 0.95],
      ].map(([x, y, s]) => (
        <use
          key={x}
          href="#daisy"
          transform={`translate(${x} ${y}) scale(${s})`}
        />
      ))}
      {[
        [265, 201],
        [465, 216],
        [320, 165],
        [594, 156],
        [661, 184],
        [736, 212],
        [240, 170],
        [568, 188],
      ].map(([x, y]) => (
        <use key={x} x={x} y={y} href="#grass" />
      ))}
      {[
        [275, 212],
        [323, 191],
        [375, 199],
        [599, 198],
        [684, 207],
        [720, 169],
        [760, 196],
        [155, 186],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4.5" fill="#ffca50" />
      ))}
    </svg>
  );
}

export function Books() {
  return (
    <svg className="books" viewBox="0 0 160 120" aria-hidden>
      <ellipse cx="81" cy="110" rx="72" ry="6" fill="#726099" opacity=".14" />
      <g
        stroke="#524b60"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path fill="#fff9e9" d="M33 92h99v17H33z" />
        <path
          fill="#9990c7"
          d="M135 88H32q-13 0-13 11t13 12h103v-4H52q-7-8 0-15h83Z"
        />
        <path fill="#fff9e9" d="M39 71h92v16H39z" />
        <path
          fill="#e5a66c"
          d="M36 68h90q12 0 12 10t-12 10H36v-3h68q6-7 0-14H36Z"
        />
        <path fill="#90b4a3" d="M62 76v20l6-5 6 5V76Z" />
        <path fill="none" d="M92 53Q89 26 72 16m20 29 19-22M89 36l5-25" />
        <path
          fill="#72a789"
          d="M85 30Q61 31 60 10q20-1 25 20Zm10 11q2-23 29-24-7 24-29 24Z"
        />
        <path fill="#93be84" d="M91 26Q84 11 99 3q8 16-8 23Z" />
        <path fill="#e69578" d="M72 44h39l-5 24H78Z" />
        <rect fill="#f2ad8d" x="69" y="41" width="45" height="7" rx="3" />
        <path
          fill="#f8d679"
          stroke="none"
          d="M38 32q2 12 11 13-10 3-11 13-3-11-12-13 10-2 12-13Zm98 6q1 9 8 10-7 2-8 10-2-8-8-10 7-1 8-10Z"
        />
      </g>
    </svg>
  );
}
