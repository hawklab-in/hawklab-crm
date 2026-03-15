'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Monitor,
  Wrench,
  Headphones,
  Code2,
  Bot,
  Cloud,
  Camera,
  Server,
} from 'lucide-react'

const services = [
  { icon: Monitor, title: 'Hardware Sales', desc: 'Laptops, PCs, servers, networking gear — sourced and configured for you.', slug: 'hardware-sales' },
  { icon: Wrench, title: 'Laptop & PC Repair', desc: 'Screen, battery, keyboard, motherboard — we fix it all.', slug: 'laptop-repair' },
  { icon: Headphones, title: 'IT Support & AMC', desc: 'On-site + remote support. Annual contracts for businesses.', slug: 'it-support-amc' },
  { icon: Code2, title: 'Software Development', desc: 'Custom web apps, mobile apps, APIs and integrations.', slug: 'software-development' },
  { icon: Bot, title: 'Automation & AI', desc: 'Automate your workflows. AI agents that work while you sleep.', slug: 'automation-ai' },
  { icon: Cloud, title: 'Cloud & Networking', desc: 'AWS, Azure, VPN, firewall, cabling — complete infrastructure.', slug: 'cloud-networking' },
  { icon: Camera, title: 'CCTV & Intercom', desc: 'IP cameras, DVR/NVR, video doorbells, intercom systems.', slug: 'cctv-intercom' },
  { icon: Server, title: 'Server Setup', desc: 'Rack servers, NAS, Active Directory, virtualisation.', slug: 'server-setup' },
]

export default function ServicesGrid() {
  return (
    <section className="py-24 px-6" style={{ background: '#F8F7F4' }}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <p
            className="text-xs font-medium uppercase tracking-widest mb-3"
            style={{ color: '#185FA5', fontFamily: 'var(--font-dm-sans)' }}
          >
            What We Do
          </p>
          <h2
            className="text-3xl md:text-4xl font-semibold text-[#042C53] heading-section mb-3"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            Everything IT, Under One Roof
          </h2>
          <p className="text-[#888780] text-base" style={{ fontFamily: 'var(--font-dm-sans)' }}>
            From a broken screen to full enterprise infrastructure
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, title, desc, slug }, i) => (
            <motion.div
              key={slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group bg-white rounded-2xl p-6 border border-gray-100 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:border-[#185FA5]/30 hover:shadow-md"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ background: '#E6F1FB' }}
              >
                <Icon className="w-5 h-5" style={{ color: '#185FA5' }} />
              </div>
              <h3
                className="font-semibold text-[#042C53] text-base mb-2"
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                {title}
              </h3>
              <p
                className="text-[#888780] text-sm leading-relaxed mb-4"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                {desc}
              </p>
              <Link
                href={`/services/${slug}`}
                className="text-sm font-medium transition-colors"
                style={{ color: '#185FA5', fontFamily: 'var(--font-dm-sans)' }}
              >
                Learn more →
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
