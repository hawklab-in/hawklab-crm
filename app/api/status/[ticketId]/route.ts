// [UNIFIED] origin: new
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(_req: Request, { params }: { params: { ticketId: string } }) {
  const auth = _req.headers.get('authorization')
  const expected = process.env.INTAKE_BEARER_TOKEN
  if (!expected || auth !== `Bearer ${expected}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const ticket = await prisma.ticket.findUnique({ where: { id: params.ticketId } })
  if (!ticket) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  return NextResponse.json({
    ticketId: ticket.id,
    status: ticket.status,
    updatedAt: ticket.updatedAt,
    subject: ticket.title,
  })
}
