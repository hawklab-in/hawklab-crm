-- ============================================
-- HAWKLAB SUPABASE SCHEMA
-- Run in Supabase SQL Editor
-- ============================================

-- Bookings
create table public.bookings (
  id                uuid default gen_random_uuid() primary key,
  name              text not null,
  email             text not null,
  phone             text not null,
  service_type      text not null,
  device_brand      text,
  device_model      text,
  issue_description text,
  preferred_date    date,
  status            text default 'pending' check (status in ('pending','in_progress','resolved','cancelled')),
  ticket_no         text unique,
  technician_notes  text,
  created_at        timestamptz default now(),
  updated_at        timestamptz default now()
);

-- Contacts / Leads
create table public.contacts (
  id               uuid default gen_random_uuid() primary key,
  name             text not null,
  email            text not null,
  phone            text,
  message          text not null,
  service_interest text,
  is_read          boolean default false,
  created_at       timestamptz default now()
);

-- Services
create table public.services (
  id               uuid default gen_random_uuid() primary key,
  slug             text unique not null,
  title            text not null,
  description      text,
  long_description text,
  icon             text,
  price_range      text,
  is_active        boolean default true,
  sort_order       integer default 0
);

-- Products
create table public.products (
  id         uuid default gen_random_uuid() primary key,
  name       text not null,
  brand      text,
  category   text,
  price      numeric,
  specs      jsonb,
  image_url  text,
  in_stock   boolean default true,
  created_at timestamptz default now()
);

-- Blog Posts
create table public.blogs (
  id              uuid default gen_random_uuid() primary key,
  slug            text unique not null,
  title           text not null,
  excerpt         text,
  content         text,
  tags            text[],
  published_at    timestamptz,
  is_published    boolean default false,
  seo_title       text,
  seo_description text,
  og_image_url    text,
  reading_time    integer
);

-- Freelancer Applications
create table public.freelancer_applications (
  id         uuid default gen_random_uuid() primary key,
  name       text not null,
  email      text not null,
  phone      text,
  skills     text[],
  city       text,
  message    text,
  status     text default 'new' check (status in ('new','contacted','onboarded','rejected')),
  created_at timestamptz default now()
);

-- ============================================
-- AUTO-UPDATE updated_at TRIGGER
-- ============================================

create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at
  before update on public.bookings
  for each row
  execute function public.handle_updated_at();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

alter table public.bookings enable row level security;
alter table public.contacts enable row level security;
alter table public.services enable row level security;
alter table public.products enable row level security;
alter table public.blogs enable row level security;
alter table public.freelancer_applications enable row level security;

-- Bookings: anyone can insert, only authenticated (admin) can read/update
create policy "Anyone can book" on public.bookings for insert to anon with check (true);
create policy "Admin reads bookings" on public.bookings for select to authenticated using (true);
create policy "Admin updates bookings" on public.bookings for update to authenticated using (true);

-- Contacts: same pattern
create policy "Anyone can contact" on public.contacts for insert to anon with check (true);
create policy "Admin reads contacts" on public.contacts for select to authenticated using (true);
create policy "Admin updates contacts" on public.contacts for update to authenticated using (true);

-- Services: public read active, admin write
create policy "Public reads services" on public.services for select to anon using (is_active = true);
create policy "Admin writes services" on public.services for all to authenticated using (true);

-- Products: public read, admin write
create policy "Public reads products" on public.products for select to anon using (true);
create policy "Admin writes products" on public.products for all to authenticated using (true);

-- Blogs: public read published only, admin write all
create policy "Public reads published blogs" on public.blogs for select to anon using (is_published = true);
create policy "Admin writes blogs" on public.blogs for all to authenticated using (true);

-- Freelancer apps: anon insert, admin read
create policy "Anyone can apply" on public.freelancer_applications for insert to anon with check (true);
create policy "Admin reads applications" on public.freelancer_applications for select to authenticated using (true);
create policy "Admin updates applications" on public.freelancer_applications for update to authenticated using (true);
