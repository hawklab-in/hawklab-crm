import { NextResponse } from 'next/server'
import { SITE_URL } from '@/lib/config'
import { createSupabaseServerClient } from '@/lib/supabase-server'

const BASE_URL = SITE_URL

const SERVICE_SLUGS = [
  'hardware-sales',
  'laptop-repair',
  'it-support-amc',
  'software-development',
  'website-development',
  'crm-ecommerce-development',
  'automation-ai',
  'cloud-networking',
  'cctv-intercom',
  'server-setup',
]

const STATIC_PAGES = ['', 'services', 'products', 'booking', 'contact', 'about', 'blog']

export async function GET() {
  let blogSlugs: string[] = []
  try {
    const supabase = await createSupabaseServerClient()
    const { data } = await supabase
      .from('blogs')
      .select('slug')
      .eq('published', true)
    blogSlugs = (data ?? []).map((b: { slug: string }) => b.slug).filter(Boolean)
  } catch {
    // fall through with empty blog slugs
  }

  const urls = [
    ...STATIC_PAGES.map((page) => ({
      loc: `${BASE_URL}/${page}`,
      changefreq: page === '' ? 'weekly' : 'monthly',
      priority: page === '' ? '1.0' : '0.8',
    })),
    ...SERVICE_SLUGS.map((slug) => ({
      loc: `${BASE_URL}/services/${slug}`,
      changefreq: 'monthly',
      priority: '0.7',
    })),
    ...blogSlugs.map((slug) => ({
      loc: `${BASE_URL}/blog/${slug}`,
      changefreq: 'weekly',
      priority: '0.6',
    })),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ loc, changefreq, priority }) => `  <url>
    <loc>${loc}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
