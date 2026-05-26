// ✅ FIXED: /services/[slug] page — was missing, caused 404 for all service detail links
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CTABanner from '@/components/sections/CTABanner'
import ServiceIcon from '@/components/ui/ServiceIcon'
import { SafeImage } from '@/components/ui/SafeImage'
import { ChevronLeft, Check } from 'lucide-react'

const SERVICES: Record<
  string,
  {
    icon: string
    title: string
    image?: string
    description: string
    longDescription: string
    highlights: string[]
    faq: { q: string; a: string }[]
  }
> = {
  'hardware-sales': {
    icon: '🖥️',
    title: 'Hardware Sales',
    image: '/images/services/hardware-sales.svg',
    description: 'Laptops, desktops, peripherals and networking hardware at competitive prices.',
    longDescription:
      'HawkLab sources genuine hardware from authorised distributors — Dell, HP, Lenovo, Asus, Acer and more. Whether you need a single laptop or 50 workstations, we offer competitive pricing, warranty management, and post-sales support.',
    highlights: [
      'Authorised reseller for major brands',
      'Enterprise bulk order discounts',
      'Warranty support & AMC bundling',
      'IT asset management',
    ],
    faq: [
      { q: 'Do you offer EMI options?', a: 'Yes, through our financing partners for orders above ₹30,000.' },
      { q: 'Can I get a custom-spec laptop?', a: 'Yes, we can configure laptops to your exact specifications through our OEM partners.' },
    ],
  },
  'laptop-repair': {
    icon: '🔧',
    title: 'Laptop & PC Repair',
    image: '/images/services/laptop-repair.svg',
    description: 'Screen replacement, motherboard repair, data recovery and hardware upgrades.',
    longDescription:
      'Our certified technicians handle all laptop and PC repairs with genuine spare parts. We service all major brands and models. Same-day service available for common repairs. All repairs carry a 90-day warranty.',
    highlights: [
      'Same-day screen replacement',
      'Motherboard-level repair',
      'SSD upgrades & RAM expansion',
      'Data recovery services',
    ],
    faq: [
      { q: 'How long does a screen replacement take?', a: 'Most screen replacements are completed within 2–4 hours.' },
      { q: 'Is my data safe during repair?', a: 'We never format without your explicit permission. Data safety is our priority.' },
    ],
  },
  'it-support-amc': {
    icon: '🛡️',
    title: 'IT Support & AMC',
    image: '/images/services/it-support-amc.svg',
    description: 'Annual Maintenance Contracts with proactive monitoring and priority support.',
    longDescription:
      'Our AMC plans cover all your IT infrastructure — computers, servers, printers, networking equipment. A dedicated engineer handles your account with monthly health check reports and priority resolution SLAs.',
    highlights: [
      'Dedicated account engineer',
      '4-hour on-site response SLA',
      'Monthly infrastructure reports',
      'Remote monitoring included',
    ],
    faq: [
      { q: 'What does an AMC cover?', a: 'Hardware maintenance, OS updates, antivirus management, network health checks, and unlimited remote support.' },
      { q: 'What is the minimum AMC term?', a: 'Our standard AMC is 12 months with options to renew.' },
    ],
  },
  'software-development': {
    icon: '💻',
    title: 'Software Development',
    image: '/images/services/software-development.svg',
    description: 'Custom web apps, CRMs, ERPs and automation dashboards.',
    longDescription:
      'We build modern, fast and scalable web applications using Next.js, React, Supabase and cloud infrastructure. From a simple booking system to a full enterprise ERP — we design, develop, deploy and maintain it.',
    highlights: [
      'Next.js & React frontend',
      'Supabase & PostgreSQL backend',
      'CI/CD with automated deploys',
      '6-month post-launch support',
    ],
    faq: [
      { q: 'How long does a project take?', a: 'A typical web app takes 4–12 weeks depending on complexity.' },
      { q: 'Do you offer maintenance post-launch?', a: 'Yes, all projects include 6 months of bug-fix support and optional extended maintenance.' },
    ],
  },
  'website-development': {
    icon: '🌐',
    title: 'Website Development',
    image: '/images/services/website-development.svg',
    description: 'Static and dynamic website development for businesses, portfolios and online storefronts.',
    longDescription:
      'HawkLab builds modern websites that work as brochure sites, product catalogues, landing pages and dynamic web apps. We deliver SEO-friendly static pages, user-friendly content management, and secure integrations for payments, bookings and contact workflows.',
    highlights: [
      'Responsive static & dynamic sites',
      'SEO-friendly performance',
      'CMS or headless content workflows',
      'Payment, booking, and chat integration',
    ],
    faq: [
      { q: 'Can you build both static and dynamic websites?', a: 'Yes. We create fast static sites as well as dynamic web applications with forms, dashboards and e-commerce features.' },
      { q: 'Do you provide hosting and deployment?', a: 'Yes. We support Vercel, Netlify, Supabase, custom hosting, and can help with domain setup and SSL.' },
    ],
  },
  'crm-ecommerce-development': {
    icon: '🛒',
    title: 'CRM & E-commerce Development',
    image: '/images/services/crm-ecommerce-development.svg',
    description: 'Custom CRM systems and online stores that automate sales, leads and customer journeys.',
    longDescription:
      'Whether you need a CRM to track leads, automate follow-ups, or a secure e-commerce storefront with catalog, cart and payment gateway, HawkLab builds systems tailored to your business. We integrate inventory, customer communications and analytics into one easy-to-use web experience.',
    highlights: [
      'Custom CRM dashboards',
      'Online store setup & payment gateway',
      'Customer journeys & sales automation',
      'Inventory, orders, and reporting',
    ],
    faq: [
      { q: 'Can you integrate payment gateways?', a: 'Yes, we support Razorpay, Stripe, PayPal, UPI and more for secure online checkout.' },
      { q: 'Will the CRM support mobile sales teams?', a: 'Yes, we build responsive dashboards and lead management tools that work on desktop and mobile.' },
    ],
  },
  'automation-ai': {
    icon: '🤖',
    title: 'Automation & AI',
    image: '/images/services/automation-ai.svg',
    description: 'Automate workflows, integrate AI and build smart business pipelines.',
    longDescription:
      'We implement RPA bots, AI-powered document processing, API integrations and custom automation pipelines that save your team hundreds of hours per year. We work with tools like n8n, Make, Zapier and custom Python automation.',
    highlights: [
      'RPA with UiPath / n8n',
      'AI document processing',
      'WhatsApp & CRM automation',
      'Custom API integrations',
    ],
    faq: [
      { q: 'What processes can be automated?', a: 'Invoice processing, data entry, email responses, report generation, social media scheduling and much more.' },
      { q: 'How do I get started?', a: 'Book a free consultation call and we will audit your workflows for automation opportunities.' },
    ],
  },
  'cloud-networking': {
    icon: '☁️',
    title: 'Cloud & Networking',
    image: '/images/services/cloud-networking.svg',
    description: 'Cloud migrations, VPN, firewall, structured cabling and wireless networks.',
    longDescription:
      'From setting up a simple office Wi-Fi to migrating your entire infrastructure to AWS or GCP — our network engineers handle end-to-end cloud and networking projects with proper documentation and ongoing support.',
    highlights: [
      'AWS, GCP, Azure migrations',
      'Firewall & VPN configuration',
      'Structured Cat6/Cat6A cabling',
      'Wireless survey & deployment',
    ],
    faq: [
      { q: 'Can you handle a multi-site network?', a: 'Yes, we have experience with multi-location SD-WAN and MPLS deployments.' },
      { q: 'Do you offer cloud cost optimisation?', a: 'Yes, we audit existing cloud spend and implement cost-saving recommendations.' },
    ],
  },
  'cctv-intercom': {
    icon: '📷',
    title: 'CCTV & Intercom',
    image: '/images/services/cctv-intercom.svg',
    description: 'HD CCTV, video door phones, access control and remote monitoring.',
    longDescription:
      'We supply and install 2MP–8MP CCTV systems with night vision, remote viewing apps, and cloud backup. We also install video door phones, biometric access control, and boom barriers for enterprises and residences.',
    highlights: [
      '2MP to 4K camera options',
      'Remote viewing via mobile app',
      'Hikvision & Dahua authorised',
      'Biometric & RFID access control',
    ],
    faq: [
      { q: 'How many cameras do I need?', a: 'We offer a free site survey and recommend the optimal number and placement of cameras.' },
      { q: 'Is cloud storage available?', a: 'Yes, we offer NVR-based local storage as well as cloud backup options.' },
    ],
  },
  'server-setup': {
    icon: '🗄️',
    title: 'Server Setup',
    image: '/images/services/server-setup.svg',
    description: 'On-premises server installation, RAID, NAS, AD and virtualisation.',
    longDescription:
      'Whether you need a simple NAS for a small office or a full rack deployment with virtualisation for an enterprise, our server engineers deliver end-to-end hardware setup, OS installation, RAID configuration, Active Directory and backup solutions.',
    highlights: [
      'Dell / HP server authorised partner',
      'VMware ESXi & Hyper-V',
      'Active Directory & DNS',
      'Backup & disaster recovery',
    ],
    faq: [
      { q: 'Do you offer server monitoring?', a: 'Yes, 24/7 remote server monitoring is available as part of our AMC plans.' },
      { q: 'Can you migrate from physical to virtual?', a: 'Yes, we handle P2V migrations with minimal downtime.' },
    ],
  },
}

