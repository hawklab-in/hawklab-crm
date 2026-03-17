import type { Metadata } from 'next'
import ComingSoonPage from '@/components/ui/ComingSoonPage'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'HawkLab terms of service.',
}

export default function TermsPage() {
  return (
    <ComingSoonPage
      pageName="Terms of Service"
      description="Our full terms of service document is being prepared. For any legal queries, reach us at support@hawklab.in."
    />
  )
}
