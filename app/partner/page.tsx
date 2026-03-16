import type { Metadata } from 'next'
import ComingSoonPage from '@/components/ui/ComingSoonPage'

export const metadata: Metadata = {
  title: 'Partner Portal',
  description: 'Join the HawkLab freelancer network.',
}

export default function PartnerPage() {
  return (
    <ComingSoonPage
      pageName="Partner Portal"
      description="Join the HawkLab freelancer network — we're building something great for IT pros across Tamil Nadu. Applications open soon."
    />
  )
}
