-- Run once, after schema.sql
alter table matches add column stage text not null default 'group' check (stage in ('group','knockout'));
create table admins (user_id uuid primary key references auth.users on delete cascade);
create table awards (award text primary key, winner text not null default '');
alter table admins enable row level security;
alter table awards enable row level security;
create policy "own row" on admins for select to authenticated using (user_id = auth.uid());
create policy "public read" on awards for select using (true);
create policy "admin write" on matches for all to authenticated
  using (exists (select 1 from admins where user_id = auth.uid()))
  with check (exists (select 1 from admins where user_id = auth.uid()));
create policy "admin write" on awards for all to authenticated
  using (exists (select 1 from admins where user_id = auth.uid()))
  with check (exists (select 1 from admins where user_id = auth.uid()));
grant select on matches, awards to anon, authenticated;
grant insert, update, delete on matches, awards to authenticated;
grant select on admins to authenticated;
alter publication supabase_realtime add table awards;
