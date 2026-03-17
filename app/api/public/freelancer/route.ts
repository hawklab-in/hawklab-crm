// ✅ FIXED: /api/freelancer POST route — was entirely missing
import { NextRequest, NextResponse } from 'next/server'
import crypto from 'node:crypto'
import { Resend } from 'resend'
import { freelancerSchema } from '@/lib/validations'
import { createSupabaseAdminClient } from '@/lib/supabase'
import { getResendApiKey, getAdminEmail } from '@/lib/config'
import { callIntake } from '@/lib/intake/client'
import { enqueueIntakeRetry } from '@/lib/intake/retry'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = freelancerSchema.parse(body)
    const idempotencyKey = request.headers.get('X-Idempotency-Key') || crypto.randomUUID()
    const intakePayload = {
      email: data.email,
      role: 'Freelancer',
      idempotencyKey,
      submittedAt: new Date().toISOString(),
      metadata: {
        name: data.name,
        phone: data.phone,
        skills: data.skills,
        city: data.city,
        message: data.message ?? null,
      },
    }

    const supabase = createSupabaseAdminClient()

    const { error } = await supabase.from('freelancer_applications').insert({
      name: data.name,
      email: data.email,
      phone: data.phone,
      skills: data.skills,
      city: data.city,
      message: data.message ?? null,
    })

    if (error) throw new Error(error.message)

    let crmTicketId: string | null = null
    try {
      const crmRes = await callIntake<
        {
          email: string
          role: string
          cvUrl?: string
          idempotencyKey: string
          submittedAt: string
          metadata: Record<string, unknown>
        },
        { crmTicketId?: string }
      >('/api/intake/applicant', intakePayload, idempotencyKey)

      crmTicketId = crmRes.crmTicketId ?? null
    } catch (e) {
      console.info('[UNIFIED][freelancer] intake degraded', {
        source: 'freelancer',
        idempotencyKey,
        error: e instanceof Error ? e.message : 'unknown',
      })
      await enqueueIntakeRetry({
        endpoint: '/api/intake/applicant',
        payload: intakePayload,
        idempotencyKey,
        source: 'freelancer',
        attempt: 1,
        error: e instanceof Error ? e.message : 'unknown',
      })
    }

    // Notify admin
    try {
      const resend = new Resend(getResendApiKey())
      await resend.emails.send({
        from: 'HawkLab <contact@hawklab.in>',
        to: getAdminEmail(),
        subject: `New freelancer application from ${data.name}`,
        html: `
          <h2>New Freelancer Application</h2>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> +91 ${data.phone}</p>
          <p><strong>City:</strong> ${data.city}</p>
          <p><strong>Skills:</strong> ${data.skills.join(', ')}</p>
          ${data.message ? `<p><strong>Message:</strong> ${data.message}</p>` : ''}
        `,
      })
    } catch (emailErr) {
      console.error('[/api/freelancer] Email notification failed:', emailErr)
      // Don't fail the request if email fails
    }

    return NextResponse.json({ success: true, crmTicketId })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
