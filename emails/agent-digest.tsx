import * as React from 'react'

interface DigestTicket {
  id: string
  title: string
  status: string
  priority: string
}

interface AgentDigestProps {
  agentName: string
  date: string
  openCount: number
  resolvedCount: number
  slaBreachedCount: number
  tickets: DigestTicket[]
  appUrl: string
}

export default function AgentDigest({ agentName, date, openCount, resolvedCount, slaBreachedCount, tickets, appUrl }: AgentDigestProps) {
  return (
    <html>
      <body style={{ fontFamily: 'Inter, sans-serif', background: '#0d0d0f', color: '#e5e5e5', padding: '40px 24px' }}>
        <div style={{ maxWidth: 560, margin: '0 auto', background: '#18181b', borderRadius: 12, overflow: 'hidden', border: '1px solid #27272a' }}>
          <div style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', padding: '24px 32px' }}>
            <p style={{ margin: 0, color: '#fff', fontWeight: 700, fontSize: 18 }}>HelpDeskIQ — Daily Digest</p>
          </div>
          <div style={{ padding: '32px' }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, marginTop: 0 }}>Good morning, {agentName}</h1>
            <p style={{ color: '#a1a1aa' }}>Here is your daily digest for <strong style={{ color: '#e5e5e5' }}>{date}</strong>.</p>
            <div style={{ display: 'flex', gap: 12, margin: '20px 0' }}>
              <div style={{ flex: 1, background: '#27272a', borderRadius: 8, padding: 16, textAlign: 'center' }}>
                <p style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>{openCount}</p>
                <p style={{ margin: '4px 0 0', fontSize: 12, color: '#a1a1aa' }}>Open</p>
              </div>
              <div style={{ flex: 1, background: '#27272a', borderRadius: 8, padding: 16, textAlign: 'center' }}>
                <p style={{ margin: 0, fontSize: 28, fontWeight: 700, color: '#10b981' }}>{resolvedCount}</p>
                <p style={{ margin: '4px 0 0', fontSize: 12, color: '#a1a1aa' }}>Resolved</p>
              </div>
              <div style={{ flex: 1, background: '#27272a', borderRadius: 8, padding: 16, textAlign: 'center' }}>
                <p style={{ margin: 0, fontSize: 28, fontWeight: 700, color: '#f87171' }}>{slaBreachedCount}</p>
                <p style={{ margin: '4px 0 0', fontSize: 12, color: '#a1a1aa' }}>SLA Breached</p>
              </div>
            </div>
            {tickets.length > 0 && (
              <div>
                <p style={{ fontWeight: 600, marginBottom: 8 }}>Your Open Tickets</p>
                {tickets.map(t => (
                  <div key={t.id} style={{ background: '#27272a', borderRadius: 6, padding: '10px 12px', marginBottom: 6 }}>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: 13 }}>{t.title}</p>
                    <p style={{ margin: '2px 0 0', fontSize: 12, color: '#a1a1aa' }}>{t.status} · {t.priority}</p>
                  </div>
                ))}
              </div>
            )}
            <a href={`${appUrl}/dashboard`} style={{ display: 'inline-block', marginTop: 20, background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', color: '#fff', padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>Go to Dashboard</a>
          </div>
          <div style={{ padding: '16px 32px', borderTop: '1px solid #27272a' }}>
            <p style={{ margin: 0, fontSize: 12, color: '#71717a' }}>You are receiving this because you are an agent on HelpDeskIQ.</p>
          </div>
        </div>
      </body>
    </html>
  )
}