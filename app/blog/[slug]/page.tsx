// ✅ FIXED: /blog/[slug] page — was missing, caused 404 for all blog post links
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { SafeImage } from '@/components/ui/SafeImage'
import { ChevronLeft, Clock } from 'lucide-react'

// Static content for placeholder posts
const POSTS: Record<
  string,
  {
    title: string
    excerpt: string
    content: string
   featuredImage?: string | null
    tags: string[]
    readingTime: number
    publishedAt: string
  }
> = {
  'how-to-extend-laptop-life': {
    title: 'How to Extend the Life of Your Laptop',
    excerpt:
      "Simple maintenance habits can add years to your laptop's life.",
     featuredImage: null,
    content: `
## Clean Your Vents Regularly

Dust accumulation in vents is the primary cause of laptop overheating and premature hardware failure. Use compressed air to clean vents every 3–6 months.

## Manage Battery Health

Avoid leaving your laptop plugged in at 100% all the time. Most modern laptops have a "battery care" mode that limits charging to 80% — enabling this significantly extends battery lifespan.

## Keep Drivers and OS Updated

Outdated drivers and OS can lead to performance issues and security vulnerabilities. Enable automatic updates and schedule them during off-hours.

## Use a Cooling Pad

If you use your laptop for extended periods, a cooling pad helps maintain optimal operating temperatures and reduces thermal throttling.

## Use an SSD

If your laptop still has an HDD, upgrading to an SSD is the single most impactful hardware improvement you can make — faster boot times, better responsiveness, and lower failure rates.

## Handle with Care

Simple habits — using a proper carry bag, not eating over the keyboard, and keeping liquids away — go a long way in preventing accidental damage.

---

*Need a professional laptop health check? [Book a service](/booking) with HawkLab today.*
    `.trim(),
    tags: ['Laptop', 'Maintenance', 'Tips'],
    readingTime: 4,
    publishedAt: '2026-01-15',
  },
  'why-your-business-needs-amc': {
    title: 'Why Your Business Needs an IT Annual Maintenance Contract',
    excerpt:
      'Reactive IT support is expensive and unpredictable. An AMC changes that.',
     featuredImage: null,
    content: `
## The Problem with Break-Fix IT Support

When you only call an IT company when something breaks, you're paying a premium — in both time and money. Reactive support means downtime while you wait for a technician, and often higher per-incident costs.

## What an AMC Covers

An Annual Maintenance Contract (AMC) with HawkLab typically covers:

- **Scheduled preventive maintenance** — quarterly hardware checks and cleaning
- **Software updates** — OS patches, driver updates, antivirus management
- **Remote monitoring** — proactive alerts before issues become outages
- **Priority on-site support** — 4-hour response SLA versus next-business-day for ad-hoc requests
- **Monthly health reports** — know the status of your IT infrastructure at all times

## The ROI of an AMC

Studies consistently show that proactive IT maintenance reduces total downtime by 50–70% compared to reactive support. For a business where every hour of IT downtime costs ₹5,000–₹50,000+, an AMC pays for itself many times over.

## Who Needs an AMC?

Any business with 5+ computers and reliance on IT infrastructure benefits from an AMC. This includes retail shops, clinics, manufacturing units, trading companies, and professional services firms.

---

*Ready to protect your business IT? [Get in touch](/contact) for an AMC proposal.*
    `.trim(),
    tags: ['AMC', 'Business', 'IT Support'],
    readingTime: 5,
    publishedAt: '2026-02-03',
  },
  'cctv-buyer-guide-2026': {
    title: "CCTV Buyer's Guide 2026: What to Look for in a Surveillance System",
    excerpt:
      "Not all CCTV systems are equal. Here's what matters before you buy.",
     featuredImage: null,
    content: `
## Resolution: 2MP vs 4MP vs 4K

Higher resolution means clearer footage and more useful evidence in case of incidents. For most homes and small offices, **2MP (1080p)** is adequate. For entrances where you need to identify faces or licence plates, opt for **4MP or 4K**.

## Night Vision

A camera without good night vision is essentially useless after dark. Look for:

- **EXIR (extended infra-red)** for uniform night illumination without hot spots
- **Colour night vision** cameras that use ambient light to capture colour footage in low light
- **Minimum illumination rating** — lower is better (e.g. 0.005 Lux)

## Storage: NVR vs Cloud

- **NVR (Network Video Recorder)**: Local storage. One-time cost, no monthly fees. Vulnerable to theft/fire, but fully private.
- **Cloud storage**: Remote backup, accessible anywhere, monthly subscription. Ideal as a supplement to local NVR.

## Remote Viewing

All modern IP CCTV systems include a mobile app for remote viewing. Ensure the system you choose supports **encrypted remote access** and doesn't rely on outdated P2P protocols with known security vulnerabilities.

## Brands to Trust

HawkLab works with **Hikvision** and **Dahua** — the two largest CCTV manufacturers globally, with extensive support networks and regular firmware updates.

---

*Want a free site survey and CCTV recommendation? [Contact us](/contact) today.*
    `.trim(),
    tags: ['CCTV', 'Security', 'Guide'],
    readingTime: 6,
    publishedAt: '2026-02-20',
  },
}

