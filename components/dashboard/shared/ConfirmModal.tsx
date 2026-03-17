'use client'

import { useTransition } from 'react'

interface ConfirmModalProps {
  title: string
  description: string
  onConfirm: () => Promise<void>
  onCancel: () => void
  danger?: boolean
}

/** Generic confirmation dialog for destructive actions. */
export function ConfirmModal({ title, description, onConfirm, onCancel, danger = false }: ConfirmModalProps) {
  const [isPending, startTransition] = useTransition()

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="glass-card w-full max-w-sm p-6">
        <h2 className="font-display text-lg font-bold text-white">{title}</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">{description}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-xl border border-[var(--bg-border)] px-4 py-2 text-sm hover:border-[var(--accent-primary)]"
          >
            Cancel
          </button>
          <button
            onClick={() => startTransition(onConfirm)}
            disabled={isPending}
            className={`rounded-xl px-4 py-2 text-sm font-semibold text-white transition disabled:opacity-50 ${
              danger
                ? 'bg-[var(--danger)] hover:opacity-90'
                : 'bg-brand-gradient shadow-glow hover:-translate-y-px'
            }`}
          >
            {isPending ? 'Please wait…' : 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  )
}
