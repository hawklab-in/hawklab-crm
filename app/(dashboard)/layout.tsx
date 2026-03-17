'use client'

import { Sidebar } from '@/components/shared/Sidebar'
import { TopBar } from '@/components/shared/TopBar'
import { Menu } from 'lucide-react'
import { useState } from 'react'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-dot-grid bg-dot-grid">
      <div className="flex min-h-screen">
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {open && (
          <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setOpen(false)}>
            <div className="h-full w-[260px]" onClick={(event) => event.stopPropagation()}>
              <Sidebar />
            </div>
          </div>
        )}

        <main className="min-w-0 flex-1">
          <div className="flex items-center border-b border-border px-4 py-3 md:hidden">
            <button aria-label="Toggle sidebar" onClick={() => setOpen((value) => !value)}>
              <Menu className="h-5 w-5" />
            </button>
          </div>
          <TopBar />
          <div className="p-4 md:p-6">{children}</div>
        </main>
      </div>
    </div>
  )
}
