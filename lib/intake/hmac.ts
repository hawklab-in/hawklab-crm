// [UNIFIED] origin: new
import crypto from 'node:crypto'
import { prisma } from '@/lib/prisma'

export class HmacAuthError extends Error {
  status: number
  constructor(message: string, status = 401) {
    super(message)
    this.status = status
  }
}

export async function verifyHmacOrThrow(rawBody: string, signatureHeader: string | null, timestampHeader: string | null) {
  if (!signatureHeader || !timestampHeader) {
    throw new HmacAuthError('Missing HMAC headers', 401)
  }

  const ts = Number(timestampHeader)
  if (!Number.isFinite(ts)) {
    throw new HmacAuthError('Invalid timestamp header', 401)
  }

  const now = Math.floor(Date.now() / 1000)
  if (Math.abs(now - ts) > 300) {
    throw new HmacAuthError('Stale timestamp', 401)
  }

  const [scheme, incomingHex] = signatureHeader.split('=')
  if (scheme !== 'sha256' || !incomingHex) {
    throw new HmacAuthError('Invalid signature format', 401)
  }

  const secret = process.env.HAWKLAB_INTAKE_SECRET
  if (!secret) {
    throw new HmacAuthError('Server intake secret not configured', 500)
  }

  const signedPayload = `${timestampHeader}.${rawBody}`
  const expectedHex = crypto.createHmac('sha256', secret).update(signedPayload).digest('hex')

  const a = Buffer.from(expectedHex, 'hex')
  const b = Buffer.from(incomingHex, 'hex')
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    throw new HmacAuthError('HMAC verification failed', 401)
  }

  const nonce = `${timestampHeader}:${incomingHex}`
  try {
    await prisma.intakeReplayNonce.create({ data: { nonce } })
  } catch {
    throw new HmacAuthError('Replay detected', 401)
  }
}
