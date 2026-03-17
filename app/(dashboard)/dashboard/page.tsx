import { Suspense } from 'react'
import { prisma } from '@/lib/prisma'
import { KPICardsSkeleton, TicketTableSkeleton } from '@/components/shared/skeletons'

export const revalidate = 60
export const dynamic = 'force-dynamic'

type Kpi = {
  label: string
  value: string
  subtitle: string
}

async function KPICards() {
  const [openTickets, avgResolutionMinutes, slaBreached, outstandingInvoices] = await Promise.all([
    prisma.ticket.count({ where: { status: { in: ['OPEN', 'IN_PROGRESS', 'PENDING_CLIENT'] } } }),
    prisma.timeEntry.aggregate({ _avg: { minutes: true } }),
    prisma.ticket.count({ where: { slaBreached: true } }),
    prisma.invoice.count({ where: { status: { in: ['SENT', 'OVERDUE'] } } }),
  ])

  const slaPercent = openTickets === 0 ? 100 : Math.max(0, Math.round((1 - slaBreached / openTickets) * 100))

  const cards: Kpi[] = [
    { label: 'Open Tickets', value: String(openTickets), subtitle: 'Across all priorities' },
    { label: 'Avg Resolution', value: `${Math.round(avgResolutionMinutes._avg.minutes ?? 0)}m`, subtitle: 'Based on tracked time' },
    { label: 'SLA Compliance', value: `${slaPercent}%`, subtitle: 'Current response SLA health' },
    { label: 'Outstanding Invoices', value: String(outstandingInvoices), subtitle: 'Sent and overdue invoices' },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className="glass-card relative overflow-hidden p-6">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[rgba(79,110,247,0.1)] blur-2xl" />
          <p className="text-sm text-[var(--text-muted)]">{card.label}</p>
          <p className="mt-1 bg-brand-gradient bg-clip-text text-4xl font-bold font-display text-transparent">{card.value}</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">{card.subtitle}</p>
        </div>
      ))}
    </div>
  )
}

async function RecentTickets() {
  const tickets = await prisma.ticket.findMany({
    orderBy: { createdAt: 'desc' },
    take: 10,
    include: { client: true },
  })

  return (
    <div className="glass-card overflow-hidden">
      <table className="w-full text-sm">
        <thead className="border-b border-border bg-elevated">
          <tr className="text-left text-[var(--text-secondary)]">
            <th className="px-4 py-3">Title</th>
            <th className="px-4 py-3">Client</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket: { id: string; title: string; status: string; client: { name: string } }) => (
            <tr key={ticket.id} className="border-b border-border last:border-0">
              <td className="px-4 py-3">{ticket.title}</td>
              <td className="px-4 py-3 text-[var(--text-secondary)]">{ticket.client.name}</td>
              <td className="px-4 py-3 text-[var(--text-secondary)]">{ticket.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <button className="rounded-xl bg-brand-gradient px-4 py-2 text-sm font-semibold text-white shadow-glow">New Ticket</button>
        <button className="rounded-xl border border-border bg-surface px-4 py-2 text-sm">New Client</button>
        <button className="rounded-xl border border-border bg-surface px-4 py-2 text-sm">New Invoice</button>
      </div>
      <Suspense fallback={<KPICardsSkeleton />}>
        <KPICards />
      </Suspense>
      <Suspense fallback={<TicketTableSkeleton />}>
        <RecentTickets />
      </Suspense>
    </div>
  )
}
