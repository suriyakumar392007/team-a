-- FavScreen database schema and Row Level Security policies
-- Run this script once in your Supabase project's SQL Editor.

-- 1. Catalogue table for Movies, Anime, and Web Series
create table if not exists public.titles (
  id          uuid primary key default gen_random_uuid(),
  kind        text not null check (kind in ('movie', 'anime', 'web_series')),
  title       text not null,
  year        int,
  genre       text,
  description text,
  poster_url  text,
  created_by  uuid not null default auth.uid() references auth.users(id),
  updated_by  uuid references auth.users(id),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists titles_kind_created_at_idx
  on public.titles (kind, created_at desc);

-- Keep updated_at current whenever a row is edited
create or replace function public.set_titles_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists titles_set_updated_at on public.titles;
create trigger titles_set_updated_at
  before update on public.titles
  for each row
  execute function public.set_titles_updated_at();

-- 2. Favourites join table (one favourite per user per title)
create table if not exists public.favorites (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title_id   uuid not null references public.titles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, title_id)
);

-- 3. Row Level Security (RLS)
alter table public.titles enable row level security;
alter table public.favorites enable row level security;

-- Titles: everyone can read; authenticated users can insert their own;
-- only the creator (created_by) can update or delete their titles.
drop policy if exists "Anyone can read titles" on public.titles;
create policy "Anyone can read titles"
  on public.titles
  for select
  using (true);

drop policy if exists "Logged-in users can insert own titles" on public.titles;
create policy "Logged-in users can insert own titles"
  on public.titles
  for insert
  to authenticated
  with check (auth.uid() = created_by);

drop policy if exists "Owners can update own titles" on public.titles;
create policy "Owners can update own titles"
  on public.titles
  for update
  to authenticated
  using (auth.uid() = created_by)
  with check (auth.uid() = created_by);

drop policy if exists "Owners can delete own titles" on public.titles;
create policy "Owners can delete own titles"
  on public.titles
  for delete
  to authenticated
  using (auth.uid() = created_by);

-- Favourites: owner-only read, insert, and delete.
drop policy if exists "Users can read own favorites" on public.favorites;
create policy "Users can read own favorites"
  on public.favorites
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own favorites" on public.favorites;
create policy "Users can insert own favorites"
  on public.favorites
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own favorites" on public.favorites;
create policy "Users can delete own favorites"
  on public.favorites
  for delete
  to authenticated
  using (auth.uid() = user_id);
