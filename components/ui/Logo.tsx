interface LogoProps {
  variant?: 'color' | 'white' | 'dark'
  size?: number
}

export default function Logo({ variant = 'color', size = 32 }: LogoProps) {
  const main = variant === 'color' ? '#185FA5' : variant === 'white' ? '#ffffff' : '#042C53'
  const accent = variant === 'color' ? '#EF9F27' : variant === 'white' ? '#ffffff' : '#042C53'
  const wordHawk = variant === 'color' ? '#185FA5' : variant === 'white' ? '#ffffff' : '#042C53'
  const wordLab = variant === 'white' ? '#ffffff' : 'var(--text)'

  return (
    <span className="inline-flex items-center gap-2 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer diamond */}
        <polygon points="20,2 38,20 20,38 2,20" fill={main} fillOpacity="0.12" />
        {/* Left wing */}
        <polygon points="20,7 3,22 13,22 13,30 20,24" fill={main} />
        {/* Right wing */}
        <polygon points="20,7 37,22 27,22 27,30 20,24" fill={main} fillOpacity="0.65" />
        {/* Center eye */}
        <circle cx="20" cy="19" r="2.2" fill={accent} />
      </svg>

      <span
        style={{
          fontFamily: 'var(--font-syne)',
          fontWeight: 700,
          fontSize: size * 0.625,
          lineHeight: 1,
          letterSpacing: '-0.02em',
        }}
      >
        <span style={{ color: wordHawk }}>Hawk</span>
        <span style={{ color: wordLab }}>Lab</span>
      </span>
    </span>
  )
}
