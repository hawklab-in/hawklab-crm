// ✅ FIXED: FreelancerApplyForm — was missing, referenced in checklist but not created
'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2 } from 'lucide-react'
import { freelancerSchema, type FreelancerFormData } from '@/lib/validations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const SKILL_OPTIONS = [
  'Laptop / PC Repair',
  'Network & Cabling',
  'CCTV Installation',
  'Software Development',
  'Web Design',
  'Automation & RPA',
  'Cloud (AWS / GCP)',
  'Server & NAS Setup',
  'Data Recovery',
  'Cybersecurity',
]

export default function FreelancerApplyForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    reset,
  } = useForm<FreelancerFormData>({
    resolver: zodResolver(freelancerSchema),
    defaultValues: { skills: [] },
  })

  function toggleSkill(skill: string) {
    const next = selectedSkills.includes(skill)
      ? selectedSkills.filter((s) => s !== skill)
      : [...selectedSkills, skill]
    setSelectedSkills(next)
    setValue('skills', next, { shouldValidate: true })
  }

  async function onSubmit(data: FreelancerFormData) {
    setSubmitError(null)
    try {
      const res = await fetch('/api/freelancer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error ?? 'Submission failed')
      setIsSubmitted(true)
      reset()
      setSelectedSkills([])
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
          className="text-xl font-semibold text-[var(--text)] mb-2"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Application received!
        </h3>
        <p className="text-[var(--text-2)] text-sm" style={{ fontFamily: 'var(--font-dm-sans)' }}>
          We&apos;ll review your profile and reach out within 5 business days.
        </p>
        <Button
          variant="outline"
          className="mt-6 rounded-full min-h-[44px]"
          onClick={() => setIsSubmitted(false)}
        >
          Submit another application
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="fl-name">Full Name *</Label>
          <Input
            id="fl-name"
            placeholder="Your name"
            {...register('name')}
            className={errors.name ? 'border-red-400' : ''}
          />
          {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
        </div>

        <div className="space-y-1">
          <Label htmlFor="fl-email">Email *</Label>
          <Input
            id="fl-email"
            type="email"
            placeholder="you@email.com"
            {...register('email')}
            className={errors.email ? 'border-red-400' : ''}
          />
          {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
        </div>
      </div>

      {/* Phone + City */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="fl-phone">Mobile Number *</Label>
          <div className="flex">
            <span className="flex items-center px-3 bg-[var(--bg-input)] border border-r-0 border-[var(--border)] rounded-l-md text-sm text-[var(--text-2)]">
              +91
            </span>
            <Input
              id="fl-phone"
              placeholder="10-digit mobile"
              {...register('phone')}
              className={`rounded-l-none ${errors.phone ? 'border-red-400' : ''}`}
            />
          </div>
          {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
        </div>

        <div className="space-y-1">
          <Label htmlFor="fl-city">City *</Label>
          <Input
            id="fl-city"
            placeholder="e.g. Coimbatore"
            {...register('city')}
            className={errors.city ? 'border-red-400' : ''}
          />
          {errors.city && <p className="text-red-500 text-xs">{errors.city.message}</p>}
        </div>
      </div>

      {/* Skills */}
      <div className="space-y-2">
        <Label>Skills * (select all that apply)</Label>
        <div className="flex flex-wrap gap-2">
          {SKILL_OPTIONS.map((skill) => {
            const selected = selectedSkills.includes(skill)
            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                className="px-3 py-2 rounded-full text-sm font-medium transition-all duration-150 min-h-[44px] border-2"
                style={{
                  background: selected ? '#E6F1FB' : 'white',
                  color: selected ? '#185FA5' : '#888780',
                  borderColor: selected ? '#185FA5' : '#E5E7EB',
                  fontFamily: 'var(--font-dm-sans)',
                }}
              >
                {selected ? '✓ ' : ''}{skill}
              </button>
            )
          })}
        </div>
        {/* Hidden input for form validation */}
        <input type="hidden" {...register('skills')} />
        {errors.skills && (
          <p className="text-red-500 text-xs">{errors.skills.message?.toString()}</p>
        )}
      </div>

      {/* Message */}
      <div className="space-y-1">
        <Label htmlFor="fl-message">Tell us about yourself (optional)</Label>
        <Textarea
          id="fl-message"
          rows={3}
          placeholder="Years of experience, certifications, types of projects you've worked on…"
          {...register('message')}
        />
      </div>

      {submitError && <p className="text-red-500 text-sm">{submitError}</p>}

      <Button
        type="submit"
        className="w-full rounded-full font-medium min-h-[44px]"
        style={{ background: '#185FA5', color: 'white' }}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Submitting…' : 'Submit Application'}
      </Button>
    </form>
  )
}
