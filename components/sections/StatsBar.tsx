import AnimatedCounter from '@/components/ui/AnimatedCounter'

const stats = [
  { target: 100, suffix: '+', label: 'Devices Repaired' },
  { target: 50, suffix: '+', label: 'Happy Clients' },
  { target: 5, suffix: '+', label: 'Years Experience' },
  { target: 24, suffix: '/7', label: 'Support Available' },
]

export default function StatsBar() {
  return (
    <section
      className="border-y py-10"
      style={{
        background: 'linear-gradient(to right, color-mix(in srgb, var(--hawk-navy) 80%, var(--bg)), var(--bg))',
        borderColor: 'color-mix(in srgb, var(--hawk-blue) 20%, transparent)',
      }}
    >
      <div className="wrap">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-1 py-4 text-center"
              style={{
                borderRight:
                  i < stats.length - 1 ? '1px solid var(--border)' : undefined,
              }}
            >
              <span
                className="text-3xl font-bold text-grad-blue"
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                <AnimatedCounter target={s.target} suffix={s.suffix} />
              </span>
              <span className="t-muted text-sm">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
