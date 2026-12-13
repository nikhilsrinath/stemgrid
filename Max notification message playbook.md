# Max notification message playbook

Dec 11, 2026 · @Stemgrid

## How to use this playbook

Each message below is ready to paste into the `notif_templates` table. Pick the row by **user type** and **time slot**. Every message speaks as Max, names one tiny task, and opens straight into that task through its deep link.

**Max's voice**

- A friendly robot buddy who builds alongside you. He says "we" and "let's", and asks for help.
- He uses his own phrases: "Hop on, let's build!", "Psst…", "Beep boop".
- His moods follow his battery: charged, idle, low battery (sleepy), power restored. He never cries, sulks or blames.
- Use at most one emoji per message, and only ⚡ 🔋 🔥 🎁 🤖.

**Length rules**

- Title: 40 characters or fewer. Body: 90 characters or fewer, so nothing is cut off on a lock screen.
- Put the task and the time first: "2 minutes", "1 wire", "one quick lesson".

**Tokens** (filled at send time from the learner's own state)

| Token | Example |
| --- | --- |
| `{name}` | Aarav |
| `{streak}` | 12 |
| `{lesson}` | Flat, dead and dangerous |
| `{universe}` | Battery Planet |
| `{xp_left}` | 40 |
| `{character}` | Nichols |
| `{sparks}` | 25 |
| `{teacher}` | Ms. Priya |

Times are in the learner's own timezone. For under-18s, the parent or teacher picks the exact time at onboarding; the slots below are the defaults.

## The daily clock

Timing makes the biggest difference: a message that arrives when someone is free gets acted on, and the same message during class gets swiped away. Each group has its own window.

&#91;embedded content: default send times by user type · weekdays\]

At weekends, students' reminders move to 10:30 AM (Classes 4–8) and 11 AM (Classes 9–12). Adults' times shift to match when they actually build.

## Young students (Classes 4–8)

At this age, Max is a playful buddy who needs their help. They get one push a day: after school at 5 PM on weekdays and 10:30 AM at weekends. A streak save goes out only if a parent allowed it, and never after 7 PM.

| When | Situation | Title | Body | Opens | Why it works |
| --- | --- | --- | --- | --- | --- |
| Weekdays, 5:00 PM | No lesson yet today | Beep boop, {name}! 🤖 | My LED won't light up. Can you fix it in 2 minutes? | Today's micro-circuit, LED unwired | Helping a friend is a better reason to open the app than a chore, and "2 minutes" makes saying yes easy |
| Weekdays, 5:00 PM | Lesson left half done | Psst… we're halfway there! | "{lesson}" is half done. One more step and we win ⚡ | That lesson, at the exact step | Children want to finish something already started. "We" makes it a team job |
| Weekdays, 5:00 PM | Daily quest available | Today's quest is ready 🎁 | Light up 3 bulbs on {universe}. A surprise box is waiting! | Daily quest | A surprise reward builds curiosity, and the place name makes it feel like an adventure |
| Sat and Sun, 10:30 AM | Weekend | Weekend build time, {name}! | Let's make a buzzer that really beeps. Hop on, let's build! | Weekend project | A fun gadget they can show their family suits the extra free time at weekends |
| By 6:30 PM | Streak of 3+ days, not built, parent allowed saves | 🔥 Day {streak} is still glowing | One quick lesson keeps our streak alive. I'll wait for you! | Shortest lesson | Keeping the streak is something you do together. "I'll wait" takes the pressure off, with no guilt |
| Right after levelling up (push only if the app is closed) | Level up | Level up! Surprise box unlocked 🎁 | You earned {sparks} Sparks. Tap to open your box! | Surprise box | An instant reward links the good feeling to the build they just finished |

Don't send to this group: anything about kit prices, other children's names, or "you missed".

## Teens (Classes 9–12)

Teens tune out anything that sounds childish or nagging. With them, Max is short and a little cool, and he ties every build to something real: gadgets they use, school projects, a score they can show off. They get one push a day: 6:30 PM on weekdays (after school and tuition) and 11 AM at weekends. Pushes pause during exam dates the institution or a parent sets.

| When | Situation | Title | Body | Opens | Why it works |
| --- | --- | --- | --- | --- | --- |
| Weekdays, 6:30 PM | No lesson yet today | 2-minute circuit, then back to study | Quick break: wire a motor, grab 20 XP ⚡ | Today's micro-circuit | It's pitched as a study break, not more homework, with a clear time and reward |
| Weekdays, 6:30 PM | Curiosity day | How does your phone charger work? | See it in 3 minutes. Then wire one yourself. | Concept lesson | Curiosity about a gadget they use every day makes electronics feel useful |
| Weekdays, 6:30 PM | Science project season (Aug–Nov) | Science fair idea, ready to build | Auto night lamp with a light sensor. All steps inside. | Project build | It solves a real problem they have: what to make for school projects |
| Sat and Sun, 11:00 AM | Weekend | Build something worth showing off | Make a reaction-time game, then share your score card. | Game build + share card | Teens care about status and sharing, and the score card spreads the app |
| By 7:00 PM | Streak of 3+ days, not built, saves on | {streak} days. Keep it going? | One lesson. 3 minutes. Done. | Shortest lesson | Short and calm: teens push back against pressure, so the ask stays small |
| Fri, 5:00 PM | In an institution league | Your class is #{rank} this week | {xp\_left} XP moves you up. League ends Sunday. | Class leaderboard | The competition is between teams, so no single student is singled out |

Add `{rank}` to the token list when leagues ship.

## College students and hobbyists (18+)

Adults get a reminder at the time they usually build: 30 minutes before their usual build time over the last 7 days. If there isn't enough history yet, the default is 6 PM for college students and 8 PM for hobbyists. They can get up to 2 pushes a day, and nothing goes out between 10 PM and 7 AM. With adults, Max can point out what they stand to lose and use career framing.

**College students**

| When | Situation | Title | Body | Opens | Why it works |
| --- | --- | --- | --- | --- | --- |
| Their usual time − 30 min | No build today | Your build slot, {name} | Today: make an IR sensor detect motion. 5 minutes. | Today's build | It arrives when they're already free, and it names an exact outcome |
| Their usual time − 30 min | Project focus | Final-year project idea ⚡ | Smart plant waterer with a soil sensor. Full build, step by step. | Project build | It solves the pressing problem of a project to submit |
| Sat, 10:00 AM | Weekend | A build for your resume | Arduino weather station. Finish it, add it to your portfolio. | Project + share card | Career identity: "this helps me get hired" |
| 9:00 PM | Streak of 3+ days, not built | 🔥 {streak}-day streak ends at midnight | One lesson saves it. 3 minutes. | Shortest lesson | A clear deadline and the risk of losing the streak work on adults, and the fix is tiny |

**Hobbyists**

| When | Situation | Title | Body | Opens | Why it works |
| --- | --- | --- | --- | --- | --- |
| Their usual time − 30 min | No build today | New build idea, {name} | A plant that pings you when it's thirsty. Wire it now. | Gadget build | A practical gadget for the home is what drives hobbyists |
| Sat, 10:00 AM | Finished a sim build this week | Ready to build it for real? | You built it in the simulator. The kit has every part. | Kit page | The bridge to real hardware turns a free user into a buyer. Adults only |
| Sun, 11:00 AM | Weekly challenge | This week's challenge: a laser tripwire | Beat it before Sunday night for 50 XP ⚡ | Challenge | A time-boxed challenge with a clear prize gives a reason to come back each week |
| 9:00 PM | Streak of 3+ days, not built | 🔥 {streak}-day streak ends at midnight | One lesson saves it. 3 minutes. | Shortest lesson | The same reason as for college students |

## Teachers and parents

Teachers and parents rarely open the app, but they decide whether children keep using it. Reach them by email or WhatsApp once a week, with proof of progress and one easy action.

| Who | When | Channel | Subject / first line | Message | Why it works |
| --- | --- | --- | --- | --- | --- |
| Teacher | Mon, 8:00 AM | Email + WhatsApp | This week's class challenge is ready | "{lesson}": 10 minutes, auto-checked. Assign it to your class in one tap. | It saves planning time at the start of the week |
| Teacher | Fri, 3:30 PM | Email | Your class built {n} circuits this week | Top builder: {name}. 3 students haven't started yet, so see who needs a nudge. | Visible results keep teachers using it, and they hand you the re-engagement |
| Teacher | Thu, 3:30 PM (league weeks) | WhatsApp | Class league closes Sunday | Your class is #{rank}. Share the leaderboard in class tomorrow? | A teacher shouting out the class is the strongest social push you can get, and it stays inside the institution |
| Parent | Sun, 6:00 PM | WhatsApp or email | {name} built 5 circuits this week ⚡ | They learned series vs parallel. Ask them to show you the buzzer they made! | It gives the parent something to talk about, and a child showing off what they built builds the habit |
| Parent | 1st of the month, 6:00 PM | Email | {name}'s month in electronics | 18 days active, Level 4, new character {character} unlocked. Full report inside. | Parents pay for the app, and a monthly proof of progress supports renewing and buying kits |
| Parent | Day 2 after sign-up, 7:00 PM | WhatsApp | Help {name} build a habit | Choose a reminder time that fits their day, so we never ping during school. | Asking them to pick a time gets the parent involved and handles the DPDP consent step in a friendly way |

Add `{n}` (count) to the token list.

## Streak saves, comebacks and special moments

**Comeback sequence (all ages).** The tone gets warmer, never sadder, and the sequence stops at day 14. Each message goes out at the learner's normal reminder time.

| Day inactive | Title | Body | Opens | Why it works |
| --- | --- | --- | --- | --- |
| 1 (streak just lost) | Streaks restart. Builders don't. | Start a fresh one today with a 60-second build. | 60-second build | It treats the loss as a restart and makes the first step tiny |
| 3 | Max saved your bench 🔋 | "{lesson}" is right where you left it. | That lesson | Their progress is still there, which makes it easy to resume |
| 7 | Something new landed on {universe} | A new mission just dropped. Want a look? | New mission | Something new is a fresh reason to come back, beyond the old habit |
| 14 | Max is going quiet for now | I'll stop reminders. Your progress is saved whenever you're ready. | Home | An honest, respectful stop protects trust and keeps them from turning notifications off for good |

**Special moments.** These go out right after the event (in-app first; a push only if the app is closed), and they don't count toward the daily cap.

| Moment | Title | Body | Why it works |
| --- | --- | --- | --- |
| New character unlocked | Meet {character}! | {character} just joined your crew. Say hi? | Each level brings a new character, which makes collecting them a goal |
| Max collection complete | Max collection complete! 🎁 | {character}'s power is unlocked for 3 uses. Use it wisely! | A rare, limited reward feels special and gets used straight away |
| New universe opened | Welcome to {universe} | First mission: "{lesson}". Hop on, let's build! | Opening a new world gives a sense of progress and a clear next step |
| Diwali week | Let's light up some diyas ⚡ | Wire a string of LED diyas for Diwali. | A festival build feels timely, relevant and easy to share |
| National Science Day (28 Feb) | Happy Science Day, {name}! | Today's special build: a mini electric motor. | Something on the calendar gives a reason to come back |
| Children's Day (14 Nov) | A gift from Max 🎁 | A festive part is waiting on your bench. | A free gift creates goodwill with no conditions |
| Day after exams end | Exams done? Let's build something fun | No tests, just a reaction-time game. | Good timing: their free time is back |

Under-18s get saves and special moments only within their quiet-hour rules. Festival messages are the same for every learner; they are never targeted.

## Why these messages work, and how to measure it

Every message above uses at least two of these six levers. The impact is not guaranteed: test each message and keep the ones that lead to builds.

| Lever | What it looks like | Used for |
| --- | --- | --- |
| Tiny, exact task | "2 minutes", "one wire", "60-second build" | Everyone |
| Curiosity gap | "How does your phone charger work?" | Teens, young students |
| Already-started progress | "Half done", "right where you left it" | Everyone |
| Asking for help | "My LED won't light up. Can you fix it?" | Young students |
| Real-world payoff | Science fair, final-year project, resume, home gadget | Teens, college students, hobbyists |
| Loss with a deadline | "Streak ends at midnight" | Adults only (and gently, opt-in, for kids) |

**How to measure impact**

- **Main number:** the share of pushes followed by a finished build within 2 hours. Track it per message, so weak copy shows up quickly.
- **Guardrail:** the opt-out rate. A message that gets taps but makes people switch off notifications is a loss.
- **First test:** for young students, compare "Max needs help" with a plain message ("Today's lesson is ready") over 2 weeks, with at least 1,000 learners in each group.
- **Review the message library every month.** Retire anything below the average reward rate and write two new messages to replace it.

## Email for logged-in users

Phase 1 email goes only to people who have signed up. Guests have no email address on file, so the moment someone signs up to save their progress is when emails start. Push stays the daily nudge; email carries progress reports, milestones and comebacks.

**Who receives what**

| Account type | Email goes to | Gets |
| --- | --- | --- |
| Adult learner (18+) | The learner | Every learner email below |
| Student under 18 | The parent's email, entered at the consent step | Consent, weekly report, milestones, comebacks, all written to the parent. Nothing goes to the child's own inbox except security emails |

**Rules**

- At most 1 email a day per person, and about 3 a week after the first month.
- If the learner built today or opened a push today, skip that day's reminder email.
- Every non-security email has a one-click unsubscribe and a link to a preferences page with a switch for each type.
- Send from `max@mail.stemgrid.in`. Security emails come from `no-reply@stemgrid.in` on a separate stream.
- Stop sending to anyone who hasn't clicked in 60 days, after the farewell email.

**Schedule at a glance**

| # | Email | Trigger | Send time | To |
| --- | --- | --- | --- | --- |
| E1 | Welcome | Signs up | Right away | Adult / parent |
| E2 | Parent consent | Under-18 signs up | Right away | Parent |
| E3 | Your first build | Day 1, no second build yet | 23.5 h after sign-up | Adult / parent |
| E4 | Level-up tip | Day 3 | 6:00 PM | Adult |
| E5 | Week-one recap | Day 7 | 10:00 AM | Adult / parent |
| E6 | Streak reminder | Streak ≥ 3, push off, not built | 23.5 h after last build (adults only) | Adult |
| E7 | Weekly progress report | Every Sunday | 6:00 PM | Adult / parent |
| E8 | Milestone | Level up or new character | Next morning, 10:00 AM (groups that day's wins) | Adult / parent |
| E9 | Comeback 1 | 3 days inactive | Their usual build time | Adult / parent |
| E10 | Comeback 2 | 7 days inactive | Saturday, 10:00 AM | Adult / parent |
| E11 | Comeback 3 | 14 days inactive | Evening, 7:00 PM | Adult / parent |
| E12 | Farewell | 30 days inactive | Evening, 7:00 PM | Adult / parent |

## First week emails

The first week decides whether someone becomes a regular, so these emails come closer together. Each one asks for one thing.

### E1 · Welcome

| Field | Adult version | Parent version |
| --- | --- | --- |
| Subject | Hi, I'm Max! Your bench is saved ⚡ | {name} just joined StemGrid ⚡ |
| Preview text | Your first circuit is waiting. It takes 2 minutes. | Here's what they'll build, and how you can follow along. |
| Body | Hey {name}, I'm Max, your building buddy. Your progress is now saved, so you can pick up on any device. Next up: light your first LED on Battery Planet. No kit, no setup. | Hi! {name} has started learning electronics with StemGrid: tiny lessons, then real circuits in a 3D simulator, no parts needed. Each Sunday we'll send you a short report of what they built. |
| Button | Light my first LED → | See what they're building → |
| Skip if | Never skip | Send only after consent (E2) is approved |

### E2 · Parent consent (security stream)

| Field | Copy |
| --- | --- |
| Subject | Approve {name}'s StemGrid account |
| Preview text | One tap to let them save progress. Takes 30 seconds. |
| Body | {name} wants to save their progress on StemGrid, a fun way to learn electronics. Because they're under 18, we need your OK first. We never show ads to children or share their data. You choose when we send reminders, and you can pause them anytime. |
| Button | Approve and choose reminder time → |
| Follow-up | If not approved in 48 h, send once more: "Still waiting: {name}'s progress isn't saved yet." Then stop. |

### E3 · Your first build (day 1)

| Field | Copy |
| --- | --- |
| Subject | Psst… your next circuit is half built |
| Preview text | I left the wires on the bench for you. |
| Body | You lit your first LED yesterday. Nice! Today let's make it blink. I've already placed the parts. You just connect two wires. \[Image: Max next to a half-built circuit\] |
| Button | Finish the blinker → |
| Skip if | They've already done a second build |

### E4 · Level-up tip (day 3, adults)

| Field | Copy |
| --- | --- |
| Subject | The fastest way to level up |
| Preview text | 3 minutes a day beats 1 hour a week. |
| Body | A quick tip from Max: one tiny build a day keeps your streak alive and fills your XP bar fastest. You're {xp\_left} XP from Level 2, about 2 builds. \[Progress bar\] |
| Button | Get my XP → |
| Skip if | Built today |

### E5 · Week-one recap (day 7)

| Field | Adult version | Parent version |
| --- | --- | --- |
| Subject | Your first week: {n} circuits built 🔋 | {name}'s first week on StemGrid |
| Preview text | Plus the character you're about to unlock. | What they learned, and one question to ask them. |
| Body | Week one done! You built {n} circuits and earned {sparks} Sparks. \[Activity grid\] Next character unlock: {character}, {xp\_left} XP away. | This week {name} built {n} circuits and learned how a switch controls a light. Ask them: "Can you show me how you made the LED blink?" |
| Button | Keep building → | See their builds → |
| Skip if | Zero builds all week (send E9 instead) | Same |

## Ongoing emails

After the first week, email drops to one weekly report plus the occasional reminder or milestone.

### E6 · Streak reminder (adults with push turned off)

| Field | Copy |
| --- | --- |
| Subject | Your {streak}-day streak ends tonight 🔥 |
| Preview text | One 3-minute build saves it. |
| Body | Beep boop! Your {streak}-day streak runs out at midnight. One quick build keeps it going: today's circuit is a light-sensing night lamp. \[Max, low-battery mood\] |
| Button | Save my streak → |
| Send time | 23.5 hours after their last build |
| Skip if | Push is on, already built today, or they've had another email today |

### E7 · Weekly progress report (every Sunday, 6 PM)

This is the most important email. It's sent to everyone who built at least once that week.

| Field | Adult version | Parent version |
| --- | --- | --- |
| Subject | Your week: {n} circuits, Level {level} ⚡ | {name}'s week: {n} circuits built ⚡ |
| Preview text | Your best build, your streak, and what's next. | What they learned, plus one thing to ask them. |
| Body blocks | 1. Week stats: circuits, XP, streak, Sparks. 2. Activity grid for the week. 3. Best build of the week (image). 4. Progress bar to the next level or character. 5. Next week's challenge. | 1. Week stats. 2. Concepts learned in plain words ("how a switch works"). 3. Their best build (image). 4. One question to ask at dinner. 5. Days active this month. |
| Button | Start next week's challenge → | See {name}'s builds → |
| Skip if | Zero builds this week (they get the comeback series instead) | Same |

### E8 · Milestone (next morning, 10 AM)

If someone hits several milestones in a day, they're grouped into one email the next morning.

| Milestone | Subject | Body | Button |
| --- | --- | --- | --- |
| Level up | Level {level} unlocked! 🎁 | You levelled up and earned a surprise box. Open it to see what's inside. | Open my box → |
| New character | Meet {character}, your new crew member | {character} just joined your crew. \[Character image\] They'll start sending you messages from today. | Say hi → |
| Max collection complete | Max collection complete! | You filled the whole Max collection. {character}'s power is unlocked for 3 uses. | Use the power → |
| New universe | Welcome to {universe} | You unlocked a new world. First mission: "{lesson}". | Start the mission → |
| 30-day streak | 30 days in a row. Seriously impressive. | One month of building every day. Here's a share card to show it off. | Share my card → |

The parent versions use the same milestones, written as "{name} just…", with a share-card button so the parent can show family.

## Comeback and farewell emails

These start once someone stops building. Each email gives a different reason to return, gets warmer rather than sadder, and the series ends with a clear goodbye at day 30. Any build stops the series straight away.

| # | Day | Subject | Preview text | Body | Button |
| --- | --- | --- | --- | --- | --- |
| E9 | 3 | Max saved your bench 🔋 | Everything's right where you left it. | Your "{lesson}" build is still on the bench, parts and all. Finish it in 2 minutes. | Finish my build → |
| E10 | 7 | Something new landed on {universe} | A new mission, made for beginners like you. | While you were away, a new mission dropped: build a tiny alarm that beeps when a door opens. | See the mission → |
| E11 | 14 | Your progress so far (it's more than you think) | {n} circuits, {sparks} Sparks, Level {level}. | Here's everything you've built so far. \[Activity grid + best build\] You're {xp\_left} XP from unlocking {character}. | Pick up where I left off → |
| E12 | 30 | My last reminder, for now | I'll go quiet. Your progress stays saved. | This is my last email for a while. Your builds, Sparks and Level {level} are saved, ready whenever you are. Hop on anytime, and I'll be at the bench. — Max | Come back to my bench → |

**Parent versions:** the same days and order, written to the parent ("{name}'s bench is saved"). E11 adds one line: "Short on time? Even 3 minutes on a weekend keeps the habit going."

**After E12:** no more lifecycle emails, only security emails. One exception: a big launch (a new app or a new universe), at most once every 3 months, and only if they haven't unsubscribed.

## Email tech and deliverability checklist

The email setup reuses the push system's events and the same Supabase scheduler. Templates live in the repo, and emails go out through one sending service.

- [ ] Pick a sending service (Resend or Amazon SES) and build templates with React Email in the orange brand theme, phone-first, under 100 KB
- [ ] Set up the `mail.stemgrid.in` subdomain with SPF, DKIM and DMARC (start with `p=none`, then tighten)
- [ ] Separate streams: security (`no-reply@stemgrid.in`: consent, password, login) and lifecycle (`max@mail.stemgrid.in`)
- [ ] Add the `List-Unsubscribe` one-click header and a visible unsubscribe link to every lifecycle email; process unsubscribes within 2 days
- [ ] Build a preferences page with switches for reminders, weekly report, milestones and news
- [ ] Footer line: "You're getting this because you're subscribed to StemGrid build reminders."
- [ ] Add an `email_log` table (user, email id, sent, clicked, built within 24 h) next to `notif_log`
- [ ] Daily rule: one channel per person. If a push was opened or a build done today, skip reminder emails
- [ ] Register with Google Postmaster Tools; keep spam complaints under 0.1% (Gmail's hard limit is 0.3%)
- [ ] Measure clicks and builds within 24 h, not opens, because Apple Mail makes open rates unreliable
- [ ] Week one after launch: send to 10% of sign-ups first, check complaints and clicks, then send to everyone
