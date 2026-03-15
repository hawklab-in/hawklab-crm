'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CalendarCheck, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const trustBadges = [
  '⚡ Same-Day Support',
  '🔧 100+ Devices Fixed',
  '🛡️ Business Trusted',
  '📍 Coimbatore + Remote',
]

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: '#042C53' }}
    >
      {/* Dot-grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(24,95,165,0.35) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-32 md:py-48 text-center">
        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-8"
            style={{ background: '#EF9F27', color: '#042C53', fontFamily: 'var(--font-dm-sans)' }}
          >
            🦅 Coimbatore&apos;s IT Experts
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          className="text-5xl md:text-7xl font-bold text-white mb-6 heading-display"
          style={{ fontFamily: 'var(--font-syne)' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Sharp Tech.
          <br />
          <span style={{ color: '#85B7EB' }}>Swift Solutions.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto"
          style={{ fontFamily: 'var(--font-dm-sans)', lineHeight: 1.7 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Hardware. Software. Repairs. Automation. CCTV. All under one roof.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <Link href="/booking">
            <Button
              size="lg"
              className="rounded-full px-8 font-medium text-base transition-transform hover:scale-[1.03]"
              style={{ background: '#EF9F27', color: '#042C53', fontFamily: 'var(--font-dm-sans)' }}
            >
              <CalendarCheck className="w-5 h-5 mr-2" />
              Book a Service
            </Button>
          </Link>
          <Link href="/services">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 font-medium text-base border-white/40 text-white hover:bg-white/10 hover:text-white"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              View Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {trustBadges.map((badge) => (
            <span
              key={badge}
              className="px-4 py-1.5 rounded-full text-sm text-white/70"
              style={{ background: 'rgba(255,255,255,0.08)', fontFamily: 'var(--font-dm-sans)' }}
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
