interface PageHeaderProps {
  title: string
  subtitle?: string
  action?: React.ReactNode
}

/** Consistent header used at the top of all dashboard pages. */
export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-bold bg-brand-gradient bg-clip-text text-transparent">
          {title}
        </h1>
        {subtitle && <p className="mt-1 text-sm text-[var(--text-muted)]">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
