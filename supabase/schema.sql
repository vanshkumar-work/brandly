-- ============================================================================
-- Brandly Supabase / PostgreSQL Schema
-- Paste and execute this entire script in the Supabase SQL Editor.
-- All tables enable Row Level Security (RLS) with ZERO public policies,
-- restricting reads and writes strictly to the server-side service role.
-- ============================================================================

create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. Creators
-- ----------------------------------------------------------------------------
create table if not exists public.creators (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  phone text not null,
  city text not null,
  gender text,
  age_range text not null,
  instagram_handle text not null,
  youtube_link text,
  other_links text,
  follower_range text not null,
  avg_engagement text,
  languages text[] not null,
  niches text[] not null,
  collab_type text not null,
  expected_rate text,
  previous_collabs text,
  consent boolean not null,
  consent_at timestamptz not null default now(),
  status text not null default 'new',
  notes text,

  constraint creators_email_unique unique (email),
  constraint creators_phone_unique unique (phone),
  constraint creators_full_name_len check (char_length(full_name) between 2 and 105),
  constraint creators_email_format check (
    char_length(email) between 5 and 254 and email = lower(email)
  ),
  constraint creators_phone_len check (char_length(phone) between 8 and 25),
  constraint creators_city_len check (char_length(city) between 2 and 85),
  constraint creators_gender_enum check (
    gender is null or gender in ('Prefer not to say', 'Female', 'Male', 'Non-binary', 'Other')
  ),
  constraint creators_age_range_enum check (
    age_range in ('18–24', '25–34', '35–44', '45+')
  ),
  constraint creators_instagram_len check (char_length(instagram_handle) between 2 and 105),
  constraint creators_youtube_check check (
    youtube_link is null or (
      char_length(youtube_link) <= 300 and youtube_link ~* '^https?://'
    )
  ),
  constraint creators_other_links_len check (
    other_links is null or char_length(other_links) <= 305
  ),
  constraint creators_follower_range_enum check (
    follower_range in (
      '1K – 10K (Nano)',
      '10K – 50K (Micro)',
      '50K – 100K (Mid-tier)',
      '100K – 500K (Macro)',
      '500K+ (Mega)'
    )
  ),
  constraint creators_avg_engagement_enum check (
    avg_engagement is null or avg_engagement in ('Under 1%', '1% – 3%', '3% – 6%', '6% – 10%', '10%+')
  ),
  constraint creators_languages_check check (
    cardinality(languages) between 1 and 11
    and languages <@ array[
      'English', 'Hindi', 'Tamil', 'Telugu', 'Marathi',
      'Bengali', 'Kannada', 'Gujarati', 'Punjabi', 'Malayalam', 'Other'
    ]::text[]
  ),
  constraint creators_niches_check check (
    cardinality(niches) between 1 and 11
    and niches <@ array[
      'Fashion', 'Beauty', 'Food', 'Tech', 'Fitness',
      'Travel', 'Lifestyle', 'Parenting', 'Gaming', 'Education', 'Finance'
    ]::text[]
  ),
  constraint creators_collab_type_enum check (
    collab_type in ('Paid', 'Barter', 'Both')
  ),
  constraint creators_expected_rate_enum check (
    expected_rate is null or expected_rate in (
      'Open to Barter / Gifted Only',
      '₹1,500 – ₹5,000 ($20 – $65)',
      '₹5,000 – ₹15,000 ($65 – $190)',
      '₹15,000 – ₹45,000 ($190 – $550)',
      '₹45,000 – ₹1,25,000 ($550 – $1,600)',
      '₹1,25,000+ ($1,600+)'
    )
  ),
  constraint creators_previous_collabs_len check (
    previous_collabs is null or char_length(previous_collabs) <= 805
  ),
  constraint creators_consent_required check (consent = true),
  constraint creators_status_enum check (
    status in ('new', 'contacted', 'shortlisted', 'rejected')
  ),
  constraint creators_notes_len check (
    notes is null or char_length(notes) <= 2000
  )
);

