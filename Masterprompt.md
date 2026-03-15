# 🦅 HawkLab — Full-Stack Development Prompt
# For use with: Cursor AI / Claude Code / v0 / Windsurf / Copilot Chat
# Repo: https://github.com/hawklab-in/HawkLab
# Domain: hawklab.in

---

## HOW TO USE THIS PROMPT

Paste the relevant section into your AI coding tool.
Each section is self-contained and can be run independently.
Run them in order (1 → 2 → 3 ...) for a complete build.

---

## ════════════════════════════════════════
## PROMPT 0 — PROJECT BOOTSTRAP
## ════════════════════════════════════════

```
Initialize a production-ready Next.js 14 project called "hawklab" with the following 
exact configuration. Do not skip any step.

COMMANDS TO RUN (in order):
1. npx create-next-app@latest hawklab --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"
2. cd hawklab
3. npm install @supabase/supabase-js @supabase/ssr
4. npm install @hookform/resolvers react-hook-form zod
5. npm install framer-motion lucide-react next-themes
6. npm install resend
7. npm install -D @types/node vitest @vitejs/plugin-react

SHADCN SETUP:
npx shadcn@latest init
  - Style: Default
  - Base color: Slate
  - CSS variables: Yes

SHADCN COMPONENTS TO ADD:
npx shadcn@latest add button card input label textarea select badge tabs
npx shadcn@latest add accordion dialog sheet separator progress toast

CREATE THESE FILES (empty, just touch them):
- .env.example
- .env.local
- vercel.json
- middleware.ts
- lib/supabase.ts
- lib/resend.ts
- lib/validations.ts
- lib/utils.ts
- types/database.ts
- supabase/migrations/001_initial_schema.sql
- .github/workflows/ci.yml
- .github/workflows/deploy.yml
- .github/PULL_REQUEST_TEMPLATE.md

CREATE FOLDER STRUCTURE:
mkdir -p app/{services/[slug],products,booking,contact,about,blog/[slug],admin/{bookings,contacts,products,services},api/{booking,contact,ticket,sitemap}}
mkdir -p components/{ui,layout,sections,forms}

After all setup is done, show me the final folder tree.
```

---

## ════════════════════════════════════════
## PROMPT 1 — ENVIRONMENT & CONFIG FILES
## ════════════════════════════════════════

```
Create the following configuration files exactly as specified.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: .env.example
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Resend
RESEND_API_KEY=re_your_key

# Site
NEXT_PUBLIC_SITE_URL=https://hawklab.in
NEXT_PUBLIC_SITE_NAME=HawkLab

# Contact
CONTACT_EMAIL=support@hawklab.in
ADMIN_EMAIL=admin@hawklab.in
WHATSAPP_NUMBER=919XXXXXXXXX

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: vercel.json
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "installCommand": "npm ci",
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
      ]
    },
    {
      "source": "/api/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "no-store" }]
    }
  ],
  "rewrites": [
    { "source": "/sitemap.xml", "destination": "/api/sitemap" }
  ]
}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: tailwind.config.ts — extend with HawkLab brand tokens
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Add these colors to the theme.extend.colors section:
hawk: {
  blue:    { DEFAULT: '#185FA5', dark: '#042C53', light: '#85B7EB', faint: '#E6F1FB' },
  amber:   { DEFAULT: '#EF9F27', dark: '#BA7517', light: '#FAEEDA' },
  surface: '#F1EFE8',
  muted:   '#888780',
}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: .github/PULL_REQUEST_TEMPLATE.md
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Summary
Brief description of changes.

## Type
- [ ] Feature  - [ ] Bug fix  - [ ] Refactor  - [ ] Docs  - [ ] Style

## Checklist
- [ ] Tested on desktop & mobile
- [ ] No TypeScript errors (npm run type-check)
- [ ] No console errors
- [ ] Screenshots attached (if UI change)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: .github/workflows/ci.yml
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
name: CI
on:
  push:
    branches: [dev, staging]
  pull_request:
    branches: [staging, main]
jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'npm' }
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check
      - run: npm run build
        env:
          NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}
          NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.NEXT_PUBLIC_SUPABASE_ANON_KEY }}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: package.json — add these scripts
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"type-check": "tsc --noEmit",
"test": "vitest run",
"format": "prettier --write ."
```

---

## ════════════════════════════════════════
## PROMPT 2 — LIB LAYER (Supabase, Email, Utils)
## ════════════════════════════════════════

```
Create the following lib files. These are the shared utilities used across 
the entire application.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: lib/supabase.ts
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Create two Supabase clients:

1. A BROWSER client (createClient from @supabase/supabase-js) using 
   NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.
   Export as: export const supabase = ...

2. A SERVER client factory function (createServerClient from @supabase/ssr)
   that reads/writes cookies from next/headers.
   Export as: export function createSupabaseServerClient()

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: lib/resend.ts
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Import Resend from 'resend'. Create and export a resend instance.

Create and export these two async functions:

1. sendBookingConfirmation({ to, name, ticket_no, service_type })
   - Sends to customer: subject "Your HawkLab booking is confirmed — {ticket_no}"
   - HTML body: clean, minimal. Show ticket number prominently. 
     Include: "We'll contact you within 2 hours to confirm your appointment."
     Add WhatsApp link using process.env.WHATSAPP_NUMBER.
   - Also sends a copy to process.env.ADMIN_EMAIL with all booking details.

2. sendContactAlert({ name, email, phone, message, service_interest })
   - Sends to process.env.ADMIN_EMAIL only
   - Subject: "New HawkLab enquiry from {name}"
   - Clean HTML showing all fields

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: lib/validations.ts
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Using zod, create and export these schemas:

bookingSchema:
  - service_type: string, min 1
  - device_brand: string optional
  - device_model: string optional
  - issue_description: string min 10
  - name: string min 2
  - email: string email
  - phone: string matching regex /^[6-9]\d{9}$/ (Indian mobile)
  - preferred_date: string optional

contactSchema:
  - name: string min 2
  - email: string email
  - phone: string optional
  - message: string min 10
  - service_interest: string optional

freelancerSchema:
  - name: string min 2
  - email: string email
  - phone: string matching Indian mobile regex
  - skills: array of strings, min 1
  - city: string min 2
  - message: string optional

Export TypeScript types: BookingFormData, ContactFormData, FreelancerFormData
using z.infer<typeof ...>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: lib/utils.ts
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Export these utilities:

1. cn(...inputs) — clsx + tailwind-merge (already in shadcn setup)

2. generateTicketId(): string
   Returns "HL-" + Date.now().toString(36).toUpperCase()
   Example output: "HL-LRZ4KG8A"

3. getWhatsAppUrl(message?: string): string
   Returns wa.me/{WHATSAPP_NUMBER}?text={encodedMessage}
   Default message: "Hi HawkLab, I need IT support."

4. formatDate(date: string | Date): string
   Returns human-readable: "15 March 2026"

5. readingTime(content: string): number
   Returns estimated reading time in minutes (200 words/min)
```

