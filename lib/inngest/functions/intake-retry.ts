import { callIntake } from '@/lib/intake/client'
import { inngest } from '@/lib/inngest'

type RetryData = {
  endpoint: '/api/intake/contact' | '/api/intake/booking' | '/api/intake/applicant'
  payload: Record<string, unknown>
  idempotencyKey: string
  source: 'contact' | 'booking' | 'freelancer'
  attempt?: number
  error?: string
}

export const intakeRetryFunction = inngest.createFunction(
  {
    id: 'hawklab-intake-retry',
    retries: 3,
  },
  { event: 'hawklab/intake.retry' },
  async ({ event, logger }) => {
    const data = event.data as RetryData
    const attempt = data.attempt ?? 1

    await callIntake<Record<string, unknown>, Record<string, unknown>>(
      data.endpoint,
      data.payload,
      data.idempotencyKey,
    )

    logger.info('Intake retry succeeded', {
      source: data.source,
      endpoint: data.endpoint,
      idempotencyKey: data.idempotencyKey,
      attempt,
    })

    return {
      ok: true,
      source: data.source,
      endpoint: data.endpoint,
      idempotencyKey: data.idempotencyKey,
      attempt,
    }
  },
)
