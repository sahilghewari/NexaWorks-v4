-- Muster blog: posts, team editors and cover images.
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste this file > Run.
-- Safe to run again: everything uses "if not exists" or "or replace".

-- 1. Who may write posts. Add a row per team member (the email they sign in with).
create table if not exists public.blog_editors (
  email text primary key,
  name text,
  added_at timestamptz not null default now()
);

-- 2. Posts.
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  excerpt text not null default '',
  content text not null default '',           -- Markdown
  cover_image text,                            -- public URL
  tags text[] not null default '{}',
  author_name text not null default '',
  seo_title text,
  seo_description text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists blog_posts_status_published_idx
  on public.blog_posts (status, published_at desc);

-- Keep updated_at fresh, and stamp published_at the first time a post goes live.
create or replace function public.blog_posts_touch()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  if new.status = 'published' and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end $$;

drop trigger if exists blog_posts_touch on public.blog_posts;
create trigger blog_posts_touch before insert or update on public.blog_posts
  for each row execute function public.blog_posts_touch();

-- 3. Is the signed-in user on the editors list?
create or replace function public.is_blog_editor()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.blog_editors
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- 4. Row-level security.
alter table public.blog_posts enable row level security;
alter table public.blog_editors enable row level security;

-- Anyone (the public website) can read published posts.
drop policy if exists "Public reads published posts" on public.blog_posts;
create policy "Public reads published posts" on public.blog_posts
  for select using (status = 'published' and published_at <= now());

-- Editors can read every post, including drafts, and write them.
drop policy if exists "Editors read all posts" on public.blog_posts;
create policy "Editors read all posts" on public.blog_posts
  for select to authenticated using (public.is_blog_editor());

drop policy if exists "Editors insert posts" on public.blog_posts;
create policy "Editors insert posts" on public.blog_posts
  for insert to authenticated with check (public.is_blog_editor());

drop policy if exists "Editors update posts" on public.blog_posts;
create policy "Editors update posts" on public.blog_posts
  for update to authenticated using (public.is_blog_editor()) with check (public.is_blog_editor());

drop policy if exists "Editors delete posts" on public.blog_posts;
create policy "Editors delete posts" on public.blog_posts
  for delete to authenticated using (public.is_blog_editor());

-- Editors can see the editors list (so the dashboard can check access). Only the
-- Supabase dashboard (or SQL) can change it.
drop policy if exists "Editors read editors" on public.blog_editors;
create policy "Editors read editors" on public.blog_editors
  for select to authenticated using (public.is_blog_editor());

-- 5. Cover and inline images: a public bucket that only editors can write to.
insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do nothing;

drop policy if exists "Public reads blog images" on storage.objects;
create policy "Public reads blog images" on storage.objects
  for select using (bucket_id = 'blog-images');

drop policy if exists "Editors upload blog images" on storage.objects;
create policy "Editors upload blog images" on storage.objects
  for insert to authenticated with check (bucket_id = 'blog-images' and public.is_blog_editor());

drop policy if exists "Editors update blog images" on storage.objects;
create policy "Editors update blog images" on storage.objects
  for update to authenticated using (bucket_id = 'blog-images' and public.is_blog_editor());

drop policy if exists "Editors delete blog images" on storage.objects;
create policy "Editors delete blog images" on storage.objects
  for delete to authenticated using (bucket_id = 'blog-images' and public.is_blog_editor());

-- 6. Add your team. Replace these with the real sign-in emails before running.
-- (Kept as placeholders because this file lives in a public repo.)
insert into public.blog_editors (email, name) values
  ('teammate-one@example.com', 'Teammate One'),
  ('teammate-two@example.com', 'Teammate Two')
on conflict (email) do nothing;
