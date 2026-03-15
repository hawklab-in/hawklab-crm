'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { contactSchema, type ContactFormData } from '@/lib/validations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const SERVICE_OPTIONS = [
  'Hardware Sales',
  'Laptop & PC Repair',
  'IT Support & AMC',
  'Software Development',
  'Automation & AI',
  'Cloud & Networking',
  'CCTV & Intercom',
  'Server Setup',
  'Data Recovery',
  'Other',
]

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  async function onSubmit(data: ContactFormData) {
    setSubmitError(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error ?? 'Submission failed')
      setIsSubmitted(true)
      reset()
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-10">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ background: '#E6F1FB' }}
        >
          <CheckCircle2 className="w-7 h-7" style={{ color: '#185FA5' }} />
        </div>
        <h3
          className="text-xl font-semibold text-[#042C53] mb-2"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Message sent!
        </h3>
        <p className="text-[#888780] text-sm" style={{ fontFamily: 'var(--font-dm-sans)' }}>
          We&apos;ll get back to you within 24 hours.
        </p>
        <Button
          variant="outline"
          className="mt-6 rounded-full"
          onClick={() => setIsSubmitted(false)}
        >
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            placeholder="Your name"
            {...register('name')}
            className={errors.name ? 'border-red-400' : ''}
          />
          {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
        </div>

        <div className="space-y-1">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@email.com"
            {...register('email')}
            className={errors.email ? 'border-red-400' : ''}
          />
          {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="phone">Phone (optional)</Label>
          <Input
            id="phone"
            placeholder="+91 XXXXX XXXXX"
            {...register('phone')}
          />
        </div>

        <div className="space-y-1">
          <Label htmlFor="service_interest">Service Interested In</Label>
          <select
            id="service_interest"
            {...register('service_interest')}
            className="w-full h-9 px-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#185FA5]/20"
            style={{ fontFamily: 'var(--font-dm-sans)' }}
          >
            <option value="">Select a service</option>
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          rows={4}
          placeholder="How can we help you?"
          {...register('message')}
          className={errors.message ? 'border-red-400' : ''}
        />
        {errors.message && <p className="text-red-500 text-xs">{errors.message.message}</p>}
      </div>

      {submitError && (
        <p className="text-red-500 text-sm">{submitError}</p>
      )}

      <Button
        type="submit"
        className="w-full rounded-full font-medium"
        style={{ background: '#185FA5', color: 'white' }}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  )
}
