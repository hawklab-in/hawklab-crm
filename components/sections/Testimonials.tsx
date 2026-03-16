'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

const testimonials = [
  {
    initials: 'RK', name: 'Ramesh K.',  role: 'Owner, Textile Business', service: 'CCTV & Networking',
    quote: 'HawkLab installed our cameras and network in one day. Clean work and totally transparent pricing.',
  },
  {
    initials: 'PS', name: 'Priya S.',   role: 'Student, PSG College',    service: 'Laptop Repair',
    quote: 'Screen broke before my submission deadline. HawkLab fixed it same-day. Genuinely lifesaving.',
  },
  {
    initials: 'AM', name: 'Arun M.',    role: 'IT Manager, Manufacturing', service: 'IT Support AMC',
    quote: 'Six months into our AMC and response time has been excellent. They understand our setup well.',
  },
]

export default function Testimonials() {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (paused) return
    timerRef.current = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 5000)
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [paused])

  const t = testimonials[idx]

  return (
    <section className="section-pad bg-alt">
      <div className="wrap">
        <SectionHeader
          label="TESTIMONIALS"
          title="Trusted by clients"
          gradientWord="across Tamil Nadu"
          align="center"
        />

        <div
          className="max-w-2xl mx-auto mt-12 relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
              className="card-grad p-8 relative overflow-hidden rounded-2xl"
            >
              {/* Decorative quote */}
              <span
                className="absolute -top-2 left-4 pointer-events-none select-none leading-none"
                style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: '8rem', color: 'rgba(24,95,165,0.05)' }}
                aria-hidden="true"
              >
                &ldquo;
              </span>

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <p
                className="text-[var(--text-2)] italic leading-8 mt-6 relative z-10"
                style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 300 }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Divider */}
              <div className="mt-8 pt-8 flex items-center gap-4" style={{ borderTop: '1px solid var(--border)' }}>
                {/* Avatar */}
                <div
                  className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold"
                  style={{
                    background: 'linear-gradient(135deg, #185FA5, #042C53)',
                    fontFamily: 'var(--font-syne)',
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{t.name}</p>
                  <p className="t-muted text-xs">{t.role}</p>
                </div>
                <span className="badge-blue ml-auto">{t.service}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Testimonial ${i + 1}`}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === idx ? '24px' : '8px',
                  height: '8px',
                  backgroundColor: i === idx ? '#185FA5' : 'var(--border-2)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
