'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { z } from 'zod'
import { createClient } from '@/lib/supabase'

const LoginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export default function LoginPage() {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({})
  const [form, setForm] = useState({ email: '', password: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    const parsed = LoginSchema.safeParse(form)
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors
      setErrors({ email: flat.email?.[0], password: flat.password?.[0] })
      return
    }

    startTransition(async () => {
      const supabase = createClient()
      const { error } = await supabase.auth.signInWithPassword(parsed.data)
      if (error) {
        setErrors({ form: error.message })
        return
      }
      router.push('/dashboard')
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg-base)]">
      <div className="glass-card w-full max-w-md p-8">
        <h1 className="mb-6 font-display text-2xl font-bold bg-brand-gradient bg-clip-text text-transparent">
          Sign in to HelpDeskIQ
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-[var(--text-secondary)]">Email</label>
            <input
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="w-full rounded-xl border border-[var(--bg-border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              placeholder="you@company.com"
              required
            />
            {errors.email && <p className="mt-1 text-xs text-[var(--danger)]">{errors.email}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm text-[var(--text-secondary)]">Password</label>
            <input
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              className="w-full rounded-xl border border-[var(--bg-border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              placeholder="••••••••"
              required
            />
            {errors.password && <p className="mt-1 text-xs text-[var(--danger)]">{errors.password}</p>}
          </div>

          {errors.form && (
            <p className="rounded-lg bg-[rgba(239,68,68,0.1)] px-4 py-2 text-sm text-[var(--danger)]">
              {errors.form}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-xl bg-brand-gradient py-2.5 font-semibold text-white shadow-glow transition hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">
          No account?{' '}
          <Link href="/signup" className="text-[var(--accent-primary)] hover:underline">
            Sign up free
          </Link>
        </p>
        <p className="mt-2 text-center text-sm text-[var(--text-secondary)]">
          <Link href="/reset-password" className="text-[var(--text-muted)] hover:underline">
            Forgot password?
          </Link>
        </p>
      </div>
    </div>
  )
}

