// ✅ FIXED: /products page — was missing, caused broken route from Navbar links
import type { Metadata } from 'next'
import ComingSoonPage from '@/components/ui/ComingSoonPage'

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Browse laptops, desktops, networking hardware and IT accessories available through HawkLab in Coimbatore.',
}

export default function ProductsPage() {
  return (
    <ComingSoonPage
      pageName="Products Catalogue"
      description="We're building a full catalogue with laptops, desktops, servers, networking gear and accessories. Contact us for a quote in the meantime."
    />
  )
}
