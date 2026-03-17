import * as React from 'react'

interface SlaWarningProps {
  ticketId: string
  title: string
  dueAt: string
  appUrl: string
}

export default function SlaWarning({ ticketId, title, dueAt, appUrl }: SlaWarningProps) {
  return (
    <html>
      <body style={{ fontFamily: 'Inter, sans-serif', background: '#0d0d0f', color: '#e5e5e5', padding: '40px 24px' }}>
        <div style={{ maxWidth: 560, margin: '0 auto', background: '#18181b', borderRadius: 12, overflow: 'hidden', border: '1px solid #27272a' }}>
          <div style={{ background: 'linear-gradient(135deg,#d97706,#b45309)', padding: '24px 32px' }}>
            <p style={{ margin: 0, color: '#fff', fontWeight: 700, fontSize: 18 }}>HelpDeskIQ — SLA Warning</p>
          </div>
          <div style={{ padding: '32px' }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, marginTop: 0 }}>SLA Deadline Approaching</h1>
            <p style={{ color: '#a1a1aa' }}>Ticket <strong style={{ color: '#e5e5e5' }}>#{ticketId}</strong> is approaching its SLA deadline.</p>
            <div style={{ background: '#27272a', borderRadius: 8, padding: '16px', margin: '20px 0' }}>
              <p style={{ margin: '4px 0', fontSize: 13, color: '#a1a1aa' }}>Title</p>
              <p style={{ margin: '0 0 12px', fontWeight: 600 }}>{title}</p>
              <p style={{ margin: '4px 0', fontSize: 13, color: '#a1a1aa' }}>Due At</p>
              <p style={{ margin: 0, fontWeight: 600, color: '#f59e0b' }}>{dueAt}</p>
            </div>
            <a href={`${appUrl}/tickets/${ticketId}`} style={{ display: 'inline-block', background: 'linear-gradient(135deg,#d97706,#b45309)', color: '#fff', padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>Resolve Now</a>
          </div>
          <div style={{ padding: '16px 32px', borderTop: '1px solid #27272a' }}>
            <p style={{ margin: 0, fontSize: 12, color: '#71717a' }}>This is an automated SLA warning from HelpDeskIQ.</p>
          </div>
        </div>
      </body>
    </html>
  )
}