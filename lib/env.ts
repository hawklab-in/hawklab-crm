import { z } from 'zod'

const EnvSchema = z.object({
  DATABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  RESEND_API_KEY: z.string().startsWith('re_'),
  RESEND_INBOUND_SECRET: z.string().min(1),
  EMAIL_FROM: z.string().email(),
  INNGEST_EVENT_KEY: z.string().min(1),
  INNGEST_SIGNING_KEY: z.string().min(1),
  NEXT_PUBLIC_APP_URL: z.string().url(),
  APP_SECRET: z.string().min(32),
})

export const env = EnvSchema.parse(process.env)
