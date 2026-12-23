// A cut-paper winter scene. The drawing scales with the card and uses its palette.
function Pines({ trees }: { trees: number[][] }) {
  return trees.map(([x, y, size]) => (
    <use
      key={x}
      href="#pine"
      transform={`translate(${x} ${y}) scale(${size})`}
    />
  ));
}

export function Landscape() {
  return (
    <div className="landscape">
      <svg
        aria-hidden="true"
        viewBox="0 0 480 620"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="var(--sky)" />
            <stop offset="1" stopColor="var(--horizon)" />
          </linearGradient>
          <path
            id="pine"
            d="M-2 0v-20l-19 6 9-15-6 2 9-15-6 2 8-16-5 2 8-16-4 2L0-90l8 22-4-2 8 16-5-2 8 16-6-2 9 15-6-2 9 15-19-6V0Z"
          />
          <path id="star" d="M0-12Q1-1 8 0Q1 1 0 12Q-1 1-8 0Q-1-1 0-12" />
          <g id="window">
            <rect width="24" height="32" rx="1" fill="var(--glow)" />
            <path d="M0 14h24M12 0v32" stroke="var(--wood)" strokeWidth="3" />
          </g>
          <filter id="paper">
            <feTurbulence
              baseFrequency=".72"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
        </defs>
        <path fill="url(#sky)" d="M0 0h480v330H0z" />
        <circle fill="var(--moon)" cx="322" cy="215" r="54" />
        <g fill="var(--snow)">
          {[
            [136, 106],
            [257, 70],
            [399, 127],
            [52, 178],
            [215, 192],
            [430, 209],
          ].map(([x, y]) => (
            <use key={x} href="#star" x={x} y={y} />
          ))}
        </g>
        <path
          fill="var(--summit)"
          d="M0 248 53 216 71 223 132 181 201 249 239 221 316 287 394 226 480 262V380H0Z"
        />
        <path
          fill="var(--ridge)"
          d="M0 248 53 216 30 260 90 225 79 260 132 181 122 234 143 218 195 275 239 221 227 264 251 249 314 292 394 226 378 264 400 255 430 282 459 242 480 262V380H0Z"
        />
        <path
          fill="var(--hill)"
          d="M0 270 79 289 112 281 199 310 324 294 480 261V395H0Z"
        />
        <g fill="var(--pine)">
          <Pines
            trees={[
              [0, 382, 1.9],
              [30, 385, 1.3],
              [54, 385, 1.5],
              [88, 387, 0.95],
              [112, 388, 1.2],
              [139, 390, 0.85],
              [151, 390, 0.9],
              [175, 385, 1.1],
              [305, 383, 1.2],
              [330, 382, 1.7],
              [353, 386, 1.1],
              [387, 390, 1.4],
              [414, 390, 1.8],
              [445, 390, 1.1],
              [471, 390, 2.3],
            ]}
          />
        </g>
        <path fill="var(--snow)" d="M0 352Q110 373 231 366T480 338V620H0Z" />
        <path fill="var(--frost)" d="M0 381Q172 368 378 393L315 407H0Z" />
        <path
          fill="var(--wood)"
          d="M267 325v-52h18v52M176 343l46-57 45 56v53h-91Z"
        />
        <path fill="var(--snow)" d="M264 271h24v6h-24Z" />
        <path fill="var(--cabin)" d="M264 348h63v47h-63z" />
        <path fill="var(--spruce)" d="M212 288h85l43 64h-81z" />
        <path
          stroke="var(--snow)"
          strokeWidth="10"
          fill="none"
          strokeLinejoin="round"
          d="M166 354l47-66h84l43 64M213 288l46 66"
        />
        <use href="#window" x="283" y="356" />
        <use href="#window" x="202" y="326" />
        <path fill="var(--glow)" d="M201 366h24v29h-24z" />
        <path fill="var(--hill)" d="M219 379h3v3h-3Z" />
        <path
          fill="var(--snow)"
          opacity=".65"
          d="M271 263q14-12-9-25t-11-31q-23 20 2 38 17 12 18 18"
        />
        <path
          fill="var(--frost)"
          d="M201 395c101 38-195 17-44 65s61 57-57 160h237c70-137-60-147-143-167s157-33 31-58Z"
        />
        <g fill="var(--spruce)">
          <Pines
            trees={[
              [30, 442, 3.1],
              [84, 433, 2.2],
              [124, 424, 1.4],
              [375, 428, 1.8],
              [433, 451, 3.1],
              [472, 453, 2.2],
            ]}
          />
        </g>
        <path
          fill="var(--pine)"
          d="M0 402q149 35 119 218H0ZM480 389Q326 449 308 620H480Z"
        />
        <g fill="var(--spruce)">
          <Pines
            trees={[
              [0, 570, 3],
              [70, 571, 2],
              [427, 592, 2.7],
              [474, 553, 3],
            ]}
          />
        </g>
        <g fill="var(--snow)">
          {Array.from({ length: 132 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 281 + 19) % 479}
              cy={(i * i * 31 + 53 * i) % 619}
              r={i % 5 === 0 ? 2.3 : 1.2}
            />
          ))}
        </g>
        <path d="M0 0h480v620H0z" filter="url(#paper)" opacity=".16" />
      </svg>
    </div>
  );
}
