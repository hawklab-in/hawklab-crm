import type { Metadata } from 'next'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import BookingsClient from './BookingsClient'

export const metadata: Metadata = { title: 'Bookings — Admin' }

export default async function AdminBookingsPage() {
  const supabase = await createSupabaseServerClient()

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false })

  return <BookingsClient initial={bookings ?? []} />
}