---

## ════════════════════════════════════════
## PROMPT 3 — DATABASE SCHEMA
## ════════════════════════════════════════

```
Create the file: supabase/migrations/001_initial_schema.sql

Write complete SQL to create the following tables in the public schema
for a Supabase (PostgreSQL) project. Include RLS policies.

TABLES:

1. bookings
   - id: uuid, primary key, gen_random_uuid()
   - name: text not null
   - email: text not null
   - phone: text not null
   - service_type: text not null
   - device_brand: text nullable
   - device_model: text nullable
   - issue_description: text nullable
   - preferred_date: date nullable
   - status: text default 'pending', check in ('pending','in_progress','resolved','cancelled')
   - ticket_no: text unique nullable
   - technician_notes: text nullable
   - created_at: timestamptz default now()
   - updated_at: timestamptz default now()

2. contacts
   - id, name, email, phone (nullable), message, service_interest (nullable)
   - is_read: boolean default false
   - created_at

3. services
   - id, slug (unique not null), title (not null), description, long_description
   - icon: text (Lucide icon name)
   - price_range: text
   - is_active: boolean default true
   - sort_order: integer default 0

4. products
   - id, name (not null), brand, category, price (numeric), specs (jsonb)
   - image_url: text
   - in_stock: boolean default true
   - created_at

5. blogs
   - id, slug (unique not null), title (not null), excerpt, content
   - tags: text[]
   - published_at: timestamptz nullable
   - is_published: boolean default false
   - seo_title, seo_description, og_image_url
   - reading_time: integer

6. freelancer_applications
   - id, name, email, phone, skills (text[]), city, message
   - status: text default 'new', check in ('new','contacted','onboarded','rejected')
   - created_at

RLS POLICIES:
- Enable RLS on all tables
- bookings, contacts, freelancer_applications: 
    anon can INSERT, authenticated can SELECT + UPDATE
- services, products, blogs: 
    anon can SELECT (with is_active=true for services, is_published=true for blogs)
    authenticated can do ALL operations

Also add a trigger to auto-update updated_at on bookings.

After the SQL, also create: supabase/seed.sql
Seed with:
- 8 services rows (one per HawkLab service: hardware-sales, laptop-repair, 
  it-support-amc, software-development, automation-ai, cloud-networking, 
  cctv-intercom, server-setup)
- 4 sample products (2 laptops, 1 server, 1 networking switch)
```

---

## ════════════════════════════════════════
## PROMPT 4 — MIDDLEWARE & AUTH PROTECTION
## ════════════════════════════════════════

```
Create middleware.ts in the project root.

Requirements:
- Protect all routes under /admin/* 
- Use @supabase/ssr createServerClient to check auth session via cookies
- If no valid session exists, redirect to /admin/login
- All other routes pass through without modification
- Export config with matcher: ['/admin/:path*']

Also create app/admin/login/page.tsx:
- A clean, minimal login page for the HawkLab admin
- Form with email + password fields using react-hook-form
- Calls supabase.auth.signInWithPassword()
- On success: router.push('/admin')
- On error: show inline error message in red
- Styling: centered card, HawkLab logo at top, navy color scheme
- No sign-up option (admin-only, accounts created manually in Supabase)
```

---

## ════════════════════════════════════════
## PROMPT 5 — ROOT LAYOUT & GLOBAL STYLES
## ════════════════════════════════════════

```
Create app/layout.tsx and app/globals.css with the following specs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/layout.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Import and configure next/font: 
    displayFont: Syne (Google) — weights 400, 600, 700 — for headings
    bodyFont: DM Sans (Google) — weights 300, 400, 500 — for body text
- Full Metadata object:
    title.default: "HawkLab — Sharp Tech. Swift Solutions."
    title.template: "%s | HawkLab"
    description: "HawkLab offers laptop repair, IT support, CCTV installation, 
      software development, automation and cloud services in Coimbatore, Tamil Nadu."
    keywords: ['IT support Coimbatore', 'laptop repair Coimbatore', 
      'CCTV installation Tamil Nadu', 'AMC services', 'software development Coimbatore',
      'server setup', 'automation services India', 'HawkLab']
    openGraph: url hawklab.in, siteName HawkLab, locale en_IN, type website
    metadataBase: new URL('https://hawklab.in')
    robots: index true, follow true
- Wrap children in ThemeProvider (next-themes, attribute="class", defaultTheme="light")
- Inject Schema.org LocalBusiness JSON-LD via <script type="application/ld+json">:
    name: HawkLab, url: hawklab.in
    addressLocality: Coimbatore, addressRegion: Tamil Nadu, addressCountry: IN
    serviceType: ["Laptop Repair", "IT Support", "CCTV Installation", 
      "Software Development", "Automation", "Cloud Services"]
- Apply font CSS variables to <html> tag

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/globals.css
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Add CSS custom properties in :root and .dark:

:root {
  --hawk-blue: #185FA5;
  --hawk-navy: #042C53;
  --hawk-sky: #85B7EB;
  --hawk-blue-faint: #E6F1FB;
  --hawk-amber: #EF9F27;
  --hawk-amber-light: #FAEEDA;
  --hawk-surface: #F8F7F4;
  --hawk-muted: #888780;
  --font-display: var(--font-syne);
  --font-body: var(--font-dm-sans);
}

.dark {
  --hawk-blue: #378ADD;
  --hawk-navy: #E6F1FB;
  --hawk-blue-faint: #0C447C;
  --hawk-amber: #FAC775;
}

Add utility classes:
.heading-display { font-family: var(--font-display); font-weight: 700; letter-spacing: -0.03em; }
.heading-section { font-family: var(--font-display); font-weight: 600; letter-spacing: -0.02em; }
.text-body { font-family: var(--font-body); font-weight: 400; line-height: 1.7; }

Add smooth scrolling to html { scroll-behavior: smooth; }
Add ::selection { background: var(--hawk-blue-faint); color: var(--hawk-navy); }
```

