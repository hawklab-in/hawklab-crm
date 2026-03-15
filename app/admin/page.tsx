import type { Metadata } from 'next'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

export const metadata: Metadata = { title: 'Admin Dashboard' }

export default async function AdminPage() {
  const supabase = await createSupabaseServerClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) redirect('/admin/login')

  const [{ count: bookingsCount }, { count: contactsCount }] = await Promise.all([
    supabase.from('bookings').select('*', { count: 'exact', head: true }),
    supabase.from('contacts').select('*', { count: 'exact', head: true }),
  ])

  return (
    <main className="p-8">
      <h1
        className="text-2xl font-bold text-[#042C53] mb-8"
        style={{ fontFamily: 'var(--font-syne)' }}
      >
        Dashboard
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Bookings" value={bookingsCount ?? 0} />
        <StatCard label="Total Enquiries" value={contactsCount ?? 0} />
      </div>
    </main>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
      <p className="text-[#888780] text-xs mb-1" style={{ fontFamily: 'var(--font-dm-sans)' }}>{label}</p>
      <p className="text-3xl font-bold text-[#042C53]" style={{ fontFamily: 'var(--font-syne)' }}>{value}</p>
    </div>
  )
}
