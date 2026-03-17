import { prisma } from '@/lib/prisma'
import type { Prisma } from '@prisma/client'

/**
 * Writes an immutable tenant-scoped audit event.
 */
export async function writeAuditLog(params: {
  tenantId: string
  userId: string
  action: string
  entityType: string
  entityId: string
  metadata?: Prisma.InputJsonValue
}) {
  await prisma.auditLog.create({ data: params })
}

