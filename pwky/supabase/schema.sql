create table matches (
  id bigint generated always as identity primary key,
  sport text not null default 'Football',
  home text not null, away text not null,
  home_score int not null default 0, away_score int not null default 0,
  status text not null default 'upcoming' check (status in ('upcoming','live','finished'))
);
alter table matches enable row level security;
create policy "public read" on matches for select using (true);
alter publication supabase_realtime add table matches;
-- Football group matches. Team names must match lib/data.ts exactly.
insert into matches (home, away)
select a, b from unnest(array['Elelu','JCR','OBG','Olohungbebe']) with ordinality x(a,i),
  unnest(array['Elelu','JCR','OBG','Olohungbebe']) with ordinality y(b,j) where i<j
union all
select a, b from unnest(array['FIK Engineering','Jaji Autos','Olesin','Otukoko']) with ordinality x(a,i),
  unnest(array['FIK Engineering','Jaji Autos','Olesin','Otukoko']) with ordinality y(b,j) where i<j;
