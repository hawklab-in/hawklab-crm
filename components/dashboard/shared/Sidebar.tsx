'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BarChart3,
  BookOpen,
  Building2,
  LayoutDashboard,
  Receipt,
  Settings,
  Shield,
  Ticket,
  Users,
} from 'lucide-react'

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/tickets', label: 'Tickets', icon: Ticket },
  { href: '/clients', label: 'Clients', icon: Building2 },
  { href: '/assets', label: 'Assets', icon: Shield },
  { href: '/invoices', label: 'Invoices', icon: Receipt },
  { href: '/kb', label: 'KB', icon: BookOpen },
  { href: '/team', label: 'Team', icon: Users },
  { href: '/reports', label: 'Reports', icon: BarChart3 },
  { href: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex h-full w-[260px] flex-col border-r border-border bg-surface p-4">
      <div className="mb-6 text-lg font-bold font-display bg-brand-gradient bg-clip-text text-transparent">HelpDeskIQ</div>
      <nav className="space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                active
                  ? 'border-l-2 border-accent bg-[rgba(79,110,247,0.1)] text-white'
                  : 'text-[var(--text-secondary)] hover:bg-elevated hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>
      <div className="mt-auto rounded-lg border border-border bg-elevated p-3 text-xs text-[var(--text-secondary)]">
        <p className="font-medium text-[var(--text-primary)]">Signed in</p>
        <p>Profile</p>
        <p>Logout</p>
      </div>
    </aside>
  )
}
