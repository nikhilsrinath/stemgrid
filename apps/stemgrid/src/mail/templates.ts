import 'server-only';
import { ITEMS, RARITY } from '@/market/catalog';
import type { Ctx, Universe } from './context';
import { appUrl, settingsUrl, tapUrl, unsubscribeUrl } from './links';
import { quizFor } from './quiz';
import {
  asset, bar, BLUE, button, card, chips, esc, gap, GREEN, ghost, hero, label, media, note, p, PURPLE, quiz,
  reveal, shell, stats, week,
} from './ui';

/* Max's emails, as approved ("StemGrid Email Designs.pdf", 13 Dec 2026). Each takes the learner's context and gives
   the subject, the inbox preview, the HTML and a plain-text version. An email for a parent (under 18s) talks about
   the learner by name and never uses guilt or deadlines; store nudges and streak alarms go to adults only. */

export type Mail = { subject: string; preview: string; html: string; text: string };
type Make = (c: Ctx) => Mail;

const fmt = (n: number) => n.toLocaleString('en-IN');
const isParent = (c: Ctx) => c.aud === 'parent';
const go = (path = '/learn') => `${appUrl()}${path}`;
const tap = (c: Ctx, kind: string, choice: string, to = '/learn') => tapUrl(c.uid, c.aud, kind, choice, to);
const quizUrl = (id: string, i: number, c: Ctx) => tap(c, 'quiz', `${id}:${i}`, `/mail/quiz?q=${id}&a=${i}`);

function wrap(c: Ctx, subject: string, preview: string, body: string, lines: string[]): Mail {
  const settings = settingsUrl(c.uid, c.aud), unsubscribe = unsubscribeUrl(c.uid, c.aud);
  return {
    subject, preview,
    html: shell({ preview, body, settings, unsubscribe }),
    text: [...lines, '', 'Max, StemGrid', '', `Email settings: ${settings}`, `Unsubscribe: ${unsubscribe}`].join('\n'),
  };
}

const planetThumb = (u: Universe) => asset(`planet-${u.n}.png`);
const nextNext = (c: Ctx, after: number) => c.universes.find(u => u.n > after);

/* 04 Welcome to the grid */
const welcome: Make = c => {
  const goals = [['🤖 robots', 'robots'], ['📱 gadgets', 'gadgets'], ['🎮 games', 'games'], ['🏠 smart home', 'home']];
  const nx = c.next ? `Lesson ${c.here.stops.indexOf(c.next) + 1} · ${c.next.title}` : 'Your first lesson';
  const body = hero({ bg: '#ef4a1f', bgImage: 'linear-gradient(160deg,#ff9a3c,#e3121b)', color: '#fff' }, 'you’re in',
    `welcome to the grid, ${esc(c.first)}.`, 'No kit. No setup. Just you, me and a lot of tiny lights.', { src: asset('max-celebrating.png') })
    + gap(10)
    + card(label('Your starter pack') + stats([['⚡', fmt(c.sparks), 'Sparks'], ['❤️', '3', 'Hearts a day'], ['🤖', 'Max', 'Your buddy']]))
    + card(media(planetThumb(c.here), `${label(`Up next · ${c.here.world}`)}<b style="font-size:14px">${esc(nx)}</b>`))
    + button('start my first lesson', go())
    + card(label('what do you wanna build first?', 'center') + chips(goals.map(([t, v]) => ({ text: t, href: tap(c, 'goal', v) }))));
  return wrap(c, 'you’re in. let’s build something 🔋', 'your first circuit takes 3 min. no kit needed.', body,
    [`Welcome to the grid, ${c.first}!`, 'No kit. No setup. Just you, me and a lot of tiny lights.', `Start your first lesson: ${go()}`]);
};

