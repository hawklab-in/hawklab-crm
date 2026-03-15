const testimonials = [
  {
    name: 'Ramesh K.',
    role: 'Owner, Textile Shop',
    service: 'CCTV & Networking',
    quote:
      'HawkLab set up our CCTV and office network in one day. The work was clean and the pricing was totally transparent. Highly recommend.',
  },
  {
    name: 'Priya S.',
    role: 'Student, PSG College',
    service: 'Laptop Repair',
    quote:
      'Got my laptop repaired the same day before my submission deadline. Screen replaced perfectly. Affordable and fast.',
  },
  {
    name: 'Arun M.',
    role: 'IT Manager, Manufacturing Co.',
    service: 'IT Support AMC',
    quote:
      'We moved to HawkLab AMC 6 months ago. Response time is excellent and they understand our setup well. Worth every rupee.',
  },
]

function Stars() {
  return (
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <span key={i} style={{ color: '#EF9F27' }}>★</span>
      ))}
    </div>
  )
}

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
  return (
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold text-white shrink-0"
      style={{ background: '#185FA5', fontFamily: 'var(--font-syne)' }}
    >
      {initials}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p
            className="text-xs font-medium uppercase tracking-widest mb-3"
            style={{ color: '#185FA5', fontFamily: 'var(--font-dm-sans)' }}
          >
            What Clients Say
          </p>
          <h2
            className="text-3xl md:text-4xl font-semibold text-[#042C53] heading-section"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            Trusted across Coimbatore
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, service, quote }) => (
            <div
              key={name}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
            >
              <Stars />
              <p
                className="text-[#2C2C2A] text-sm leading-relaxed italic mb-6"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                &ldquo;{quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <Avatar name={name} />
                <div>
                  <p
                    className="text-sm font-medium text-[#042C53]"
                    style={{ fontFamily: 'var(--font-dm-sans)' }}
                  >
                    {name}
                  </p>
                  <p
                    className="text-xs text-[#888780]"
                    style={{ fontFamily: 'var(--font-dm-sans)' }}
                  >
                    {role}
                  </p>
                </div>
                <span
                  className="ml-auto text-xs px-2 py-1 rounded-full"
                  style={{ background: '#E6F1FB', color: '#185FA5', fontFamily: 'var(--font-dm-sans)' }}
                >
                  {service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
