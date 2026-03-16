'use client'

import { motion } from 'framer-motion'

interface Tab {
  label: string
  value: string
}

interface Props {
  tabs: Tab[]
  value: string
  onChange: (v: string) => void
}

export default function FilterTabs({ tabs, value, onChange }: Props) {
  return (
    <div className="overflow-x-auto py-2 -my-2 px-2 -mx-2">
      <div
        className="flex gap-1 rounded-full p-1 w-fit"
      style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border)',
      }}
      >
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className="relative px-5 py-2 text-sm rounded-full cursor-pointer z-10 font-body transition-colors duration-200"
          style={{ color: value === tab.value ? '#ffffff' : 'var(--text-2)' }}
        >
          {value === tab.value && (
            <motion.div
              layoutId="filter-pill"
              className="absolute inset-0 rounded-full"
              style={{ backgroundColor: '#185FA5', zIndex: -1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          {tab.label}
        </button>
      ))}
      </div>
    </div>
  )
}