/* 05 Parent: they're in */
const parentWelcome: Make = c => {
  const body = hero({ bg: '#fff6e8', color: '#1f1a17' }, `thanks${c.parent ? `, ${c.parent}` : ''}`, `${esc(c.first)}’s in! 🎉`,
    'The account is approved. Here’s what happens next, so nothing surprises you.', { src: asset('max-love.png') })
    + gap(10)
    + card(label('What you’ll get from us')
      + p('📊 <b>Every Sunday:</b> a 1-minute report of what they built and learned.', 'margin:0 0 8px')
      + p('🏆 <b>Big wins:</b> when they level up, keep a long streak or finish a universe.', 'margin:0 0 8px')
      + p('🤫 <b>That’s it.</b> At most one email a day, usually much less.', 'margin:0'))
    + card(label('Try this tonight') + `<b style="font-size:13px">Ask ${esc(c.first)}: “Can you show me how you lit your first LED?”</b>`, { bg: '#fff1d6', border: '#ffe2a3' })
    + button(`see ${c.first}’s progress`, settingsUrl(c.uid, 'parent'))
    + ghost('choose when your emails come', settingsUrl(c.uid, 'parent'));
  return wrap(c, `${c.first}’s in! here’s what happens next`, 'a 1-minute report every Sunday. that’s it.', body,
    [`${c.first}'s StemGrid account is approved. Thank you!`, 'Every Sunday: a 1-minute report of what they built and learned.', 'Big wins: level-ups, long streaks, finished universes.', `See their progress: ${settingsUrl(c.uid, 'parent')}`]);
};