---

## ════════════════════════════════════════
## PROMPT 6 — NAVBAR COMPONENT
## ════════════════════════════════════════

```
Create components/layout/Navbar.tsx

DESIGN: Premium, editorial. Inspired by Notion/Atlassian — clean, precise.

DESKTOP BEHAVIOR:
- Full width, max-w-7xl centered, px-6 py-4
- Logo left: SVG hawk diamond icon (geometric, blue) + "HawkLab" wordmark
  Font: Syne 600, letter-spacing -0.03em. "Hawk" in #185FA5, "Lab" in current text color.
- Nav links center: Home, Services, Products, About, Blog
  Font: DM Sans 400, 14px. Subtle text-secondary color. 
  Hover: text-hawk-blue with underline slide-in animation (CSS transform).
- Right: "Book a Service" button — amber background (#EF9F27), navy text (#042C53),
  rounded-full, px-5 py-2, text-sm font-medium (DM Sans 500).
  Hover: darken slightly + slight scale(1.03).

SCROLL BEHAVIOR:
- On scroll > 20px: add backdrop-blur-md, bg-white/80 (dark: bg-gray-950/80),
  border-b border-gray-100 (dark: border-gray-800), shadow-sm.
- Transition: smooth CSS transition on all these properties.
- Use useScrollY with a threshold state, not a scroll event listener on every pixel.

MOBILE (< md breakpoint):
- Hamburger icon (Lucide Menu / X) on right
- Logo remains left
- Slide-in drawer from right using shadcn Sheet component
- Drawer shows all nav links stacked + "Book a Service" button at bottom
- Each link closes the drawer on click

ACTIVE LINK: Use usePathname() to highlight the current page link.

Export as default. Mark as 'use client' since it uses scroll and state.
```

---

## ════════════════════════════════════════
## PROMPT 7 — FOOTER COMPONENT
## ════════════════════════════════════════

```
Create components/layout/Footer.tsx

DESIGN: Dark navy (#042C53 bg), clean editorial grid. 4-column layout on desktop,
2-col on tablet, 1-col on mobile.

COLUMNS:
1. Brand column: HawkLab logo (white version) + tagline "Sharp Tech. Swift Solutions."
   + 1-line description of services. Social icons row: GitHub, LinkedIn icons (Lucide).
   
2. Services: heading "Services" + links: Hardware Sales, Laptop Repair, IT Support/AMC,
   Software Dev, Automation & AI, Cloud & Networking, CCTV & Intercom, Server Setup
   
3. Company: heading "Company" + links: About, Blog, Contact, Book a Service,
   Freelancer Network, Privacy Policy, Terms

4. Contact: heading "Get In Touch"
   - Phone number (click to call, tel: link)
   - Email (mailto: link)  
   - WhatsApp button: green bg, white text, "Chat on WhatsApp" with WhatsApp icon
   - Location: "Coimbatore, Tamil Nadu"

BOTTOM BAR: thin border-top (white/10), flex row:
- Left: "© 2026 HawkLab. All rights reserved."
- Right: "Made with ♥ in Coimbatore"

All text white/60 to white/90. Links: white/60 hover:white transition.
Heading labels: text-hawk-amber uppercase tracking-widest text-xs font-medium.

Export as default. Server component (no 'use client' needed).
```

---

## ════════════════════════════════════════
## PROMPT 8 — HOME PAGE (Landing)
## ════════════════════════════════════════

