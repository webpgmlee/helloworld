const REACTIONS = ['happy', 'love', 'wow', 'wink', 'tongue', 'laugh']

export function pickReaction(current) {
  const options = REACTIONS.filter((name) => name !== current)
  return options[Math.floor(Math.random() * options.length)]
}

function Eyes({ expression, color }) {
  if (expression === 'love') {
    return (
      <g fill={color}>
        <path d="M46 78c0-5 6.5-8 10-3.5 3.5-4.5 10-1.5 10 3.5 0 6-10 12-10 12s-10-6-10-12z" />
        <path d="M94 78c0-5 6.5-8 10-3.5 3.5-4.5 10-1.5 10 3.5 0 6-10 12-10 12s-10-6-10-12z" />
      </g>
    )
  }

  if (expression === 'happy' || expression === 'laugh') {
    return (
      <g fill="none" stroke={color} strokeWidth="5" strokeLinecap="round">
        <path d="M46 86c6-10 18-10 24 0" />
        <path d="M90 86c6-10 18-10 24 0" />
      </g>
    )
  }

  if (expression === 'wink') {
    return (
      <g>
        <circle cx="56" cy="84" r="7.5" fill={color} />
        <path
          d="M92 86c6-9 18-9 24 0"
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
    )
  }

  if (expression === 'wow') {
    return (
      <g fill={color}>
        <ellipse cx="56" cy="84" rx="9" ry="11" />
        <ellipse cx="104" cy="84" rx="9" ry="11" />
        <circle cx="59" cy="80" r="3" fill="#fff" />
        <circle cx="107" cy="80" r="3" fill="#fff" />
      </g>
    )
  }

  return (
    <g fill={color}>
      <circle cx="56" cy="84" r="7.5" />
      <circle cx="104" cy="84" r="7.5" />
      <circle cx="58.5" cy="81.5" r="2.2" fill="#fff" />
      <circle cx="106.5" cy="81.5" r="2.2" fill="#fff" />
    </g>
  )
}

function Mouth({ expression, color }) {
  if (expression === 'wow') {
    return <ellipse cx="80" cy="112" rx="8" ry="10" fill={color} />
  }

  if (expression === 'laugh') {
    return (
      <g>
        <path d="M62 106c10 16 26 16 36 0" fill={color} />
        <path d="M70 108c7 10 13 10 20 0" fill="#ff8aa0" />
      </g>
    )
  }

  if (expression === 'tongue') {
    return (
      <g>
        <path
          d="M64 106c8 10 24 10 32 0"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M74 108c0 0 6 16 12 16 4 0 6-8 6-16" fill="#ff7a90" />
      </g>
    )
  }

  if (expression === 'love' || expression === 'happy') {
    return (
      <path
        d="M66 106c7 12 21 12 28 0"
        fill="none"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    )
  }

  return (
    <path
      d="M70 108c5 7 15 7 20 0"
      fill="none"
      stroke={color}
      strokeWidth="4"
      strokeLinecap="round"
    />
  )
}

function CatFace({ expression }) {
  const line = '#4a2d22'

  return (
    <>
      <path d="M28 62 44 16l28 38Z" fill="#ff9b73" />
      <path d="M36 56 46 28l18 24Z" fill="#ffc6b8" />
      <path d="M132 62 116 16 88 54Z" fill="#ff9b73" />
      <path d="M124 56 114 28 96 52Z" fill="#ffc6b8" />
      <ellipse cx="80" cy="90" rx="54" ry="50" fill="#ff9b73" />
      <ellipse cx="48" cy="102" rx="13" ry="8" fill="#ffb4a8" opacity="0.85" />
      <ellipse cx="112" cy="102" rx="13" ry="8" fill="#ffb4a8" opacity="0.85" />
      <Eyes expression={expression} color={line} />
      <path d="M80 96l-6 8h12Z" fill="#ef6d86" />
      <Mouth expression={expression} color={line} />
      <g stroke="#c56a4c" strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d="M20 98h28M18 108h30M22 88h24" />
        <path d="M112 98h28M112 108h30M114 88h24" />
      </g>
    </>
  )
}

function DogFace({ expression }) {
  const line = '#4a2d22'

  return (
    <>
      <ellipse cx="34" cy="78" rx="22" ry="32" fill="#d4923a" transform="rotate(-22 34 78)" />
      <ellipse cx="126" cy="78" rx="22" ry="32" fill="#d4923a" transform="rotate(22 126 78)" />
      <ellipse cx="80" cy="88" rx="52" ry="50" fill="#f0b85a" />
      <ellipse cx="80" cy="108" rx="28" ry="22" fill="#fff6e8" />
      <ellipse cx="50" cy="100" rx="12" ry="8" fill="#ffb4a8" opacity="0.7" />
      <ellipse cx="110" cy="100" rx="12" ry="8" fill="#ffb4a8" opacity="0.7" />
      <Eyes expression={expression} color={line} />
      <ellipse cx="80" cy="102" rx="8" ry="6" fill="#4a2d22" />
      <Mouth expression={expression} color={line} />
    </>
  )
}

function CharacterFace({ type, expression }) {
  return (
    <svg
      className={`character-face character-face--${expression}`}
      viewBox="0 0 160 160"
      aria-hidden="true"
    >
      {type === 'cat' ? (
        <CatFace expression={expression} />
      ) : (
        <DogFace expression={expression} />
      )}
    </svg>
  )
}

export default CharacterFace