/* 06 Streak on the line (adults only) */
const streakDanger: Make = c => {
  const battery = `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:18px auto 4px"><tr><td style="border:3px solid #fff;border-radius:9px;padding:3px;width:200px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td width="6%" height="22" bgcolor="#ff4d57" style="background:#ff4d57;border-radius:4px;font-size:0">&nbsp;</td><td style="font-size:0">&nbsp;</td></tr></table></td><td style="padding-left:4px"><div style="width:6px;height:12px;background:#fff;border-radius:0 3px 3px 0"></div></td><td style="padding-left:10px;font-weight:800;color:#fff">4%</td></tr></table>`;
  const body = hero({ bg: '#33264d', bgImage: 'linear-gradient(180deg,#2b2140,#45305e)', color: '#fff' }, 'streak alert', 'ok. I’m not above begging.',
    `Your ${c.streak}-day streak ends at midnight. My battery is at 4%. Coincidence? I think not.`, { src: asset('max-sleepy.png') }, battery)
    + gap(10)
    + card(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 14px"><tr><td style="font-family:'Bricolage Grotesque','Arial Black',Arial,sans-serif;font-size:20px;font-weight:800">🔥 ${c.streak} days</td><td align="right"><span style="display:inline-block;background:#fff3e6;color:#c25400;border-radius:99px;padding:7px 12px;font-size:13px;font-weight:800">❄️ ${c.freezes} ${c.freezes === 1 ? 'freeze' : 'freezes'}</span></td></tr></table>${week(c.week)}`)
    + button('save my streak · 3 min', go())
    + note(c.freezes ? 'Don’t make me use your freeze. It’s cold in there.' : 'No freeze to catch you tonight. Just saying.')
    + note('Already did a lesson? The internet is slow. Ignore me and enjoy your evening.');
  return wrap(c, `your ${c.streak}-day streak is about to ghost you 👻`, '3 minutes. that’s literally it.', body,
    [`Your ${c.streak}-day streak ends at midnight.`, 'One lesson keeps it alive. 3 minutes.', `Save it: ${go()}`]);
};

/* 07 Streak milestone */
const milestoneSparks = (d: number) => ({ 7: 50, 14: 100, 30: 250 } as Record<number, number>)[d] ?? 250;
const streakMilestone: Make = c => {
  const d = Number(c.data.days) || c.streak, sp = milestoneSparks(d);
  const big = `<div style="font-family:'Bricolage Grotesque','Arial Black',Arial,sans-serif;font-size:60px;line-height:1;font-weight:800;margin-top:10px">${d}🔥</div>`;
  if (isParent(c)) {
    const body = hero({ bg: '#f0461f', bgImage: 'radial-gradient(circle at 50% 70%,#ffcf4a,#ff7a1a 45%,#e3121b)', color: '#fff' }, 'streak milestone',
      `${esc(c.first)} hit ${d} days in a row!`, 'A lesson every single day. That’s how real skills stick.', { src: asset('max-cool.png'), width: 200 }, big)
      + gap(10) + stats([['⚡', `+${sp}`, 'Sparks earned'], ['🏅', String(c.best), 'Best streak'], ['⭐', String(c.level), 'Level']])
      + card(label('Say it out loud') + `<b style="font-size:13px">A “${d} days, that’s amazing!” at dinner goes a long way.</b>`, { bg: '#fff1d6', border: '#ffe2a3' })
      + button(`see ${c.first}’s progress`, settingsUrl(c.uid, 'parent'));
    return wrap(c, `${c.first} hit a ${d}-day streak 🔥`, 'a lesson every day. that’s how it sticks.', body,
      [`${c.first} has done a lesson ${d} days in a row!`, `Progress: ${settingsUrl(c.uid, 'parent')}`]);
  }
  const goals = [14, 30].filter(g => g > d);
  const body = hero({ bg: '#f0461f', bgImage: 'radial-gradient(circle at 50% 70%,#ffcf4a,#ff7a1a 45%,#e3121b)', color: '#fff' }, 'streak milestone',
    `${d} days. certified builder.`, 'A whole streak of lessons. I’m not crying, it’s just solder fumes.', { src: asset('max-cool.png'), width: 200 }, big)
    + gap(10) + stats([['⚡', `+${sp}`, 'Sparks'], ['❄️', String(c.freezes), 'Freezes held'], ['🏅', String(Math.max(c.best, d)), 'Best streak']])
    + (goals.length ? card(label('pick your next goal', 'center') + chips(goals.map(g => ({ text: `${g} days`, href: tap(c, 'streak_goal', String(g)), on: g === 30 })))) : '')
    + button('keep it going', go());
  return wrap(c, `${d} days. are you even real?? 🔥`, `+${sp} Sparks, just for showing up`, body,
    [`${d} days in a row! +${sp} Sparks.`, `Keep it going: ${go()}`]);
};

/* 08 Level up */
const levelUp: Make = c => {
  const L = Number(c.data.level) || c.level, sp = Math.min(100, 10 * L);
  const xpBar = card(bar(`Level ${c.level}`, `${Math.max(0, c.xpNeed - c.xpInto)} XP to Level ${c.level + 1}`, (100 * c.xpInto) / c.xpNeed, '#7c4dff'));
  if (isParent(c)) {
    const body = hero({ bg: '#5a2ee0', bgImage: 'linear-gradient(170deg,#7c4dff,#4a22c9)', color: '#fff' }, 'level up', `${esc(c.first)} reached Level ${L} ⭐`,
      `New level, new skills. ${esc(c.first)} earned ${sp} Sparks for it.`, { src: asset('max-excited.png') })
      + gap(10) + xpBar + button(`see ${c.first}’s progress`, settingsUrl(c.uid, 'parent'), PURPLE);
    return wrap(c, `${c.first} reached Level ${L} ⭐`, `new level, ${sp} Sparks earned`, body, [`${c.first} reached Level ${L} on StemGrid!`, `Progress: ${settingsUrl(c.uid, 'parent')}`]);
  }
  const body = hero({ bg: '#5a2ee0', bgImage: 'linear-gradient(170deg,#7c4dff,#4a22c9)', color: '#fff' }, 'level up', `LEVEL ${L} UNLOCKED`,
    'You just leveled up. A mystery box dropped onto your bench.', { src: asset('mystery-box.png'), width: 200 })
    + gap(10) + reveal('🎁 tap to open your box', 'what’s inside? only one way to find out', `${appUrl()}/mail/box?l=${L}`)
    + button('open my box', `${appUrl()}/mail/box?l=${L}`, PURPLE) + xpBar;
  return wrap(c, `LEVEL ${L} UNLOCKED 🎁`, 'a mystery box just dropped on your bench', body, [`Level ${L} unlocked! A mystery box is waiting: ${appUrl()}/mail/box?l=${L}`]);
};

/* 09 Universe complete */
const universeComplete: Make = c => {
  const n = Number(c.data.universe) || c.here.n;
  const u = c.universes.find(x => x.n === n) ?? c.here, nx = nextNext(c, u.n);
  const lessonsIn = u.stops.length, firstTry = Math.round(u.stops.reduce((a, s) => a + (c.lessons[s.id]?.accuracy ?? 0), 0) / Math.max(1, lessonsIn));
  const t = u.theme, bg = t.day ? '#cfeaff' : '#141033', color = t.day ? '#1f1a17' : '#fff';
  const parent = isParent(c);
  const title = parent ? `${esc(c.first)} finished ${esc(u.world)} ✨` : `${esc(u.world)}: 4/4 rings lit ✨`;
  const line = parent ? `All four lessons and the final project. ${esc(c.first)} now knows the ${esc(u.part.toLowerCase())} inside out.` : 'You lit every ring on the planet. The whole universe is throwing you a parade.';
  const nextCard = nx
    ? card(media(planetThumb(nx), `${label(`Next stop · Universe ${nx.n}`, 'left', nx.theme.dk)}<b style="font-size:14px">${esc(nx.world)}${nx.stops[0] ? `: ${esc(nx.stops[0].title.toLowerCase())}` : ''}</b>`), { bg: '#faf6f0', border: '#f0e8dd' })
    : card(`${label('Next stop')}<b style="font-size:14px">Universe ${u.n + 1} lands soon. We’ll tell you first.</b>`, { bg: '#faf6f0', border: '#f0e8dd' });
  const body = hero({ bg, color }, 'universe complete', title, line, { src: asset(`universe-${u.n}.jpg`), full: true })
    + gap(10) + stats([['💡', String(lessonsIn), 'Stops done'], ['⭐', String(c.level), 'Level'], ['🎯', `${firstTry}%`, 'First try']])
    + nextCard
    + (parent ? button(`see ${c.first}’s progress`, settingsUrl(c.uid, 'parent'), { bg: t.dk, edge: t.ink })
      : button(nx ? `ride to ${nx.world}` : 'see my planet', go(), { bg: (nx ?? u).theme.dk, edge: (nx ?? u).theme.ink }));
  return wrap(c, parent ? `${c.first} finished ${u.world} ✨` : `you finished ${u.world}. no big deal (it’s a big deal)`,
    nx ? `next stop: ${nx.world}` : 'the next universe lands soon', body,
    [parent ? `${c.first} finished ${u.world} on StemGrid!` : `You finished ${u.world}! All four rings lit.`, nx ? `Next stop: ${nx.world}.` : '', go()]);
};

/* 10 You can afford it (adults only) */
const afford: Make = c => {
  const it = ITEMS.find(i => i.id === c.data.item) ?? ITEMS.find(i => i.section === 'characters' && !i.starter)!;
  const deep = it.stage?.deep ?? '#1d3fb8';
  const body = hero({ bg: deep, color: '#fff' }, 'psst', `you can afford ${esc(it.name)} now 👀`,
    `${fmt(c.sparks)} Sparks in your wallet. ${esc(it.name)} costs ${fmt(it.price)}. Just saying.`, { src: asset(`char-${it.id}.jpg`), full: true })
    + gap(10)
    + card(media(asset(`char-${it.id}-face.png`), `${label(`${RARITY[it.rarity].label} character`, 'left', it.stage?.color ?? '#3b6df6')}<b style="font-family:'Bricolage Grotesque','Arial Black',Arial,sans-serif;font-size:18px">${esc(it.name)}</b><div style="color:#6b625b;font-weight:600">${esc(it.line)}</div>`, 88))
    + button(`see ${it.name} in the store`, go('/marketplace'), BLUE)
    + note('Or save up. No pressure, I’m just a robot with opinions.');
  return wrap(c, `psst… you can afford ${it.name} now 👀`, `${fmt(c.sparks)} Sparks? you’re basically rich`, body,
    [`You have ${fmt(c.sparks)} Sparks. ${it.name} costs ${fmt(it.price)}.`, `The store: ${go('/marketplace')}`]);
};

/* 11 Your week in volts */
const weekly: Make = c => {
  const w = c.weekly, max = Math.max(1, ...w.perDay);
  const cols = w.perDay.map(n => `<td valign="bottom" align="center" style="padding:0 4px"><div style="height:${n ? Math.round(20 + (100 * n) / max) : 10}px;border-radius:9px;background:${n ? '#ff9a2a' : '#3a3360'};background-image:${n ? 'linear-gradient(#ffd166,#ff7a1a)' : 'none'}"></div></td>`).join('');
  const chart = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0 0;height:130px"><tr style="height:124px">${cols}</tr><tr>${'MTWTFSS'.split('').map(d => `<td align="center" style="font-size:11px;font-weight:800;opacity:.6;padding-top:6px">${d}</td>`).join('')}</tr></table>`;
  const qz = quizFor(c.here.n);
  const body = hero({ bg: '#1c1636', bgImage: 'linear-gradient(170deg,#141029,#2b1f52)', color: '#fff' }, 'your week in volts',
    `${w.lessons} ${w.lessons === 1 ? 'lesson' : 'lessons'}. ${w.xp} XP. one very proud robot.`, `Here’s your week, ${esc(c.first)}. Screenshot it, we won’t tell.`, { src: asset('max-cool.png'), width: 200 }, chart)
    + gap(10) + stats([['🔥', String(c.streak), 'Day streak'], ['⏱️', w.timeShort, 'Minutes'], ['⭐', String(w.xp), 'XP'], ['⚡', `+${w.sparks}`, 'Sparks']])
    + (w.best ? card(label('Your best moment') + `<b style="font-size:13px">${w.best.accuracy >= 100 ? `Aced “${esc(w.best.title)}” first try. Big brain energy.` : `Nailed ${w.best.accuracy}% first try in “${esc(w.best.title)}”.`}</b>`) : '')
    + card(label('10-second quiz · bet you get it') + quiz(qz.q, qz.answers.map((a, i) => ({ text: a, href: quizUrl(qz.id, i, c) }))))
    + card(bar(`Level ${c.level}`, `${Math.max(0, c.xpNeed - c.xpInto)} XP to Level ${c.level + 1}`, (100 * c.xpInto) / c.xpNeed))
    + button('start next week strong', go());
  return wrap(c, 'your week in volts ⚡', `${w.lessons} ${w.lessons === 1 ? 'lesson' : 'lessons'}, ${w.xp} XP and one very proud robot`, body,
    [`Your week: ${w.lessons} ${w.lessons === 1 ? 'lesson' : 'lessons'}, ${w.time} of learning, ${w.xp} XP, +${w.sparks} Sparks, ${c.streak}-day streak.`, `Keep going: ${go()}`]);
};

/* 12 Parent weekly report: lessons, time, streak and what was learned (the landing's promise). A quiet week still
   gets one, warm and with no guilt: what's next and the dinner question. */
const parentWeekly: Make = c => {
  const w = c.weekly, qz = quizFor(c.here.n), quiet = w.lessons === 0;
  const many = (n: number) => `${n} ${n === 1 ? 'lesson' : 'lessons'}`;
  const learned = w.learned.map(l => `<div style="margin:0 0 10px"><b style="font-size:14px">✅ ${esc(l.title)}</b>${l.idea ? `<div style="color:#6b625b;font-weight:600;font-size:13px;margin:2px 0 0 24px">${esc(l.idea)}</div>` : ''}</div>`).join('');
  const body = (quiet
    ? hero({ bg: '#eef8ff', color: '#1f1a17' }, `${c.first}’s week`, 'a chill week 🌙',
      `No lessons this week, and that’s totally fine. ${esc(c.first)}’s bench is saved for whenever they’re ready.`, { src: asset('max-charging.png') })
    : hero({ bg: '#eef8ff', color: '#1f1a17' }, `${c.first}’s week`, `${many(w.lessons)} this week 💡`,
      `${esc(c.first)} spent ${w.time} learning. Here’s what they built, in 1 minute of reading.`, { src: asset('max-happy.png') }))
    + gap(10) + stats([['📚', String(w.lessons), w.lessons === 1 ? 'Lesson' : 'Lessons'], ['⏱️', w.timeShort, w.minutes === 1 && w.timeShort === '1' ? 'Minute' : 'Minutes'], ['🔥', String(c.streak), 'Day streak'], ['⭐', String(c.level), 'Level']])
    + (learned ? card(label('What they learned') + learned)
      : quiet && c.next ? card(`${label(`Up next · ${c.here.world}`)}<b style="font-size:14px;display:block;margin-bottom:4px">${esc(c.next.title)}</b><div style="color:#6b625b;font-weight:600;font-size:13px">About 3 minutes. Even more fun side by side.</div>`) : '')
    + card(label('Ask at dinner') + `<b style="font-size:14px;display:block;margin-bottom:12px">“${esc(qz.parent)}”</b>`
      + reveal('tap to see the answer', `(no peeking before ${c.first} explains it 😄)`, tap(c, 'dinner', qz.id, `/mail/quiz?q=${qz.id}&p=1`), '#d99a00'), { bg: '#fff1d6', border: '#ffe2a3' })
    + card(label('This week') + week(c.week))
    + button(`see ${c.first}’s progress`, settingsUrl(c.uid, 'parent'));
  const subject = quiet ? `${c.first}’s week: a chill one 🌙` : `${c.first}’s week: ${many(w.lessons)}, ${w.time} 💡`;
  return wrap(c, subject, quiet ? 'their bench is saved. plus one question for dinner' : 'what they learned, plus one question to ask at dinner', body, [
    quiet ? `${c.first} had a quiet week on StemGrid, and that's fine. Their progress is saved.` : `${c.first}'s week on StemGrid: ${many(w.lessons)}, ${w.time} of learning, a ${c.streak}-day streak.`,
    ...w.learned.map(l => `- ${l.title}${l.idea ? `: ${l.idea}` : ''}`),
    `Ask at dinner: "${qz.parent}"`, `Progress: ${settingsUrl(c.uid, 'parent')}`]);
};

/* 13 Max saved your bench (3 days away) */
const comeback3: Make = c => {
  const u = c.here, done = c.doneIn(u), total = u.stops.length || 5, parent = isParent(c);
  const body = hero({ bg: '#eafbf0', color: '#1f1a17' }, 'day 3', parent ? `${esc(c.first)}’s bench is saved 🔋` : 'I saved your bench 🔋',
    parent ? `${esc(c.first)} hasn’t been on StemGrid for a few days. Everything is right where they left it.` : 'Everything’s right where you left it. Wires, parts, the lot. I even dusted.', { src: asset('max-charging.png') })
    + gap(10)
    + card(`${label(`Up next · ${u.world}`)}<b style="font-size:14px;display:block;margin-bottom:12px">${esc(c.next?.title ?? 'Your next lesson')}</b>${bar(`${done} of ${total} stops`, `${Math.round((100 * done) / total)}%`, (100 * done) / total, '#22b24c')}`)
    + stats([['❤️', '3/3', 'Hearts refilled'], ['❄️', String(c.freezes), c.freezes === 1 ? 'Freeze ready' : 'Freezes ready']])
    + button(parent ? `open StemGrid with ${c.first}` : 'jump back in · 3 min', go(), GREEN);
  return wrap(c, parent ? `${c.first}’s bench is saved 🔋` : 'Max saved your bench 🔋', 'everything’s right where you left it', body,
    [parent ? `${c.first}'s StemGrid bench is saved, right where they left it.` : 'Your bench is saved, right where you left it.', `Next: ${c.next?.title ?? 'your next lesson'}. ${go()}`]);
};

/* 14 Quiz comeback (7 days away) */
const comeback7: Make = c => {
  const qz = quizFor(c.here.n), parent = isParent(c);
  const body = hero({ bg: '#fff4e0', color: '#1f1a17' }, 'day 7', parent ? `a quick quiz for ${esc(c.first)} 👀` : 'bet you get this one 👀',
    parent ? `It’s been a week. Ask ${esc(c.first)} this one, then let them check the answer.` : `A whole week! ${esc(c.here.world)} misses you. Warm up with a 10-second quiz.`, { src: asset('max-thinking.png') })
    + gap(10)
    + card(label('10-second quiz') + quiz(qz.q, qz.answers.map((a, i) => ({ text: a, href: quizUrl(qz.id, i, c) }))))
    + note('Tap an answer. Max tells you if you’re right.')
    + button(parent ? `see ${c.first}’s next lesson` : 'see my next lesson', go());
  return wrap(c, parent ? `a quick quiz for ${c.first} 👀` : 'bet you can’t get this one 👀', 'a 10-second quiz from Max', body,
    [`10-second quiz: ${qz.q}`, ...qz.answers.map((a, i) => `${'ABC'[i]}) ${a}: ${quizUrl(qz.id, i, c)}`)]);
};

/* 15 Max goes quiet (30 days away) */
const farewell: Make = c => {
  const parent = isParent(c), count = Object.keys(c.lessons).length;
  const reasons = ['too busy', 'too easy', 'too hard', 'got bored', 'something else'];
  const body = hero({ bg: '#2b2452', bgImage: 'linear-gradient(180deg,#1d1b3a,#3a2f6b)', color: '#fff' }, 'day 30', 'my last email. for now.',
    parent ? `I’ll stop emailing about ${esc(c.first)} so I’m not that robot in your inbox. Their progress stays saved.` : 'I’ll go quiet so I’m not that robot in your inbox. Your stuff stays saved.', { src: asset('max-sleepy.png') })
    + gap(10)
    + card(label(parent ? `Saved on ${c.first}’s bench` : 'Saved on your bench') + stats([['🏅', String(c.level), 'Level'], ['⚡', fmt(c.sparks), 'Sparks'], ['💡', String(count), 'Lessons']]))
    + card(label(parent ? `real quick: why did ${c.first} stop?` : 'real quick: why’d you stop?', 'center') + chips(reasons.map(r => ({ text: r, href: tap(c, 'quit', r, '/mail/thanks') }))))
    + button(parent ? 'open StemGrid' : 'come back to my bench', go())
    + note('Hop on anytime. I’ll be at the bench. — Max');
  return wrap(c, parent ? `my last email about ${c.first} (for now)` : 'my last email (for now)', 'I’ll go quiet. the progress stays saved.', body,
    ['This is my last reminder for now. Everything stays saved.', `Come back anytime: ${go()}`]);
};

export const TEMPLATES: Record<string, Make> = {
  welcome, parent_welcome: parentWelcome, streak_danger: streakDanger, streak_milestone: streakMilestone, level_up: levelUp,
  universe_complete: universeComplete, afford, weekly, parent_weekly: parentWeekly, comeback_3: comeback3, comeback_7: comeback7, farewell,
};

/** Which of a day's emails wins when several are due for one reader (one email a day). */
export const PRIORITY = ['parent_welcome', 'welcome', 'universe_complete', 'streak_danger', 'streak_milestone', 'level_up', 'weekly', 'parent_weekly', 'afford', 'farewell', 'comeback_7', 'comeback_3'];

