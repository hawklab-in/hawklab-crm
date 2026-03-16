import Link from 'next/link'
import { AlertTriangle, House, Briefcase, CalendarCheck, Phone, Search } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404 — Page Not Found',
}

const quickLinks = [
  { icon: House, label: 'Go Home', href: '/' },
  { icon: Briefcase, label: 'Services', href: '/services' },
  { icon: CalendarCheck, label: 'Book', href: '/booking' },
  { icon: Phone, label: 'Contact', href: '/contact' },
]

export default function NotFound() {
  return (
    <div className="bg-hero min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Giant 404 watermark */}
      <span
        className="absolute select-none pointer-events-none animate-float"
        style={{
          fontFamily: 'var(--font-syne)',
          fontWeight: 800,
          fontSize: '22vw',
          color: 'rgba(255,255,255,0.03)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          lineHeight: 1,
        }}
        aria-hidden="true"
      >
        404
      </span>

      <div className="relative z-10 text-center max-w-lg w-full">
        <AlertTriangle
          size={48}
          className="mx-auto text-amber-400 mb-6 animate-pulse-slow"
        />
        <h1
          className="text-4xl text-white"
          style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}
        >
          Page Not Found
        </h1>
        <p className="t-muted text-center max-w-sm mx-auto mt-4 text-sm">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let us point you in
          the right direction.
        </p>

        {/* Quick links */}
        <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto mt-10">
          {quickLinks.map(({ icon: Icon, label, href }) => (
            <Link
              key={href}
              href={href}
              className="card-hover p-4 text-center cursor-pointer group block"
            >
              <div className="icon-md icon-blue mx-auto mb-3">
                <Icon size={20} />
              </div>
              <span className="text-sm text-white">{label}</span>
            </Link>
          ))}
        </div>

        {/* Search */}
        <div className="relative mt-8 max-w-xs mx-auto">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--text-3)' }}
          />
          <input
            type="search"
            placeholder="Search services..."
            className="input-dark pl-10 rounded-full"
          />
        </div>
      </div>
    </div>
  )
}
