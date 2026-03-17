export const SLA_TARGET_MINUTES = {
  BRONZE: {
    LOW: 24 * 60,
    MEDIUM: 12 * 60,
    HIGH: 6 * 60,
    CRITICAL: 2 * 60,
  },
  SILVER: {
    LOW: 12 * 60,
    MEDIUM: 6 * 60,
    HIGH: 3 * 60,
    CRITICAL: 60,
  },
  GOLD: {
    LOW: 6 * 60,
    MEDIUM: 3 * 60,
    HIGH: 60,
    CRITICAL: 30,
  },
} as const
