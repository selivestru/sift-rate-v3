const needles = (side: number, phase: number) =>
  Array.from({ length: 36 }, (_, i) => {
    const x = i * 2
    const y = Math.round(6 * Math.sin(x / 24))
    const length = 13 - i / 5 + ((i * 7 + phase) % 5)
    return `M${x} ${y}l${10 + ((i * 3 + phase) % 7)} ${side * length}`
  }).join('')

const dark = needles(1, 0) + needles(-1, 3)
const light = needles(1, 2) + needles(-1, 1)

export const FirDefs = ({ id }: { id: string }) => (
  <defs>
    <linearGradient id={`${id}-snow`} x2="0" y2="1">
      <stop stopColor="#d3e5fa" />
      <stop offset=".45" stopColor="#879fc6" />
      <stop offset="1" stopColor="#3f5379" />
    </linearGradient>
    <g id={`${id}-sprig`}>
      <path d="M0 -5 Q40 -10 82 1 Q40 23 0 8Z" fill="#102638" />
      <path d={dark} stroke="#163442" strokeWidth="2.3" />
      <path d={light} stroke="#447076" strokeWidth=".9" />
      <path d="M0 0 Q38 11 83 0" stroke="#788999" fill="none" />
      <path
        fill={`url(#${id}-snow)`}
        d="M0 -9Q4 -15 12 -11Q19 -14 24 -8Q33 -10 37 -6Q42 -8 47 -5Q54 -8 56 -5Q62 -9 70 -6Q77 -8 81 -4L74 -2Q72 3 65 0Q59 5 52 2Q47 8 42 4Q38 6 34 2Q25 5 21 0Q14 3 11 -2Q3 0 0 -3Z"
      />
      <path d="M8 2l9 7m-3 -8 7 5m10 -1 7 7m4 -4 6 4m8 -11 9 5m5 -7 7 3" stroke="#94afcd" />
    </g>
    <g id={`${id}-bough`}>
      <use href={`#${id}-sprig`} transform="translate(6 0) rotate(46) scale(.74)" />
      <use href={`#${id}-sprig`} transform="translate(30 6) rotate(32) scale(.72)" />
      <use href={`#${id}-sprig`} transform="translate(4 0) rotate(-26) scale(.76)" />
      <use href={`#${id}-sprig`} transform="translate(38 5) rotate(-18) scale(.62)" />
      <use href={`#${id}-sprig`} transform="translate(19 4)" />
      <use href={`#${id}-sprig`} transform="rotate(15) scale(.63)" />
    </g>
    <radialGradient id={`${id}-fade`}>
      <stop offset=".15" stopColor="white" />
      <stop offset=".29" stopColor="white" stopOpacity=".55" />
      <stop offset=".6" stopColor="white" stopOpacity=".16" />
      <stop offset="1" stopColor="white" stopOpacity="0" />
    </radialGradient>
    <mask id={`${id}-halo`}>
      <circle r="20" fill={`url(#${id}-fade)`} />
    </mask>
  </defs>
)

const colors = ['#ff4658', '#ffd052', '#41efac', '#449aff', '#bf78ff']

export const Garland = ({ id, wire, bulbs }: { id: string; wire: string; bulbs: number[][] }) => (
  <>
    <path d={wire} fill="none" stroke="#151c28" strokeWidth="1.6" />
    {bulbs.map(([x, y], i) => {
      const phase = i * 3 + x
      return (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <rect x="-2" y="-1" width="4" height="5" rx="1" fill="#392e25" />
          <g transform="translate(0 5)">
            <circle
              className="winter-bulb"
              r="20"
              mask={`url(#${id}-halo)`}
              fill={colors[phase % 5]}
              style={{
                animationDuration: `${14 + (phase % 7)}s, ${3 + (phase % 4)}s`,
                animationDelay: `-${phase * 0.73}s`,
              }}
            />
            <ellipse rx="1.65" ry="2.3" fill="#fffce8" />
          </g>
        </g>
      )
    })}
  </>
)

const corners = {
  left: {
    height: 183,
    branches: [
      [-18, 10, 70, 1.55],
      [65, -30, 13, 1.48],
      [-26, 12, 36, 1.64],
      [8, -20, 20, 1.55],
    ],
    wire: 'M-5 83Q42 115 81 39Q141 77 198 -6',
    bulbs: [
      [13, 91],
      [42, 89],
      [65, 65],
      [94, 46],
      [122, 50],
      [152, 39],
      [182, 14],
    ],
  },
  right: {
    height: 221,
    branches: [
      [-25, 0, 80, 1.88],
      [42, -22, 12, 1.72],
      [-20, 42, 46, 1.64],
      [9, -20, 36, 1.75],
      [-10, -10, 12, 1.3],
    ],
    wire: 'M-5 129Q62 158 92 53Q163 86 187 -8',
    bulbs: [
      [17, 135],
      [47, 126],
      [71, 103],
      [86, 72],
      [111, 59],
      [140, 57],
      [162, 41],
      [180, 14],
    ],
  },
}

export const FirBranches = ({ side }: { side: keyof typeof corners }) => {
  const { height, branches, wire, bulbs } = corners[side]
  const id = `fir-${side}`
  return (
    <svg className={`winter-scene__fir winter-scene__fir--${side}`} viewBox={`0 0 222 ${height}`}>
      <FirDefs id={id} />
      <g transform={side === 'right' ? 'translate(222 0) scale(-1 1)' : undefined}>
        {branches.map(([x, y, angle, size], i) => (
          <use
            key={x}
            href={`#${id}-bough`}
            transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}
            opacity={i < 2 ? 0.54 : 0.83}
          />
        ))}
        <Garland id={id} wire={wire} bulbs={bulbs} />
      </g>
    </svg>
  )
}