```
Create app/page.tsx — the HawkLab landing page.
Import and compose these section components (create them all in components/sections/).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 1: components/sections/Hero.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DESIGN: Bold, full-viewport. Dark navy (#042C53) background. White text.
Geometric/tech atmosphere — subtle animated CSS dot-grid background pattern.

Background: 
  Create a subtle dot-grid using CSS:
  background-image: radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)
  background-size: 32px 32px
  Add a large radial gradient overlay from hawk-blue (center) to transparent.

Layout: Centered content, max-w-4xl, py-32 md:py-48

Content (use Framer Motion for staggered entrance — each element delays 0.15s more):
1. Small pill badge: "🦅 Coimbatore's IT Experts" — amber bg, navy text, rounded-full
2. H1 headline (Syne 700, 4xl to 6xl, white):
   "Sharp Tech."
   "Swift Solutions."
   (Two lines, each animating in from below)
3. Subheadline (DM Sans 400, xl, white/70):
   "Hardware. Software. Repairs. Automation. CCTV. All under one roof."
4. Two CTA buttons (side by side on md+, stacked on mobile):
   - Primary: amber bg, navy text, rounded-full, "Book a Service" with CalendarCheck icon
   - Ghost: white border, white text, "View Services" with ArrowRight icon
   Both link to /booking and /services respectively.
5. Trust badges row (4 badges, flex-wrap):
   "⚡ Same-Day Support" | "🔧 100+ Devices Fixed" | "🛡️ Business Trusted" | "📍 Coimbatore + Remote"
   Each: white/10 bg, white/70 text, rounded-full, text-sm, px-4 py-1.5

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 2: components/sections/ServicesGrid.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DESIGN: Light section (#F8F7F4 bg). Editorial grid.

Section header (centered):
  - Small label: "WHAT WE DO" — hawk-blue, uppercase, tracking-widest, text-xs
  - H2 (Syne 600, 3xl): "Everything IT, Under One Roof"
  - Subtext (DM Sans, text-muted): "From a broken screen to full enterprise infrastructure"

Services data array (hardcode for now, will connect to Supabase later):
[
  { icon: 'Monitor', title: 'Hardware Sales', desc: 'Laptops, PCs, servers, networking gear — sourced and configured for you.', slug: 'hardware-sales' },
  { icon: 'Wrench', title: 'Laptop & PC Repair', desc: 'Screen, battery, keyboard, motherboard — we fix it all.', slug: 'laptop-repair' },
  { icon: 'Headphones', title: 'IT Support & AMC', desc: 'On-site + remote support. Annual contracts for businesses.', slug: 'it-support-amc' },
  { icon: 'Code2', title: 'Software Development', desc: 'Custom web apps, mobile apps, APIs and integrations.', slug: 'software-development' },
  { icon: 'Bot', title: 'Automation & AI', desc: 'Automate your workflows. AI agents that work while you sleep.', slug: 'automation-ai' },
  { icon: 'Cloud', title: 'Cloud & Networking', desc: 'AWS, Azure, VPN, firewall, cabling — complete infrastructure.', slug: 'cloud-networking' },
  { icon: 'Camera', title: 'CCTV & Intercom', desc: 'IP cameras, DVR/NVR, video doorbells, intercom systems.', slug: 'cctv-intercom' },
  { icon: 'Server', title: 'Server Setup', desc: 'Rack servers, NAS, Active Directory, virtualisation.', slug: 'server-setup' },
]

Grid: 4 cols on xl, 3 on lg, 2 on md, 1 on sm.

Each card (use Framer Motion whileInView, staggered delay):
  - White bg, rounded-2xl, p-6, border border-gray-100
  - Icon in hawk-blue-faint bg circle, hawk-blue color (Lucide, size 22)
  - Title: Syne 600, 16px
  - Description: DM Sans 400, 14px, text-muted
  - "Learn more →" link: hawk-blue, text-sm
  - Hover: translateY(-4px), border-hawk-blue/30, shadow-md — CSS transition

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 3: components/sections/HowItWorks.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DESIGN: White bg. Clean 3-step horizontal flow.

Steps:
1. "Book Online" — fill out our simple booking form in under 2 minutes
2. "We Diagnose" — our expert assesses remotely or visits on-site
3. "Problem Solved" — fixed, tested, and delivered with a report

Layout: 3 columns on md+, stacked on mobile.
Between each step on desktop: an arrow (→) in hawk-blue/30.
Each step: numbered circle (1/2/3 in hawk-blue), step title (Syne 600), description.
Step number circle: 48x48, hawk-blue-faint bg, hawk-blue text, rounded-full.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 4: components/sections/WhyHawkLab.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DESIGN: Asymmetric 2-column. Left 55%, right 45%. hawk-surface bg.

Left column:
  - Section label: "WHY HAWKLAB"
  - H2 (Syne 600, 2xl to 3xl): "Local expertise. Professional standards."
  - Paragraph (DM Sans, text-muted, leading-relaxed)

Right column: 4 feature items, each:
  - Icon (Lucide) in hawk-amber-light bg, hawk-amber color
  - Feature title: DM Sans 500, 15px
  - Feature desc: DM Sans 400, 13px, text-muted

Features:
  { icon: 'Zap', title: 'Fast Turnaround', desc: 'Most repairs same day or next day. We respect your time.' }
  { icon: 'Receipt', title: 'Transparent Pricing', desc: 'No hidden charges. You get a quote before we start.' }
  { icon: 'Globe', title: 'Remote + On-Site', desc: 'Coimbatore office + remote support anywhere in India.' }
  { icon: 'ShieldCheck', title: 'Trusted & Verified', desc: 'Proven track record with businesses and individuals.' }

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 5: components/sections/Testimonials.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DESIGN: White bg. 3-column card grid.

Hardcode 3 testimonials:
  { name: 'Ramesh K.', role: 'Owner, Textile Shop', service: 'CCTV & Networking',
    quote: 'HawkLab set up our CCTV and office network in one day. The work was clean and the pricing was totally transparent. Highly recommend.' }
  { name: 'Priya S.', role: 'Student, PSG College', service: 'Laptop Repair',
    quote: 'Got my laptop repaired the same day before my submission deadline. Screen replaced perfectly. Affordable and fast.' }
  { name: 'Arun M.', role: 'IT Manager, Manufacturing Co.', service: 'IT Support AMC',
    quote: 'We moved to HawkLab AMC 6 months ago. Response time is excellent and they understand our setup well. Worth every rupee.' }

Each card: white bg, border, rounded-2xl, p-6.
5 amber stars at top. Quote in DM Sans italic. 
Bottom: avatar circle (initials) + name + role + service badge.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 6: components/sections/CTABanner.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DESIGN: Full-width, navy bg (#042C53). Centered. py-20.

Content:
  H2 (Syne 700, 3xl, white): "Ready to fix it? Let's talk."
  Subtext (DM Sans, white/60): "Book a service online or reach us instantly on WhatsApp."
  
Two buttons:
  - "Book a Service" — amber bg, navy text, rounded-full, large
  - "Chat on WhatsApp" — white bg, navy text, rounded-full, large, WhatsApp icon

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
COMPOSE in app/page.tsx:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
<main>
  <Hero />
  <ServicesGrid />
  <HowItWorks />
  <WhyHawkLab />
  <Testimonials />
  <CTABanner />
</main>

This is a Server Component — no 'use client'. 
Each section component decides if it needs 'use client' for animations.
```

---

## ════════════════════════════════════════
## PROMPT 9 — BOOKING PAGE (Multi-Step Form)
## ════════════════════════════════════════

