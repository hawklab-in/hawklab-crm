import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'

function verifySignature(payload: string, signature: string, secret: string): boolean {
  const expected = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex')
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
}

export async function POST(request: NextRequest) {
  try {
    const secret = process.env.INBOUND_EMAIL_SECRET
    if (!secret) {
      return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 })
    }

    const signature = request.headers.get('x-webhook-signature') ?? ''
    const rawBody = await request.text()

    if (!verifySignature(rawBody, signature, secret)) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    }

    const payload = JSON.parse(rawBody) as {
      from: string
      to: string
      subject: string
      text: string
      html?: string
    }

    const ticketIdMatch = payload.subject?.match(/\[Ticket #([\w-]+)\]/)

    if (ticketIdMatch) {
      const ticketId = ticketIdMatch[1]
      const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } })

      if (ticket) {
        await prisma.ticketReply.create({
          data: {
            ticketId: ticket.id,
            authorId: ticket.agentId ?? ticket.clientId,
            body: payload.text ?? payload.html ?? '',
            isInternal: false,
          },
        })
        return NextResponse.json({ status: 'reply_added' })
      }
    }

    console.log('[inbound-email] No matching ticket for subject:', payload.subject)
    return NextResponse.json({ status: 'ignored' })
  } catch (err) {
    console.error('[inbound-email] Error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}