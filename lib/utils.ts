import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
// ✅ FIXED: Use lib/config.ts instead of raw process.env access
import { WHATSAPP_NUMBER } from '@/lib/config'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateTicketId(): string {
  return 'HL-' + Date.now().toString(36).toUpperCase()
}

export function getWhatsAppUrl(message?: string): string {
  const text = message ?? 'Hi HawkLab, I need IT support.'
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function readingTime(content: string): number {
  const words = content.trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / 200))
}
