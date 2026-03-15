import type { Metadata } from 'next'
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ContactForm from '@/components/forms/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with HawkLab for IT support, repairs, CCTV installation and more. Based in Coimbatore, serving pan-India.',
}

const contactMethods = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 9X XXXX XXXX',
    href: 'tel:+919XXXXXXXXX',
    accent: '#185FA5',
    bg: '#E6F1FB',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'support@hawklab.in',
    href: 'mailto:support@hawklab.in',
    accent: '#185FA5',
    bg: '#E6F1FB',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat now — fastest response',
    href: 'https://wa.me/919XXXXXXXXX?text=Hi%20HawkLab%2C%20I%20need%20IT%20support.',
    accent: '#25D366',
    bg: '#dcfbea',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Coimbatore, Tamil Nadu',
    href: '#',
    accent: '#EF9F27',
    bg: '#FAEEDA',
  },
]

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16 px-4" style={{ background: '#F8F7F4' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="text-xs font-medium uppercase tracking-widest mb-3"
              style={{ color: '#185FA5', fontFamily: 'var(--font-dm-sans)' }}
            >
              Get In Touch
            </p>
            <h1
              className="text-3xl md:text-4xl font-semibold text-[#042C53] heading-section"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Let&apos;s talk IT
            </h1>
            <p className="text-[#888780] mt-3 text-base" style={{ fontFamily: 'var(--font-dm-sans)' }}>
              We&apos;re available 6 days a week. WhatsApp is the fastest way to reach us.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8">
            {/* Contact methods */}
            <div className="space-y-4">
              {contactMethods.map(({ icon: Icon, label, value, href, accent, bg }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all duration-150"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: bg }}
                  >
                    <Icon className="w-5 h-5" style={{ color: accent }} />
                  </div>
                  <div>
                    <p className="text-xs text-[#888780] mb-0.5" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                      {label}
                    </p>
                    <p className="text-sm font-medium text-[#2C2C2A]" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Contact form */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
              <h2
                className="text-lg font-semibold text-[#042C53] mb-6"
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                Send a message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
