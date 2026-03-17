import type { Plan } from '@prisma/client'

/**
 * Per-plan feature limits. Add entries here to gate new features.
 */
const PLAN_LIMITS: Record<Plan, Record<string, number>> = {
  FREE: {
    agents: 1,
    clients: 10,
    tickets: 50,
    kbArticles: 10,
  },
  STARTER: {
    agents: 3,
    clients: 100,
    tickets: 500,
    kbArticles: 50,
  },
  PRO: {
    agents: 10,
    clients: 1000,
    tickets: 10000,
    kbArticles: 500,
  },
  ENTERPRISE: {
    agents: Infinity,
    clients: Infinity,
    tickets: Infinity,
    kbArticles: Infinity,
  },
}

/** Returns the numeric limit for a feature on a given plan. */
export function getPlanLimit(plan: Plan, feature: string): number {
  return PLAN_LIMITS[plan]?.[feature] ?? 0
}

/** Returns true if current usage is within the plan limit. */
export function isWithinLimit(plan: Plan, feature: string, currentUsage: number): boolean {
  const limit = getPlanLimit(plan, feature)
  return currentUsage < limit
}
