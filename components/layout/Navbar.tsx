'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, CalendarCheck } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-md bg-white/80 dark:bg-gray-950/80 border-b border-gray-100 dark:border-gray-800 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-[#185FA5] rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
              <path d="M12 2L4 7v5l8 5 8-5V7L12 2z" fill="white" opacity="0.9" />
              <path d="M4 12l8 5 8-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <span
            className="text-lg font-semibold"
            style={{ letterSpacing: '-0.03em', fontFamily: 'var(--font-syne)' }}
          >
            <span className="text-[#185FA5]">Hawk</span>
            <span>Lab</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`relative text-sm transition-colors duration-200 group ${
                  pathname === href
                    ? 'text-[#185FA5]'
                    : 'text-gray-500 hover:text-[#185FA5]'
                }`}
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                {label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-[#185FA5] transition-all duration-200 ${
                    pathname === href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/booking">
            <Button
              className="rounded-full px-5 text-sm font-medium cursor-pointer transition-transform hover:scale-[1.03]"
              style={{
                background: '#EF9F27',
                color: '#042C53',
                fontFamily: 'var(--font-dm-sans)',
              }}
            >
              <CalendarCheck className="w-4 h-4 mr-2" />
              Book a Service
            </Button>
          </Link>
        </div>

        {/* Mobile menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu">
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 pt-12">
            <ul className="flex flex-col gap-2">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      pathname === href
                        ? 'bg-[#E6F1FB] text-[#185FA5]'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 px-4">
              <Link href="/booking" onClick={() => setIsOpen(false)}>
                <Button
                  className="w-full rounded-full font-medium"
                  style={{ background: '#EF9F27', color: '#042C53' }}
                >
                  <CalendarCheck className="w-4 h-4 mr-2" />
                  Book a Service
                </Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