```
Create app/booking/page.tsx and components/forms/BookingForm.tsx

This is the most important user-facing feature. Build it carefully.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BookingForm.tsx — 'use client'
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STATE: currentStep (1–4), formData object, isSubmitting, submitResult

STEP INDICATOR:
- 4 steps shown as pill indicators at the top
- Active: hawk-blue bg. Completed: hawk-blue/20 bg with checkmark. Pending: gray.
- Step labels: "1 Service" | "2 Device" | "3 Contact" | "4 Confirm"

━━━━━━━━
STEP 1: Choose a Service
━━━━━━━━
8 large icon cards in a 4x2 grid (2x4 on mobile):
  Monitor + "Hardware Sales"
  Wrench + "Laptop & PC Repair" 
  Headphones + "IT Support / AMC"
  Code2 + "Software Development"
  Bot + "Automation & AI"
  Cloud + "Cloud & Networking"
  Camera + "CCTV & Intercom"
  Server + "Server Setup"

Each card: white bg, border, rounded-xl, p-5, cursor-pointer.
Selected: border-hawk-blue (2px), hawk-blue-faint bg, blue text.
Hover: border-hawk-blue/40.
Clicking a card sets service_type in formData and advances to step 2.

━━━━━━━━
STEP 2: Device & Issue Details
━━━━━━━━
Show only for hardware-related services (laptop-repair, hardware-sales, server-setup):
  - Device Brand (text input, placeholder "e.g. Dell, HP, Lenovo")
  - Device Model (text input, placeholder "e.g. Inspiron 15 3000")

Always show:
  - OS / Platform (select: Windows 11 / Windows 10 / macOS / Linux / Android / iOS / Other / Not Applicable)
  - Issue Description (textarea, min 10 chars, placeholder "Describe the problem in detail...")

Navigation: "Back" (ghost) + "Next" (primary) buttons.
Validate issue_description before advancing.

━━━━━━━━
STEP 3: Your Contact Details
━━━━━━━━
Fields using react-hook-form + zod (bookingSchema):
  - Full Name (text input)
  - Mobile Number (+91 prefix shown, 10-digit validation)
  - Email Address
  - Preferred Date (date picker, min today, optional)

Show inline validation errors below each field (DM Sans 12px, red).
"Back" + "Review Booking" buttons.

━━━━━━━━
STEP 4: Confirm & Submit
━━━━━━━━
Review card showing all collected data:
  Service, Device info, Issue summary, Name, Phone, Email, Date
  Edit buttons next to each section (goes back to that step).

"Confirm Booking" button (amber, large, full-width on mobile).

On submit:
  1. Show loading spinner on button, disable it
  2. POST to /api/booking with formData
  3. On success: show SUCCESS STATE (not a new page):
     - Large checkmark animation (Framer Motion scale in)
     - "Booking Confirmed!" heading
     - Ticket ID displayed prominently: "Your ticket: HL-XXXXXX"
     - "We'll contact you within 2 hours on your phone."
     - Two buttons: "Book Another" (resets form) + "Chat on WhatsApp" link
  4. On error: show inline error message, re-enable button

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/api/booking/route.ts
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
POST handler:
1. Parse body with bookingSchema.parse()
2. Generate ticket_no using generateTicketId()
3. INSERT into Supabase bookings table using SERVICE_ROLE_KEY client
4. Call sendBookingConfirmation()
5. Return { success: true, ticket_no }
6. Wrap in try/catch, return 500 on error with { error: string }

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/booking/page.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Metadata: title "Book a Service"
Page layout: max-w-2xl centered, py-16 px-4
Heading section above form: 
  H1 (Syne 600, 2xl): "Book a Service"
  Subtext: "Fill in the details below and we'll get back to you within 2 hours."
<BookingForm /> below
```

---

## ════════════════════════════════════════
## PROMPT 10 — CONTACT PAGE
## ════════════════════════════════════════

```
Create app/contact/page.tsx and components/forms/ContactForm.tsx

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/contact/page.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Metadata: title "Contact Us"
Layout: max-w-6xl centered, py-16 px-4.

Page header (centered):
  Label: "GET IN TOUCH"
  H1 (Syne 600, 3xl): "We're here to help."
  Subtext: "Reach us however you prefer — we'll respond fast."

Two-column grid (lg:grid-cols-2, gap-12):

LEFT — Contact Methods (stacked cards):

  Card 1: Phone
    Icon: Phone (Lucide, hawk-blue bg circle)
    Label: "Call Us"
    Value: [YOUR_PHONE] (render from env or placeholder)
    Button: "Call Now" — links to tel: number

  Card 2: Email
    Icon: Mail
    Label: "Email Us"
    Value: support@hawklab.in
    Button: "Send Email" — links to mailto:

  Card 3: WhatsApp
    Icon: MessageCircle (green)
    Label: "WhatsApp"
    Value: "Chat directly — fastest response"
    Button: "Open WhatsApp" — uses getWhatsAppUrl(), green bg

  Card 4: Location
    Icon: MapPin (hawk-blue)
    Label: "Visit Us"
    Value: "Coimbatore, Tamil Nadu, India"
    Sub: "Remote support available pan-India"

Each card: flex row, white bg, border, rounded-xl, p-5.
Icon in 48x48 circle. Content flex-col. Button outline small.

RIGHT — ContactForm component:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
components/forms/ContactForm.tsx — 'use client'
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
React Hook Form + zod contactSchema.
Fields:
  - Full Name (text)
  - Email Address (email)
  - Phone Number (text, optional, Indian validation if provided)
  - Service Interested In (select): 
    Hardware Sales | Laptop Repair | IT Support/AMC | Software Dev | 
    Automation & AI | Cloud & Networking | CCTV & Intercom | Other
  - Message (textarea, rows 5, min 10 chars)

Submit button: "Send Message" — hawk-blue bg, full-width, with Send icon.
Show loading state on submit. 

On success: replace form with success message:
  "✓ Message sent! We'll reply to your email within a few hours."
  Button: "Send another message" (resets form)

POST to /api/contact:
  - Validates with contactSchema
  - Inserts into Supabase contacts table
  - Calls sendContactAlert() email
  - Returns { success: true }
```

---

## ════════════════════════════════════════
## PROMPT 11 — SERVICES PAGES
## ════════════════════════════════════════

```
Create the services catalog and detail pages.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/services/page.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Server component. Fetch active services from Supabase (services table).
Use createSupabaseServerClient().from('services').select('*').eq('is_active', true).order('sort_order')

Page header: "Our Services" heading + brief description.

Filter tabs (client component FilterTabs.tsx):
  All | Hardware | Software | Support | Security | Automation
  Each service has a category — assign categories to the services.

Services grid: same style as the ServicesGrid section on home page but with:
  - Price range badge on each card
  - Full description (not truncated)
  - "Book This Service" button (amber) + "Learn More" link (ghost)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/services/[slug]/page.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Server component with dynamic metadata.

generateMetadata({ params }): fetch service by slug, return title + description.

generateStaticParams(): fetch all service slugs from Supabase for static generation.

Page sections:
1. Hero: service title + icon (large), hawk-navy bg, white text, breadcrumb nav
2. Description: long_description from Supabase
3. What's Included: bullet list (hardcode per service for now with dummy content)
4. Pricing Tiers: 3-column card grid
   - Basic / Standard / Premium
   - Each: price range, features list, "Book Now" button
   - Middle card: highlighted with hawk-blue border (most popular)
5. FAQ Accordion (shadcn Accordion, 5 generic IT questions per service)
6. CTA: full-width hawk-navy band with "Book This Service" button

If service not found in DB: return notFound()
```

