-- The lesson recap (owner's request, 15 Dec 2026): after a lesson's last step, before its ring lights, a screen shows
-- what the learner now knows, two to four points of one plain sentence each, each with a little picture. Points are
-- { say, pic } (packages/course/src/schema.ts RecapPoint), checked by packages/course/src/check.ts.
--
-- course_lesson() only sends the recap when asked (p_recap): the learner app before this change rejects any field it
-- doesn't know, so it keeps calling course_lesson(p_id) and gets exactly what it got before.

alter table public.course_lessons
  add column recap jsonb not null default '[]'::jsonb
  check (jsonb_typeof(recap) = 'array' and jsonb_array_length(recap) <= 4);

drop function public.course_lesson(text);
create function public.course_lesson(p_id text, p_recap boolean default false)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id', l.id, 'universe', l.universe, 'kind', l.kind, 'title', l.title, 'note', l.note,
                            'glyph', l.glyph, 'parts', to_jsonb(l.parts), 'ring', l.ring, 'steps', l.steps)
         || case when p_recap and jsonb_array_length(l.recap) > 0 then jsonb_build_object('recap', l.recap) else '{}'::jsonb end
  from public.course_lessons l join public.course_universes u on u.n = l.universe
  where l.id = p_id and l.status = 'live' and u.published
$$;
revoke execute on function public.course_lesson(text, boolean) from public;
grant execute on function public.course_lesson(text, boolean) to anon, authenticated, service_role;

-- every live lesson's recap, only where none has been written yet

