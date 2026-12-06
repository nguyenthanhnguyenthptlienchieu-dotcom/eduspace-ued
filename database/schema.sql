-- EduSpace UED MVC - PostgreSQL schema mở rộng trên Supabase
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  full_name text,
  program text,
  student_id text unique,
  role text not null default 'student' check (role in ('student','lecturer','admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  name text not null,
  lecturer_id uuid references public.profiles(id),
  semester text not null,
  created_at timestamptz not null default now(),
  unique(code, semester)
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  unique(user_id, course_id)
);

create table if not exists public.personal_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null,
  title text not null check (char_length(title) between 1 and 200),
  due_at timestamptz,
  done boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.schedules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null,
  title text not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  location text,
  check (ends_at > starts_at)
);

create table if not exists public.study_groups (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null,
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.group_members (
  group_id uuid references public.study_groups(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  member_role text not null default 'member',
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.enrollments enable row level security;
alter table public.personal_tasks enable row level security;
alter table public.schedules enable row level security;
alter table public.study_groups enable row level security;
alter table public.group_members enable row level security;

drop policy if exists "profile owner read" on public.profiles;
create policy "profile owner read" on public.profiles for select using (auth.uid() = id);
drop policy if exists "profile owner update" on public.profiles;
create policy "profile owner update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "task owner all" on public.personal_tasks;
create policy "task owner all" on public.personal_tasks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "schedule owner all" on public.schedules;
create policy "schedule owner all" on public.schedules for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "enrolled courses read" on public.courses;
create policy "enrolled courses read" on public.courses for select using (
  exists(select 1 from public.enrollments e where e.course_id = id and e.user_id = auth.uid())
  or lecturer_id = auth.uid()
);

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id,email,full_name,program)
  values(new.id,new.email,coalesce(new.raw_user_meta_data->>'full_name',split_part(new.email,'@',1)),new.raw_user_meta_data->>'program')
  on conflict(id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
