-- OUR GOLDEN MEMORIES: compatibility migration for the existing project
-- Run this ONLY after confirming the four existing buckets and tables.
-- Does not drop tables or delete existing records. Safe to run more than once.

-- Extend the existing memory_entries table to support author/date and moderation.
alter table public.memory_entries add column if not exists author_name text;
alter table public.memory_entries add column if not exists memory_date text;
alter table public.memory_entries add column if not exists status text not null default 'approved';
update public.memory_entries set status = case when is_published then 'approved' else 'pending' end;

-- Admins need to see pending entries; visitors may submit only unpublished entries.
drop policy if exists "Admins can view all memories" on public.memory_entries;
create policy "Admins can view all memories" on public.memory_entries
for select to authenticated using (public.is_admin());

grant insert on public.memory_entries to anon, authenticated;
drop policy if exists "Visitors can submit pending memories" on public.memory_entries;
create policy "Visitors can submit pending memories" on public.memory_entries
for insert to anon, authenticated
with check (is_published = false and status = 'pending');

-- Student directory: keep only public-facing name, batch and short bio. Never store addresses/contact details here.
create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  batch text not null,
  bio text,
  created_at timestamptz not null default now()
);
alter table public.students enable row level security;
grant select on public.students to anon, authenticated;
grant insert, update, delete on public.students to authenticated;
drop policy if exists "Public can view student directory" on public.students;
create policy "Public can view student directory" on public.students
for select to anon, authenticated using (true);
drop policy if exists "Admins can manage student directory" on public.students;
create policy "Admins can manage student directory" on public.students
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Secure Super Admin role management using the existing user_roles table.
create or replace function public.is_super_admin()
returns boolean language sql security definer set search_path = '' stable as $$
  select exists (select 1 from public.user_roles
    where user_id = (select auth.uid()) and role = 'super_admin');
$$;
grant execute on function public.is_super_admin() to authenticated;

drop policy if exists "Super admins can view all roles" on public.user_roles;
create policy "Super admins can view all roles" on public.user_roles
for select to authenticated using (public.is_super_admin());
drop policy if exists "Super admins can add roles" on public.user_roles;
create policy "Super admins can add roles" on public.user_roles
for insert to authenticated with check (public.is_super_admin());
drop policy if exists "Super admins can update roles" on public.user_roles;
create policy "Super admins can update roles" on public.user_roles
for update to authenticated using (public.is_super_admin()) with check (public.is_super_admin());
drop policy if exists "Super admins can delete roles" on public.user_roles;
create policy "Super admins can delete roles" on public.user_roles
for delete to authenticated using (public.is_super_admin());

-- Expected existing media_items columns: media_type,title,description,bucket_name,file_path,year,category,is_published,created_at.
-- Expected public buckets: student-photos, teacher-photos, memory-videos, memory-audios.
-- Do not make private student information public. Do not add service_role keys to frontend files.
