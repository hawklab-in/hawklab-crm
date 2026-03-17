// ✅ FIXED: /blog page — was missing, caused broken route from Navbar links
// ✅ FIXED: /blog page — was missing, caused broken route from Navbar links
import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'
import SectionHeader from '@/components/ui/SectionHeader'
import { SafeImage } from '@/components/ui/SafeImage'
import { ArrowUpRight, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Tips, guides and insights on IT support, laptop repair, networking, software development and automation from the HawkLab team.',
}

const PLACEHOLDER_POSTS = [
  {
    slug: 'how-to-extend-laptop-life',
    title: 'How to Extend the Life of Your Laptop',
    excerpt: 'Simple maintenance habits — cleaning vents, managing battery health and keeping drivers updated — can add years to your laptop\'s life.',
   thumbnail: null,
    tags: ['Laptop', 'Maintenance', 'Tips'],
    readingTime: 4,
    publishedAt: '2026-01-15',
  },
  {
    slug: 'why-your-business-needs-amc',
    title: 'Why Your Business Needs an IT Annual Maintenance Contract',
    excerpt: 'Reactive IT support is expensive and unpredictable. An AMC gives you proactive monitoring, priority response, and predictable costs.',
   thumbnail: null,
    tags: ['AMC', 'Business', 'IT Support'],
    readingTime: 5,
    publishedAt: '2026-02-03',
  },
  {
    slug: 'cctv-buyer-guide-2026',
    title: "CCTV Buyer's Guide 2026: What to Look for in a Surveillance System",
    excerpt: 'Not all CCTV systems are equal. Learn about resolution, night vision, storage options and remote viewing before you buy.',
   thumbnail: null,
    tags: ['CCTV', 'Security', 'Guide'],
    readingTime: 6,
    publishedAt: '2026-02-20',
  },
]

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Mini hero */}
        <section className="page-hero-pad bg-hero bg-dot-grid relative overflow-hidden">
          <div className="wrap relative z-10 text-center">
            <span className="badge-blue mb-4 inline-block">Knowledge base</span>
            <h1 className="h-section font-display mb-4">
              HawkLab <span className="text-grad-blue">Blog</span>
            </h1>
            <p className="t-muted max-w-xl mx-auto">
              IT tips, how-to guides and insights from our engineers.
            </p>
          </div>
        </section>

        {/* Posts grid */}
        <section className="section-pad bg-[var(--bg)]">
          <div className="wrap">
            <SectionHeader label="Latest posts" title="Articles & guides" align="center" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
              {PLACEHOLDER_POSTS.map(({ slug, title, excerpt, thumbnail, tags, readingTime, publishedAt }) => (
                <Link
                  key={slug}
                  href={`/blog/${slug}`}
                  className="group card card-hover overflow-hidden flex flex-col"
                >
                  {/* Cover Image */}
                  {thumbnail ? (
                    <SafeImage
                      src={thumbnail}
                      alt={title}
                      width={400}
                      height={160}
                      className="h-36 w-full object-cover shrink-0"
                    />
                  ) : (
                    <div className="h-36 bg-hero bg-dot-grid flex items-center justify-center shrink-0">
                      <span className="font-display text-5xl font-bold opacity-10">HL</span>
                    </div>
                  )}

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex flex-wrap gap-1 mb-3">
                      {tags.map((tag) => (
                        <span key={tag} className="badge-blue text-[10px]">{tag}</span>
                      ))}
                    </div>
                    <h2 className="h-card font-display mb-2 group-hover:text-[var(--hawk-blue)] transition-colors leading-snug flex-1">
                      {title}
                    </h2>
                    <p className="text-sm t-muted leading-relaxed mb-4">{excerpt}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs t-muted flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {readingTime} min · {formatDate(publishedAt)}
                      </p>
                      <ArrowUpRight className="w-4 h-4 text-[var(--hawk-blue)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
