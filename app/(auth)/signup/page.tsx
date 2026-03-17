'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { z } from 'zod'
import { createClient } from '@/lib/supabase'

const SignupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(80).trim(),
  tenantName: z.string().min(2, 'Company name required').max(80).trim(),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export default function SignupPage() {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [form, setForm] = useState({ name: '', tenantName: '', email: '', password: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setFormError('')

    const parsed = SignupSchema.safeParse(form)
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors
      setErrors(Object.fromEntries(Object.entries(flat).map(([k, v]) => [k, v?.[0] ?? ''])))
      return
    }

    startTransition(async () => {
      const supabase = createClient()
      const slug = parsed.data.tenantName.toLowerCase().replace(/[^a-z0-9]/g, '-')

      const { error } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
          data: {
            full_name: parsed.data.name,
            tenant_name: parsed.data.tenantName,
            tenant_slug: slug,
          },
        },
      })

      if (error) {
        setFormError(error.message)
        return
      }

      router.push('/dashboard')
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg-base)]">
      <div className="glass-card w-full max-w-md p-8">
        <h1 className="mb-6 font-display text-2xl font-bold bg-brand-gradient bg-clip-text text-transparent">
          Create your workspace
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {([
            { field: 'name', label: 'Your name', type: 'text', placeholder: 'Jane Smith', autocomplete: 'name' },
            { field: 'tenantName', label: 'Company / team name', type: 'text', placeholder: 'Acme IT', autocomplete: 'organization' },
            { field: 'email', label: 'Work email', type: 'email', placeholder: 'you@company.com', autocomplete: 'email' },
            { field: 'password', label: 'Password', type: 'password', placeholder: '••••••••', autocomplete: 'new-password' },
          ] as const).map(({ field, label, type, placeholder, autocomplete }) => (
            <div key={field}>
              <label className="mb-1 block text-sm text-[var(--text-secondary)]">{label}</label>
              <input
                type={type}
                autoComplete={autocomplete}
                value={form[field]}
                onChange={set(field)}
                className="w-full rounded-xl border border-[var(--bg-border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                placeholder={placeholder}
                required
              />
              {errors[field] && <p className="mt-1 text-xs text-[var(--danger)]">{errors[field]}</p>}
            </div>
          ))}

          {formError && (
            <p className="rounded-lg bg-[rgba(239,68,68,0.1)] px-4 py-2 text-sm text-[var(--danger)]">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-xl bg-brand-gradient py-2.5 font-semibold text-white shadow-glow transition hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? 'Creating workspace…' : 'Create Workspace'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">
          Already have an account?{' '}
          <Link href="/login" className="text-[var(--accent-primary)] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

