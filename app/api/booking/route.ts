import { NextRequest, NextResponse } from 'next/server'
import { bookingSchema } from '@/lib/validations'
import { createSupabaseAdminClient } from '@/lib/supabase'
import { sendBookingConfirmation } from '@/lib/resend'
import { generateTicketId } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = bookingSchema.parse(body)

    const ticket_no = generateTicketId()
    const supabase = createSupabaseAdminClient()

    const { error } = await supabase.from('bookings').insert({
      ...data,
      ticket_no,
      status: 'pending',
    })

    if (error) throw new Error(error.message)

    await sendBookingConfirmation({
      to: data.email,
      name: data.name,
      ticket_no,
      service_type: data.service_type,
    })

    return NextResponse.json({ success: true, ticket_no })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
