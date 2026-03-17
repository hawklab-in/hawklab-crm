'use client'

import { useEffect } from 'react'

export default function SegmentError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[SegmentError]', error)
  }, [error])

  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
      <h2 className="font-display text-xl font-bold text-white">Something went wrong</h2>
      <p className="max-w-sm text-sm text-[var(--text-muted)]">
        {error.message || 'An unexpected error occurred.'}
      </p>
      {error.digest && (
        <p className="font-mono text-xs text-[var(--text-muted)]">Error ID: {error.digest}</p>
      )}
      <button
        onClick={reset}
        className="rounded-xl border border-[var(--bg-border)] px-5 py-2 text-sm text-white hover:border-[var(--accent-primary)]"
      >
        Try again
      </button>
    </div>
  )
}