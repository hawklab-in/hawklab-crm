'use client'

import { ClipboardList, Search, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeader from '@/components/ui/SectionHeader'

const steps = [
  { icon: ClipboardList, number: '01', title: 'Book Online',    desc: 'Fill our 2-min form. Choose your service and describe the issue.',                       badge: '~2 minutes' },
  { icon: Search,        number: '02', title: 'We Diagnose',    desc: 'Our expert assesses remotely or visits on-site at your location.',                        badge: 'Same day'   },
  { icon: CheckCircle2,  number: '03', title: 'Problem Solved', desc: 'Fixed, tested, and documented. We follow up to make sure it works.',                      badge: 'Confirmed'  },
]

export default function HowItWorks() {
  return (
    <section className="section-pad bg-alt">
      <div className="wrap">
        <SectionHeader
          label="THE PROCESS"
          title="Simple. Fast."
          gradientWord="Reliable."
          subtitle="Three steps from problem to solved."
          align="center"
        />

        <div className="md:grid md:grid-cols-3 gap-6 mt-16 relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden md:block absolute top-[48px] left-[16.6%] right-[16.6%] h-px"
            style={{ borderTop: '1px dashed rgba(24,95,165,0.30)', zIndex: 0 }}
          />

          {steps.map(({ icon: Icon, number, title, desc, badge }, i) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="card p-8 text-center relative z-10 mb-4 md:mb-0"
            >
              {/* Step number with dashed ring */}
              <div className="flex items-center justify-center mb-2">
                <div className="p-2 rounded-full" style={{ border: '2px dashed rgba(24,95,165,0.15)' }}>
                  <div
                    className="w-[60px] h-[60px] rounded-full flex items-center justify-center mx-auto"
                    style={{ border: '2px solid rgba(24,95,165,0.30)', backgroundColor: 'var(--hawk-faint)' }}
                  >
                    <span
                      className="text-grad-blue text-2xl"
                      style={{ fontFamily: 'var(--font-syne)', fontWeight: 800 }}
                    >
                      {number}
                    </span>
                  </div>
                </div>
              </div>

              <div className="icon-lg icon-blue mx-auto mt-6">
                <Icon size={28} />
              </div>

              <h3
                className="text-white text-xl mt-5"
                style={{ fontFamily: 'var(--font-syne)', fontWeight: 600 }}
              >
                {title}
              </h3>
              <p className="t-muted text-sm mt-2 leading-relaxed">{desc}</p>
              <span className="badge-blue mt-4 mx-auto w-fit inline-flex">{badge}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
