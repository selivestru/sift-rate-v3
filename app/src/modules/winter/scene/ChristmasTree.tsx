import { FirDefs, Garland } from './FirBranches'

const ornaments = [
  [114, 78, 5, '#ff405b'],
  [143, 99, 6, '#ffc156'],
  [91, 126, 6, '#47b6ff'],
  [130, 143, 7, '#ec3652'],
  [161, 156, 5, '#996cff'],
  [77, 170, 7, '#ffc156'],
  [105, 194, 6, '#ad74ff'],
  [152, 201, 7, '#32cbab'],
  [186, 208, 6, '#ff405b'],
  [57, 220, 6, '#ff405b'],
  [123, 238, 7, '#ffc156'],
  [169, 244, 5, '#449aff'],
] as const

export const ChristmasTree = () => (
  <div className="winter-tree" aria-hidden="true">
    <svg viewBox="0 0 248 300" preserveAspectRatio="xMidYMax meet">
      <FirDefs id="tree" />
      <defs>
        <radialGradient id="tree-glass" cx=".32" cy=".25" r=".8">
          <stop stopColor="white" />
          <stop offset=".25" stopColor="white" stopOpacity=".15" />
          <stop offset=".48" stopOpacity="0" />
          <stop offset=".84" stopColor="#130831" stopOpacity=".68" />
          <stop offset="1" stopColor="white" stopOpacity=".25" />
        </radialGradient>
        <radialGradient id="tree-gold">
          <stop stopColor="#fff9c5" />
          <stop offset=".38" stopColor="#ffbf45" stopOpacity=".52" />
          <stop offset="1" stopColor="#ffa421" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M-400 278H0Q42 259 115 271T248 267H648V300H-400Z"
        fill="url(#tree-snow)"
        opacity=".45"
      />
      <path d="M116 276L124 38L132 276Z" fill="#302531" />
      <path d="M124 38L33 248Q124 277 215 248Z" fill="#0e2333" />
      {[208, 174, 143, 115, 91, 70, 52, 39].map((y, i) => (
        <g key={y} transform={`translate(124 ${y}) scale(${1.07 - i * 0.124})`}>
          <use href="#tree-bough" transform="scale(-1 1) rotate(23)" />
          <use href="#tree-bough" transform="rotate(19)" />
          <use href="#tree-bough" transform={`rotate(${i % 2 ? 68 : 52}) scale(.74)`} />
          <use href="#tree-bough" transform="scale(-1 1) rotate(55) scale(.68)" />
        </g>
      ))}
      <g transform="translate(124 30)">
        <circle className="winter-star-glow" r="32" fill="url(#tree-gold)" />
        <path d="M0 -17L5 -5L17 -5L7 3L10 16L0 9L-10 16L-7 3L-17 -5L-5 -5Z" fill="#ffe98c" />
        <path
          d="M0 0V-17L5 -5ZM0 0L17 -5L7 3ZM0 0L10 16L0 9ZM0 0L-10 16L-7 3ZM0 0L-17 -5L-5 -5Z"
          fill="#e99a28"
        />
      </g>
      <g transform="scale(.8)">
        <Garland
          id="tree"
          wire="M127 105Q161 119 185 87M100 137Q156 187 211 144M77 213Q148 253 235 198M44 287Q153 345 257 282"
          bulbs={[
            [131, 106],
            [153, 109],
            [176, 97],
            [104, 140],
            [131, 156],
            [160, 164],
            [188, 158],
            [208, 146],
            [81, 215],
            [108, 224],
            [142, 230],
            [173, 226],
            [203, 216],
            [230, 201],
            [51, 290],
            [84, 304],
            [115, 312],
            [154, 314],
            [190, 309],
            [222, 299],
            [251, 285],
          ]}
        />
      </g>
      {ornaments.map(([x, y, r, color]) => (
        <g key={x} transform={`translate(${x} ${y - 13})`}>
          <g
            className="winter-bauble"
            style={{ animationDelay: `-${x / 12}s`, animationDuration: `${4 + (x % 4)}s` }}
          >
            <path d="M0 0V9" stroke="#eabb73" />
            <rect x="-2" y={11 - r} width="4" height="3" rx=".7" fill="#eabb73" />
            <circle cy="13" r={r} fill={color} />
            <circle cy="13" r={r} fill="url(#tree-glass)" />
          </g>
        </g>
      ))}
      <path
        d="M-400 274H0Q48 266 97 279Q159 292 248 273H648V300H-400Z"
        fill="url(#tree-snow)"
        opacity=".65"
      />
    </svg>
  </div>
)