---

## ════════════════════════════════════════
## PROMPT 12 — ABOUT PAGE
## ════════════════════════════════════════

```
Create app/about/page.tsx and components/forms/FreelancerApplyForm.tsx

Metadata: title "About HawkLab"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PAGE SECTIONS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. HERO (hawk-navy bg, white text):
   H1 (Syne 700): "Built by a technologist."
   H1 continuation: "Trusted by businesses."
   Subtext about HawkLab's story — 2 sentences.

2. STORY (white bg, 2 col on lg):
   Left: large decorative element (hawk icon or abstract geometric in hawk-blue-faint)
   Right: 
     Label: "OUR STORY"
     H2 (Syne 600): "From Coimbatore, to everywhere."
     3 paragraphs: founding story, approach, vision for growth.

3. VALUES (hawk-surface bg):
   Label: "OUR VALUES"
   H2: "What drives us."
   4-column grid of value cards:
     { icon: 'Zap', title: 'Speed', desc: 'Fast diagnosis. Faster fixes. We treat every device as urgent.' }
     { icon: 'Target', title: 'Precision', desc: 'No guesswork. Systematic diagnosis every time.' }
     { icon: 'Eye', title: 'Transparency', desc: 'You get a quote before we start. No surprises on the bill.' }
     { icon: 'TrendingUp', title: 'Growth', desc: 'We grow with our clients. Your success is our metric.' }

4. FREELANCER NETWORK (white bg):
   H2 (Syne 600): "Join the HawkLab Network"
   Description: "Are you a skilled IT freelancer in your city? 
     Join us — bring clients or take on our overflow work. 
     Earn per job or get a referral fee."
   3 benefit points:
     - "Earn ₹500–₹5,000 per referred client"
     - "Take on assigned jobs with full HawkLab support"
     - "Grow your own network under the HawkLab brand"
   
   Then: <FreelancerApplyForm /> below

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
components/forms/FreelancerApplyForm.tsx — 'use client'
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
React Hook Form + zod freelancerSchema.
Fields:
  - Full Name
  - Email
  - Phone (Indian mobile)
  - City (text input)
  - Skills (multi-select checkboxes — no library needed, custom):
    Hardware Repair | Networking | Software Dev | CCTV | Cloud/Server | Automation
  - Brief Intro (textarea, optional)

Submit: POST to /api/freelancer (create this API route — inserts into freelancer_applications table).
Success: "Application received! We'll reach out within 48 hours."
```

---

## ════════════════════════════════════════
## PROMPT 13 — ADMIN DASHBOARD
## ════════════════════════════════════════

```
Create the admin dashboard. All routes under /admin are protected by middleware.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/admin/layout.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Two-column layout: sidebar (fixed, 240px) + main content area (flex-1, overflow-auto).
Sidebar (AdminSidebar component, components/layout/AdminSidebar.tsx):
  - HawkLab logo at top
  - Nav items with Lucide icons:
    LayoutDashboard + "Dashboard" → /admin
    CalendarCheck + "Bookings" → /admin/bookings
    Mail + "Contacts" → /admin/contacts
    Package + "Products" → /admin/products
    Briefcase + "Services" → /admin/services
  - Bottom: logout button (calls supabase.auth.signOut() then router.push('/admin/login'))
  
Active nav link: hawk-blue-faint bg, hawk-blue text, left border 3px hawk-blue.
Sidebar bg: hawk-navy (#042C53), all text white/70, active text white.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/admin/page.tsx — Dashboard overview
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Server component. Fetch counts from Supabase:
  - Total bookings count
  - Pending bookings count (status='pending')
  - Unread contacts count (is_read=false)
  - Total products count

Show 4 metric cards at top:
  Total Bookings | Pending | New Enquiries | Products
  Each: white bg, rounded-xl, p-6, number (Syne 600, 2xl, hawk-blue) + label.

Below: Recent Bookings table (last 5, from bookings table):
  Columns: Ticket No | Customer | Service | Status badge | Date | Actions
  Status badge colors: pending=amber, in_progress=blue, resolved=green, cancelled=red
  Actions: "View" button

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/admin/bookings/page.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
'use client'. Fetch all bookings from Supabase, ordered by created_at desc.

Full data table (shadcn Table):
  Ticket No | Customer Name | Phone | Service | Device | Status | Date | Actions

Status can be changed inline via a select dropdown.
On change: PATCH to /api/booking/[id] which updates status in Supabase.

"View Details" opens a shadcn Dialog/Sheet showing all booking fields + 
a textarea to add/edit technician_notes. "Save Notes" button updates in Supabase.

Filter buttons at top: All | Pending | In Progress | Resolved

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/admin/contacts/page.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
'use client'. Fetch all contacts ordered by created_at desc.
Table: Name | Email | Phone | Service Interest | Message (truncated) | Date | Read?
"Mark as Read" button toggles is_read in Supabase.
Unread rows: slightly highlighted background (hawk-blue-faint/30).
```

---

## ════════════════════════════════════════
## PROMPT 14 — PRODUCTS PAGE
## ════════════════════════════════════════

```
Create app/products/page.tsx — server component.

Fetch all products from Supabase: supabase.from('products').select('*').eq('in_stock', true)

Page header: "Products & Hardware" + subtitle

Category filter tabs (client component):
  All | Laptops | Desktops | Servers | Networking | Accessories
  Use URL search params (?category=laptops) for filter state (not useState)
  so filters work with direct links and back button.

Product grid: responsive, 4→3→2→1 columns.

Each product card:
  - Product image (next/image, Supabase Storage URL, fallback placeholder)
  - Brand badge (hawk-blue-faint bg, hawk-blue text, top-left of image)
  - Product name (Syne 500, 15px)
  - Key specs (from specs jsonb: RAM, Storage, Processor — if laptop/server)
  - Price (if available: "From ₹X" or "Get Quote" if price is null)
  - In Stock badge (green) or Out of Stock (gray)
  - "Get Quote" button (amber, full-width on card bottom)

"Get Quote" button opens a dialog (shadcn Dialog):
  Simple form: Name, Phone, Email, Message (pre-filled: "I'm interested in [product name]")
  Submits to /api/contact with service_interest = "product_quote"
  Close + success feedback.

No cart — HawkLab is a quote-first business.

Also create app/admin/products/page.tsx:
  Table view of all products (including out-of-stock).
  Toggle in_stock with a switch.
  "Add Product" button opens a dialog form with all product fields.
  "Delete" button with confirmation.
```

