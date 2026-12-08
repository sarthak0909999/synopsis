-- Synopsis workspace: one row per user holding the whole serialized
-- workspace state (history, projects, goals, journal, calendar, profile…).
-- Supabase Auth supplies user_id; RLS keeps every row private to its owner.

create table if not exists public.workspace_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.workspace_state enable row level security;

drop policy if exists "Users manage own workspace state" on public.workspace_state;
create policy "Users manage own workspace state"
  on public.workspace_state
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
