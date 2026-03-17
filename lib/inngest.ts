import { Inngest } from 'inngest'

export const inngest = new Inngest({
  id: 'helpdeskiq-crm',
  eventKey: process.env.INNGEST_EVENT_KEY,
})
