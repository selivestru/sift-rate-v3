import './winter-header.css'

export const WinterHat = () => (
  <svg aria-hidden="true" className="winter-hat" viewBox="0 0 64 48" fill="none">
    <defs>
      <linearGradient
        id="winter-hat-velvet"
        x1="18"
        y1="6"
        x2="43"
        y2="37"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#f06464" />
        <stop offset=".38" stopColor="#ca2439" />
        <stop offset="1" stopColor="#76132d" />
      </linearGradient>
      <linearGradient
        id="winter-hat-fur"
        x1="18"
        y1="29"
        x2="23"
        y2="41"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#fffefa" />
        <stop offset=".62" stopColor="#f5f2ed" />
        <stop offset="1" stopColor="#c7cbd5" />
      </linearGradient>
    </defs>
    <path
      d="M14 31C18 21 24 9 33 6c7-2 13 4 18 14-7-3-12-2-15 0 5 4 8 8 10 13L14 36Z"
      fill="#4d0b1d"
      opacity=".35"
      transform="translate(1 2)"
    />
    <path
      d="M14 31C18 21 24 9 33 6c7-2 13 4 18 14-7-3-12-2-15 0 5 4 8 8 10 13L14 36Z"
      fill="url(#winter-hat-velvet)"
      stroke="#8c1d31"
      strokeWidth=".8"
    />
    <path
      d="M19 27c4-9 9-16 14-18M37 19c-4 1-6 3-7 6"
      stroke="#ff9a91"
      strokeWidth="1.3"
      strokeLinecap="round"
      opacity=".55"
    />
    <path
      d="M14 29c8-3 21-4 30-2 3 0 5 3 5 6 0 2-2 4-5 4-10-1-19 0-28 3-3 1-6-1-6-4 0-3 1-5 4-7Z"
      fill="url(#winter-hat-fur)"
      stroke="#d5d5d9"
      strokeWidth=".8"
    />
    <path
      d="M15 32c8-3 21-4 29-2"
      stroke="white"
      strokeWidth="1.4"
      strokeLinecap="round"
      opacity=".8"
    />
    <circle cx="52" cy="20" r="6" fill="url(#winter-hat-fur)" stroke="#d5d5d9" strokeWidth=".7" />
    <circle cx="50" cy="18" r="1.4" fill="white" opacity=".85" />
    <path
      d="M8 15v5m-2.5-2.5h5M57 7v5m-2.5-2.5h5"
      stroke="#ffe9a9"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="12" cy="12" r=".9" fill="#fff4ce" />
  </svg>
)

const lights = [
  { x: 6.2, y: 7 },
  { x: 23, y: 21 },
  { x: 45, y: 30 },
  { x: 69, y: 26 },
  { x: 90, y: 11 },
] as const

export const WinterHeader = () => (
  <div aria-hidden="true" className="winter-header">
    <div className="winter-string">
      <svg className="winter-cable" viewBox="0 0 178 64" preserveAspectRatio="none">
        <path
          d="M0 1 Q89 60 178 1"
          fill="none"
          stroke="#b2aa91"
          strokeWidth=".8"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {lights.map((light, index) => (
        <span
          key={light.x}
          className="winter-light-hanger"
          style={
            {
              '--x': `${light.x}%`,
              '--y': light.y,
              '--delay': `${index * -0.67}s`,
            } as React.CSSProperties
          }
        >
          <span className="winter-light-glow" />
          <span className="winter-light-socket" />
          <span className="winter-light-glass" />
        </span>
      ))}
      <span className="winter-ornament">
        <span className="winter-ornament-thread" />
        <span className="winter-ornament-cap" />
        <span className="winter-ornament-ball">
          <svg viewBox="0 0 24 24" className="winter-ornament-flake">
            <path
              d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5M4.5 9.5 8 9l-1.3-3.2M19.5 14.5 16 15l1.3 3.2M4.5 14.5 8 15l-1.3 3.2M19.5 9.5 16 9l1.3-3.2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </div>
  </div>
)
