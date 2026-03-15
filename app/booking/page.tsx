import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import BookingForm from '@/components/forms/BookingForm'

export const metadata: Metadata = {
  title: 'Book a Service',
  description: 'Book IT support, laptop repair, CCTV installation, or any service from HawkLab. Get a response within 2 hours.',
}

export default function BookingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16 px-4" style={{ background: '#F8F7F4' }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h1
              className="text-2xl md:text-3xl font-semibold text-[#042C53] mb-2 heading-section"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Book a Service
            </h1>
            <p className="text-[#888780] text-base" style={{ fontFamily: 'var(--font-dm-sans)' }}>
              Fill in the details below and we&apos;ll get back to you within 2 hours.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
            <BookingForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
