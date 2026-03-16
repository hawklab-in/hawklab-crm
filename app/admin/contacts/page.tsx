// ✅ FIXED: /admin/contacts page — was missing, caused 404 for admin nav
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { createSupabaseServerClient } from '@/lib/supabase-server'

export const metadata: Metadata = { title: 'Contacts — Admin' }

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default async function AdminContactsPage() {
  const supabase = await createSupabaseServerClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()
  if (!session) redirect('/admin/login')

  const { data: contacts, error } = await supabase
    .from('contacts')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-[var(--text)]"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Contact Enquiries
        </h1>
        <p className="text-sm text-[var(--text-2)] mt-0.5">
          {contacts?.length ?? 0} total enquiries
        </p>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
          <p className="text-red-600 dark:text-red-400 text-sm">{error.message}</p>
        </div>
      )}

      <div className="space-y-4">
        {contacts && contacts.length > 0 ? (
          contacts.map((c) => (
            <div
              key={c.id}
              className={`bg-[var(--card-bg)] rounded-2xl p-5 border shadow-sm transition-all ${
                c.is_read
                  ? 'border-[var(--border)]'
                  : 'border-[#185FA5]/40'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <p
                      className="font-semibold text-[var(--text)]"
                      style={{ fontFamily: 'var(--font-syne)' }}
                    >
                      {c.name}
                    </p>
                    {!c.is_read && (
                      <span className="w-2 h-2 rounded-full bg-[#185FA5] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-2)]">
                    {c.email}
                    {c.phone ? ` · ${c.phone}` : ''}
                    {c.service_interest ? ` · ${c.service_interest}` : ''}
                  </p>
                </div>
                <p className="text-xs text-[var(--text-2)] shrink-0">
                  {formatDate(c.created_at)}
                </p>
              </div>
              <p
                className="text-sm text-[var(--text-2)] leading-relaxed"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                {c.message}
              </p>
            </div>
          ))
        ) : (
          <div className="bg-[var(--card-bg)] rounded-2xl p-12 border border-[var(--border)] text-center">
            <p className="text-[var(--text-2)] text-sm">No enquiries yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
