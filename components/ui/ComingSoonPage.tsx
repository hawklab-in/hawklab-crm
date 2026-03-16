import Link from 'next/link'
import Logo from '@/components/ui/Logo'

interface Props {
  pageName: string
  description?: string
}

export default function ComingSoonPage({ pageName, description }: Props) {
  return (
    <div className="bg-hero min-h-screen flex items-center justify-center px-4">
      <div className="card max-w-md w-full p-12 text-center">
        <div className="flex justify-center mb-6">
          <Logo variant="color" size={40} />
        </div>
        <span className="badge-amber mx-auto mb-4 inline-flex">🚧 Coming Soon</span>
        <h2
          className="text-2xl text-white mt-2"
          style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}
        >
          {pageName}
        </h2>
        {description && <p className="t-muted text-sm mt-3">{description}</p>}
        <div className="mt-8">
          <Link
            href="/"
            className="text-sm hover:underline transition-colors"
            style={{ color: '#185FA5' }}
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
