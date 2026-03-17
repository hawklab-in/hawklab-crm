'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { z } from 'zod'
import { createClient } from '@/lib/supabase'

const Schema = z.object({ email: z.string().email('Enter a valid email') })

export default function ResetPasswordPage() {
  const [isPending, startTransition] = useTransition()
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [sent, setSent] = useState(false)
  const [formError, setFormError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setEmailError('')
    setFormError('')

    const parsed = Schema.safeParse({ email })
    if (!parsed.success) {
      setEmailError(parsed.error.flatten().fieldErrors.email?.[0] ?? '')
      return
    }

    startTransition(async () => {
      const supabase = createClient()
      const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
        redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/update-password`,
      })
      if (error) {
        setFormError(error.message)
        return
      }
      setSent(true)
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg-base)]">
      <div className="glass-card w-full max-w-md p-8">
        <h1 className="mb-6 font-display text-2xl font-bold bg-brand-gradient bg-clip-text text-transparent">
          Reset Password
        </h1>

        {sent ? (
          <p className="text-sm text-[var(--text-secondary)]">
            Check your inbox — we sent a reset link to <strong className="text-white">{email}</strong>.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm text-[var(--text-secondary)]">Email</label>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[var(--bg-border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                placeholder="you@company.com"
                required
              />
              {emailError && <p className="mt-1 text-xs text-[var(--danger)]">{emailError}</p>}
            </div>

            {formError && (
              <p className="rounded-lg bg-[rgba(239,68,68,0.1)] px-4 py-2 text-sm text-[var(--danger)]">{formError}</p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-xl bg-brand-gradient py-2.5 font-semibold text-white shadow-glow transition hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? 'Sending…' : 'Send Reset Link'}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">
          <Link href="/login" className="text-[var(--accent-primary)] hover:underline">Back to sign in</Link>
        </p>
      </div>
    </div>
  )
}

