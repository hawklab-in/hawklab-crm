import Link from 'next/link'
import { Github, Linkedin, MessageCircle } from 'lucide-react'

const services = [
  { label: 'Hardware Sales', href: '/services/hardware-sales' },
  { label: 'Laptop Repair', href: '/services/laptop-repair' },
  { label: 'IT Support & AMC', href: '/services/it-support-amc' },
  { label: 'Software Development', href: '/services/software-development' },
  { label: 'Automation & AI', href: '/services/automation-ai' },
  { label: 'Cloud & Networking', href: '/services/cloud-networking' },
  { label: 'CCTV & Intercom', href: '/services/cctv-intercom' },
  { label: 'Server Setup', href: '/services/server-setup' },
]

const company = [
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'Book a Service', href: '/booking' },
  { label: 'Freelancer Network', href: '/about#freelancer' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#042C53' }} className="text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
                  <path d="M12 2L4 7v5l8 5 8-5V7L12 2z" fill="white" opacity="0.9" />
                  <path d="M4 12l8 5 8-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <span
                className="text-lg font-semibold text-white"
                style={{ fontFamily: 'var(--font-syne)', letterSpacing: '-0.03em' }}
              >
                HawkLab
              </span>
            </div>
            <p
              className="text-white/60 text-sm leading-relaxed"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              Sharp Tech. Swift Solutions.
              <br />
              Full-service IT solutions for individuals, businesses and enterprises across India.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/hawklab-in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/company/hawklab-in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3
              className="text-xs font-medium uppercase tracking-widest mb-4"
              style={{ color: '#EF9F27' }}
            >
              Services
            </h3>
            <ul className="space-y-2">
              {services.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3
              className="text-xs font-medium uppercase tracking-widest mb-4"
              style={{ color: '#EF9F27' }}
            >
              Company
            </h3>
            <ul className="space-y-2">
              {company.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3
              className="text-xs font-medium uppercase tracking-widest mb-4"
              style={{ color: '#EF9F27' }}
            >
              Get In Touch
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+919XXXXXXXXX"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  📞 +91 9X XXXX XXXX
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@hawklab.in"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  ✉️ support@hawklab.in
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919XXXXXXXXX?text=Hi%20HawkLab%2C%20I%20need%20IT%20support."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full transition-colors"
                  style={{ background: '#25D366', color: 'white' }}
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </li>
              <li className="text-sm text-white/60">
                📍 Coimbatore, Tamil Nadu
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/50 text-sm">
            © 2026 HawkLab. All rights reserved.
          </p>
          <p className="text-white/50 text-sm">
            Made with ♥ in Coimbatore
          </p>
        </div>
      </div>
    </footer>
  )
}
