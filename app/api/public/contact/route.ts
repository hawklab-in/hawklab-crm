import { NextRequest, NextResponse } from 'next/server'
import crypto from 'node:crypto'
import { contactSchema } from '@/lib/validations'
import { createSupabaseAdminClient } from '@/lib/supabase'
import { sendContactAlert } from '@/lib/resend'
import { callIntake, IntakeError } from '@/lib/intake/client'
import { enqueueIntakeRetry } from '@/lib/intake/retry'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = contactSchema.parse(body)
    const idempotencyKey = request.headers.get('X-Idempotency-Key') || crypto.randomUUID()
    const intakePayload = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      source: 'HAWKLAB_FORM' as const,
      idempotencyKey,
      submittedAt: new Date().toISOString(),
      metadata: { channel: 'public-contact-form' },
    }

    const supabase = createSupabaseAdminClient()

    const { error } = await supabase.from('contacts').insert(data)
    if (error) throw new Error(error.message)

    let crmId: string | null = null
    try {
      const crmRes = await callIntake<
        {
          name: string
          email: string
          phone?: string
          source: 'HAWKLAB_FORM'
          idempotencyKey: string
          submittedAt: string
          metadata: Record<string, unknown>
        },
        { crmId?: string; existingId?: string }
      >('/api/intake/contact', intakePayload, idempotencyKey)

      crmId = crmRes.crmId ?? crmRes.existingId ?? null
    } catch (e) {
      if (e instanceof IntakeError && e.status === 409) {
        const d = e.data as { existingId?: string; crmId?: string } | undefined
        crmId = d?.existingId ?? d?.crmId ?? null
      } else {
        console.info('[UNIFIED][contact] intake degraded', {
          source: 'contact',
          idempotencyKey,
          error: e instanceof Error ? e.message : 'unknown',
        })
        await enqueueIntakeRetry({
          endpoint: '/api/intake/contact',
          payload: intakePayload,
          idempotencyKey,
          source: 'contact',
          attempt: 1,
          error: e instanceof Error ? e.message : 'unknown',
        })
      }
    }

    if (crmId) {
      await supabase.from('contacts').update({ crm_id: crmId }).eq('email', data.email)
    }

    await sendContactAlert(data)

    return NextResponse.json({ success: true, crmId })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