---

## ════════════════════════════════════════
## PROMPT 15 — BLOG
## ════════════════════════════════════════

```
Create the blog system using Supabase as CMS.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/blog/page.tsx — Server Component
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Fetch all published blogs: .eq('is_published', true).order('published_at', { ascending: false })

Page header: "HawkLab Blog" + subtitle "IT tips, buying guides, and tech insights."

Tag filter (client FilterTags component using URL search params).

Blog grid: 3-col on lg, 2-col on md, 1-col on sm.
Each card:
  - OG image (next/image, 16:9 aspect, rounded-t-xl)
  - Tag pills (hawk-blue-faint bg, 11px)
  - Title (Syne 600, 17px, hover:text-hawk-blue)
  - Excerpt (DM Sans 400, 14px, 3 lines max, line-clamp-3)
  - Bottom: published_at date + reading_time + "min read"
  - Card hover: translateY(-2px), shadow-md

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/blog/[slug]/page.tsx — Server Component
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
generateMetadata: use seo_title, seo_description, og_image_url from DB.
generateStaticParams: fetch all published blog slugs.

Article layout: max-w-3xl centered (editorial single-column).

Sections:
1. Breadcrumb: Home > Blog > [title]
2. Tag pills
3. H1 (Syne 700, 3xl to 4xl)
4. Meta bar: published_at | reading_time min read | Share buttons
5. OG image (full width, rounded-xl)
6. Article body: render content (stored as HTML or markdown)
   Apply Tailwind prose classes (install @tailwindcss/typography):
   <article className="prose prose-lg max-w-none prose-headings:font-syne">
7. CTA card at bottom: "Need IT help? Book HawkLab." amber button.
8. Related posts: 3 cards (same tags, from Supabase query).

Share buttons: WhatsApp share link + copy-to-clipboard (use Clipboard API).
```

---

## ════════════════════════════════════════
## PROMPT 16 — FINAL POLISH & PERFORMANCE
## ════════════════════════════════════════

```
Apply final production polish to the HawkLab website.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. PAGE TRANSITIONS (app/layout.tsx or a client wrapper)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Wrap page content in a Framer Motion AnimatePresence component.
Simple fade + slight y-translate on page enter/exit.
Duration: 0.25s ease-in-out.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. SCROLL-TRIGGERED ANIMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Wrap every major section's inner content in:
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: 'easeOut' }} viewport={{ once: true, margin: '-80px' }}>

Apply staggered children using variants where there are multiple cards/items.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. LOADING STATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Create app/loading.tsx: full page skeleton with pulsing gray bars.
Create error.tsx: friendly error page with retry button.
Create not-found.tsx: custom 404 with HawkLab branding + "Go Home" button.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. DARK MODE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Add a theme toggle button to Navbar (Moon/Sun icon, Lucide).
Uses useTheme from next-themes.
Dark mode overrides for all components: check every bg-white → dark:bg-gray-950,
text-gray-900 → dark:text-gray-100, border-gray-100 → dark:border-gray-800.
Hero section already dark — looks good in both modes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
5. STICKY WHATSAPP FLOAT BUTTON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Create components/layout/WhatsAppFloat.tsx — 'use client'.
Fixed position: bottom-6 right-6, z-50.
Round green button (56x56, rounded-full) with WhatsApp icon.
Tooltip on hover: "Chat with us"
Animation: bounces in on first load after 2s delay (Framer Motion).
Add to root layout.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
6. SITEMAP API ROUTE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Create app/api/sitemap/route.ts (GET):
Fetch all published blog slugs + all active service slugs from Supabase.
Generate and return XML sitemap with:
  - Static pages: /, /services, /products, /booking, /contact, /about, /blog
  - Dynamic service pages: /services/[slug]
  - Dynamic blog pages: /blog/[slug]
Set Content-Type: application/xml header.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
7. ROBOTS.TXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Create app/robots.ts:
  User-agent: *
  Allow: /
  Disallow: /admin
  Sitemap: https://hawklab.in/sitemap.xml

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
8. PERFORMANCE (next.config.js)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co' },
      { protocol: 'https', hostname: 'hawklab.in' },
    ],
  },
  experimental: { optimizeCss: true },
}
module.exports = nextConfig

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
9. TOAST NOTIFICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Add shadcn Toaster to root layout.
Replace all inline success/error states in forms with toast notifications
using useToast hook.
Success toast: green, "Booking confirmed! Ticket: HL-XXXXX"
Error toast: red, "Something went wrong. Please try again."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
10. README.md
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Create a complete README.md with:
  - Project overview and logo
  - Tech stack badges
  - Local setup instructions (copy .env.example, npm install, npm run dev)
  - Branch strategy diagram (text-based)
  - Deployment instructions (Vercel + Supabase)
  - Environment variables table
  - Contributing guide (branch naming, PR process)
  - License: MIT
```

---

## ════════════════════════════════════════
## PROMPT 17 — AI CHAT AGENT INTEGRATION
## ════════════════════════════════════════

