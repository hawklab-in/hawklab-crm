import { NextRequest, NextResponse } from 'next/server'
import { contactSchema } from '@/lib/validations'
import { createSupabaseAdminClient } from '@/lib/supabase'
import { sendContactAlert } from '@/lib/resend'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = contactSchema.parse(body)

    const supabase = createSupabaseAdminClient()

    const { error } = await supabase.from('contacts').insert(data)
    if (error) throw new Error(error.message)

    await sendContactAlert(data)

    return NextResponse.json({ success: true })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
