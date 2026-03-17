// [UNIFIED] origin: new
import crypto from 'node:crypto'
import { prisma } from '@/lib/prisma'

export class IdempotencyMismatchError extends Error {
  status = 422
}

export function hashPayload(rawBody: string) {
  return crypto.createHash('sha256').update(rawBody).digest('hex')
}

export async function getCachedIdempotentResponse(endpoint: string, key: string, payloadHash: string) {
  const existing = await prisma.intakeIdempotency.findUnique({
    where: { endpoint_idempotencyKey: { endpoint, idempotencyKey: key } },
  })

  if (!existing) return null

  if (existing.payloadHash !== payloadHash) {
    throw new IdempotencyMismatchError('Idempotency key reused with different payload')
  }

  return {
    status: existing.responseCode,
    body: existing.responseBody,
  }
}

export async function cacheIdempotentResponse(endpoint: string, key: string, payloadHash: string, status: number, body: unknown) {
  await prisma.intakeIdempotency.upsert({
    where: { endpoint_idempotencyKey: { endpoint, idempotencyKey: key } },
    update: { responseCode: status, responseBody: body as object },
    create: {
      endpoint,
      idempotencyKey: key,
      payloadHash,
      responseCode: status,
      responseBody: body as object,
    },
  })
}
