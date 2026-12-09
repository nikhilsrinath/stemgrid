-- Course content as data: universes and their lessons live here, not in the app's code, so the StemGrid team adds and
-- edits them on the console (apps/portal, Course) and they reach learners on their next page load, with no deploy and no
-- migration. The format (steps, scenes, pictures…) is packages/course/src/schema.ts, and packages/course/src/check.ts
-- checks it: the console refuses anything it flags, and the learner app checks what it reads.
--
-- Nobody reads the tables directly: learners get course_catalog() (published universes and their stops, no steps) and
-- course_lesson() (one live lesson); the console uses the service role. guest_lesson_xp() now reads the XP cap from the
-- live lesson (10 + its exercises, counted from the stored steps), so publishing a lesson is all it takes.
-- Every change and delete keeps the old version in course_revisions, so the console can bring it back.

/* ---------------------------------------------------------------- universes */

create table public.course_universes (
  n           int primary key check (n between 1 and 99),
  part        text not null check (char_length(part) between 1 and 30),
  world       text not null check (char_length(world) between 1 and 40),
  hook        text not null default '' check (char_length(hook) <= 100),
  -- { c, dk, c2, ink: '#rrggbb', day?: bool }
  theme       jsonb not null check (jsonb_typeof(theme) = 'object' and theme ->> 'c' ~ '^#[0-9a-fA-F]{6}$'),
  -- [{ icon, title, note }]
  guide       jsonb not null default '[]'::jsonb check (jsonb_typeof(guide) = 'array'),
  -- { wrong, right }
  myth        jsonb not null default '{"wrong":"","right":""}'::jsonb check (jsonb_typeof(myth) = 'object'),
  -- published: its stops are on the map; otherwise it only shows on the star map, locked
  published   boolean not null default false,
  updated_by  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create unique index course_universes_world on public.course_universes (lower(world));

/* ---------------------------------------------------------------- lessons */

create table public.course_lessons (
  -- the address (/learn/<id>) and the key in every learner's progress: never renamed
  id          text primary key check (id ~ '^[a-z0-9][a-z0-9-]{2,59}$' and id <> 'first-circuit'),
  universe    int not null references public.course_universes (n) on update cascade on delete restrict,
  position    int not null check (position >= 0),
  kind        text not null default 'lesson' check (kind in ('lesson', 'project')),
  title       text not null check (char_length(title) between 1 and 80),
  note        text not null default '' check (char_length(note) <= 160),
  glyph       text not null,
  parts       text[] not null default '{}',
  ring        text not null default '' check (char_length(ring) <= 300),
  steps       jsonb not null default '[]'::jsonb check (jsonb_typeof(steps) = 'array' and jsonb_array_length(steps) <= 40),
  -- its Do and Check steps, counted by the trigger from `steps`: the XP cap is 10 + exercises
  exercises   int not null default 0,
  -- draft: console only. soon: on the map, locked. live: playable
  status      text not null default 'draft' check (status in ('draft', 'soon', 'live')),
  updated_by  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  -- checked at the end of each statement, so course_reorder() can renumber a whole universe in one update
  constraint course_lessons_slot unique (universe, position) deferrable initially immediate
);
-- a universe has at most one ending project
create unique index course_lessons_one_project on public.course_lessons (universe) where kind = 'project';

create or replace function public.course_lessons_prepare()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.exercises := (select count(*) from jsonb_array_elements(new.steps) s where s ->> 'kind' is distinct from 'teach');
  if new.status = 'live' and new.exercises < 1 then
    raise exception 'A live lesson needs at least one exercise' using errcode = 'check_violation';
  end if;
  if new.status = 'live' and new.ring = '' then
    raise exception 'A live lesson needs its ring line' using errcode = 'check_violation';
  end if;
  -- the planet has four rings, one per lesson (drafts don't count)
  if new.kind = 'lesson' and new.status <> 'draft' and (
       select count(*) from public.course_lessons l
       where l.universe = new.universe and l.kind = 'lesson' and l.status <> 'draft' and l.id <> new.id) >= 4 then
    raise exception 'A universe has four lessons, one per planet ring: set another to draft first' using errcode = 'check_violation';
  end if;
  return new;
end $$;
create trigger course_lessons_prepare before insert or update on public.course_lessons
  for each row execute function public.course_lessons_prepare();

create trigger course_universes_updated_at before update on public.course_universes
  for each row execute function public.set_updated_at();
create trigger course_lessons_updated_at before update on public.course_lessons
  for each row execute function public.set_updated_at();

/* ---------------------------------------------------------------- history */

create table public.course_revisions (
  id      bigint generated always as identity primary key,
  item    text not null check (item in ('universe', 'lesson')),
  -- the universe's number or the lesson's id
  ref     text not null,
  -- the whole row as it was before the change (its updated_by / updated_at say who made that version, and when)
  data    jsonb not null,
  action  text not null check (action in ('update', 'delete')),
  at      timestamptz not null default now()
);
create index course_revisions_ref on public.course_revisions (item, ref, id desc);

-- Keeps the old version on every change that touches content (reordering alone isn't kept) and on delete.
create or replace function public.course_keep_revision()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  item text := case tg_table_name when 'course_universes' then 'universe' else 'lesson' end;
  ref text := case tg_table_name when 'course_universes' then (to_jsonb(old) ->> 'n') else (to_jsonb(old) ->> 'id') end;
  noise text[] := array['updated_at', 'updated_by', 'position', 'exercises'];
begin
  if tg_op = 'UPDATE' and (to_jsonb(old) - noise) = (to_jsonb(new) - noise) then return null; end if;
  insert into public.course_revisions (item, ref, data, action) values (item, ref, to_jsonb(old), lower(tg_op));
  return null;
end $$;
create trigger course_universes_history after update or delete on public.course_universes
  for each row execute function public.course_keep_revision();
create trigger course_lessons_history after update or delete on public.course_lessons
  for each row execute function public.course_keep_revision();

/* ---------------------------------------------------------------- access */

-- No direct access for learners: they read through the functions below. The console uses the service role.
alter table public.course_universes enable row level security;
alter table public.course_lessons enable row level security;
alter table public.course_revisions enable row level security;
revoke all on public.course_universes, public.course_lessons, public.course_revisions from anon, authenticated;
grant all on public.course_universes, public.course_lessons, public.course_revisions to service_role;
revoke execute on function public.course_lessons_prepare(), public.course_keep_revision() from public, anon, authenticated;

/* ---------------------------------------------------------------- reading */

-- The map, in one call: every planned universe for the star map (number, part, name, colour), and the published ones
-- with their stops that aren't drafts, in order (`live` says which can be played). Never any steps.
create or replace function public.course_catalog()
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'atlas', coalesce((
      select jsonb_agg(jsonb_build_object('n', u.n, 'part', u.part, 'world', u.world, 'c', u.theme ->> 'c') order by u.n)
      from public.course_universes u), '[]'::jsonb),
    'universes', coalesce((
      select jsonb_agg(jsonb_build_object(
        'n', u.n, 'part', u.part, 'world', u.world, 'hook', u.hook, 'theme', u.theme, 'guide', u.guide, 'myth', u.myth,
        'stops', coalesce((
          select jsonb_agg(jsonb_build_object('kind', l.kind, 'id', l.id, 'title', l.title, 'note', l.note, 'glyph', l.glyph,
                                              'live', l.status = 'live') order by l.position, l.id)
          from public.course_lessons l where l.universe = u.n and l.status <> 'draft'), '[]'::jsonb)
      ) order by u.n)
      from public.course_universes u where u.published), '[]'::jsonb)
  )
$$;

-- One lesson to play: only a live lesson in a published universe (null otherwise).
create or replace function public.course_lesson(p_id text)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id', l.id, 'universe', l.universe, 'kind', l.kind, 'title', l.title, 'note', l.note,
                            'glyph', l.glyph, 'parts', to_jsonb(l.parts), 'ring', l.ring, 'steps', l.steps)
  from public.course_lessons l join public.course_universes u on u.n = l.universe
  where l.id = p_id and l.status = 'live' and u.published
$$;

revoke execute on function public.course_catalog(), public.course_lesson(text) from public;
grant execute on function public.course_catalog(), public.course_lesson(text) to anon, authenticated, service_role;

-- The most XP a lesson can give: 15 for the onboarding's first circuit, 10 + its exercises for a live lesson in a
-- published universe, 0 (unknown) for anything else. record_lesson() and claim_guest_progress() both read it. It reads
-- a table now, so it is stable rather than immutable, and runs as its owner so callers don't need the table.
create or replace function public.guest_lesson_xp(id text)
returns int language sql stable security definer set search_path = '' as $$
  select case
    when id = 'first-circuit' then 15
    else coalesce((
      select 10 + l.exercises
      from public.course_lessons l join public.course_universes u on u.n = l.universe
      where l.id = guest_lesson_xp.id and l.status = 'live' and u.published), 0)
  end
$$;

/* ---------------------------------------------------------------- console */

-- Puts a universe's lessons in the given order (every one of its lessons, each once), in one statement.
create or replace function public.course_reorder(p_universe int, p_ids text[])
returns void language plpgsql security definer set search_path = '' as $$
begin
  if cardinality(p_ids) is distinct from (select count(*) from public.course_lessons where universe = p_universe)
     or cardinality(p_ids) <> (select count(distinct x) from unnest(p_ids) x)
     or exists (select 1 from unnest(p_ids) x where not exists (
          select 1 from public.course_lessons l where l.id = x and l.universe = p_universe)) then
    raise exception 'The lessons changed while you were reordering: reload and try again' using errcode = 'check_violation';
  end if;
  update public.course_lessons l set position = o.ord - 1
  from unnest(p_ids) with ordinality as o(id, ord)
  where l.id = o.id and l.position is distinct from o.ord - 1;
end $$;
revoke execute on function public.course_reorder(int, text[]) from public, anon, authenticated;
grant execute on function public.course_reorder(int, text[]) to service_role;

/* ---------------------------------------------------------------- the content so far */
-- All 30 planned universes (docs/universe-plan.html) and Universe 1, Battery Planet, with its four lessons and project,
-- exactly as they were in apps/stemgrid/src/learn/course.ts and src/learn/lessons/ before this migration.

insert into public.course_universes (n, part, world, hook, theme, guide, myth, published) values
  (1, 'Battery', 'Battery Planet', 'Where the push comes from', $j${"c":"#f7c948","dk":"#c9921a","c2":"#ff9f1c","ink":"#2b1d00","day":true}$j$::jsonb, $j$[{"icon":"battery","title":"A battery is a pump","note":"Two chemicals inside push charge out of one end and round the loop to the other."},{"icon":"compass","title":"Every battery has + and −","note":"On an AA, + is the end with the bump. On a 9 V, + is the small round snap."},{"icon":"rocket","title":"Volts are the push","note":"A bigger number means a stronger push: 1.5 V, 3 V, 9 V."},{"icon":"tools","title":"Cells stack up","note":"Put cells end to end, + to −, and their volts add up."}]$j$::jsonb, $j${"wrong":"A battery is full of electricity that pours out into the wires.","right":"The wires are already full of charges. The battery pushes them round, like a pump."}$j$::jsonb, true),
  (2, 'Wire', 'Wire World', '', $j${"c":"#e8833a","dk":"#bb5b16","c2":"#f3462f","ink":"#201004"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (3, 'LED', 'LED Land', '', $j${"c":"#ff4f8b","dk":"#f00052","c2":"#ff4fc0","ink":"#24000c"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (4, 'Resistor', 'Resistor Rock', '', $j${"c":"#a77bf3","dk":"#681dea","c2":"#7d74fa","ink":"#0e0321"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (5, 'Switch', 'Switch Station', '', $j${"c":"#2ec4b6","dk":"#218d83","c2":"#22d08c","ink":"#071d1b"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (6, 'Button', 'Button Bay', '', $j${"c":"#5ab8f0","dk":"#1490da","c2":"#51edf9","ink":"#031621"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (7, 'Breadboard', 'Breadboard City', '', $j${"c":"#cfd8e3","dk":"#829ab6","c2":"#cbe0e7","ink":"#0d1117"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (8, 'Series', 'Series Street', '', $j${"c":"#ff7a59","dk":"#f83100","c2":"#ff596a","ink":"#240700"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (9, 'Parallel', 'Parallel Park', '', $j${"c":"#4cc38a","dk":"#319264","c2":"#40cf60","ink":"#091b12"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (10, 'Meter', 'Meter Lab', '', $j${"c":"#b4bccb","dk":"#75839f","c2":"#aec5d1","ink":"#0f1115"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (11, 'Ohm’s law', 'Ohm’s Law Island', '', $j${"c":"#d9a441","dk":"#a97a22","c2":"#e47336","ink":"#1e1506"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (12, 'Knob', 'Knob Hill', '', $j${"c":"#f29e6d","dk":"#e86315","c2":"#fa6f65","ink":"#210e03"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (13, 'RGB', 'RGB Rainbow', '', $j${"c":"#7ae0ff","dk":"#10c7ff","c2":"#7afff6","ink":"#001b24"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (14, 'Buzzer', 'Buzzer Beach', '', $j${"c":"#3f8cff","dk":"#005ce5","c2":"#3fc6ff","ink":"#000e24"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (15, 'Motor', 'Motor Moon', '', $j${"c":"#8fa3bf","dk":"#577399","c2":"#86b5c8","ink":"#0d1117"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (16, 'Solar', 'Solar City', '', $j${"c":"#ffb627","dk":"#d48c00","c2":"#ff7527","ink":"#241800"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (17, 'Capacitor', 'Capacitor Cave', '', $j${"c":"#33a1fd","dk":"#0277d9","c2":"#31dfff","ink":"#001323"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (18, 'Diode', 'Diode Desert', '', $j${"c":"#c4f05a","dk":"#a0da14","c2":"#f9f851","ink":"#182103"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (19, 'Relay', 'Relay Ridge', '', $j${"c":"#b26bff","dk":"#7d06ff","c2":"#866bff","ink":"#110024"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (20, 'Transistor', 'Transistor Tower', '', $j${"c":"#ff6b6b","dk":"#ff0606","c2":"#ff6b97","ink":"#240000"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (21, 'Light', 'Light Sensor Lake', '', $j${"c":"#8f7dff","dk":"#3313ff","c2":"#7d92ff","ink":"#050024"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (22, 'Heat', 'Heat Valley', '', $j${"c":"#ff8a5b","dk":"#f94700","c2":"#ff5b5d","ink":"#240a00"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (23, 'Tilt', 'Tilt Town', '', $j${"c":"#5fd3a8","dk":"#30ad7e","c2":"#55dd82","ink":"#081c14"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (24, 'Water', 'Water World', '', $j${"c":"#2bc0e4","dk":"#1690ad","c2":"#1ff0da","ink":"#041a20"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (25, 'Digits', 'Digit Dome', '', $j${"c":"#ff4040","dk":"#e60000","c2":"#ff4079","ink":"#240000"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (26, '555', 'Timer Town', '', $j${"c":"#d2a96d","dk":"#b07e36","c2":"#dc8763","ink":"#1b1408"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (27, 'Logic', 'Logic Maze', '', $j${"c":"#7bd389","dk":"#3cb44f","c2":"#81dc72","ink":"#091b0c"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (28, 'Binary', 'Binary Base', '', $j${"c":"#4dd0e1","dk":"#1fa8ba","c2":"#43ebcc","ink":"#051c1f"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (29, 'Code', 'Code Academy', '', $j${"c":"#ffcf5c","dk":"#fab000","c2":"#ff9e5c","ink":"#241900"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false),
  (30, 'Arduino', 'Arduino HQ', '', $j${"c":"#00a8a8","dk":"#007979","c2":"#00a876","ink":"#002424"}$j$::jsonb, $j$[]$j$::jsonb, $j${"wrong":"","right":""}$j$::jsonb, false)
on conflict (n) do nothing;

insert into public.course_lessons (id, universe, position, kind, title, note, glyph, parts, ring, steps, status) values
  ('battery-inside', 1, 0, 'lesson', 'What’s inside a battery', 'Two chemicals, two ends, and a pump for charge', 'battery', array['battery']::text[], 'You lit Battery Planet’s first ring! Three more, and the station gets its power back.',
   $j$[{"kind":"teach","phase":"meet","scene":"cutaway","task":true,"mood":"curious","say":"Welcome to Battery Planet! Every machine here runs on batteries. Tap the battery to open it up and see what’s inside.","after":"Inside are two different chemicals, kept apart by a thin wall. Together they store energy. And every battery has two ends: + and −.","afterMood":"present"},{"kind":"teach","phase":"meet","scene":"loop","mood":"thinking","say":"Here’s a battery in a loop of wire, with a bulb and a switch. The grey dots are charges. The wire is already full of them, before anything happens."},{"kind":"teach","phase":"play","scene":"loop","props":{"interactive":true},"task":true,"mood":"curious","say":"Tap the switch to close the loop, and watch the charges.","after":"Did you see? Every charge started moving at the same moment, all the way round, and the bulb lit straight away. The battery pushes them, like a pump.","afterMood":"excited"},{"kind":"teach","phase":"play","scene":"loop","props":{"closed":true,"tracer":true},"task":true,"mood":"thinking","say":"Follow the shiny charge. Does it get used up in the bulb?","after":"It came back! Charges never get used up. They give their energy to the bulb, then the battery pushes them round again.","afterMood":"happy"},{"kind":"do","phase":"do","scene":"terminals","mood":"curious","say":"On an AA, + is the end with the bump. On a 9 V, + is the small round snap. Tap the + end on each battery.","hint":"Find all three + ends","after":"You found every + end. Now you’ll always put batteries in the right way round."},{"kind":"check","phase":"check","ask":"Quick one! Which picture shows what a battery really does?","mood":"curious","pics":["pump","pour","shine"],"options":["Pushes charges round the loop","Fills empty wires with electricity","Makes light all by itself"],"answer":0,"why":"The wire is already full of charges. The battery pushes them round, like a pump."},{"kind":"check","phase":"check","ask":"You close the switch. Which charges start moving?","mood":"thinking","pics":["near","all","atBulb"],"options":["Only the ones by the battery","All of them, at once","Only the ones by the bulb"],"answer":1,"why":"The whole loop is full of charges, and they all start moving together."},{"kind":"check","phase":"check","ask":"What happens to the charges after the bulb?","mood":"curious","pics":["gone","back"],"options":["They get used up","They come back round"],"answer":1,"why":"Charges always come back. The bulb takes their energy. A battery goes flat when its chemicals are used up."},{"kind":"check","phase":"check","ask":"Last one: tap the + end of this battery.","mood":"excited","scene":"cutaway","props":{"still":true,"plus":0,"minus":1},"tapScene":true,"options":["The end with the bump","The flat end"],"answer":0,"why":"The + end of an AA is the one with the little bump."}]$j$::jsonb, 'live'),
  ('volts-push', 1, 1, 'lesson', 'Volts are the push', '1.5 V, 3 V, 9 V: a bigger number is a stronger push', 'gauge', array['battery']::text[], 'Two rings lit! The station’s gauges are waking up. Two more, and it’s fully powered.',
   $j$[{"kind":"teach","phase":"meet","scene":"volts","props":{"set":"trio"},"task":true,"mood":"curious","say":"Every battery has a number on it, with a V. Tap each battery to test its push on the meter.","hint":"Test all three batteries","after":"V is for volts. Volts are the push! The bigger the number, the harder the battery pushes the charges.","afterMood":"present"},{"kind":"teach","phase":"play","scene":"pushLab","task":true,"mood":"thinking","say":"Here’s our loop again, with a 3 V bulb. Snap in each battery and watch the charges.","hint":"Try both batteries","after":"More volts, more push! The charges race round faster and carry more energy, so the bulb shines brighter.","afterMood":"excited"},{"kind":"teach","phase":"play","scene":"pushLab","props":{"nine":true},"task":true,"mood":"curious","say":"This bulb is made for 3 V. What happens if we push with 9 V? Try it!","hint":"Snap in the 9 V","after":"Pop! Too much push burnt out the bulb, and every charge stopped. Each part needs the right volts: not too few, not too many.","afterMood":"surprised"},{"kind":"teach","phase":"play","scene":"volts","props":{"set":"sizes"},"task":true,"mood":"thinking","say":"Big battery, big push? Test the giant D battery and the tiny AAA.","hint":"Test both batteries","after":"Same push, 1.5 V! A big battery has more chemicals inside, so it lasts longer. Only the volts tell you the push.","afterMood":"cool"},{"kind":"do","phase":"do","scene":"machines","mood":"curious","say":"The station’s machines need power! Each one shows the volts it needs. Drag the right battery to each machine.","hint":"Power all three machines","after":"Every machine is running! You matched the volts perfectly."},{"kind":"check","phase":"check","ask":"Fill the gap!","mood":"curious","art":"pump","blank":"Volts tell you how hard a battery ___ the charges.","options":["pushes","fills","paints"],"answer":0,"why":"Volts are the push. The wire is already full of charges, and the battery pushes them round."},{"kind":"check","phase":"check","ask":"Which battery pushes the hardest?","mood":"thinking","pics":["bigD","aaCell","nineCell"],"options":["Giant D, 1.5 V","AA, 1.5 V","Small 9 V"],"answer":2,"why":"Read the volts, not the size. 9 V is the biggest push of the three."},{"kind":"check","phase":"check","ask":"A 3 V bulb meets a 9 V battery. What happens?","mood":"curious","pics":["blown","dim","justRight"],"options":["It burns out","It glows dimmer","It works just right"],"answer":0,"why":"9 V is three times the push this bulb is made for, so it burns out."},{"kind":"order","phase":"check","ask":"Last one! Put them in order, weakest push first.","mood":"excited","items":[{"label":"1.5 V","pic":"aaCell"},{"label":"3 V","pic":"coinCell"},{"label":"9 V","pic":"nineCell"}],"show":[1,2,0],"low":"Weakest push","high":"Strongest push","why":"1.5 V, then 3 V, then 9 V. A bigger number means a harder push."}]$j$::jsonb, 'live'),
  ('stacking-cells', 1, 2, 'lesson', 'Stacking batteries', 'Two cells make 3 V, three make 4.5 V', 'stack', array['battery']::text[], 'Three rings lit! You can build any push you need now. One more ring, and then the big project.',
   $j$[{"kind":"teach","phase":"meet","scene":"stack","props":{"mode":"add"},"task":true,"mood":"curious","say":"One cell gives 1.5 V of push. What if we join cells end to end, + to −? Add cells and watch the meter.","hint":"Add three cells","after":"The pushes add up! 1.5 + 1.5 + 1.5 = 4.5 V. Every cell pushes the charges along, one after another.","afterMood":"excited"},{"kind":"teach","phase":"play","scene":"stack","props":{"mode":"flip","start":"010"},"task":true,"mood":"surprised","say":"Uh oh, only 1.5 V! One cell is in backwards, pushing the wrong way. Tap it to turn it round.","hint":"Turn the backwards cell round","after":"All pushing the same way: 4.5 V! A backwards cell cancels out a good one. That’s why battery boxes show which way each cell goes.","afterMood":"cool"},{"kind":"teach","phase":"play","scene":"nineInside","task":true,"mood":"thinking","say":"Here’s a secret about the 9 V battery. Tap it to look inside!","hint":"Open the 9 V battery","after":"Six little 1.5 V cells, stacked + to −! 6 × 1.5 = 9 V. A 9 V battery is a ready-made stack.","afterMood":"present"},{"kind":"do","phase":"do","scene":"stack","props":{"mode":"build","target":"robot","start":"01","slots":4},"mood":"curious","say":"This robot needs exactly 4.5 V. Build the right stack, then switch it on!","hint":"Power the robot","after":"The robot is dancing! Three cells, all the same way round, make 4.5 V."},{"kind":"check","phase":"check","ask":"Fill the gap!","mood":"curious","art":"stack2","blank":"Two 1.5 V cells, joined + to −, push with ___.","options":["3 V","1.5 V","0 V"],"answer":0,"why":"Joined + to −, their pushes add up: 1.5 + 1.5 = 3 V."},{"kind":"check","phase":"check","ask":"Which stack makes 4.5 V?","mood":"thinking","pics":["stack2","stackFlip","stack3"],"options":["Two cells","Three cells, one backwards","Three cells"],"answer":2,"why":"Three cells all the same way: 1.5 + 1.5 + 1.5 = 4.5 V. A backwards one would cancel a good one out."},{"kind":"check","phase":"check","ask":"The meter says 1.5 V. Tap the backwards cell!","mood":"curious","scene":"stack","props":{"mode":"quiz","start":"100"},"tapScene":true,"options":["The first cell","The middle cell","The last cell"],"answer":0,"why":"Its bump, the + end, points the wrong way, so its push cancels one good cell: −1.5 + 1.5 + 1.5 = 1.5 V."},{"kind":"check","phase":"check","ask":"Last one! How many 1.5 V cells are stacked inside a 9 V battery?","mood":"excited","options":["3","6","9"],"answer":1,"why":"Six cells: 6 × 1.5 V = 9 V."}]$j$::jsonb, 'live'),
  ('battery-safety', 1, 3, 'lesson', 'Flat, dead and dangerous', 'Why batteries run down, and how to stay safe', 'shield', array['battery']::text[], 'All four rings lit! Battery Planet is glowing. Only the big project is left: let’s power the station!',
   $j$[{"kind":"teach","phase":"meet","scene":"drain","task":true,"mood":"thinking","say":"Why do batteries go flat? Let’s fast-forward this torch through 40 hours and watch inside the battery.","hint":"Fast-forward the torch","after":"The chemicals got used up, so the push faded away. But look: all 26 charges are still in the loop! Charges never get used up.","afterMood":"present"},{"kind":"teach","phase":"play","scene":"short","task":true,"mood":"surprised","say":"Now a danger. What if a bare wire joins + straight to −, with no bulb at all? Try it, then break the loop quick!","hint":"Touch + to −, then break the loop","after":"That’s a short circuit! With nothing to slow them, the charges race round, and the wire and battery get hot. It can burn, so never do it.","afterMood":"surprised"},{"kind":"do","phase":"do","scene":"shortFind","mood":"curious","say":"This bulb won’t light. A sneaky wire is making a short circuit. Find it and tap it to take it out!","hint":"Remove the short-circuit wire","after":"Found it! The charges were taking the easy way and skipping the bulb. Now they go through it, and it shines."},{"kind":"check","phase":"check","ask":"Fill the gap!","mood":"curious","art":"flatMeter","blank":"A battery goes flat when its ___ are used up.","options":["chemicals","charges","wires"],"answer":0,"why":"The chemicals make the push. The charges are never used up: they just go round and round."},{"kind":"check","phase":"check","ask":"Which one is a short circuit?","mood":"thinking","pics":["bulbLoop","shorted","openLoop"],"options":["A bulb in the loop","A wire from + to −","A loop with a gap"],"answer":1,"why":"A wire straight from + to − skips the bulb. The charges race round and it gets hot."},{"kind":"check","phase":"check","ask":"A torch’s battery has gone flat. What’s still all there in its loop?","mood":"curious","options":["The charges","The push","The chemicals"],"answer":0,"why":"Every charge is still there. What ran out was the chemicals, and with them the push."},{"kind":"sort","phase":"check","ask":"Last one! Safe, or not safe? Sort each card.","mood":"excited","bins":["Safe","Not safe"],"items":[{"label":"Recycle old batteries","bin":0},{"label":"Put a coin cell in your mouth","bin":1},{"label":"Join + straight to − with a wire","bin":1},{"label":"Take batteries out of toys you don’t use","bin":0},{"label":"Mix old and new batteries","bin":1},{"label":"Keep batteries cool and dry","bin":0}],"why":"Never short a battery, never swallow one (coin cells are very dangerous), and don’t mix old with new. Store them cool and dry, and recycle them."}]$j$::jsonb, 'live'),
  ('power-station', 1, 4, 'project', 'Power the Station', 'Build the right battery for each of Max’s three machines and bring every gauge into the green', 'station', array['battery']::text[], 'You powered the whole station! Battery Planet is complete. You know where the push comes from now. Next stop: Wire World!',
   $j$[{"kind":"teach","phase":"meet","scene":"station","mood":"excited","say":"Final project! The station has three machines, and each one needs its own push. Let’s build the right battery for each."},{"kind":"do","phase":"do","scene":"stack","props":{"mode":"build","target":"lamp","start":"0","slots":4,"live":true},"mood":"curious","say":"The lamp tower needs 3 V. Build the battery and get its gauge into the green!","hint":"Power the lamp tower","after":"The lamp tower is shining! Two cells, + to −, make 3 V."},{"kind":"do","phase":"do","scene":"stack","props":{"mode":"build","target":"dish","start":"0100","slots":4,"live":true},"mood":"thinking","say":"The radio dish needs 4.5 V. Careful: someone packed these cells in a hurry!","hint":"Power the radio dish","after":"The dish is sending! Three cells, all the same way round, make 4.5 V."},{"kind":"do","phase":"do","scene":"stack","props":{"mode":"build","target":"beacon","slots":6,"nine":true,"live":true},"mood":"curious","say":"The beacon needs a big 9 V push. You could stack cells, or use a 9 V battery. Your choice!","hint":"Power the beacon","after":"Beacon ready! Six cells or one 9 V battery: both push with 9 V."},{"kind":"check","phase":"check","ask":"The lamp tower needs 3 V. Which stack powers it?","mood":"thinking","pics":["stack2","stack3","stackFlip"],"options":["Two cells","Three cells","Three cells, one backwards"],"answer":0,"why":"Two cells make 3 V. Three would push too hard, and the backwards one leaves just 1.5 V."},{"kind":"check","phase":"check","ask":"Fill the gap!","mood":"curious","art":"stack3","blank":"Cells joined + to − ___ their pushes.","options":["add up","cancel out","use up"],"answer":0,"why":"End to end, + to −, every cell adds its push. Only a backwards cell cancels one out."},{"kind":"teach","phase":"check","scene":"station","props":{"finale":true},"task":true,"mood":"excited","say":"Every machine has its battery. Time for the big moment: pull the main power lever!","hint":"Pull the lever","after":"The whole station is running! You did it!","afterMood":"celebrating"}]$j$::jsonb, 'live')
on conflict (id) do nothing;

