import { Resend } from 'resend'
import { prisma } from '@/lib/prisma'
import type { EmailTrigger } from '@prisma/client'

const resend = new Resend(process.env.RESEND_API_KEY)

export interface SendEmailParams {
  trigger: EmailTrigger
  ticketId?: string
  invoiceId?: string
  tenantId: string
  recipientEmail: string
  recipientName: string
  data?: Record<string, unknown>
}

/**
 * Sends a tenant-scoped transactional email via Resend and logs it.
 */
export async function sendEmail(params: SendEmailParams) {
  const { trigger, tenantId, recipientEmail, recipientName, data } = params

  const template = await prisma.emailTemplate.findUnique({
    where: { tenantId_triggerEvent: { tenantId, triggerEvent: trigger } },
  })

  const subject = template?.subject ?? trigger.replace(/_/g, ' ')
  const html = template?.htmlBody ?? `<p>Hello ${recipientName},</p><p>Event: ${trigger}</p>`

  const result = await resend.emails.send({
    from: process.env.EMAIL_FROM!,
    to: recipientEmail,
    subject,
    html,
  })

  await prisma.emailLog.create({
    data: {
      tenantId,
      triggerEvent: trigger,
      recipient: recipientEmail,
      subject,
      status: 'SENT',
      resendId: result.data?.id ?? null,
    },
  })

  return result
}
