import * as React from 'react'

interface TicketCreatedProps {
  ticketId: string
  title: string
  priority: string
  clientName: string
  appUrl: string
}

export default function TicketCreated({ ticketId, title, priority, clientName, appUrl }: TicketCreatedProps) {
  return (
    <html>
      <body style={{ fontFamily: 'Inter, sans-serif', background: '#0d0d0f', color: '#e5e5e5', padding: '40px 24px' }}>
        <div style={{ maxWidth: 560, margin: '0 auto', background: '#18181b', borderRadius: 12, overflow: 'hidden', border: '1px solid #27272a' }}>
          <div style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', padding: '24px 32px' }}>
            <p style={{ margin: 0, color: '#fff', fontWeight: 700, fontSize: 18 }}>HelpDeskIQ</p>
          </div>
          <div style={{ padding: '32px' }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, marginTop: 0 }}>New Ticket Created</h1>
            <p style={{ color: '#a1a1aa' }}>A new support ticket has been opened by <strong style={{ color: '#e5e5e5' }}>{clientName}</strong>.</p>
            <div style={{ background: '#27272a', borderRadius: 8, padding: '16px', margin: '20px 0' }}>
              <p style={{ margin: '4px 0', fontSize: 13, color: '#a1a1aa' }}>Ticket ID</p>
              <p style={{ margin: '0 0 12px', fontWeight: 600 }}>#{ticketId}</p>
              <p style={{ margin: '4px 0', fontSize: 13, color: '#a1a1aa' }}>Title</p>
              <p style={{ margin: '0 0 12px', fontWeight: 600 }}>{title}</p>
              <p style={{ margin: '4px 0', fontSize: 13, color: '#a1a1aa' }}>Priority</p>
              <p style={{ margin: 0, fontWeight: 600 }}>{priority}</p>
            </div>
            <a href={`${appUrl}/tickets/${ticketId}`} style={{ display: 'inline-block', background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', color: '#fff', padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>
              View Ticket
            </a>
          </div>
          <div style={{ padding: '16px 32px', borderTop: '1px solid #27272a' }}>
            <p style={{ margin: 0, fontSize: 12, color: '#71717a' }}>This is an automated message from HelpDeskIQ. Do not reply directly to this email.</p>
          </div>
        </div>
      </body>
    </html>
  )
}