export async function generateStaticParams() {
  return Object.keys(POSTS).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = POSTS[slug]
  if (!post) return { title: 'Post Not Found' }
  return {
    title: post.title,
    description: post.excerpt,
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = POSTS[slug]

  if (!post) notFound()

  // Simple markdown-ish renderer (H2, paragraphs, bold, lists, HR)
  const renderContent = (md: string) => {
    return md.split('\n\n').map((block, i) => {
      if (block.startsWith('## ')) {
        return (
          <h2 key={i} className="font-display text-xl font-semibold text-[var(--fg)] mt-8 mb-3">
            {block.slice(3)}
          </h2>
        )
      }
      if (block.startsWith('---')) {
        return <hr key={i} className="border-[var(--border)] my-8" />
      }
      if (block.startsWith('- ') || block.includes('\n- ')) {
        const items = block.split('\n').filter((l) => l.startsWith('- '))
        return (
          <ul key={i} className="list-disc list-inside space-y-1 my-4">
            {items.map((item, j) => (
              <li
                key={j}
                className="t-muted text-base leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: item
                    .slice(2)
                    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-[var(--fg)]">$1</strong>')
                    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-[var(--hawk-blue)] underline hover:text-[var(--hawk-amber)] transition-colors">$1</a>'),
                }}
              />
            ))}
          </ul>
        )
      }
      return (
        <p
          key={i}
          className="t-muted text-base leading-relaxed my-4"
          dangerouslySetInnerHTML={{
            __html: block
              .replace(/\*\*(.+?)\*\*/g, '<strong class="text-[var(--fg)]">$1</strong>')
              .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-[var(--hawk-blue)] underline hover:text-[var(--hawk-amber)] transition-colors">$1</a>')
              .replace(/\*(.+?)\*/g, '<em>$1</em>'),
          }}
        />
      )
    })
  }

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-12 bg-hero bg-dot-grid relative overflow-hidden">
          <div className="wrap relative z-10 max-w-3xl mx-auto">
            <Link href="/blog" className="inline-flex items-center gap-1 text-sm t-muted hover:text-[var(--hawk-blue)] transition-colors mb-6">
              <ChevronLeft className="w-4 h-4" /> Blog
            </Link>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {post.tags.map((tag) => (
                <span key={tag} className="badge-blue text-[10px]">{tag}</span>
              ))}
            </div>

            <h1 className="h-section font-display text-[var(--fg)] mb-4">{post.title}</h1>

            <p className="text-sm t-muted flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {formatDate(post.publishedAt)} · {post.readingTime} min read
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="section-pad bg-[var(--bg)]">
          <div className="wrap max-w-3xl mx-auto">
            <div className="card p-8 md:p-10">
              {renderContent(post.content)}
            </div>

            {/* Back link */}
            <div className="mt-8 text-center">
              <Link href="/blog" className="btn-ghost px-6 py-2 inline-flex items-center gap-2">
                <ChevronLeft className="w-4 h-4" /> Back to Blog
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