```
Add the ALEX AI chat widget to the HawkLab website.
Implement using a simple floating chat bubble that calls the Anthropic API 
(or OpenAI API) on the backend.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
components/layout/ChatWidget.tsx — 'use client'
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STATE: isOpen, messages (array of {role, content}), input, isLoading

CLOSED STATE:
  Fixed bottom-right (bottom-24 right-6 — above WhatsApp button).
  Round button: hawk-blue bg, white Bot icon (Lucide), 52x52.
  Small pulsing green dot (online indicator) top-right of button.
  Tooltip: "Chat with ALEX — AI Support"

OPEN STATE:
  Chat window: 380px wide, 520px tall (full screen on mobile).
  rounded-2xl, shadow-2xl, border border-gray-100.
  bg-white, dark:bg-gray-950.

  Header:
    Bot icon (hawk-blue-faint bg circle) + "ALEX" (Syne 600) + 
    "HawkLab AI Assistant" (DM Sans 400, text-muted, text-xs)
    Green dot + "Online" badge right-aligned
    X button to close

  Messages area (overflow-y-auto, flex-col, p-4, gap-3):
    First message (auto-shown): 
      "Hi! 👋 I'm ALEX, HawkLab's AI assistant. 
       Are you looking for a repair, IT support, or something else today?"
    User messages: right-aligned, hawk-blue bg, white text, rounded-2xl rounded-br-sm
    Assistant messages: left-aligned, gray-100 bg dark:gray-800, rounded-2xl rounded-bl-sm
    Loading indicator: three animated dots (CSS keyframes)
    Auto-scroll to bottom on new message (useRef + useEffect)

  Quick reply buttons (above input, only shown when chat is fresh):
    "🔧 Repair my device" | "💻 Buy hardware" | "🛠️ IT Support" | "📷 CCTV"
    Clicking sends that message to the API.

  Input area (bottom, border-top):
    Text input (flex-1, no border, focus:outline-none)
    Send button (hawk-blue, rounded-full, p-2, Send icon)
    Press Enter to send

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
app/api/chat/route.ts — POST handler
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Accepts: { messages: [{role: 'user'|'assistant', content: string}] }

Call the Anthropic messages API:
  model: 'claude-sonnet-4-20250514'
  max_tokens: 500
  system: [ALEX system prompt — paste the full ALEX prompt from hawklab-master-plan.md here]
  messages: from request body

Stream the response using ReadableStream for real-time token streaming.
Return as text/event-stream.

Add ANTHROPIC_API_KEY to .env.example and .env.local.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RATE LIMITING (basic):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Add a simple in-memory rate limit: max 20 messages per IP per hour.
If exceeded: return 429 with message "Too many requests. Please contact us directly."
```

---

## ════════════════════════════════════════
## PROMPT 18 — DEPLOYMENT CHECKLIST
## ════════════════════════════════════════

```
Run the following deployment checklist to launch HawkLab to production.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SUPABASE SETUP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Create project at supabase.com
2. Go to SQL Editor → New Query → paste content of supabase/migrations/001_initial_schema.sql → Run
3. Go to SQL Editor → paste content of supabase/seed.sql → Run
4. Go to Settings → API → copy URL and anon key
5. Go to Authentication → Users → Invite user (your admin email)
6. Go to Storage → Create bucket "products" (public read)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RESEND SETUP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Create account at resend.com
2. Add domain hawklab.in → verify DNS records in Cloudflare
3. Create API key → copy to RESEND_API_KEY

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
VERCEL SETUP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Go to vercel.com → New Project → Import from GitHub (hawklab-in/HawkLab)
2. Framework: Next.js (auto-detected)
3. Add all environment variables from .env.example (with real values)
4. Deploy
5. Go to Domains → Add hawklab.in → update DNS at your registrar:
   A record: 76.76.21.21
   CNAME www: cname.vercel-dns.com

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
GITHUB SECRETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Go to GitHub → Repo → Settings → Secrets → Actions → add:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY
- RESEND_API_KEY
- SUPABASE_ACCESS_TOKEN (from supabase.com/dashboard/account/tokens)
- SUPABASE_PROJECT_ID (from Supabase project settings)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BRANCH PROTECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
GitHub → Repo → Settings → Branches:
- main: Require PR, require status checks (CI), no force push, no delete
- staging: Require PR, require CI

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PRE-LAUNCH CHECKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
□ Run Lighthouse on hawklab.in — target 90+ all metrics
□ Test booking form end-to-end (submit → check Supabase + email)
□ Test contact form
□ Test admin login + dashboard
□ Check all pages on mobile (375px)
□ Verify dark mode on all pages
□ Check sitemap.xml is accessible
□ Verify robots.txt
□ Test WhatsApp links
□ Verify OG image (use opengraph.xyz to preview)
□ Check all Lucide icons render correctly
□ Verify Supabase RLS — try inserting as anon, verify admin-only reads work
```

---

## ════════════════════════════════════════
## QUICK REFERENCE — FILE → PROMPT MAPPING
## ════════════════════════════════════════

| File / Feature | Prompt # |
|---|---|
| Project setup & deps | 0 |
| Config files, CI, .env | 1 |
| lib/supabase, lib/resend, lib/utils, validations | 2 |
| Supabase SQL schema + seed | 3 |
| Auth middleware + admin login | 4 |
| Root layout + globals.css + fonts | 5 |
| Navbar | 6 |
| Footer | 7 |
| Home page (all sections) | 8 |
| Booking form (multi-step) | 9 |
| Contact page + form | 10 |
| Services catalog + detail | 11 |
| About page + freelancer form | 12 |
| Admin dashboard | 13 |
| Products catalog | 14 |
| Blog (index + post) | 15 |
| Animations, dark mode, SEO, polish | 16 |
| AI chat widget (ALEX) | 17 |
| Deployment | 18 |

---

## ════════════════════════════════════════
## NOTES FOR AI CODING TOOLS
## ════════════════════════════════════════

When using Cursor:
  - Open the repo root in Cursor
  - Press Cmd+K (or Ctrl+K) to open AI input
  - Paste each prompt section
  - Use @file references when asking about existing files

When using Claude Code (CLI):
  - cd into the hawklab directory
  - Run: claude
  - Paste the prompt, Claude will read existing files and implement

When using v0 (Vercel):
  - Use for individual component prompts (Navbar, Hero, BookingForm)
  - Copy the generated code into your project

When using GitHub Copilot Chat:
  - Open relevant file first so Copilot has context
  - Paste the prompt for that file

General tips:
  - Run prompts in order — each builds on the previous
  - After each prompt, run `npm run type-check` to catch issues early
  - Commit after each working prompt: git commit -m "feat: [what was built]"
  - If a prompt output has errors, paste the error back into the AI tool

---

*HawkLab Development Prompt — v1.0 — March 2026*
*hawklab.in | github.com/hawklab-in/HawkLab*