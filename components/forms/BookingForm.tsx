'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Monitor, Wrench, Headphones, Code2, Bot, Cloud, Camera, Server,
  Check, CalendarCheck, MessageCircle, CheckCircle2,
} from 'lucide-react'
import { bookingSchema, type BookingFormData } from '@/lib/validations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const SERVICES = [
  { id: 'hardware-sales', label: 'Hardware Sales', icon: Monitor },
  { id: 'laptop-repair', label: 'Laptop & PC Repair', icon: Wrench },
  { id: 'it-support-amc', label: 'IT Support / AMC', icon: Headphones },
  { id: 'software-development', label: 'Software Development', icon: Code2 },
  { id: 'automation-ai', label: 'Automation & AI', icon: Bot },
  { id: 'cloud-networking', label: 'Cloud & Networking', icon: Cloud },
  { id: 'cctv-intercom', label: 'CCTV & Intercom', icon: Camera },
  { id: 'server-setup', label: 'Server Setup', icon: Server },
]

const HARDWARE_SERVICES = ['hardware-sales', 'laptop-repair', 'server-setup']

const STEPS = ['Service', 'Device & Issue', 'Contact', 'Confirm']

type FormState = Partial<BookingFormData>

export default function BookingForm() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormState>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<{ ticket_no: string } | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    getValues,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: formData,
  })

  function selectService(id: string) {
    setFormData((prev) => ({ ...prev, service_type: id }))
    setStep(2)
  }

  async function handleStep2Next() {
    const valid = await trigger(['issue_description'])
    if (valid) {
      const values = getValues()
      setFormData((prev) => ({
        ...prev,
        device_brand: values.device_brand,
        device_model: values.device_model,
        issue_description: values.issue_description,
      }))
      setStep(3)
    }
  }

  async function handleStep3Next() {
    const valid = await trigger(['name', 'email', 'phone'])
    if (valid) {
      const values = getValues()
      setFormData((prev) => ({
        ...prev,
        name: values.name,
        email: values.email,
        phone: values.phone,
        preferred_date: values.preferred_date,
      }))
      setStep(4)
    }
  }

  async function onSubmit() {
    setIsSubmitting(true)
    setSubmitError(null)
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Submission failed')
      setResult({ ticket_no: data.ticket_no })
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsSubmitting(false)
    }
  }

  function reset() {
    setStep(1)
    setFormData({})
    setResult(null)
    setSubmitError(null)
  }

  // Success state
  if (result) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ background: '#E6F1FB' }}
        >
          <CheckCircle2 className="w-8 h-8" style={{ color: '#185FA5' }} />
        </motion.div>
        <h2
          className="text-2xl font-bold text-[#042C53] mb-2"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Booking Confirmed!
        </h2>
        <p className="text-[#888780] mb-6" style={{ fontFamily: 'var(--font-dm-sans)' }}>
          We&apos;ll contact you within 2 hours on your phone.
        </p>
        <div
          className="inline-block px-6 py-3 rounded-xl mb-8"
          style={{ background: '#E6F1FB' }}
        >
          <p className="text-xs text-[#888780] mb-1" style={{ fontFamily: 'var(--font-dm-sans)' }}>Your Ticket</p>
          <p
            className="text-2xl font-bold text-[#042C53]"
            style={{ fontFamily: 'monospace' }}
          >
            {result.ticket_no}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={reset}
            variant="outline"
            className="rounded-full px-6"
          >
            Book Another
          </Button>
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '919XXXXXXXXX'}?text=Hi%20HawkLab%2C%20my%20ticket%20is%20${result.ticket_no}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              className="rounded-full px-6 w-full sm:w-auto"
              style={{ background: '#25D366', color: 'white' }}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat on WhatsApp
            </Button>
          </a>
        </div>
      </motion.div>
    )
  }

  return (
    <div>
      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">
        {STEPS.map((label, i) => {
          const idx = i + 1
          const isActive = step === idx
          const isCompleted = step > idx
          return (
            <div key={label} className="flex items-center gap-2">
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200"
                style={{
                  background: isCompleted ? '#E6F1FB' : isActive ? '#185FA5' : '#F1EFE8',
                  color: isCompleted ? '#185FA5' : isActive ? 'white' : '#888780',
                  fontFamily: 'var(--font-dm-sans)',
                }}
              >
                {isCompleted ? <Check className="w-3 h-3" /> : <span>{idx}</span>}
                {label}
              </div>
              {i < STEPS.length - 1 && (
                <div className="w-4 h-px hidden sm:block" style={{ background: '#E6F1FB' }} />
              )}
            </div>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: Choose Service */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h3
              className="text-lg font-semibold text-[#042C53] mb-5 text-center"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              What do you need help with?
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {SERVICES.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => selectService(id)}
                  className={`flex flex-col items-center gap-3 p-5 rounded-xl border-2 cursor-pointer transition-all duration-150 text-center hover:border-[#185FA5]/40 ${
                    formData.service_type === id
                      ? 'border-[#185FA5] bg-[#E6F1FB] text-[#185FA5]'
                      : 'border-gray-100 bg-white text-[#2C2C2A] hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <span className="text-xs font-medium leading-tight" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* STEP 2: Device & Issue */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <h3
              className="text-lg font-semibold text-[#042C53] mb-5"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Tell us about the issue
            </h3>

            {HARDWARE_SERVICES.includes(formData.service_type ?? '') && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="device_brand">Device Brand</Label>
                  <Input
                    id="device_brand"
                    placeholder="e.g. Dell, HP, Lenovo"
                    defaultValue={formData.device_brand}
                    {...register('device_brand')}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="device_model">Device Model</Label>
                  <Input
                    id="device_model"
                    placeholder="e.g. Inspiron 15 3000"
                    defaultValue={formData.device_model}
                    {...register('device_model')}
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <Label htmlFor="issue_description">Issue Description *</Label>
              <Textarea
                id="issue_description"
                rows={4}
                placeholder="Describe the problem in detail..."
                defaultValue={formData.issue_description}
                {...register('issue_description')}
                className={errors.issue_description ? 'border-red-400' : ''}
              />
              {errors.issue_description && (
                <p className="text-red-500 text-xs">{errors.issue_description.message}</p>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="rounded-full px-6" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                className="rounded-full px-6 flex-1 sm:flex-none"
                style={{ background: '#185FA5', color: 'white' }}
                onClick={handleStep2Next}
              >
                Next
              </Button>
            </div>
          </motion.div>
        )}

        {/* STEP 3: Contact Details */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <h3
              className="text-lg font-semibold text-[#042C53] mb-5"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Your contact details
            </h3>

            <div className="space-y-1">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                placeholder="Your name"
                defaultValue={formData.name}
                {...register('name')}
                className={errors.name ? 'border-red-400' : ''}
              />
              {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
            </div>

            <div className="space-y-1">
              <Label htmlFor="phone">Mobile Number *</Label>
              <div className="flex">
                <span className="flex items-center px-3 bg-gray-50 border border-r-0 border-gray-200 rounded-l-md text-sm text-[#888780]">
                  +91
                </span>
                <Input
                  id="phone"
                  placeholder="10-digit mobile"
                  defaultValue={formData.phone}
                  {...register('phone')}
                  className={`rounded-l-none ${errors.phone ? 'border-red-400' : ''}`}
                />
              </div>
              {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
            </div>

            <div className="space-y-1">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@email.com"
                defaultValue={formData.email}
                {...register('email')}
                className={errors.email ? 'border-red-400' : ''}
              />
              {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
            </div>

            <div className="space-y-1">
              <Label htmlFor="preferred_date">Preferred Date (optional)</Label>
              <Input
                id="preferred_date"
                type="date"
                min={new Date().toISOString().split('T')[0]}
                defaultValue={formData.preferred_date}
                {...register('preferred_date')}
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="rounded-full px-6" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button
                className="rounded-full px-6 flex-1 sm:flex-none"
                style={{ background: '#185FA5', color: 'white' }}
                onClick={handleStep3Next}
              >
                Review Booking
              </Button>
            </div>
          </motion.div>
        )}

        {/* STEP 4: Confirm */}
        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h3
              className="text-lg font-semibold text-[#042C53] mb-5"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Review your booking
            </h3>

            <div className="bg-[#F8F7F4] rounded-xl p-5 space-y-4 mb-6">
              {[
                { label: 'Service', value: formData.service_type, step: 1 },
                ...(formData.device_brand ? [{ label: 'Device', value: `${formData.device_brand} ${formData.device_model ?? ''}`, step: 2 }] : []),
                { label: 'Issue', value: formData.issue_description, step: 2 },
                { label: 'Name', value: formData.name, step: 3 },
                { label: 'Phone', value: `+91 ${formData.phone}`, step: 3 },
                { label: 'Email', value: formData.email, step: 3 },
                ...(formData.preferred_date ? [{ label: 'Preferred Date', value: formData.preferred_date, step: 3 }] : []),
              ].map(({ label, value, step: s }) => (
                <div key={label} className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#888780]" style={{ fontFamily: 'var(--font-dm-sans)' }}>{label}</p>
                    <p className="text-sm font-medium text-[#2C2C2A]" style={{ fontFamily: 'var(--font-dm-sans)' }}>{value}</p>
                  </div>
                  <button
                    onClick={() => setStep(s)}
                    className="text-xs text-[#185FA5] hover:underline shrink-0"
                    style={{ fontFamily: 'var(--font-dm-sans)' }}
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>

            {submitError && (
              <p className="text-red-500 text-sm mb-4 text-center">{submitError}</p>
            )}

            <div className="flex gap-3">
              <Button variant="outline" className="rounded-full px-6" onClick={() => setStep(3)}>
                Back
              </Button>
              <Button
                className="rounded-full px-6 flex-1 font-medium"
                style={{ background: '#EF9F27', color: '#042C53' }}
                disabled={isSubmitting}
                onClick={handleSubmit(onSubmit)}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Confirming…
                  </span>
                ) : (
                  <>
                    <CalendarCheck className="w-4 h-4 mr-2" />
                    Confirm Booking
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
