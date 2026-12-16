-- Akasha Creative Supabase Schema, RLS, Storage & Seed
-- Run this in Supabase Dashboard -> SQL Editor

-- 1. Site Configurations (dynamic founder profile, butler, metrics, availability)
create table if not exists public.site_configs (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Portfolio Works
create table if not exists public.works (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null check (category in ('fullstack', 'photography', 'videography', 'live-streaming')),
  summary text not null,
  content_mdx text,
  client_name text,
  project_year int,
  specs jsonb not null default '{}'::jsonb,
  is_featured boolean not null default false,
  published boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Work Media (supports Supabase Storage, YouTube, local, gdrive, r2)
create table if not exists public.work_media (
  id uuid primary key default gen_random_uuid(),
  work_id uuid not null references public.works(id) on delete cascade,
  provider text not null check (provider in ('local', 'supabase', 'gdrive', 'youtube', 'r2')),
  external_id text not null,
  media_type text not null check (media_type in ('image', 'video')),
  alt_text text not null,
  sort_order int not null default 0
);

-- 4. Client Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_role text,
  company_name text,
  quote text not null,
  work_slug text references public.works(slug) on delete set null,
  published boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Indexes for common queries & foreign keys
create index if not exists idx_works_published_sort
  on public.works (published, sort_order, created_at desc);

create index if not exists idx_works_featured
  on public.works (published, is_featured, sort_order)
  where published = true and is_featured = true;

create index if not exists idx_work_media_work_sort
  on public.work_media (work_id, sort_order);

create index if not exists idx_testimonials_published_sort
  on public.testimonials (published, sort_order)
  where published = true;

-- Enable RLS on all exposed public tables
alter table public.site_configs enable row level security;
alter table public.works enable row level security;
alter table public.work_media enable row level security;
alter table public.testimonials enable row level security;

-- Grant read-only Data API access to anon and authenticated roles
grant select on public.site_configs, public.works, public.work_media, public.testimonials to anon, authenticated;

-- Public read policies (writes remain restricted to service_role / Dashboard)
drop policy if exists "Public read site_configs" on public.site_configs;
create policy "Public read site_configs"
  on public.site_configs for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read published works" on public.works;
create policy "Public read published works"
  on public.works for select
  to anon, authenticated
  using (published = true);

drop policy if exists "Public read published work_media" on public.work_media;
create policy "Public read published work_media"
  on public.work_media for select
  to anon, authenticated
  using (
    exists (
      select 1
      from public.works w
      where w.id = work_media.work_id
        and w.published = true
    )
  );

drop policy if exists "Public read published testimonials" on public.testimonials;
create policy "Public read published testimonials"
  on public.testimonials for select
  to anon, authenticated
  using (published = true);

-- Public Storage bucket for founder & portfolio media
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "Public read media bucket" on storage.objects;
create policy "Public read media bucket"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'media');

-- Seed initial site_configs
insert into public.site_configs (key, value)
values
  (
    'founder',
    '{
      "name": "Bayu Agus Nurrudin",
      "role": "Founder & Principal",
      "whatsapp": "6281511123671",
      "quote": "Every system we build and every frame we shoot is led directly by the people doing the work. No handoff layers, no vendor lock-in, and documentation you can actually run on your own.",
      "photoPath": null
    }'::jsonb
  ),
  (
    'butler',
    '{
      "name": "Rexxy",
      "role": "AI Professional Butler",
      "whatsapp": "6282323094582"
    }'::jsonb
  ),
  (
    'metrics',
    '[
      { "value": "2018", "label": "Visual production since" },
      { "value": "1,000+", "label": "Completed projects" },
      { "value": "2025", "label": "Enterprise systems since" },
      { "value": "6", "label": "Production platforms shipped" }
    ]'::jsonb
  ),
  (
    'availability',
    '{
      "acceptingProjects": true,
      "label": "Akasha Creative: taking on new projects"
    }'::jsonb
  )
on conflict (key) do nothing;

