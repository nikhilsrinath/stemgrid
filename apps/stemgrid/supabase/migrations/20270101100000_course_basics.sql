-- Universe 0, Basics of Electronics (owner's request, 19 Dec 2026): a ground floor before Battery Planet, with six
-- lessons (Electronics in the real world, Voltage, Current, Resistance, Symbols, Circuit diagrams). Only the first is
-- live; the others are on the map as "coming soon". Two rules change to fit it: universe numbers start at 0, and a
-- universe may show up to six lessons (its planet draws one ring per lesson).

alter table public.course_universes drop constraint if exists course_universes_n_check;
alter table public.course_universes add constraint course_universes_n_check check (n between 0 and 99);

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
  -- the planet has a ring per lesson, six at most (drafts don't count)
  if new.kind = 'lesson' and new.status <> 'draft' and (
       select count(*) from public.course_lessons l
       where l.universe = new.universe and l.kind = 'lesson' and l.status <> 'draft' and l.id <> new.id) >= 6 then
    raise exception 'A universe has at most six lessons, one per planet ring: set another to draft first' using errcode = 'check_violation';
  end if;
  return new;
end $$;

-- Basics of Electronics (Universe 0): generated from packages/course/content/00-basics.json by packages/course/scripts/to-sql.ts.
-- Change the content file and generate it again (or, once it is live, edit it on the console): don't edit this by hand.

insert into public.course_universes (n, part, world, hook, theme, guide, myth, published) values
  (0, 'Basics', 'Basics of Electronics', 'What electronics are, and the big ideas every circuit uses', $j${"c":"#5ccf6a","dk":"#1f7a3a","c2":"#2fae7a","ink":"#0f2e17","day":true}$j$::jsonb, $j$[{"icon":"house","title":"Electronics are everywhere","note":"Lights, fans, phones and doorbells all work with electricity. You meet electronics all day long."},{"icon":"battery","title":"Voltage is the push","note":"A battery pushes electricity round. A bigger voltage is a bigger push."},{"icon":"sparkles","title":"Current is the flow","note":"Current is electricity moving round a loop, like water in a pipe."},{"icon":"resistor","title":"Resistance slows the flow","note":"Some parts hold the flow back. That keeps other parts safe."},{"icon":"led","title":"Every part has a symbol","note":"A symbol is a tiny picture of a part, so anyone can draw it fast."},{"icon":"board","title":"Diagrams are circuit maps","note":"A circuit diagram shows how the parts join up, like a map."}]$j$::jsonb, $j${"wrong":"Electronics means only phones and computers.","right":"A torch, a fan and a doorbell use electricity too. Electronics are all around you."}$j$::jsonb, true)
on conflict (n) do update set part = excluded.part, world = excluded.world, hook = excluded.hook, theme = excluded.theme,
  guide = excluded.guide, myth = excluded.myth, published = excluded.published;

insert into public.course_lessons (id, universe, position, kind, title, note, glyph, parts, ring, steps, recap, status) values
  ('electronics-real-world', 0, 0, 'lesson', 'Electronics in the real world', 'What electronics are, and where you find them', 'zap', array[]::text[], 'Ring one is lit! Electronics are all around you.',
   $j$[{"kind":"teach","phase":"meet","say":"Electronics are things that work with electricity.","scene":"gadgetRoom","mood":"happy","beats":[{"say":"Some make light."},{"say":"Some make sound.","mood":"excited"},{"say":"Some make things move."},{"say":"Some show pictures.","mood":"cool"}]},{"kind":"teach","phase":"meet","say":"Electronics are all around us, like at home.","scene":"everywhere","beats":[{"say":"On the street, they keep cars safe."},{"say":"In hospitals, they help doctors."},{"say":"They even fly in space!","mood":"surprised"}]},{"kind":"teach","phase":"meet","say":"Let's open a torch and look inside.","scene":"torchInside","mood":"curious","beats":[{"say":"A battery gives the power."},{"say":"Wires carry it to the light."},{"say":"The light uses it to shine!","mood":"excited"}]},{"kind":"do","phase":"do","say":"Which ones need electricity? Tap all three.","scene":"needsPower","hint":"Tap the ones that use electricity","after":"Yes! The phone, fan and lamp all need electricity."},{"kind":"do","phase":"do","say":"This fan won't spin. It needs power!","scene":"powerUp","hint":"Tap the battery","after":"It spins! No power, no spin."},{"kind":"teach","phase":"next","say":"One more thing. Try two batteries in a row!","scene":"voltTease","task":true,"hint":"Tap the two batteries","mood":"winking","after":"Two batteries push harder, so it spins faster. That push is called voltage, our next lesson!","afterMood":"excited"}]$j$::jsonb, $j$[]$j$::jsonb, 'live'),
  ('voltage', 0, 1, 'lesson', 'Voltage', 'The push that makes electricity go', 'gauge', array[]::text[], 'Another ring is lit!',
   $j$[{"kind":"teach","phase":"meet","say":"This lesson is coming soon."},{"kind":"check","phase":"check","ask":"Ready for it?","options":["Yes!","Soon"],"answer":0,"why":"It lands soon."}]$j$::jsonb, $j$[]$j$::jsonb, 'soon'),
  ('current', 0, 2, 'lesson', 'Current', 'Electricity flowing round a loop', 'wave', array[]::text[], 'Another ring is lit!',
   $j$[{"kind":"teach","phase":"meet","say":"This lesson is coming soon."},{"kind":"check","phase":"check","ask":"Ready for it?","options":["Yes!","Soon"],"answer":0,"why":"It lands soon."}]$j$::jsonb, $j$[]$j$::jsonb, 'soon'),
  ('resistance', 0, 3, 'lesson', 'Resistance', 'What slows the flow down', 'resistor', array[]::text[], 'Another ring is lit!',
   $j$[{"kind":"teach","phase":"meet","say":"This lesson is coming soon."},{"kind":"check","phase":"check","ask":"Ready for it?","options":["Yes!","Soon"],"answer":0,"why":"It lands soon."}]$j$::jsonb, $j$[]$j$::jsonb, 'soon'),
  ('symbols', 0, 4, 'lesson', 'Symbols', 'A tiny picture for every part', 'chip', array[]::text[], 'Another ring is lit!',
   $j$[{"kind":"teach","phase":"meet","say":"This lesson is coming soon."},{"kind":"check","phase":"check","ask":"Ready for it?","options":["Yes!","Soon"],"answer":0,"why":"It lands soon."}]$j$::jsonb, $j$[]$j$::jsonb, 'soon'),
  ('circuit-diagrams', 0, 5, 'lesson', 'Circuit diagrams', 'Draw a circuit like a map', 'loop', array[]::text[], 'Another ring is lit!',
   $j$[{"kind":"teach","phase":"meet","say":"This lesson is coming soon."},{"kind":"check","phase":"check","ask":"Ready for it?","options":["Yes!","Soon"],"answer":0,"why":"It lands soon."}]$j$::jsonb, $j$[]$j$::jsonb, 'soon')
on conflict (id) do nothing;
