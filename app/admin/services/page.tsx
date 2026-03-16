// ✅ FIXED: /admin/services page — was missing, caused 404 for admin nav
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { createSupabaseServerClient } from '@/lib/supabase-server'

export const metadata: Metadata = { title: 'Services — Admin' }

export default async function AdminServicesPage() {
  const supabase = await createSupabaseServerClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()
  if (!session) redirect('/admin/login')

  const { data: services, error } = await supabase
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true })

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-[var(--text)]"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Services
        </h1>
        <p className="text-sm text-[var(--text-2)] mt-0.5">
          {services?.length ?? 0} services configured
        </p>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
          <p className="text-red-600 dark:text-red-400 text-sm">{error.message}</p>
        </div>
      )}

      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {['#', 'Slug', 'Title', 'Price Range', 'Active'].map((col) => (
                <th
                  key={col}
                  className="text-left px-5 py-3.5 text-xs font-medium uppercase tracking-wide text-[var(--text-2)]"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {services && services.length > 0 ? (
              services.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-[var(--border)]/30 hover:bg-[color-mix(in_srgb,var(--bg)_97%,var(--text))] transition-colors"
                >
                  <td className="px-5 py-3.5 text-[var(--text-muted)]">{s.sort_order}</td>
                  <td className="px-5 py-3.5 font-mono text-xs text-[#185FA5]">
                    {s.slug}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-[var(--text)]">
                    {s.title}
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">
                    {s.price_range ?? '—'}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                        s.is_active
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {s.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-[var(--text-muted)] text-sm">
                  No services configured yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