-- Enforce uniqueness on normalized phone digits across spacing/punctuation variants
create unique index if not exists creators_phone_normalized_uidx
  on public.creators ((regexp_replace(phone, '[^0-9]', '', 'g')));

create index if not exists creators_created_at_idx on public.creators (created_at desc);
create index if not exists creators_status_idx on public.creators (status);
create index if not exists creators_email_idx on public.creators (email);

-- ----------------------------------------------------------------------------
-- 2. Brand Enquiries
-- ----------------------------------------------------------------------------
create table if not exists public.brand_enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  company_name text not null,
  contact_person text not null,
  email text not null,
  phone text not null,
  budget_range text not null,
  preferred_platforms text[] not null,
  message text not null,
  status text not null default 'new',
  notes text,

  constraint brand_enquiries_company_len check (char_length(company_name) between 2 and 125),
  constraint brand_enquiries_contact_len check (char_length(contact_person) between 2 and 105),
  constraint brand_enquiries_email_format check (
    char_length(email) between 5 and 254 and email = lower(email)
  ),
  constraint brand_enquiries_phone_len check (char_length(phone) between 8 and 25),
  constraint brand_enquiries_budget_enum check (
    budget_range in (
      'Barter / Product Seeding Only',
      'Under ₹50,000 ($600)',
      '₹50,000 – ₹2,00,000 ($600 – $2,500)',
      '₹2,00,000 – ₹5,00,000 ($2,500 – $6,000)',
      '₹5,00,000+ ($6,000+)'
    )
  ),
  constraint brand_enquiries_platforms_check check (
    cardinality(preferred_platforms) between 1 and 5
    and preferred_platforms <@ array[
      'Instagram Reels & Stories',
      'YouTube Shorts & Integrations',
      'LinkedIn',
      'X (Twitter)',
      'UGC Only (Ad Creatives)'
    ]::text[]
  ),
  constraint brand_enquiries_message_len check (char_length(message) between 15 and 1505),
  constraint brand_enquiries_status_enum check (
    status in ('new', 'contacted', 'shortlisted', 'rejected')
  ),
  constraint brand_enquiries_notes_len check (
    notes is null or char_length(notes) <= 2000
  )
);

create index if not exists brand_enquiries_created_at_idx on public.brand_enquiries (created_at desc);
create index if not exists brand_enquiries_status_idx on public.brand_enquiries (status);
create index if not exists brand_enquiries_email_idx on public.brand_enquiries (email);

-- ----------------------------------------------------------------------------
-- 3. Contact Messages
-- ----------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  status text not null default 'new',
  notes text,

  constraint contact_messages_name_len check (char_length(name) between 2 and 105),
  constraint contact_messages_email_format check (
    char_length(email) between 5 and 254 and email = lower(email)
  ),
  constraint contact_messages_phone_len check (
    phone is null or char_length(phone) between 8 and 25
  ),
  constraint contact_messages_subject_len check (char_length(subject) between 3 and 155),
  constraint contact_messages_message_len check (char_length(message) between 10 and 1505),
  constraint contact_messages_status_enum check (
    status in ('new', 'read', 'replied')
  ),
  constraint contact_messages_notes_len check (
    notes is null or char_length(notes) <= 2000
  )
);

create index if not exists contact_messages_created_at_idx on public.contact_messages (created_at desc);
create index if not exists contact_messages_status_idx on public.contact_messages (status);
create index if not exists contact_messages_email_idx on public.contact_messages (email);

-- ----------------------------------------------------------------------------
-- 4. Strict Row Level Security (Server Service Role Only)
-- ----------------------------------------------------------------------------
alter table public.creators enable row level security;
alter table public.brand_enquiries enable row level security;
alter table public.contact_messages enable row level security;

revoke all on public.creators from anon, authenticated;
revoke all on public.brand_enquiries from anon, authenticated;
revoke all on public.contact_messages from anon, authenticated;
