import type { Metadata } from 'next'
import ComingSoonPage from '@/components/ui/ComingSoonPage'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'HawkLab privacy policy.',
}

export default function PrivacyPage() {
  return <ComingSoonPage pageName="Privacy Policy" description="Our full privacy policy is being drafted. Contact us at support@hawklab.in for any data-related queries." />
}
