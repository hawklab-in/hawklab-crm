import Link from 'next/link'
import { Zap, Receipt, Globe, ShieldCheck, ArrowRight, ArrowUpRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import Logo from '@/components/ui/Logo'

const features = [
  { icon: Zap,        title: 'Fast Turnaround',      desc: 'Most repairs same-day or next-day. No delays.' },
  { icon: Receipt,    title: 'Transparent Pricing',   desc: 'You get a quote upfront. No hidden charges ever.' },
  { icon: Globe,      title: 'Remote + On-Site',      desc: 'Coimbatore office + remote support across India.' },
  { icon: ShieldCheck,title: 'Trusted & Verified',    desc: 'Proven track record with 50+ satisfied clients.' },
]

export default function WhyHawkLab() {
  return (
    <section className="section-pad" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="wrap">
        <div className="lg:grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: Visual panel ── */}
          <div
            className="relative rounded-3xl overflow-hidden mb-12 lg:mb-0"
            style={{
              aspectRatio: '4/3',
              background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(24,95,165,0.35), transparent), #0D1117',
            }}
          >
            <div className="absolute inset-0 bg-dot-grid bg-dot-28" style={{ opacity: 0.4 }} />

            {/* Card A */}
              <div className="absolute top-6 left-6 card-glass p-4 rounded-xl animate-float pointer-events-none" style={{ willChange: 'transform' }}>
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck size={14} className="text-green-400" />
                <span className="text-xs text-white">Monitoring Active</span>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px]" style={{ color: 'var(--text-3)' }}>Uptime</span>
                  <div className="flex-1 h-1.5 rounded-full" style={{ backgroundColor: 'var(--border)' }}>
                    <div className="h-full rounded-full bg-green-400" style={{ width: '98%' }} />
                  </div>
                  <span className="text-[10px] text-green-400">98%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px]" style={{ color: 'var(--text-3)' }}>Response</span>
                  <div className="flex-1 h-1.5 rounded-full" style={{ backgroundColor: 'var(--border)' }}>
                    <div className="h-full rounded-full" style={{ width: '85%', backgroundColor: '#185FA5' }} />
                  </div>
                  <span className="text-[10px]" style={{ color: '#185FA5' }}>&lt;2h</span>
                </div>
              </div>
            </div>

            {/* Card B */}
            <div className="absolute bottom-6 right-6 card-glass p-4 rounded-xl animate-float-delayed pointer-events-none" style={{ willChange: 'transform' }}>
              <p className="text-[10px] t-muted">Avg Response</p>
              <p
                className="text-2xl text-grad-blue mt-1"
                style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}
              >
                &lt; 2 hrs
              </p>
            </div>

            {/* Card C */}
            <span className="absolute top-6 right-6 badge-green">● 98% Satisfaction</span>

            {/* Center watermark logo */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ opacity: 0.05 }}>
              <Logo variant="white" size={120} />
            </div>
          </div>

          {/* ── Right: Content ── */}
          <div>
            <SectionHeader
              label="WHY HAWKLAB"
              title="Local expertise."
              gradientWord="Professional results."
              subtitle="We're your neighborhood IT partner — not a call center."
              align="left"
            />

            <div className="mt-10 space-y-6">
              {features.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-4">
                  <div className="icon-md icon-blue flex-shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-white font-medium text-[15px]" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                      {title}
                    </p>
                    <p className="t-muted text-sm mt-1">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex gap-4 flex-wrap">
              <Link href="/booking" className="btn-primary">
                Get Free Quote <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="btn-ghost">
                View Services <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
