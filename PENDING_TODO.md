# Pending TODO (Unified Repo)

## High Priority
- [ ] Initialize git in `D:\CRM\hawklab-unified` and create first integration commit.
- [ ] Set required env values for runtime and deployment:
  - [ ] `DATABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
  - [ ] `HAWKLAB_INTAKE_SECRET`
  - [ ] `INNGEST_EVENT_KEY`

## Platform Follow-ups
- [ ] Migrate `middleware.ts` to `proxy.ts` (Next 16 deprecation warning).
- [ ] Decide final ESLint policy (current flat config is minimal baseline).
- [ ] Review and optionally remove `staging/disabled-routes` after route-group decision is finalized.

## Data & Integration
- [ ] Run Prisma schema validation against real DB:
  - [ ] `npm run prisma:validate`
  - [ ] `npm run prisma:migrate`
- [ ] Run backfill in dry-run then execute mode:
  - [ ] `npm run backfill -- --limit=200`
  - [ ] `npm run backfill -- --execute --limit=200`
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