-- Seed initial works (matching current static inventory)
with inserted_works as (
  insert into public.works (slug, title, category, summary, client_name, project_year, specs, is_featured, published, sort_order)
  values
    (
      'arasa-self-hosted-erp',
      'Arasa Self-Hosted ERP & Commerce Suite',
      'fullstack',
      'An end-to-end self-hosted business ecosystem for Arasa Store: POS cashier, e-commerce storefront, admin portal, inventory management, and production tracking, running on infrastructure the client owns.',
      'Arasa Store',
      2025,
      '{"Modules":["POS Cashier","E-Commerce Storefront","Admin Portal","Inventory Management","Production Tracking"],"Stack":["Next.js","TypeScript","PostgreSQL","Docker","Linux"],"Deployment":["Self-hosted","Deployment automation","Full documentation & handover"]}'::jsonb,
      true,
      true,
      1
    ),
    (
      'arasa-operations-automation',
      'Arasa Operations & Automation Platform',
      'fullstack',
      'An integrated internal suite for Arasa Store: Ngenteni digital waiting list, HR management system, the Arfee smart fee calculation engine, developer server management, and the Arasa WhatsApp Information Center.',
      'Arasa Store',
      2025,
      '{"Modules":["Ngenteni: digital waiting list app","HR Management System","Arfee: smart fee calculation engine","Developer Server Management","Arasa WhatsApp Information Center"],"Stack":["Node.js","TypeScript","PostgreSQL","Docker"]}'::jsonb,
      false,
      true,
      2
    ),
    (
      'tapakswaka-space-erp',
      'Tapakswaka Space ERP & Tour Platform',
      'fullstack',
      'A brand landing page, end-to-end tour management system, and the Tapakswaka Space ERP for operational coordination: one platform from marketing to day-to-day operations.',
      'Tapakswaka',
      2025,
      '{"Modules":["Brand landing page","End-to-end tour management","Tapakswaka Space ERP"],"Stack":["Next.js","React","TypeScript","Tailwind CSS","PostgreSQL"]}'::jsonb,
      false,
      true,
      3
    ),
    (
      'lazisnu-sumokembangsri-portal',
      'LAZISNU Desa Sumokembangsri Digital Portal',
      'fullstack',
      'The official organizational web platform for transparent community philanthropy, bringing program reporting and public information into one place.',
      'LAZISNU Desa Sumokembangsri',
      2025,
      '{"Scope":["Official organizational web platform","Transparent community philanthropy","Program reporting","Public information"],"Stack":["Next.js","TypeScript","Tailwind CSS"]}'::jsonb,
      false,
      true,
      4
    ),
    (
      'rexxy-ai-professional-butler',
      'Rexxy: AI Professional Butler',
      'fullstack',
      'An automated AI assistant and concierge workflow handling client inquiries, scheduling, and operational triage via WhatsApp. Built and operated in-house.',
      'Akasha Creative (Internal R&D)',
      2025,
      '{"Capabilities":["Client inquiry handling","Scheduling","Operational triage"],"Channel":["WhatsApp"]}'::jsonb,
      false,
      true,
      5
    ),
    (
      'bydrive-unified-cloud-storage',
      'ByDrive: Unified 5-in-1 Cloud Storage Engine',
      'fullstack',
      'A storage aggregation system unifying five separate Google Drive accounts into a single seamless virtual drive interface. Built and operated in-house.',
      'Akasha Creative (Internal R&D)',
      2025,
      '{"Capabilities":["5-account Google Drive aggregation","Single unified virtual drive interface"]}'::jsonb,
      false,
      true,
      6
    ),
    (
      'enterprise-corporate-event-documentation',
      'Enterprise & Corporate Event Documentation',
      'photography',
      'Multi-scale corporate and institutional photography, ongoing since 2018, from intimate executive sessions to large institutional gatherings.',
      'Corporate & institutional clients',
      2025,
      '{"Coverage":["Corporate & institutional events","Executive documentation","2018 to Present"]}'::jsonb,
      true,
      true,
      7
    ),
    (
      'wedding-love-moments-archive',
      'Wedding & Love Moments Archive',
      'photography',
      'Editorial wedding and intimate couple storytelling from an archive of 1,000+ documented events.',
      'Private clients',
      2025,
      '{"Coverage":["Weddings","Intimate couple storytelling","1,000+ events archive"]}'::jsonb,
      false,
      true,
      8
    ),
    (
      'corporate-profile-aftermovie-reel',
      'Corporate Profile & Event Aftermovie Reel',
      'videography',
      'Cinematic company profiles and dynamic event recaps, with brand storytelling and a consistent look from shoot to grade.',
      'Corporate clients',
      2025,
      '{"Formats":["Corporate company profiles","Event aftermovies","Highlight reels"]}'::jsonb,
      true,
      true,
      9
    ),
    (
      'multi-cam-hybrid-conference-broadcast',
      'Multi-Cam Hybrid Conference Broadcast',
      'live-streaming',
      'Multi-camera switching and low-latency delivery for hybrid seminars and conferences, with redundant encoding built into the signal path.',
      'Conference & seminar organizers',
      2025,
      '{"Signal":["Multi-camera switching","Low-latency delivery","Hybrid seminar & conference"]}'::jsonb,
      true,
      true,
      10
    )
  on conflict (slug) do nothing
  returning id, slug
)
insert into public.work_media (work_id, provider, external_id, media_type, alt_text, sort_order)
select w.id, 'local', m.external_id, 'image', m.alt_text, m.sort_order
from inserted_works w
join (
  values
    ('arasa-self-hosted-erp', '/images/works/fullstack-01.png', 'Arasa POS cashier interface on a counter terminal', 0),
    ('arasa-self-hosted-erp', '/images/works/gallery-01.png', 'Arasa inventory management dashboard', 1),
    ('arasa-operations-automation', '/images/works/fullstack-02.png', 'Ngenteni digital waiting list interface on a tablet', 0),
    ('arasa-operations-automation', '/images/works/gallery-02.png', 'Arfee fee calculation engine administration view', 1),
    ('tapakswaka-space-erp', '/images/works/gallery-03.png', 'Tapakswaka tour management scheduling view', 0),
    ('lazisnu-sumokembangsri-portal', '/images/works/gallery-04.png', 'LAZISNU Sumokembangsri public program reporting page', 0),
    ('rexxy-ai-professional-butler', '/images/works/fullstack-03.png', 'Rexxy butler conversation flow on a phone screen', 0),
    ('bydrive-unified-cloud-storage', '/images/works/fullstack-04.png', 'ByDrive unified virtual drive file browser', 0),
    ('enterprise-corporate-event-documentation', '/images/works/photography-01.png', 'Corporate event documentation preview', 0),
    ('enterprise-corporate-event-documentation', '/images/works/gallery-04.png', 'Executive session documentation preview', 1),
    ('wedding-love-moments-archive', '/images/works/photography-02.png', 'Wedding couple portrait preview', 0),
    ('corporate-profile-aftermovie-reel', '/images/works/videography-01.png', 'Corporate profile film preview', 0),
    ('multi-cam-hybrid-conference-broadcast', '/images/works/live-01.png', 'Hybrid conference broadcast control setup preview', 0)
) as m(slug, external_id, alt_text, sort_order)
  on w.slug = m.slug;
