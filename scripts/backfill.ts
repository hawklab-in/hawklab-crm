/// <reference types="node" />
import { createClient } from '@supabase/supabase-js'
import { callIntake } from '@/lib/intake/client'

type AnyRow = Record<string, unknown>

type BackfillResult = {
  scanned: number
  attempted: number
  success: number
  failed: number
}

const dryRun = !process.argv.includes('--execute')
const limitArg = process.argv.find((arg: string) => arg.startsWith('--limit='))
const limit = limitArg ? Number(limitArg.split('=')[1]) : 200

function valueAsString(v: unknown): string | undefined {
  if (typeof v !== 'string') return undefined
  const trimmed = v.trim()
  return trimmed.length ? trimmed : undefined
}

async function runContactBackfill(supabase: any): Promise<BackfillResult> {
  const result: BackfillResult = { scanned: 0, attempted: 0, success: 0, failed: 0 }

  const { data, error } = await supabase
    .from('contacts')
    .select('id,name,email,phone,created_at,crm_id')
    .limit(limit)

  if (error) throw new Error(`Contacts query failed: ${error.message}`)

  const rows = (data ?? []) as AnyRow[]
  result.scanned = rows.length

  for (const row of rows) {
    const crmId = valueAsString(row.crm_id)
    if (crmId) continue

    const name = valueAsString(row.name)
    const email = valueAsString(row.email)
    if (!name || !email) continue

    const idempotencyKey = `backfill:contact:${valueAsString(row.id) ?? email}`
    const payload = {
      name,
      email,
      phone: valueAsString(row.phone),
      source: 'BACKFILL' as const,
      idempotencyKey,
      submittedAt: valueAsString(row.created_at) ?? new Date().toISOString(),
      metadata: {
        sourceTable: 'contacts',
      },
    }

    result.attempted += 1

    if (dryRun) {
      result.success += 1
      continue
    }

    try {
      await callIntake('/api/intake/contact', payload, idempotencyKey)
      result.success += 1
    } catch (error) {
      result.failed += 1
      console.error('[backfill][contact] failed', {
        email,
        idempotencyKey,
        error: error instanceof Error ? error.message : 'unknown',
      })
    }
  }

  return result
}

async function runBookingBackfill(supabase: any): Promise<BackfillResult> {
  const result: BackfillResult = { scanned: 0, attempted: 0, success: 0, failed: 0 }

  const { data, error } = await supabase
    .from('bookings')
    .select('id,email,service_type,preferred_date,created_at,ticket_no,urgency,time_slot,crm_ticket_id')
    .limit(limit)

  if (error) throw new Error(`Bookings query failed: ${error.message}`)

  const rows = (data ?? []) as AnyRow[]
  result.scanned = rows.length

  for (const row of rows) {
    const crmTicketId = valueAsString(row.crm_ticket_id)
    if (crmTicketId) continue

    const email = valueAsString(row.email)
    const serviceType = valueAsString(row.service_type)
    if (!email || !serviceType) continue

    const idempotencyKey = `backfill:booking:${valueAsString(row.id) ?? `${email}:${serviceType}`}`
    const payload = {
      email,
      serviceType,
      scheduledAt: valueAsString(row.preferred_date) ?? valueAsString(row.created_at) ?? new Date().toISOString(),
      idempotencyKey,
      submittedAt: valueAsString(row.created_at) ?? new Date().toISOString(),
      metadata: {
        sourceTable: 'bookings',
        ticket_no: valueAsString(row.ticket_no) ?? null,
        urgency: valueAsString(row.urgency) ?? null,
        time_slot: valueAsString(row.time_slot) ?? null,
      },
    }

    result.attempted += 1

    if (dryRun) {
      result.success += 1
      continue
    }

    try {
      await callIntake('/api/intake/booking', payload, idempotencyKey)
      result.success += 1
    } catch (error) {
      result.failed += 1
      console.error('[backfill][booking] failed', {
        email,
        idempotencyKey,
        error: error instanceof Error ? error.message : 'unknown',
      })
    }
  }

  return result
}

async function runApplicantBackfill(supabase: any): Promise<BackfillResult> {
  const result: BackfillResult = { scanned: 0, attempted: 0, success: 0, failed: 0 }

  const { data, error } = await supabase
    .from('freelancer_applications')
    .select('id,name,email,phone,skills,city,message,created_at')
    .limit(limit)

  if (error) throw new Error(`Freelancer applications query failed: ${error.message}`)

  const rows = (data ?? []) as AnyRow[]
  result.scanned = rows.length

  for (const row of rows) {
    const email = valueAsString(row.email)
    if (!email) continue

    const idempotencyKey = `backfill:applicant:${valueAsString(row.id) ?? email}`
    const payload = {
      email,
      role: 'Freelancer',
      idempotencyKey,
      submittedAt: valueAsString(row.created_at) ?? new Date().toISOString(),
      metadata: {
        sourceTable: 'freelancer_applications',
        name: valueAsString(row.name) ?? null,
        phone: valueAsString(row.phone) ?? null,
        city: valueAsString(row.city) ?? null,
        skills: row.skills ?? null,
        message: valueAsString(row.message) ?? null,
      },
    }

    result.attempted += 1

    if (dryRun) {
      result.success += 1
      continue
    }

    try {
      await callIntake('/api/intake/applicant', payload, idempotencyKey)
      result.success += 1
    } catch (error) {
      result.failed += 1
      console.error('[backfill][applicant] failed', {
        email,
        idempotencyKey,
        error: error instanceof Error ? error.message : 'unknown',
      })
    }
  }

  return result
}

function printResult(label: string, result: BackfillResult) {
  console.log(`[backfill] ${label}`, result)
}

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceRole) {
    throw new Error('Missing Supabase credentials: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required')
  }

  if (!Number.isFinite(limit) || limit <= 0) {
    throw new Error('Invalid --limit value')
  }

  const supabase = createClient(url, serviceRole)

  console.log('[backfill] mode', dryRun ? 'DRY_RUN' : 'EXECUTE')
  console.log('[backfill] limit', limit)

  const contacts = await runContactBackfill(supabase)
  const bookings = await runBookingBackfill(supabase)
  const applicants = await runApplicantBackfill(supabase)

  printResult('contacts', contacts)
  printResult('bookings', bookings)
  printResult('applicants', applicants)

  const failed = contacts.failed + bookings.failed + applicants.failed
  if (failed > 0) {
    process.exitCode = 1
  }
}

main().catch((error) => {
  console.error('[backfill] fatal', error)
  process.exit(1)
})
