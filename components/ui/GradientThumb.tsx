import { cn } from '@/lib/utils'

interface Props {
  gradientClass: string
  ribbon?: string
  children?: React.ReactNode
  className?: string
}

const watermarkPhrases = ['HawkLab', 'IT Expert', 'HawkLab', 'Solutions']

export default function GradientThumb({ gradientClass, ribbon, children, className }: Props) {
  return (
    <div className={cn(gradientClass, 'w-full h-full relative overflow-hidden rounded-t-2xl', className)}>
      {/* Diagonal ribbon */}
      {ribbon && (
        <div
          className="absolute top-4 left-[-28px] z-20 w-[130px] py-1 text-center text-[9px] font-bold uppercase"
          style={{
            transform: 'rotate(-35deg)',
            backgroundColor: '#EF9F27',
            color: '#042C53',
          }}
        >
          {ribbon}
        </div>
      )}

      {/* Subtle watermark text */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {watermarkPhrases.map((phrase, i) => (
          <span
            key={i}
            className="absolute text-white/5 font-bold uppercase whitespace-nowrap"
            style={{
              fontFamily: 'var(--font-syne)',
              fontSize: '11px',
              transform: `rotate(-25deg) translate(${(i - 1.5) * 55}px, ${i % 2 === 0 ? -20 : 20}px)`,
              top: '40%',
              left: '30%',
            }}
          >
            {phrase}
          </span>
        ))}
      </div>

      {/* Card shine overlay */}
      <div className="absolute inset-0 bg-card-shine pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center w-full h-full">
        {children}
      </div>
    </div>
  )
}
