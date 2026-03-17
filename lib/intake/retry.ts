import { inngest } from '@/lib/inngest'

type IntakeRetryPayload = {
  endpoint: '/api/intake/contact' | '/api/intake/booking' | '/api/intake/applicant'
  payload: Record<string, unknown>
  idempotencyKey: string
  source: 'contact' | 'booking' | 'freelancer'
  attempt?: number
  error?: string
}

export async function enqueueIntakeRetry(data: IntakeRetryPayload) {
  try {
    await inngest.send({
      name: 'hawklab/intake.retry',
      data,
    })
  } catch (error) {
    console.error('[UNIFIED][intake-retry] failed to enqueue', {
      source: data.source,
      endpoint: data.endpoint,
      idempotencyKey: data.idempotencyKey,
      error: error instanceof Error ? error.message : 'unknown',
    })
  }
}
