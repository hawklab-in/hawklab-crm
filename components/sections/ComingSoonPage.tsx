// ✅ FIXED: Reusable ComingSoon page component — prevents blank pages / 404s
// for routes that exist in nav/footer but are not yet built.
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'

interface ComingSoonPageProps {
  title: string
  description?: string
  /** Set false to render without Navbar/Footer (e.g. admin sub-pages) */
  showLayout?: boolean
}

export default function ComingSoonPage({
  title,
  description,
  showLayout = true,
}: ComingSoonPageProps) {
  const content = (
    <main className="min-h-screen flex items-center justify-center bg-[var(--bg)] px-6">
      <div className="text-center max-w-lg">
        <div
          className="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center text-3xl"
          style={{ background: '#E6F1FB' }}
        >
          🚧
        </div>
        <h1
          className="text-2xl md:text-3xl font-bold text-[var(--text)] mb-3 heading-section"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          {title}
        </h1>
        <p
          className="text-[var(--text-2)] text-base mb-8"
          style={{ fontFamily: 'var(--font-dm-sans)' }}
        >
          {description ??
            "This page is under construction. We're working hard to bring you something great."}
        </p>
        <Link href="/">
          <Button
            className="rounded-full px-6 font-medium min-h-[44px]"
            style={{ background: '#185FA5', color: 'white' }}
          >
            ← Back to Home
          </Button>
        </Link>
      </div>
    </main>
  )

  if (!showLayout) return content

  return (
    <>
      <Navbar />
      {content}
      <Footer />
    </>
  )
}
