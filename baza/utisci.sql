-- =========================================================
-- MANGO · utisci kupaca (Supabase)
-- Pokreće se jednom: Supabase → SQL Editor → New query → nalepi sve → Run.
--
-- Kako radi:
--  · kupac na strani utisak.html ostavi utisak → upiše se kao NEODOBREN (sajt ga ne prikazuje);
--  · Mango dobije e-mail, pa u admin.html → Utisci klikne „Objavi” (ili obriše);
--  · početna strana prikazuje samo objavljene utiske, i to samo ime, povod i tekst
--    (e-mail kupca nikad ne izlazi iz baze, vidi ga samo admin).
-- =========================================================

create table if not exists public.utisci (
  id         uuid primary key default gen_random_uuid(),
  napravljen timestamptz not null default now(),
  ime        text not null,                -- kako da se potpiše (npr. "Jelena i Marko")
  povod      text,                         -- npr. "Venčanje, jun 2026"
  tekst      text not null,
  email      text,                         -- nije obavezno, samo da Mango može da proveri ko je pisao
  saglasan   boolean not null default false,  -- kupac je štiklirao da se utisak sme objaviti
  odobren    boolean not null default false,  -- Mango je odobrio prikaz na sajtu
  redosled   int not null default 0        -- veći broj = ranije na sajtu
);

alter table public.utisci drop constraint if exists utisci_duzine;
alter table public.utisci add constraint utisci_duzine check (
  length(ime) between 2 and 80 and coalesce(length(povod), 0) <= 80
  and length(tekst) between 10 and 1200 and coalesce(length(email), 0) <= 200
);

create index if not exists utisci_napravljen on public.utisci (napravljen desc);

alter table public.utisci enable row level security;

-- kupac (sajt): samo upis novog, neodobrenog utiska uz saglasnost
drop policy if exists "kupac upisuje utisak" on public.utisci;
create policy "kupac upisuje utisak" on public.utisci
  for insert to anon
  with check (odobren = false and saglasan = true and redosled = 0);

-- svi (sajt): čitaju samo objavljene utiske
drop policy if exists "svi citaju objavljene" on public.utisci;
create policy "svi citaju objavljene" on public.utisci
  for select to anon
  using (odobren = true);

-- admin: sve
drop policy if exists "admin utisci" on public.utisci;
create policy "admin utisci" on public.utisci for all to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- kupac sme da čita samo javne kolone (bez e-maila), čak i za objavljene utiske
revoke all on public.utisci from anon;
grant insert (ime, povod, tekst, email, saglasan) on public.utisci to anon;
grant select (id, napravljen, ime, povod, tekst, redosled) on public.utisci to anon;
grant select, insert, update, delete on public.utisci to authenticated;

-- e-mail Mangu kada stigne novi utisak (isti FormSubmit kao za porudžbine)
create extension if not exists pg_net with schema extensions;

create or replace function public.obavesti_o_utisku()
returns trigger
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  perform net.http_post(
    url := 'https://formsubmit.co/ajax/mango.pozivnice@gmail.com',
    body := jsonb_strip_nulls(jsonb_build_object(
      '_subject', 'Novi utisak čeka odobrenje: ' || new.ime,
      '_template', 'table',
      '_captcha', 'false',
      'Ime', new.ime,
      'Povod', new.povod,
      'Utisak', new.tekst,
      'E-mail', new.email,
      'Objavite ili obrišite', 'https://yuppiestudio13.github.io/mango-pozivnice/admin.html#utisci'
    )),
    headers := jsonb_build_object(
      'Content-Type', 'application/json', 'Accept', 'application/json',
      'Referer', 'https://yuppiestudio13.github.io/mango-pozivnice/',
      'Origin', 'https://yuppiestudio13.github.io'
    )
  );
  return new;
exception when others then
  return new;   -- obaveštenje nikad ne sme da spreči upis
end;
$$;

revoke all on function public.obavesti_o_utisku() from public, anon, authenticated;

drop trigger if exists obavesti_o_utisku on public.utisci;
create trigger obavesti_o_utisku
  after insert on public.utisci
  for each row when (not new.odobren)
  execute function public.obavesti_o_utisku();
