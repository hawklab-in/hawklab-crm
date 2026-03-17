import * as React from 'react'

interface InvoiceSentProps {
  invoiceId: string
  clientName: string
  amount: string
  dueDate: string
  appUrl: string
}

export default function InvoiceSent({ invoiceId, clientName, amount, dueDate, appUrl }: InvoiceSentProps) {
  return (
    <html>
      <body style={{ fontFamily: 'Inter, sans-serif', background: '#0d0d0f', color: '#e5e5e5', padding: '40px 24px' }}>
        <div style={{ maxWidth: 560, margin: '0 auto', background: '#18181b', borderRadius: 12, overflow: 'hidden', border: '1px solid #27272a' }}>
          <div style={{ background: 'linear-gradient(135deg,#059669,#047857)', padding: '24px 32px' }}>
            <p style={{ margin: 0, color: '#fff', fontWeight: 700, fontSize: 18 }}>HelpDeskIQ — Invoice</p>
          </div>
          <div style={{ padding: '32px' }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, marginTop: 0 }}>Invoice #{invoiceId}</h1>
            <p style={{ color: '#a1a1aa' }}>Dear <strong style={{ color: '#e5e5e5' }}>{clientName}</strong>, please find your invoice below.</p>
            <div style={{ background: '#27272a', borderRadius: 8, padding: '16px', margin: '20px 0' }}>
              <p style={{ margin: '4px 0', fontSize: 13, color: '#a1a1aa' }}>Amount Due</p>
              <p style={{ margin: '0 0 12px', fontWeight: 700, fontSize: 20, color: '#10b981' }}>{amount}</p>
              <p style={{ margin: '4px 0', fontSize: 13, color: '#a1a1aa' }}>Due Date</p>
              <p style={{ margin: 0, fontWeight: 600 }}>{dueDate}</p>
            </div>
            <a href={`${appUrl}/invoices/${invoiceId}`} style={{ display: 'inline-block', background: 'linear-gradient(135deg,#059669,#047857)', color: '#fff', padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>View & Pay Invoice</a>
          </div>
          <div style={{ padding: '16px 32px', borderTop: '1px solid #27272a' }}>
            <p style={{ margin: 0, fontSize: 12, color: '#71717a' }}>This is an automated invoice from HelpDeskIQ.</p>
          </div>
        </div>
      </body>
    </html>
  )
}