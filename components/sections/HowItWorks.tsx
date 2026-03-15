import { ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '1',
    title: 'Book Online',
    desc: 'Fill out our simple booking form in under 2 minutes. Choose your service and describe the issue.',
  },
  {
    number: '2',
    title: 'We Diagnose',
    desc: 'Our expert assesses your issue remotely or visits on-site — whichever works best for you.',
  },
  {
    number: '3',
    title: 'Problem Solved',
    desc: 'Fixed, tested, and delivered with a full report. We keep you informed every step of the way.',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p
            className="text-xs font-medium uppercase tracking-widest mb-3"
            style={{ color: '#185FA5', fontFamily: 'var(--font-dm-sans)' }}
          >
            How It Works
          </p>
          <h2
            className="text-3xl md:text-4xl font-semibold text-[#042C53] heading-section"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            Three simple steps
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-start justify-center gap-0">
          {steps.map((step, i) => (
            <div key={step.number} className="flex md:flex-col items-start md:items-center flex-1">
              <div className="flex md:flex-col items-center gap-4 md:gap-0 w-full">
                {/* Number circle */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-lg font-bold"
                  style={{
                    background: '#E6F1FB',
                    color: '#185FA5',
                    fontFamily: 'var(--font-syne)',
                  }}
                >
                  {step.number}
                </div>

                {/* Arrow between steps (desktop) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:flex flex-1 items-center justify-center mt-[-24px] mb-4 w-full px-4">
                    <div className="flex-1 h-px" style={{ background: '#E6F1FB' }} />
                    <ArrowRight className="w-4 h-4 mx-1" style={{ color: '#185FA5' }} />
                    <div className="w-4 h-px" style={{ background: '#E6F1FB' }} />
                  </div>
                )}

                <div className="md:text-center px-2 md:px-4 pb-8 md:pb-0 md:mt-4">
                  <h3
                    className="font-semibold text-[#042C53] text-base mb-2"
                    style={{ fontFamily: 'var(--font-syne)' }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-[#888780] text-sm leading-relaxed"
                    style={{ fontFamily: 'var(--font-dm-sans)' }}
                  >
                    {step.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