update public.course_lessons set recap = $j$[{"say":"A battery has two chemicals inside, a + end and a − end.","pic":"aaCell"},{"say":"The battery pushes charges round, like a pump.","pic":"pump"},{"say":"When the loop closes, all the charges move at once.","pic":"all"},{"say":"Charges never get used up, they come back round.","pic":"back"}]$j$::jsonb, updated_by = 'migration' where id = 'battery-inside' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"Volts are the push, and a bigger number pushes harder.","pic":"nineCell"},{"say":"Too many volts can break a bulb.","pic":"blown"},{"say":"A big battery doesn’t push harder, it just lasts longer.","pic":"bigD"}]$j$::jsonb, updated_by = 'migration' where id = 'volts-push' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"Cells joined + to − add up their push.","pic":"stack2"},{"say":"Three 1.5 V cells make 4.5 V.","pic":"stack3"},{"say":"A backwards cell cancels out a good one.","pic":"stackFlip"},{"say":"A 9 V battery has six small cells inside.","pic":"nineCell"}]$j$::jsonb, updated_by = 'migration' where id = 'stacking-cells' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"A battery goes flat when its chemicals run out.","pic":"flatMeter"},{"say":"The charges are never used up.","pic":"back"},{"say":"A wire from + straight to − is a short circuit, and it gets hot.","pic":"shorted"},{"say":"Never put a battery in your mouth.","pic":"coinCell"}]$j$::jsonb, updated_by = 'migration' where id = 'battery-safety' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"Two cells make 3 V for the lamp tower.","pic":"stack2"},{"say":"Three cells make 4.5 V for the radio dish.","pic":"stack3"},{"say":"Six cells or one 9 V battery make 9 V.","pic":"nineCell"}]$j$::jsonb, updated_by = 'migration' where id = 'power-station' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"A wire has copper inside and plastic outside.","pic":"wireCore"},{"say":"Metals let charges flow, so they are conductors.","pic":"coin"},{"say":"Plastic, rubber and wood stop charges, so they are insulators.","pic":"eraser"}]$j$::jsonb, updated_by = 'migration' where id = 'conductors' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"One wire is not enough to light a bulb.","pic":"oneWire"},{"say":"Charges need a full loop, out of + and back into −.","pic":"bulbLoop"},{"say":"One gap anywhere stops every charge.","pic":"openLoop"}]$j$::jsonb, updated_by = 'migration' where id = 'close-the-loop' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"Charges take the easy way, so a bare wire across a bulb makes it go dark.","pic":"shortBulb"},{"say":"A wire from + straight to − is a short circuit, and it gets very hot.","pic":"shorted"},{"say":"With no short cuts, the charges go through the bulb.","pic":"bulbLoop"}]$j$::jsonb, updated_by = 'migration' where id = 'short-cut' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"Red wire goes on +, and black wire goes on −.","pic":"redPlus"},{"say":"Take the plastic off the end so copper can touch copper.","pic":"wireCore"}]$j$::jsonb, updated_by = 'migration' where id = 'real-wires' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"The beacon needs a full loop, from + and back to −.","pic":"bulbLoop"},{"say":"A gap anywhere means nothing moves.","pic":"openLoop"},{"say":"A short cut keeps the beacon dark.","pic":"shorted"}]$j$::jsonb, updated_by = 'migration' where id = 'bridge-canyon' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"An LED is a tiny light that stays cool and lasts for years.","pic":"ledPic"},{"say":"A diode is a one-way door for charges.","pic":"symDiode"},{"say":"The long leg is + and the short leg is −.","pic":"ledOn"},{"say":"The LED symbol is a triangle, a bar and two light arrows.","pic":"symLed"}]$j$::jsonb, updated_by = 'migration' where id = 'meet-the-led' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"An LED shines when its long leg is on +.","pic":"ledOn"},{"say":"Backwards, it stays dark, but it isn’t broken.","pic":"ledBack"},{"say":"On a drawing, the arrow points the way the charges go.","pic":"mapOn"},{"say":"The flat edge on the rim shows the − side.","pic":"ledPic"}]$j$::jsonb, updated_by = 'migration' where id = 'long-leg-plus' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"The chip inside an LED makes its colour.","pic":"ledPic"},{"say":"A coin cell can light every colour.","pic":"safeCoin"},{"say":"One AA is too weak to light any LED.","pic":"aaCell"}]$j$::jsonb, updated_by = 'migration' where id = 'led-colours' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"An LED alone on 9 V pops and breaks for good.","pic":"popNine"},{"say":"A resistor slows the flow, so the LED is safe on 9 V.","pic":"safeRes"},{"say":"A coin cell is safe without a resistor.","pic":"safeCoin"}]$j$::jsonb, updated_by = 'migration' where id = 'led-pop' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"A coin cell and an LED make a glow badge.","pic":"safeCoin"},{"say":"If it stays dark, turn the coin cell over.","pic":"ledBack"},{"say":"On 9 V, an LED always needs a resistor.","pic":"popNine"}]$j$::jsonb, updated_by = 'migration' where id = 'glow-badge' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"A resistor slows down the flow of charges.","pic":"resPic"},{"say":"Its symbol is a zigzag or a box.","pic":"symRes"},{"say":"It works either way round, with no + or −.","pic":"safeRes"},{"say":"We measure resistors in ohms, written Ω.","pic":"band220"}]$j$::jsonb, updated_by = 'migration' where id = 'meet-the-resistor' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"Fewer ohms make an LED brighter.","pic":"glowBright"},{"say":"More ohms make an LED dimmer.","pic":"glowFaint"},{"say":"k means a thousand, so 1 kΩ is 1,000 ohms.","pic":"band1k"}]$j$::jsonb, updated_by = 'migration' where id = 'more-ohms-dimmer' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"Too few ohms, and the LED pops.","pic":"popTiny"},{"say":"Too many ohms, and it’s too dim.","pic":"dimHuge"},{"say":"About 470 ohms keeps a red LED bright and safe.","pic":"glowBright"},{"say":"The resistor works on either side of the LED.","pic":"safeRes"}]$j$::jsonb, updated_by = 'migration' where id = 'bright-but-safe' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"The first two stripes are numbers, and the third says how many zeros.","pic":"band220"},{"say":"Brown, black, red is 1 kΩ.","pic":"band1k"},{"say":"Start reading at the end away from the gold stripe.","pic":"band470"}]$j$::jsonb, updated_by = 'migration' where id = 'read-the-stripes' and recap = '[]'::jsonb;
update public.course_lessons set recap = $j$[{"say":"Yellow, violet, brown is 470 Ω, bright and safe.","pic":"band470"},{"say":"More ohms give a softer glow.","pic":"glowFaint"},{"say":"Too few ohms make the LED pop.","pic":"popTiny"}]$j$::jsonb, updated_by = 'migration' where id = 'lighthouse' and recap = '[]'::jsonb;
