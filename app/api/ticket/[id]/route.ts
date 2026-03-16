// ✅ FIXED: /api/ticket/[id] PATCH route — was missing (empty folder)
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createSupabaseAdminClient } from '@/lib/supabase'

const patchSchema = z.object({
  status: z.enum(['pending', 'in_progress', 'resolved', 'cancelled']).optional(),
  technician_notes: z.string().optional(),
})

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    if (!id) {
      return NextResponse.json({ error: 'Ticket ID is required' }, { status: 400 })
    }

    const body = await request.json()
    const data = patchSchema.parse(body)

    const supabase = createSupabaseAdminClient()

    const { data: updated, error } = await supabase
      .from('bookings')
      .update({ ...data, updated_at: new Date().toISOString() })
      .eq('ticket_no', id)
      .select()
      .single()

    if (error) throw new Error(error.message)
    if (!updated) return NextResponse.json({ error: 'Ticket not found' }, { status: 404 })

    return NextResponse.json({ success: true, booking: updated })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
