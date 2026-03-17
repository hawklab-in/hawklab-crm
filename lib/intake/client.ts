// [UNIFIED] origin: new
import crypto from 'node:crypto'

export class IntakeError extends Error {
  status: number
  data?: unknown
  constructor(message: string, status = 500, data?: unknown) {
    super(message)
    this.status = status
    this.data = data
  }
}

export async function callIntake<TPayload extends object, TResult>(endpoint: string, payload: TPayload, idempotencyKey: string): Promise<TResult> {
  const secret = process.env.HAWKLAB_INTAKE_SECRET
  const base = process.env.NEXT_PUBLIC_CRM_URL || process.env.NEXT_PUBLIC_APP_URL
  if (!secret || !base) {
    throw new IntakeError('Intake client configuration missing', 500)
  }

  const body = JSON.stringify(payload)
  const timestamp = Math.floor(Date.now() / 1000).toString()
  const signature = crypto.createHmac('sha256', secret).update(`${timestamp}.${body}`).digest('hex')

  const doFetch = async () => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 5000)
    try {
      return await fetch(`${base}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-HawkLab-Signature': `sha256=${signature}`,
          'X-HawkLab-Timestamp': timestamp,
          'X-Idempotency-Key': idempotencyKey,
        },
        body,
        signal: controller.signal,
      })
    } finally {
      clearTimeout(timer)
    }
  }

  let res: Response
  try {
    res = await doFetch()
  } catch {
    res = await doFetch()
  }

  const json = await res.json().catch(() => ({}))
  if (!res.ok) throw new IntakeError('Intake request failed', res.status, json)
  return json as TResult
}
