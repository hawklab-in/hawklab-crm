'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Only render after mount — prevents hydration mismatch
  useEffect(() => setMounted(true), [])

  if (!mounted) {
    // Render same-size placeholder to avoid layout shift
    return (
      <div
        className="w-9 h-9 rounded-xl border border-[var(--border)]
                   bg-[var(--bg-card)] animate-pulse"
        aria-hidden="true"
      />
    )
  }

  const isDark = theme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="w-9 h-9 rounded-xl border border-[var(--border)]
                 bg-[var(--bg-card)] flex items-center justify-center
                 text-[var(--text-2)] hover:border-[var(--border-2)]
                 hover:text-[var(--text)] transition-all duration-200"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      {isDark
        ? <Sun size={15} strokeWidth={1.8} />
        : <Moon size={15} strokeWidth={1.8} />
      }
    </button>
  )
}
