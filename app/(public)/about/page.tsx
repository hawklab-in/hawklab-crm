import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CTABanner from '@/components/sections/CTABanner'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { Zap, DollarSign, Users, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About HawkLab',
  description:
    "Learn about HawkLab — Coimbatore's full-service IT company founded to deliver sharp technology and swift solutions to individuals and businesses across India.",
}

const VALUES = [
  { icon: Zap,        title: 'Swift Response',        desc: 'We respond within 2 hours and aim for same-day resolution on most issues.' },
  { icon: DollarSign, title: 'Transparent Pricing',   desc: 'No surprise bills. We quote upfront and stick to it.' },
  { icon: Users,      title: 'Long-term Partnership', desc: 'We build relationships, not just fix tickets. Your IT partner for the long run.' },
  { icon: Shield,     title: 'Security-first',        desc: 'Everything we build and deploy follows security best practices.' },
]

const STATS = [
  { value: 500, suffix: '+', label: 'Devices Repaired' },
  { value: 100, suffix: '+', label: 'Business Clients' },
  { value: 8,   suffix: '',  label: 'Service Categories' },
  { value: 2,   suffix: 'h', label: 'Avg Response Time' },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* Hero */}
        <section className="page-hero-pad bg-hero bg-dot-grid relative overflow-hidden">
          <div className="wrap relative z-10 text-center">
            <span className="badge-blue mb-4 inline-block">About us</span>
            <h1 className="h-hero font-display mb-5">
              Sharp Tech.{' '}
              <span className="text-grad-blue">Swift Solutions.</span>
            </h1>
            <p className="t-muted max-w-2xl mx-auto text-lg">
              HawkLab is Coimbatore&apos;s full-service IT partner — delivering enterprise-grade
              technology to businesses of every size since 2019.
            </p>
          </div>
        </section>

        {/* Story + stats */}
        <section className="section-pad bg-[var(--bg)]">
          <div className="wrap">
            <div className="grid md:grid-cols-2 gap-14 items-center">
              <div>
                <SectionHeader label="Our story" title="From repair shop to full-service IT company" align="left" />
                <div className="space-y-4 t-muted leading-relaxed mt-6">
                  <p>
                    HawkLab was founded with a simple idea: businesses in Coimbatore and across India
                    deserve reliable, fast, and affordable IT support — without the corporate run-around.
                  </p>
                  <p>
                    We started as a small laptop repair shop and grew into a full-service IT company
                    delivering hardware, software, automation, cloud and security solutions to hundreds
                    of clients across Tamil Nadu.
                  </p>
                  <p>
                    Today, HawkLab serves individuals, SMEs and enterprises — providing personal
                    attention that large IT firms simply cannot offer.
                  </p>
                </div>
                <Link href="/booking" className="btn-primary inline-flex px-6 py-2.5 mt-8">
                  Book a Service
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {STATS.map(({ value, suffix, label }) => (
                  <div key={label} className="card p-6 text-center">
                    <div className="font-display text-3xl font-bold text-grad-blue mb-1">
                      <AnimatedCounter target={value} suffix={suffix} />
                    </div>
                    <p className="text-xs t-muted">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-pad bg-alt">
          <div className="wrap">
            <SectionHeader label="Our values" title="What we stand for" align="center" />
            <div className="grid sm:grid-cols-2 gap-5 mt-12 max-w-3xl mx-auto">
              {VALUES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="card p-6 flex gap-4">
                  <div className="icon-md shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 icon-blue" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-[var(--fg)] mb-1">{title}</h3>
                    <p className="text-sm t-muted leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Join network */}
        <section className="section-pad bg-[var(--bg)]">
          <div className="wrap text-center max-w-2xl mx-auto">
            <SectionHeader
              label="Join us"
              title="Join our freelancer network"
              subtitle="Are you a skilled technician, developer or IT professional? Join HawkLab's network and get access to projects across Tamil Nadu."
              align="center"
            />
            <Link href="/partner" className="btn-primary inline-flex px-8 py-3 mt-8">
              Apply to Join
            </Link>
          </div>
        </section>

        <CTABanner />
      </main>
      <Footer />
    </>
  )
}
