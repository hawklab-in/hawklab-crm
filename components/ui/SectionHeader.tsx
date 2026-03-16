interface Props {
  label: string
  title: string
  gradientWord?: string
  subtitle?: string
  align?: 'left' | 'center'
}

export default function SectionHeader({
  label,
  title,
  gradientWord,
  subtitle,
  align = 'center',
}: Props) {
  const alignClass =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'

  let titleContent: React.ReactNode = title
  if (gradientWord && title.includes(gradientWord)) {
    const idx = title.indexOf(gradientWord)
    titleContent = (
      <>
        {title.slice(0, idx)}
        <span className="text-grad-amber">{gradientWord}</span>
        {title.slice(idx + gradientWord.length)}
      </>
    )
  }

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignClass}`}>
      <p className="t-label">{label}</p>
      <h2 className="h-section text-3xl md:text-4xl lg:text-[2.75rem] text-[var(--text)] leading-tight">
        {titleContent}
      </h2>
      {subtitle && <p className="t-muted text-base md:text-lg max-w-xl">{subtitle}</p>}
    </div>
  )
}
