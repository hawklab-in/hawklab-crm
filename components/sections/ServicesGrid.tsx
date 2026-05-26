'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import FilterTabs from '@/components/ui/FilterTabs'
import ServiceIcon from '@/components/ui/ServiceIcon'
import GradientThumb from '@/components/ui/GradientThumb'
import { SafeImage } from '@/components/ui/SafeImage'

const services = [
  { slug:'hardware-sales',       title:'Hardware Sales',       desc:'Laptops, PCs, servers, networking gear — sourced and configured.', gradient:'thumb-blue',   category:'Hardware', image: '/images/services/hardware-sales.svg' },
  { slug:'laptop-repair',        title:'Laptop & PC Repair',   desc:'Screen, battery, keyboard, motherboard, overheating — we fix it all.', gradient:'thumb-teal',   category:'Hardware', image: '/images/services/laptop-repair.svg' },
  { slug:'it-support-amc',       title:'IT Support & AMC',     desc:'On-site + remote. Annual maintenance contracts for businesses.', gradient:'thumb-purple', category:'Support', image: '/images/services/it-support-amc.svg' },
  { slug:'software-development', title:'Software Development', desc:'Custom web apps, mobile apps, APIs and system integrations.', gradient:'thumb-blue',   category:'Software', image: '/images/services/software-development.svg' },
  { slug:'website-development',  title:'Website Development',  desc:'Static and dynamic website development for brands, portfolios, and online businesses.', gradient:'thumb-blue', category:'Software', image: '/images/services/website-development.svg' },
  { slug:'crm-ecommerce-development', title:'CRM & E-commerce Development', desc:'Custom CRM systems and online stores that automate sales, leads and customer journeys.', gradient:'thumb-purple', category:'Software', image: '/images/services/crm-ecommerce-development.svg' },
  { slug:'automation-ai',        title:'Automation & AI',      desc:'Automate workflows. AI agents that work while you sleep.', gradient:'thumb-amber',  category:'Automation', image: '/images/services/automation-ai.svg' },
  { slug:'cloud-networking',     title:'Cloud & Networking',   desc:'AWS, Azure, VPN, firewall, structured cabling — full infra.', gradient:'thumb-teal',   category:'Software', image: '/images/services/cloud-networking.svg' },
  { slug:'cctv-intercom',        title:'CCTV & Intercom',      desc:'IP cameras, DVR/NVR setup, intercom and video doorbells.', gradient:'thumb-red',    category:'Security', image: '/images/services/cctv-intercom.svg' },
  { slug:'server-setup',         title:'Server Setup',         desc:'Rack servers, NAS, Active Directory, virtualisation (VMware/Proxmox).', gradient:'thumb-green',  category:'Hardware', image: '/images/services/server-setup.svg' },
]

const TABS = [
  { label: 'All',        value: 'All' },
  { label: 'Hardware',   value: 'Hardware' },
  { label: 'Software',   value: 'Software' },
  { label: 'Support',    value: 'Support' },
  { label: 'Security',   value: 'Security' },
  { label: 'Automation', value: 'Automation' },
]

const categoryBadge: Record<string, string> = {
  Hardware: 'badge-blue', Software: 'badge-blue', Support: 'badge-blue',
  Security: 'badge-red', Automation: 'badge-amber',
}

export default function ServicesGrid() {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? services : services.filter((s) => s.category === filter)

  return (
    <section className="section-pad" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="wrap">
        <SectionHeader
          label="WHAT WE DO"
          title="Everything IT,"
          gradientWord="Under One Roof"
          subtitle="From a broken screen to full enterprise infrastructure — all under one roof."
          align="center"
        />

        <div className="flex justify-center mt-8">
          <FilterTabs tabs={TABS} value={filter} onChange={setFilter} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((svc, i) => (
              <motion.div
                key={svc.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: i * 0.04 }}
              >
                <Link
                  href={`/services/${svc.slug}`}
                  className="card-hover overflow-hidden group cursor-pointer block h-full"
                   style={{ display: 'flex', flexDirection: 'column' }}
                >
                  {/* Thumbnail */}
                  <div className="h-40 relative">
                    <GradientThumb
                      gradientClass={svc.gradient}
                      ribbon={i < 2 ? 'HOT SERVICE' : undefined}
                      className="h-40"
                    >
                      <div className="icon-lg" style={{ backgroundColor: 'rgba(0,0,0,0.3)', color: 'white', borderRadius: '1rem' }}>
                        <ServiceIcon slug={svc.slug} iconSize={32} />
                      </div>
                    </GradientThumb>
                    <span className={`${categoryBadge[svc.category] ?? 'badge-blue'} absolute top-3 right-3 text-[10px]`}>
                      {svc.category}
                    </span>
                  </div>

                  {/* Body */}
                    <div className="p-5 flex flex-col flex-1">
                    <h3 className="h-card text-[var(--text)] text-base">{svc.title}</h3>
                    {svc.image && (
                      <SafeImage
                        src={svc.image}
                        alt={`${svc.title} illustration`}
                        width={360}
                        height={140}
                        className="mb-3 mt-3 h-24 w-full rounded-3xl overflow-hidden"
                      />
                    )}
                    <p className="t-muted text-xs mt-1 line-clamp-2">{svc.desc}</p>
                    <div
                      className="mt-4 pt-4 flex items-center justify-end"
                      style={{ borderTop: '1px solid var(--border)' }}
                    >
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: 'var(--text-3)' }}
                      />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
