import { headers } from 'next/headers'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import AdminSidebar from '@/components/layout/AdminSidebar'

interface Props {
  children: React.ReactNode
}

export default async function AdminLayout({ children }: Props) {
  const headersList = await headers()
  const pathname = headersList.get('x-pathname') ?? ''

  // Login page: no sidebar, no auth check (middleware handles the redirect)
  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  const supabase = await createSupabaseServerClient()
  const { data: { session } } = await supabase.auth.getSession()

  // Fetch badge counts
  const [{ count: pendingBookings }, { count: unreadContacts }] = await Promise.all([
    supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('contacts').select('*', { count: 'exact', head: true }).eq('is_read', false),
  ])

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg)' }}>
      <AdminSidebar
        userEmail={session?.user.email}
        pendingBookings={pendingBookings ?? 0}
        unreadContacts={unreadContacts ?? 0}
      />
      <main className="ml-60 flex-1 min-w-0">
        {children}
      </main>
    </div>
  )
}
