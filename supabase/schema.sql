-- Users
create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  toss_user_key text unique not null,
  nickname text not null,
  tagline text not null default '',
  character_type text not null default 'neutral'
    check (character_type in ('male','female','neutral')),
  clover_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- Footprints
create table if not exists public.footprints (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  park_id text not null,
  park_name text not null,
  lat double precision not null,
  lng double precision not null,
  message text not null check (char_length(message) <= 200),
  photo_url text,
  created_at timestamptz not null default now()
);

-- Clovers (likes; unique per user per footprint)
create table if not exists public.clovers (
  id uuid primary key default gen_random_uuid(),
  footprint_id uuid not null references public.footprints(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(footprint_id, user_id)
);

-- View: footprints joined with clover count + author info
create or replace view public.footprints_with_counts as
  select
    f.*,
    coalesce(c.cnt, 0)::integer as clover_count,
    u.nickname,
    u.tagline,
    u.character_type
  from public.footprints f
  left join (
    select footprint_id, count(*) as cnt
    from public.clovers
    group by footprint_id
  ) c on c.footprint_id = f.id
  left join public.users u on u.id = f.user_id;

-- Trigger: keep users.clover_count in sync
create or replace function public.update_user_clover_count()
returns trigger language plpgsql as $$
declare
  target_user_id uuid;
begin
  if TG_OP = 'INSERT' then
    select user_id into target_user_id from public.footprints where id = NEW.footprint_id;
    update public.users set clover_count = clover_count + 1 where id = target_user_id;
  elsif TG_OP = 'DELETE' then
    select user_id into target_user_id from public.footprints where id = OLD.footprint_id;
    update public.users set clover_count = greatest(0, clover_count - 1) where id = target_user_id;
  end if;
  return null;
end;
$$;

drop trigger if exists trg_clover_count on public.clovers;
create trigger trg_clover_count
after insert or delete on public.clovers
for each row execute function public.update_user_clover_count();

-- RLS
alter table public.users enable row level security;
alter table public.footprints enable row level security;
alter table public.clovers enable row level security;

drop policy if exists "users_read_all" on public.users;
drop policy if exists "users_insert" on public.users;
drop policy if exists "users_update_own" on public.users;
create policy "users_read_all" on public.users for select using (true);
create policy "users_insert" on public.users for insert with check (true);
create policy "users_update_own" on public.users for update using (true);

drop policy if exists "footprints_read_all" on public.footprints;
drop policy if exists "footprints_insert" on public.footprints;
drop policy if exists "footprints_delete_own" on public.footprints;
create policy "footprints_read_all" on public.footprints for select using (true);
create policy "footprints_insert" on public.footprints for insert with check (true);
create policy "footprints_delete_own" on public.footprints for delete using (true);

drop policy if exists "clovers_read_all" on public.clovers;
drop policy if exists "clovers_insert" on public.clovers;
drop policy if exists "clovers_delete" on public.clovers;
create policy "clovers_read_all" on public.clovers for select using (true);
create policy "clovers_insert" on public.clovers for insert with check (true);
create policy "clovers_delete" on public.clovers for delete using (true);
