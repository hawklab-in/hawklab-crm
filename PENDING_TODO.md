# Pending TODO (Unified Repo)

## High Priority
- [x] Initialize git in `D:\CRM\hawklab-unified` and create first integration commit.
- [ ] Set required env values for runtime and deployment:
  - [ ] `DATABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
  - [ ] `HAWKLAB_INTAKE_SECRET`
  - [ ] `INNGEST_EVENT_KEY`

## Platform Follow-ups
- [x] Migrate `middleware.ts` to `proxy.ts` (Next 16 deprecation warning).
- [ ] Decide final ESLint policy (current flat config is minimal baseline).
- [ ] Review and optionally remove `staging/disabled-routes` after route-group decision is finalized.

## Data & Integration
- [ ] Run Prisma schema validation against real DB:
  - [x] `npm run prisma:validate`
  - [x] `npm run prisma:migrate`
- [ ] Run backfill in dry-run then execute mode:
  - [ ] `npm run backfill -- --limit=200` (blocked: missing Supabase env)
  - [ ] `npm run backfill -- --execute --limit=200` (blocked: missing Supabase env)
- [ ] Validate intake retry function flow in Inngest (`hawklab/intake.retry`).

## Release Verification
- [ ] Smoke-test public APIs:
  - [ ] `/api/public/contact`
  - [ ] `/api/public/booking`
  - [ ] `/api/public/freelancer`
- [ ] Smoke-test intake APIs:
  - [ ] `/api/intake/contact`
  - [ ] `/api/intake/booking`
  - [ ] `/api/intake/applicant`
- [ ] Verify status API behavior:
  - [ ] `/api/status/[ticketId]`

## Current State
- Build: passing (`npm run build`)
- Type-check: passing (`npm run type-check`)
- Lint: passing (`npm run lint`)

## Latest Run Notes (2026-03-17)
- `proxy.ts` migration completed; deprecation warning for `middleware.ts` removed.
- `prisma:migrate` created and applied `prisma/migrations/20260317022840_unified_init/migration.sql`.
- Backfill dry-run and execute both fail until these are set:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `SUPABASE_SERVICE_ROLE_KEY`
