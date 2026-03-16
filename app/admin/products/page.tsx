// ✅ FIXED: /admin/products page — was missing, caused 404 for admin nav
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { createSupabaseServerClient } from '@/lib/supabase-server'

export const metadata: Metadata = { title: 'Products — Admin' }

export default async function AdminProductsPage() {
  const supabase = await createSupabaseServerClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()
  if (!session) redirect('/admin/login')

  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-[var(--text)]"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Products
        </h1>
        <p className="text-sm text-[var(--text-2)] mt-0.5">
          {products?.length ?? 0} products in catalogue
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
              {['Name', 'Brand', 'Category', 'Price (₹)', 'Stock'].map((col) => (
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
            {products && products.length > 0 ? (
              products.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-[var(--border)]/30 hover:bg-[color-mix(in_srgb,var(--bg)_97%,var(--text))] transition-colors"
                >
                  <td className="px-5 py-3.5 font-medium text-[var(--text)]">
                    {p.name}
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">{p.brand ?? '—'}</td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">{p.category ?? '—'}</td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">
                    {p.price != null ? `₹${p.price.toLocaleString('en-IN')}` : '—'}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                        p.in_stock
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {p.in_stock ? 'In stock' : 'Out of stock'}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-[var(--text-2)] text-sm">
                  No products yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
