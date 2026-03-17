// [UNIFIED] origin: new
import { NextResponse } from 'next/server'
import type { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { verifyHmacOrThrow, HmacAuthError } from '@/lib/intake/hmac'
import { cacheIdempotentResponse, getCachedIdempotentResponse, hashPayload, IdempotencyMismatchError } from '@/lib/intake/idempotency'
import { ensureIntakeTenantAndClient } from '@/lib/intake/ticket-context'

export async function POST(req: Request) {
  const endpoint = '/api/intake/applicant'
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
      role?: string
      cvUrl?: string
      metadata?: Record<string, unknown>
    }

    if (!body.role) return NextResponse.json({ error: 'Missing required fields', fields: ['role'] }, { status: 400 })

    const contact = body.contactId
      ? await prisma.contact.findUnique({ where: { id: body.contactId } })
      : body.email
        ? await prisma.contact.findUnique({ where: { email: body.email } })
        : null

    if (!contact) return NextResponse.json({ error: 'Contact not found', fields: ['contactId|email'] }, { status: 400 })

    const application = await prisma.freelancerApplication.create({
      data: {
        contactId: contact.id,
        role: body.role,
        cvUrl: body.cvUrl,
        status: 'NEW',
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
        title: `Application: ${application.role}`,
        description: `Freelancer application received${application.cvUrl ? ` (CV: ${application.cvUrl})` : ''}`,
        sourceType: 'APPLICATION',
        sourceId: application.id,
      },
    })

    const response = { applicationId: application.id, crmTicketId: ticket.id, status: 'created' }
    await cacheIdempotentResponse(endpoint, key, payloadHash, 201, response)
    return NextResponse.json(response, { status: 201 })
  } catch (error) {
    if (error instanceof HmacAuthError) return NextResponse.json({ error: error.message }, { status: error.status })
    if (error instanceof IdempotencyMismatchError) return NextResponse.json({ error: error.message }, { status: 422 })
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
