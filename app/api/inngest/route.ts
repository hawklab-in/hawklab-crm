import { serve } from 'inngest/next'
import { inngest } from '@/lib/inngest'
import { intakeRetryFunction } from '@/lib/inngest/functions/intake-retry'

// Register Inngest functions here as they are created
const functions: Parameters<typeof serve>[0]['functions'] = [intakeRetryFunction]

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions,
})