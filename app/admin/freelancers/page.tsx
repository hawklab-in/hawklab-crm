import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Freelancer Applications — Admin' }

export default function AdminFreelancersPage() {
  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-[var(--text)]"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Freelancer Applications
        </h1>
        <p className="text-sm text-[var(--text-2)] mt-0.5">
          Review and manage talent applications
        </p>
      </div>

      <div className="bg-[var(--card-bg)] rounded-2xl p-12 border border-[var(--border)] text-center">
        <div className="max-w-md mx-auto">
          <h3 className="text-lg font-semibold text-white mb-2" style={{ fontFamily: 'var(--font-syne)' }}>
            Feature Pending
          </h3>
          <p className="text-[var(--text-2)] text-sm leading-relaxed">
            The freelancer recruitment portal is being integrated. 
            Upcoming features include application tracking, portfolio reviews, and onboarding workflows.
          </p>
        </div>
      </div>
    </div>
  )
}
