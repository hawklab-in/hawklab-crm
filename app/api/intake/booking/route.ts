// [UNIFIED] origin: new
import { NextResponse } from 'next/server'
import type { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { verifyHmacOrThrow, HmacAuthError } from '@/lib/intake/hmac'
import { cacheIdempotentResponse, getCachedIdempotentResponse, hashPayload, IdempotencyMismatchError } from '@/lib/intake/idempotency'
import { ensureIntakeTenantAndClient } from '@/lib/intake/ticket-context'

export async function POST(req: Request) {
  const endpoint = '/api/intake/booking'
  const key = req.headers.get('X-Idempotency-Key') || ''

  try {
    if (!key) return NextResponse.json({ error: 'Missing X-Idempotency-Key' }, { status: 400 })

    const rawBody = await req.text()
    await verifyHmacOrThrow(rawBody, req.headers.get('X-HawkLab-Signature'), req.headers.get('X-HawkLab-Timestamp'))

    const payloadHash = hashPayload(rawBody)
    const cached = await getCachedIdempotentResponse(endpoint, key, payloadHash)
    if (cached) return NextResponse.json(cached.body, { status: cached.status })

    const body = JSON.parse(rawBody) as {
      contactId?: string
      email?: string
      serviceType?: string
      scheduledAt?: string
      metadata?: Record<string, unknown>
    }

    const missing = ['serviceType', 'scheduledAt'].filter((f) => !body[f as keyof typeof body])
    if (missing.length) return NextResponse.json({ error: 'Missing required fields', fields: missing }, { status: 400 })

    const contact = body.contactId
      ? await prisma.contact.findUnique({ where: { id: body.contactId } })
      : body.email
        ? await prisma.contact.findUnique({ where: { email: body.email } })
        : null

    if (!contact) return NextResponse.json({ error: 'Contact not found', fields: ['contactId|email'] }, { status: 400 })

    const booking = await prisma.booking.create({
      data: {
        contactId: contact.id,
        serviceType: body.serviceType!,
        scheduledAt: new Date(body.scheduledAt!),
        status: 'PENDING',
        idempotencyKey: key,
        metadata: body.metadata as Prisma.InputJsonValue | undefined,
      },
    })

    const { tenant, client } = await ensureIntakeTenantAndClient(contact.email, contact.name)

    const ticket = await prisma.ticket.create({
      data: {
        tenantId: tenant.id,
        clientId: client.id,
        contactId: contact.id,
        title: `Booking: ${booking.serviceType}`,
        description: `Booking scheduled at ${booking.scheduledAt.toISOString()}`,
        sourceType: 'BOOKING',
        sourceId: booking.id,
      },
    })

    await prisma.booking.update({ where: { id: booking.id }, data: { crmTicketId: ticket.id } })

    const response = { bookingId: booking.id, crmTicketId: ticket.id, status: 'created' }
    await cacheIdempotentResponse(endpoint, key, payloadHash, 201, response)
    return NextResponse.json(response, { status: 201 })
  } catch (error) {
    if (error instanceof HmacAuthError) return NextResponse.json({ error: error.message }, { status: error.status })
    if (error instanceof IdempotencyMismatchError) return NextResponse.json({ error: error.message }, { status: 422 })
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
