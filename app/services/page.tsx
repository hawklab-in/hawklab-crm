import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CTABanner from '@/components/sections/CTABanner'
import SectionHeader from '@/components/ui/SectionHeader'
import ServiceIcon from '@/components/ui/ServiceIcon'
import GradientThumb from '@/components/ui/GradientThumb'
import { SafeImage } from '@/components/ui/SafeImage'
import { ArrowUpRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services',
  description:
    "Explore HawkLab's IT services — website development, CRM and e-commerce systems, software, cloud, automation and managed IT support in Coimbatore.",
}

const SERVICES = [
  {
    slug: 'hardware-sales',
    title: 'Hardware Sales',
    description: 'Laptops, desktops, peripherals and networking hardware sourced from top brands at competitive prices.',
    image: '/images/services/hardware-sales.svg',
    gradient: 'thumb-blue',
    highlights: ['Genuine products', 'Warranty support', 'Enterprise bulk orders'],
  },
  {
    slug: 'laptop-repair',
    title: 'Laptop & PC Repair',
    description: 'Screen replacement, motherboard repair, data recovery, virus removal, and hardware upgrades.',
    image: '/images/services/laptop-repair.svg',
    gradient: 'thumb-teal',
    highlights: ['Same-day turnaround', '90-day repair warranty', 'All brands'],
  },
  {
    slug: 'it-support-amc',
    title: 'IT Support & AMC',
    description: 'Annual Maintenance Contracts for businesses — proactive monitoring, remote and on-site support.',
    image: '/images/services/it-support-amc.svg',
    gradient: 'thumb-purple',
    highlights: ['Dedicated engineer', 'Priority response', 'Monthly reports'],
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    description: 'Custom web apps, internal tools, CRMs, ERPs and automation dashboards tailored to your business.',
    image: '/images/services/software-development.svg',
    gradient: 'thumb-blue',
    highlights: ['Next.js & React', 'Supabase & cloud', 'Full-stack delivery'],
  },
  {
    slug: 'website-development',
    title: 'Website Development',
    description: 'Static and dynamic website development for businesses, portfolios and online storefronts.',
    image: '/images/services/website-development.svg',
    gradient: 'thumb-blue',
    highlights: ['Responsive UI', 'SEO-friendly build', 'Payment and booking integration'],
  },
  {
    slug: 'crm-ecommerce-development',
    title: 'CRM & E-commerce Development',
    description: 'Custom CRM systems and e-commerce stores that automate lead management, sales, and customer service.',
    image: '/images/services/crm-ecommerce-development.svg',
    gradient: 'thumb-purple',
    highlights: ['Custom dashboards', 'Order management', 'Sales automation'],
  },
  {
    slug: 'automation-ai',
    title: 'Automation & AI',
    description: 'Automate repetitive workflows, integrate AI into operations, and build smart business pipelines.',
    image: '/images/services/automation-ai.svg',
    gradient: 'thumb-amber',
    highlights: ['RPA bots', 'AI integrations', 'API automation'],
  },
  {
    slug: 'cloud-networking',
    title: 'Cloud & Networking',
    description: 'Cloud migrations, VPN setup, firewall configuration, structured cabling and wireless networks.',
    image: '/images/services/cloud-networking.svg',
    gradient: 'thumb-teal',
    highlights: ['AWS / GCP / Azure', 'Network audits', 'Remote access setup'],
  },
  {
    slug: 'cctv-intercom',
    title: 'CCTV & Intercom',
    description: 'HD CCTV installation, video door phones, access control and 24/7 remote monitoring solutions.',
    image: '/images/services/cctv-intercom.svg',
    gradient: 'thumb-red',
    highlights: ['4K cameras', 'Remote viewing app', 'Night vision'],
  },
  {
    slug: 'server-setup',
    title: 'Server Setup',
    description: 'On-premises server installation, RAID configuration, NAS, Active Directory and virtualisation.',
    image: '/images/services/server-setup.svg',
    gradient: 'thumb-purple',
    highlights: ['Dell / HP servers', 'VMware & Hyper-V', 'Backup planning'],
  },
]

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Mini hero */}
        <section className="page-hero-pad bg-hero bg-dot-grid relative overflow-hidden">
          <div className="wrap relative z-10 text-center">
            <span className="badge-amber mb-4 inline-block">What we do</span>
            <h1 className="h-section font-display mb-4">
              All Your IT Needs,{' '}
              <span className="text-grad-blue">Under One Roof</span>
            </h1>
            <p className="t-muted max-w-2xl mx-auto">
              From a cracked laptop screen to a full enterprise cloud migration — HawkLab handles it all.
            </p>
          </div>
        </section>

        {/* Services grid */}
        <section className="section-pad bg-[var(--bg)]">
          <div className="wrap">
            <SectionHeader label="All services" title="Browse our services" align="center" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
              {SERVICES.map(({ slug, title, description, gradient, highlights, image }) => (
                <Link key={slug} href={`/services/${slug}`} className="group flex flex-col card card-hover overflow-hidden">
                  <GradientThumb gradientClass={gradient} className="h-36">
                    <ServiceIcon slug={slug} iconSize={32} />
                  </GradientThumb>
                  <div className="p-5 flex flex-col flex-1">
                    <h2 className="h-card font-display mb-2 group-hover:text-[var(--hawk-blue)] transition-colors">
                      {title}
                    </h2>
                    {image && (
                      <SafeImage
                        src={image}
                        alt={`${title} illustration`}
                        width={360}
                        height={140}
                        className="mb-4 h-28 w-full rounded-3xl overflow-hidden"
                      />
                    )}
                    <p className="text-sm t-muted leading-relaxed mb-4 flex-1">{description}</p>
                    <ul className="space-y-1 mb-4">
                      {highlights.map((h) => (
                        <li key={h} className="text-xs text-[var(--hawk-blue)] flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-[var(--hawk-blue)] shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center gap-1 text-xs font-medium text-[var(--hawk-blue)] group-hover:gap-2 transition-all">
                      Learn more <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTABanner />
      </main>
      <Footer />
    </>
  )
}
