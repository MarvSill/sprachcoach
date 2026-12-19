-- Fortschritt des Sprachcoachs: eine Zeile pro Konto. Jede Person sieht und ändert nur ihre eigene Zeile.
create table if not exists public.sprachcoach_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  profile jsonb,
  p_en jsonb,
  p_nl jsonb,
  updated_at timestamptz not null default now()
);

alter table public.sprachcoach_progress enable row level security;

drop policy if exists "sprachcoach eigene Zeile lesen" on public.sprachcoach_progress;
drop policy if exists "sprachcoach eigene Zeile anlegen" on public.sprachcoach_progress;
drop policy if exists "sprachcoach eigene Zeile ändern" on public.sprachcoach_progress;
drop policy if exists "sprachcoach eigene Zeile löschen" on public.sprachcoach_progress;

create policy "sprachcoach eigene Zeile lesen" on public.sprachcoach_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "sprachcoach eigene Zeile anlegen" on public.sprachcoach_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "sprachcoach eigene Zeile ändern" on public.sprachcoach_progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "sprachcoach eigene Zeile löschen" on public.sprachcoach_progress
  for delete to authenticated using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.sprachcoach_progress to authenticated;
