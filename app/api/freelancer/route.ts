// ✅ FIXED: /api/freelancer POST route — was entirely missing
import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { freelancerSchema } from '@/lib/validations'
import { createSupabaseAdminClient } from '@/lib/supabase'
import { getResendApiKey, getAdminEmail } from '@/lib/config'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = freelancerSchema.parse(body)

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

    return NextResponse.json({ success: true })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
