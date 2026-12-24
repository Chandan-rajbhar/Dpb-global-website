-- Project Calls Supabase Schema & Row Level Security (RLS)

-- 1. Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  company_name text,
  email text not null,
  role text not null default 'user' check (role in ('user', 'admin')),
  newsletter_enabled boolean not null default true,
  project_alerts_enabled boolean not null default true,
  alert_categories text[] default array['Consulting / Advisory', 'Procurement', 'Services', 'Works'],
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Project Categories
create table if not exists public.project_categories (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  slug text unique not null,
  description text,
  created_at timestamptz not null default now()
);

-- 3. Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  reference_number text unique not null,
  title text not null,
  organization text not null,
  location text not null,
  is_remote boolean not null default false,
  category text not null,
  published_date date not null default current_date,
  deadline date,
  status text not null default 'open' check (status in ('open', 'closing_soon', 'closed', 'draft')),
  is_premium_only boolean not null default true,
  short_description text not null,
  full_description text not null,
  scope_of_work text[] default '{}',
  eligibility_requirements text[] default '{}',
  submission_instructions text,
  source_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Saved Projects (Bookmarks)
create table if not exists public.saved_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, project_id)
);

-- 5. Subscriptions
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique not null references public.profiles(id) on delete cascade,
  plan text not null default 'basic' check (plan in ('basic', 'premium_monthly', 'premium_yearly')),
  status text not null default 'active' check (status in ('active', 'cancelled', 'past_due', 'pending')),
  paypal_subscription_id text,
  current_period_start timestamptz default now(),
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Payment Records
create table if not exists public.payment_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  subscription_id uuid references public.subscriptions(id) on delete set null,
  amount numeric(10, 2) not null,
  currency text not null default 'USD',
  plan text not null,
  status text not null check (status in ('completed', 'failed', 'pending', 'refunded')),
  paypal_order_id text,
  created_at timestamptz not null default now()
);

-- 7. Notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  message text not null,
  type text not null default 'project_alert' check (type in ('project_alert', 'subscription', 'announcement')),
  is_read boolean not null default false,
  link text,
  created_at timestamptz not null default now()
);

-- 8. Articles & News
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null check (category in ('Articles', 'News & Developments', 'Tender Tips')),
  excerpt text not null,
  content text not null,
  image_url text,
  author text not null default 'Project Calls Editorial',
  is_featured boolean not null default false,
  published_date date not null default current_date,
  read_time text default '5 min read',
  created_at timestamptz not null default now()
);

-- 9. Newsletter Subscribers
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  status text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed')),
  created_at timestamptz not null default now()
);

-- 10. Contact Inquiries
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'reviewed', 'resolved')),
  created_at timestamptz not null default now()
);

-- 11. Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  author_name text not null,
  designation text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.project_categories enable row level security;
alter table public.projects enable row level security;
alter table public.saved_projects enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payment_records enable row level security;
alter table public.notifications enable row level security;
alter table public.articles enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.contact_inquiries enable row level security;
alter table public.testimonials enable row level security;

-- Helper function for admin check
create or replace function public.is_admin()
returns boolean as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$ language sql security definer;

-- RLS Policies
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id or public.is_admin());

create policy "Public can read categories" on public.project_categories for select using (true);
create policy "Admins manage categories" on public.project_categories for all using (public.is_admin());

create policy "Public can read published projects" on public.projects for select using (status != 'draft' or public.is_admin());
create policy "Admins manage projects" on public.projects for all using (public.is_admin());

create policy "Users manage own saved projects" on public.saved_projects for all using (auth.uid() = user_id);

create policy "Users view own subscription" on public.subscriptions for select using (auth.uid() = user_id or public.is_admin());
create policy "Admins manage subscriptions" on public.subscriptions for all using (public.is_admin());

create policy "Users view own payments" on public.payment_records for select using (auth.uid() = user_id or public.is_admin());

create policy "Users manage own notifications" on public.notifications for all using (auth.uid() = user_id);

create policy "Public read articles" on public.articles for select using (true);
create policy "Admins manage articles" on public.articles for all using (public.is_admin());

create policy "Anyone can subscribe newsletter" on public.newsletter_subscribers for insert with check (true);
create policy "Admins manage newsletter" on public.newsletter_subscribers for select using (public.is_admin());

create policy "Anyone can submit contact inquiry" on public.contact_inquiries for insert with check (true);
create policy "Admins manage contact inquiries" on public.contact_inquiries for all using (public.is_admin());

create policy "Public read testimonials" on public.testimonials for select using (is_active = true or public.is_admin());
create policy "Admins manage testimonials" on public.testimonials for all using (public.is_admin());
