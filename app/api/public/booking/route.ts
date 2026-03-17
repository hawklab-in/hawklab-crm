import { NextRequest, NextResponse } from 'next/server'
import crypto from 'node:crypto'
import { bookingSchema } from '@/lib/validations'
import { createSupabaseAdminClient } from '@/lib/supabase'
import { sendBookingConfirmation } from '@/lib/resend'
import { generateTicketId } from '@/lib/utils'
import { callIntake } from '@/lib/intake/client'
import { enqueueIntakeRetry } from '@/lib/intake/retry'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = bookingSchema.parse(body)
    const idempotencyKey = request.headers.get('X-Idempotency-Key') || crypto.randomUUID()

    const ticket_no = generateTicketId()
    const intakePayload = {
      email: data.email,
      serviceType: data.service_type,
      scheduledAt: data.preferred_date || new Date().toISOString(),
      idempotencyKey,
      submittedAt: new Date().toISOString(),
      metadata: { ticket_no, urgency: data.urgency ?? null, time_slot: data.time_slot ?? null },
    }
    const supabase = createSupabaseAdminClient()

    const { error } = await supabase.from('bookings').insert({
      ...data,
      ticket_no,
      status: 'pending',
    })

    if (error) throw new Error(error.message)

    let crmTicketId: string | null = null
    try {
      const crmRes = await callIntake<
        {
          email: string
          serviceType: string
          scheduledAt: string
          idempotencyKey: string
          submittedAt: string
          metadata: Record<string, unknown>
        },
        { crmTicketId?: string }
      >('/api/intake/booking', intakePayload, idempotencyKey)
      crmTicketId = crmRes.crmTicketId ?? null
    } catch (e) {
      console.info('[UNIFIED][booking] intake degraded', {
        source: 'booking',
        idempotencyKey,
        error: e instanceof Error ? e.message : 'unknown',
      })
      await enqueueIntakeRetry({
        endpoint: '/api/intake/booking',
        payload: intakePayload,
        idempotencyKey,
        source: 'booking',
        attempt: 1,
        error: e instanceof Error ? e.message : 'unknown',
      })
    }

    await sendBookingConfirmation({
      to: data.email,
      name: data.name,
      ticket_no,
      service_type: data.service_type,
    })

    return NextResponse.json({ success: true, ticket_no, crmTicketId })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
