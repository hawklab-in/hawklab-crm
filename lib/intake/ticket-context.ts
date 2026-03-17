// [UNIFIED] origin: new
import { prisma } from '@/lib/prisma'

export async function ensureIntakeTenantAndClient(contactEmail: string, contactName: string) {
  const tenantSlug = 'hawklab-intake'
  const tenant = await prisma.tenant.upsert({
    where: { slug: tenantSlug },
    update: {},
    create: { name: 'HawkLab Intake', slug: tenantSlug, plan: 'FREE' },
  })

  const client = await prisma.client.upsert({
    where: { id: `intake_${contactEmail}` },
    update: { name: contactName, email: contactEmail },
    create: {
      id: `intake_${contactEmail}`,
      tenantId: tenant.id,
      name: contactName,
      email: contactEmail,
      portalAccess: false,
      tags: ['intake'],
    },
  })

  return { tenant, client }
}
