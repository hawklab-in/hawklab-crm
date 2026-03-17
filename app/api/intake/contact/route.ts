// [UNIFIED] origin: new
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyHmacOrThrow, HmacAuthError } from '@/lib/intake/hmac'
import { cacheIdempotentResponse, getCachedIdempotentResponse, hashPayload, IdempotencyMismatchError } from '@/lib/intake/idempotency'

export async function POST(req: Request) {
  const endpoint = '/api/intake/contact'
  const key = req.headers.get('X-Idempotency-Key') || ''

  try {
    if (!key) return NextResponse.json({ error: 'Missing X-Idempotency-Key' }, { status: 400 })

    const rawBody = await req.text()
    await verifyHmacOrThrow(rawBody, req.headers.get('X-HawkLab-Signature'), req.headers.get('X-HawkLab-Timestamp'))

    const payloadHash = hashPayload(rawBody)
    const cached = await getCachedIdempotentResponse(endpoint, key, payloadHash)
    if (cached) return NextResponse.json(cached.body, { status: cached.status })

    const body = JSON.parse(rawBody) as {
      name?: string
      email?: string
      phone?: string
      source?: 'HAWKLAB_FORM' | 'CRM_MANUAL' | 'BACKFILL'
    }

    const missing = ['name', 'email'].filter((f) => !body[f as keyof typeof body])
    if (missing.length) {
      return NextResponse.json({ error: 'Missing required fields', fields: missing }, { status: 400 })
    }

    const existing = await prisma.contact.findUnique({ where: { email: body.email! } })
    if (existing) {
      const conflict = { error: 'CONTACT_EXISTS', existingId: existing.id, crmId: existing.crmId ?? existing.id, message: 'Contact already registered' }
      await cacheIdempotentResponse(endpoint, key, payloadHash, 409, conflict)
      return NextResponse.json(conflict, { status: 409 })
    }

    const created = await prisma.contact.create({
      data: {
        name: body.name!,
        email: body.email!,
        phone: body.phone,
        source: body.source ?? 'HAWKLAB_FORM',
      },
    })

    const response = { crmId: created.crmId ?? created.id, contactId: created.id, status: 'created' }
    await cacheIdempotentResponse(endpoint, key, payloadHash, 201, response)
    return NextResponse.json(response, { status: 201 })
  } catch (error) {
    if (error instanceof HmacAuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status })
    }
    if (error instanceof IdempotencyMismatchError) {
      return NextResponse.json({ error: error.message }, { status: 422 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
