'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { useTheme } from 'next-themes'
import { Menu, X, Sun, Moon, CalendarCheck, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '@/components/ui/Logo'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Services',  href: '/services' },
  { label: 'Products',  href: '/products' },
  { label: 'About',     href: '/about' },
  { label: 'Blog',      href: '/blog' },
  { label: 'Portfolio', href: 'https://vaishal.hawklab.in' },
  { label: 'Contact',   href: '/contact' },
]

export default function Navbar() {
  const pathname  = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const { theme, setTheme }     = useTheme()
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  // Scroll detection
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Lock body scroll when mobile nav open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      {/* ── DESKTOP NAVBAR ── */}
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-[var(--bg)]/90 backdrop-blur-xl border-b border-[var(--border)]'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        <div className="wrap h-16 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0" aria-label="HawkLab home">
            <Logo variant="color" size={28} />
          </Link>

          {/* Center nav — desktop */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map(link => {
              const isExternal = link.href.startsWith('http')
              const isActive = !isExternal && (pathname === link.href || pathname.startsWith(link.href + '/'))
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className={cn(
                    'relative px-4 py-2 text-sm font-body rounded-lg',
                    'transition-colors duration-200',
                    isActive
                      ? 'text-[var(--text)]'
                      : 'text-[var(--text-2)] hover:text-[var(--text)]'
                  )}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-[var(--bg-card)]
                                 border border-[var(--border)] rounded-lg -z-10"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">

            {/* Theme toggle */}
            {isClient && theme ? (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="w-9 h-9 rounded-xl border border-[var(--border)]
                           bg-[var(--bg-card)] flex items-center justify-center
                           text-[var(--text-2)] hover:text-[var(--text)]
                           hover:border-[var(--border-2)] transition-all duration-200"
                aria-label="Toggle theme"
              >
                {theme === 'dark'
                  ? <Sun size={14} strokeWidth={1.8} />
                  : <Moon size={14} strokeWidth={1.8} />
                }
              </button>
            ) : (
              <div className="w-9 h-9 rounded-xl bg-[var(--bg-card)]
                              border border-[var(--border)] animate-pulse" />
            )}

            {/* Divider */}
            <div className="hidden lg:block h-5 w-px bg-[var(--border)]" />

            {/* CTA — desktop */}
            <Link
              href="/booking"
              className="hidden lg:inline-flex btn-amber text-sm px-5 py-2.5"
            >
              <CalendarCheck size={15} strokeWidth={2} />
              Book a Service
            </Link>

            {/* Hamburger — mobile */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden w-9 h-9 rounded-xl border border-[var(--border)]
                         bg-[var(--bg-card)] flex items-center justify-center
                         text-[var(--text-2)] hover:text-[var(--text)]
                         transition-all duration-200"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={open ? 'x' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {open ? <X size={16} /> : <Menu size={16} />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE MENU OVERLAY ── */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-40 bg-[var(--bg)] flex flex-col lg:hidden"
          >
            {/* Mobile header */}
            <div className="flex items-center justify-between h-16 px-4
                            border-b border-[var(--border)]">
              <Logo variant="color" size={26} />
              <button
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-xl border border-[var(--border)]
                           flex items-center justify-center text-[var(--text-2)]"
              >
                <X size={16} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
              {NAV_LINKS.map((link, i) => {
                const isExternal = link.href.startsWith('http')
                const isActive = !isExternal && (pathname === link.href || pathname.startsWith(link.href + '/'))
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className={cn(
                        'flex items-center justify-between',
                        'px-4 py-3.5 rounded-xl text-base font-body',
                        'border transition-all duration-200',
                        isActive
                          ? 'bg-hawk-faint border-hawk-blue/30 text-[var(--text)]'
                          : 'border-transparent text-[var(--text-2)] hover:bg-[var(--bg-card)] hover:text-[var(--text)]'
                      )}
                    >
                      {link.label}
                      <ChevronDown size={14} className="rotate-[-90deg] opacity-40" />
                    </Link>
                  </motion.div>
                )
              })}
            </nav>

            {/* Mobile footer */}
            <div className="px-4 pb-8 pt-4 border-t border-[var(--border)] space-y-3">
              <Link
                href="/booking"
                onClick={() => setOpen(false)}
                className="btn-amber w-full justify-center py-3.5 text-base"
              >
                <CalendarCheck size={18} />
                Book a Service
              </Link>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2
                           w-full py-3.5 rounded-full text-sm font-body font-medium
                           border border-green-600/50 text-green-400
                           hover:bg-green-900/20 transition-all duration-200"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

