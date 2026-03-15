import { Zap, Receipt, Globe, ShieldCheck } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Fast Turnaround',
    desc: 'Most repairs same day or next day. We respect your time.',
  },
  {
    icon: Receipt,
    title: 'Transparent Pricing',
    desc: 'No hidden charges. You get a quote before we start.',
  },
  {
    icon: Globe,
    title: 'Remote + On-Site',
    desc: 'Coimbatore office + remote support anywhere in India.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted & Verified',
    desc: 'Proven track record with businesses and individuals.',
  },
]

export default function WhyHawkLab() {
  return (
    <section className="py-24 px-6" style={{ background: '#F8F7F4' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 items-center">
          {/* Left column */}
          <div>
            <p
              className="text-xs font-medium uppercase tracking-widest mb-3"
              style={{ color: '#185FA5', fontFamily: 'var(--font-dm-sans)' }}
            >
              Why HawkLab
            </p>
            <h2
              className="text-3xl md:text-4xl font-semibold text-[#042C53] mb-5 heading-section"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Local expertise.
              <br />
              Professional standards.
            </h2>
            <p
              className="text-[#888780] text-base leading-relaxed"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              Based in Coimbatore with a deep understanding of local businesses and their tech
              needs — we deliver enterprise-grade IT services with the responsiveness only a 
              dedicated local partner can offer. No call centres. No waiting queues. Just real 
              expertise, fast.
            </p>
          </div>

          {/* Right column */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-3 items-start">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: '#FAEEDA' }}
                >
                  <Icon className="w-5 h-5" style={{ color: '#EF9F27' }} />
                </div>
                <div>
                  <h4
                    className="font-medium text-[#2C2C2A] text-sm mb-1"
                    style={{ fontFamily: 'var(--font-dm-sans)' }}
                  >
                    {title}
                  </h4>
                  <p
                    className="text-[#888780] text-xs leading-relaxed"
                    style={{ fontFamily: 'var(--font-dm-sans)' }}
                  >
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
