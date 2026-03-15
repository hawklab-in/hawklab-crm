import Link from 'next/link'
import { CalendarCheck, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function CTABanner() {
  return (
    <section
      className="py-20 px-6 text-center"
      style={{ background: '#042C53' }}
    >
      <div className="max-w-2xl mx-auto">
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-4 heading-display"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Ready to fix it? Let&apos;s talk.
        </h2>
        <p
          className="text-white/60 text-base mb-10"
          style={{ fontFamily: 'var(--font-dm-sans)' }}
        >
          Book a service online or reach us instantly on WhatsApp.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
          <a
            href="https://wa.me/919XXXXXXXXX?text=Hi%20HawkLab%2C%20I%20need%20IT%20support."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              className="rounded-full px-8 font-medium text-base bg-white text-[#042C53] hover:bg-white/90 transition-transform hover:scale-[1.03]"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              <MessageCircle className="w-5 h-5 mr-2 text-[#25D366]" />
              Chat on WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