export async function generateStaticParams() {
  return Object.keys(SERVICES).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = SERVICES[slug]
  if (!service) return { title: 'Service Not Found' }
  return {
    title: service.title,
    description: service.description,
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = SERVICES[slug]

  if (!service) notFound()

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="page-hero-pad bg-hero bg-dot-grid relative overflow-hidden">
          <div className="wrap relative z-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-sm t-muted hover:text-[var(--hawk-blue)] transition-colors mb-6"
            >
              <ChevronLeft className="w-4 h-4" /> All Services
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-[var(--hawk-faint)] flex items-center justify-center shrink-0">
                <ServiceIcon slug={slug} iconSize={26} />
              </div>
              <h1 className="h-section font-display text-[var(--fg)]">{service.title}</h1>
            </div>
            <p className="t-muted text-lg max-w-2xl">{service.description}</p>
          </div>
        </section>

        {/* Content */}
        <section className="section-pad bg-[var(--bg)]">
          <div className="wrap grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-10">
              <div>
                <h2 className="font-display text-xl font-semibold text-[var(--fg)] mb-4">Overview</h2>
                <p className="t-muted leading-relaxed">{service.longDescription}</p>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="font-display text-xl font-semibold text-[var(--fg)] mb-4">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {service.faq.map(({ q, a }) => (
                    <div key={q} className="card p-5">
                      <p className="font-display font-medium text-[var(--fg)] mb-2">{q}</p>
                      <p className="text-sm t-muted leading-relaxed">{a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="card p-6">
                {service.image && (
                  <SafeImage
                    src={service.image}
                    alt={`${service.title} illustration`}
                    width={540}
                    height={220}
                    className="mb-5 h-48 w-full rounded-3xl overflow-hidden"
                  />
                )}
                <h3 className="font-display font-semibold text-[var(--fg)] mb-4">What&apos;s included</h3>
                <ul className="space-y-2.5 mb-6">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm t-muted">
                      <Check className="w-4 h-4 text-[var(--hawk-blue)] mt-0.5 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                <Link href="/booking" className="btn-amber w-full flex items-center justify-center py-2.5">
                  Book This Service
                </Link>
              </div>
            </div>
          </div>
        </section>

        <CTABanner />
      </main>
      <Footer />
    </>
  )
}
