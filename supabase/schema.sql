create table if not exists public.users (
  id uuid primary key,
  email text not null,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  plan text not null check (plan in ('free', 'starter', 'pro')),
  status text not null check (status in ('active', 'expired', 'cancelled')),
  payment_id text,
  razorpay_order_id text,
  order_id text,
  amount integer,
  created_at timestamptz not null default now(),
  expires_at timestamptz
);

create table if not exists public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  original_resume text,
  improved_resume jsonb,
  score integer,
  target_role text,
  template text,
  created_at timestamptz not null default now()
);

create table if not exists public.cover_letters (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  generated_content text,
  target_role text,
  company_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.linkedin_optimizations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  input_profile text,
  optimized_profile jsonb,
  target_role text,
  score integer,
  created_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text,
  created_at timestamptz not null default now()
);

alter table public.subscriptions add column if not exists order_id text;
alter table public.subscriptions add column if not exists amount integer;
alter table public.resumes add column if not exists template text;
alter table public.cover_letters add column if not exists company_name text;

create unique index if not exists subscriptions_payment_id_key
on public.subscriptions(payment_id)
where payment_id is not null;

create unique index if not exists subscriptions_order_id_key
on public.subscriptions(order_id)
where order_id is not null;

create unique index if not exists leads_email_source_key
on public.leads(email, source);

alter table public.users enable row level security;
alter table public.subscriptions enable row level security;
alter table public.resumes enable row level security;
alter table public.cover_letters enable row level security;
alter table public.linkedin_optimizations enable row level security;

drop policy if exists "Users can read own profile" on public.users;
create policy "Users can read own profile"
on public.users for select
using (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.users;
create policy "Users can update own profile"
on public.users for update
using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.users;
create policy "Users can insert own profile"
on public.users for insert
with check (auth.uid() = id);

drop policy if exists "Users can read own subscriptions" on public.subscriptions;
create policy "Users can read own subscriptions"
on public.subscriptions for select
using (auth.uid() = user_id);

drop policy if exists "Users can read own resumes" on public.resumes;
create policy "Users can read own resumes"
on public.resumes for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own resumes" on public.resumes;
create policy "Users can insert own resumes"
on public.resumes for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can read own cover letters" on public.cover_letters;
create policy "Users can read own cover letters"
on public.cover_letters for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own cover letters" on public.cover_letters;
create policy "Users can insert own cover letters"
on public.cover_letters for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can read own linkedin optimizations" on public.linkedin_optimizations;
create policy "Users can read own linkedin optimizations"
on public.linkedin_optimizations for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own linkedin optimizations" on public.linkedin_optimizations;
create policy "Users can insert own linkedin optimizations"
on public.linkedin_optimizations for insert
with check (auth.uid() = user_id);
