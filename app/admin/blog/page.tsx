import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Blog Posts — Admin' }

export default function AdminBlogPage() {
  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-[var(--text)]"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Blog Posts
        </h1>
        <p className="text-sm text-[var(--text-2)] mt-0.5">
          Manage your website content
        </p>
      </div>

      <div className="bg-[var(--card-bg)] rounded-2xl p-12 border border-[var(--border)] text-center">
        <div className="max-w-md mx-auto">
          <h3 className="text-lg font-semibold text-white mb-2" style={{ fontFamily: 'var(--font-syne)' }}>
            Coming Soon
          </h3>
          <p className="text-[var(--text-2)] text-sm leading-relaxed">
            The blog management interface is currently under development. 
            You will soon be able to create, edit, and publish posts directly from here.
          </p>
        </div>
      </div>
    </div>
  )
}
