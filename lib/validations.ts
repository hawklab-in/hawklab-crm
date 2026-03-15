import { z } from 'zod'

const indianMobileRegex = /^[6-9]\d{9}$/

export const bookingSchema = z.object({
  service_type: z.string().min(1, 'Please select a service'),
  device_brand: z.string().optional(),
  device_model: z.string().optional(),
  issue_description: z.string().min(10, 'Please describe the issue in at least 10 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(indianMobileRegex, 'Please enter a valid 10-digit Indian mobile number'),
  preferred_date: z.string().optional(),
})

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  service_interest: z.string().optional(),
})

export const freelancerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(indianMobileRegex, 'Please enter a valid 10-digit Indian mobile number'),
  skills: z.array(z.string()).min(1, 'Please select at least one skill'),
  city: z.string().min(2, 'City must be at least 2 characters'),
  message: z.string().optional(),
})

export type BookingFormData = z.infer<typeof bookingSchema>
export type ContactFormData = z.infer<typeof contactSchema>
export type FreelancerFormData = z.infer<typeof freelancerSchema>
