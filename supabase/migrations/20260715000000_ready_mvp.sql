create type public.task_status as enum ('planned', 'in_progress', 'completed', 'skipped', 'rescheduled');
create type public.second_wind_choice as enum ('keep_one', 'smaller_task', 'close_day');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 60),
  onboarding_completed_at timestamptz,
  timezone text not null default 'UTC',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  estimated_minutes smallint not null check (estimated_minutes in (5, 10, 15, 25, 45, 60)),
  scheduled_for date not null,
  position smallint not null check (position between 1 and 3),
  status public.task_status not null default 'planned',
  started_at timestamptz,
  completed_at timestamptz,
  skipped_at timestamptz,
  rescheduled_from date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.second_wind_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  session_date date not null,
  choice public.second_wind_choice not null,
  selected_task_id uuid references public.tasks(id) on delete set null,
  created_task_id uuid references public.tasks(id) on delete set null,
  created_at timestamptz not null default now()
);

create index tasks_user_day_position_idx on public.tasks (user_id, scheduled_for, position);
create index tasks_user_completed_idx on public.tasks (user_id, completed_at) where completed_at is not null;
create index second_wind_sessions_user_date_idx on public.second_wind_sessions (user_id, session_date);
create unique index tasks_active_position_idx on public.tasks (user_id, scheduled_for, position) where status in ('planned', 'in_progress');

create or replace function public.enforce_daily_task_limit()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.status in ('planned', 'in_progress') and (
    select count(*) from public.tasks
    where user_id = new.user_id and scheduled_for = new.scheduled_for
      and status in ('planned', 'in_progress') and id <> new.id
  ) >= 3 then
    raise exception 'Three active tasks is the daily limit';
  end if;
  return new;
end;
$$;

create trigger enforce_daily_task_limit before insert or update on public.tasks
for each row execute function public.enforce_daily_task_limit();

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end;
$$;
create trigger profiles_set_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger tasks_set_updated_at before update on public.tasks for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(nullif(new.raw_user_meta_data ->> 'display_name', ''), split_part(new.email, '@', 1)));
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.tasks enable row level security;
alter table public.second_wind_sessions enable row level security;

create policy profiles_select_own on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy profiles_insert_own on public.profiles for insert to authenticated with check ((select auth.uid()) = id);
create policy profiles_update_own on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy tasks_select_own on public.tasks for select to authenticated using ((select auth.uid()) = user_id);
create policy tasks_insert_own on public.tasks for insert to authenticated with check ((select auth.uid()) = user_id);
create policy tasks_update_own on public.tasks for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy tasks_delete_own on public.tasks for delete to authenticated using ((select auth.uid()) = user_id);

create policy second_wind_select_own on public.second_wind_sessions for select to authenticated using ((select auth.uid()) = user_id);
create policy second_wind_insert_own on public.second_wind_sessions for insert to authenticated with check ((select auth.uid()) = user_id);

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.tasks to authenticated;
grant select, insert on public.second_wind_sessions to authenticated;

