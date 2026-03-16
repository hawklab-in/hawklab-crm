'use client'

import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const handler = () => {
      const el = document.documentElement
      const scrolled = el.scrollTop
      const total = el.scrollHeight - el.clientHeight
      setWidth(total > 0 ? (scrolled / total) * 100 : 0)
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 h-[2px] z-[60] pointer-events-none"
      style={{
        width: `${width}%`,
        background: 'linear-gradient(to right, #185FA5, #EF9F27)',
        transition: 'width 0.05s linear',
      }}
    />
  )
}
