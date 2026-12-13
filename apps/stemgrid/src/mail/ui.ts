/* The pieces every email is built from, in the approved designs' look ("StemGrid Email Designs.pdf", 13 Dec 2026),
   written for email clients: tables, inline styles, no flexbox, no box-shadow (the chunky buttons' shadow is a thick
   bottom border), pictures as hosted PNGs. Gmail ignores web fonts, so headings fall back to a heavy system font. */

export const esc = (v: unknown) => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

const HEAD = `'Bricolage Grotesque','Arial Black','Helvetica Neue',Arial,sans-serif`;
const BODY = `'Plus Jakarta Sans','Helvetica Neue',Helvetica,Arial,sans-serif`;
export const INK = '#1f1a17', MUTED = '#8a8178', LINE = '#eee6dc';

/** where the email pictures live: public/mail on the app's host */
export const asset = (name: string) =>
  `${(process.env.MAIL_ASSET_URL || process.env.NEXT_PUBLIC_APP_URL || 'https://www.stemgrid.in').replace(/\/$/, '')}/mail/${name}`;

export type Tone = { bg: string; color: string; bgImage?: string };

/** The coloured block at the top: kicker, big headline, a line, then a picture (Max in a mood, or a scene). */
export function hero(t: Tone, kicker: string, title: string, line: string, pic?: { src: string; width?: number; full?: boolean }, extra = '') {
  const img = !pic ? '' : pic.full
    ? `<tr><td style="padding:6px 0 0;font-size:0;line-height:0"><img src="${pic.src}" width="560" alt="" style="display:block;width:100%;max-width:560px;height:auto;border:0;border-radius:0 0 18px 18px"></td></tr>`
    : `<tr><td align="center" style="padding:8px 0 0;font-size:0;line-height:0"><img src="${pic.src}" width="${Math.round((pic.width ?? 230) * 0.72)}" alt="" style="display:block;width:${Math.round((pic.width ?? 230) * 0.72)}px;max-width:60%;height:auto;border:0"></td></tr>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${t.bg}" style="background:${t.bg};${t.bgImage ? `background-image:${t.bgImage};` : ''}border-radius:18px;color:${t.color}">
<tr><td align="center" style="padding:20px 14px 0;font-family:${BODY}">
  <div style="font-size:10px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;opacity:.8">${esc(kicker)}</div>
  <div style="font-family:${HEAD};font-size:26px;line-height:1.08;font-weight:800;letter-spacing:-.5px;margin:8px 0 6px">${title}</div>
  <div style="font-size:13px;line-height:1.45;font-weight:600;max-width:420px;margin:0 auto">${line}</div>
  ${extra}
</td></tr>${img}${pic ? '' : '<tr><td style="height:18px"></td></tr>'}</table>`;
}

export const gap = (h = 10) => `<div style="height:${h}px;line-height:${h}px;font-size:0">&nbsp;</div>`;

export const p = (html: string, style = '') =>
  `<p style="margin:0 0 10px;font-family:${BODY};font-size:14px;line-height:1.5;color:#3b342e;${style}">${html}</p>`;

export const note = (html: string) =>
  `<p style="margin:0 0 12px;font-family:${BODY};font-size:11px;line-height:1.45;color:#9a9088;text-align:center">${html}</p>`;

/** the label in small caps that tops a card */
export const label = (text: string, align = 'left', color = '#9a9088') =>
  `<div style="font-family:${BODY};font-size:10px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:${color};margin:0 0 7px;text-align:${align}">${esc(text)}</div>`;

export function card(inner: string, o: { bg?: string; border?: string; pad?: string } = {}) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:2px solid ${o.border ?? LINE};border-radius:14px;background:${o.bg ?? '#ffffff'}"><tr><td style="padding:${o.pad ?? '12px 14px'};font-family:${BODY};color:${INK}">${inner}</td></tr></table>${gap(8)}`;
}

/** The chunky button: colour, then a darker bottom edge that reads as its 3D side. */
export type Btn = { bg: string; edge: string; color?: string };
export const RED: Btn = { bg: '#e3121b', edge: '#a00b11' };
export const GREEN: Btn = { bg: '#22b24c', edge: '#158236' };
export const BLUE: Btn = { bg: '#1c9bf0', edge: '#0f6fae' };
export const PURPLE: Btn = { bg: '#7c4dff', edge: '#4a22c9' };
export function button(text: string, href: string, b: Btn = RED) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:12px 0 14px"><tr><td align="center" bgcolor="${b.bg}" style="border-radius:12px;background:${b.bg};border-bottom:4px solid ${b.edge}">
<a href="${esc(href)}" style="display:block;padding:13px 12px;font-family:${BODY};font-size:13px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:${b.color ?? '#ffffff'};text-decoration:none">${esc(text)}</a></td></tr></table>`;
}
export const ghost = (text: string, href: string) =>
  `<p style="margin:-4px 0 14px;text-align:center;font-family:${BODY}"><a href="${esc(href)}" style="font-size:12px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:#1c9bf0;text-decoration:none">${esc(text)}</a></p>`;

/** a row of big numbers: [icon, value, label] */
export function stats(items: [string, string, string][]) {
  const w = Math.floor(100 / items.length);
  const cells = items.map(([icon, value, lab]) => `<td width="${w}%" valign="top" style="padding:0 3px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:2px solid ${LINE};border-radius:12px"><tr><td align="center" style="padding:9px 4px;font-family:${BODY}">
<div style="font-size:15px;line-height:1">${icon}</div>
<div style="font-family:${HEAD};font-size:19px;font-weight:800;color:${INK};margin-top:4px;line-height:1.1;white-space:nowrap">${esc(value)}</div>
<div style="font-size:9px;font-weight:800;color:${MUTED};letter-spacing:.6px;text-transform:uppercase;margin-top:3px">${esc(lab)}</div></td></tr></table></td>`).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 8px"><tr>${cells}</tr></table>`;
}

/** tappable chips: each one is a link (an email can't run code, so a tap opens the app with that choice made) */
export function chips(items: { text: string; href: string; on?: boolean }[]) {
  return `<div style="text-align:center;font-size:0">${items.map(c => `<a href="${esc(c.href)}" style="display:inline-block;margin:3px;padding:7px 11px;border:2px solid ${c.on ? '#84cdf9' : '#e6ddd1'};border-bottom-width:4px;border-radius:11px;background:${c.on ? '#eaf6ff' : '#ffffff'};font-family:${BODY};font-size:12px;font-weight:800;color:${c.on ? '#0f6fae' : INK};text-decoration:none">${esc(c.text)}</a>`).join('')}</div>`;
}

/** a quiz: each answer is a link to the answer page */
export function quiz(question: string, answers: { text: string; href: string }[]) {
  const keys = 'ABCD';
  return `<div style="font-family:${BODY};font-size:14px;font-weight:800;color:${INK};margin:0 0 8px">${esc(question)}</div>` +
    answers.map((a, i) => `<a href="${esc(a.href)}" style="display:block;margin:0 0 6px;padding:8px 10px;border:2px solid #e6ddd1;border-bottom-width:4px;border-radius:11px;background:#fff;font-family:${BODY};font-size:13px;font-weight:800;color:${INK};text-decoration:none"><span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;border:2px solid #e6ddd1;border-radius:6px;font-size:11px;color:#9a9088;margin-right:8px">${keys[i]}</span>${esc(a.text)}</a>`).join('');
}

/** the XP bar: label left, what's left right, a filled track */
export function bar(left: string, right: string, pct: number, fill = '#ff8a1f') {
  const w = Math.max(3, Math.min(100, Math.round(pct)));
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="font-family:${BODY};font-size:12px;font-weight:800;color:${INK};padding-bottom:6px">${esc(left)}</td><td align="right" style="font-family:${BODY};font-size:11px;font-weight:800;color:${MUTED};padding-bottom:6px">${esc(right)}</td></tr>
<tr><td colspan="2"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#efe8de;border-radius:99px"><tr><td width="${w}%" height="10" bgcolor="${fill}" style="background:${fill};border-radius:99px;font-size:0;line-height:0">&nbsp;</td><td style="font-size:0;line-height:0">&nbsp;</td></tr></table></td></tr></table>`;
}

/** this week, Monday to Sunday: on (a lesson), frz (a freeze kept it), today (still to do), or nothing */
export function week(days: ('on' | 'frz' | 'today' | '')[]) {
  const look = { on: ['#ff7a1a', '#ffffff', '🔥', 'none'], frz: ['#d9f0ff', '#1c9bf0', '❄️', 'none'], today: ['#ffffff', '#ff8a1f', '?', '3px dashed #ff8a1f'], '': ['#f1ebe2', '#c7bdb0', '·', 'none'] } as const;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${days.map((d, i) => {
    const [bg, color, icon, border] = look[d];
    return `<td align="center" style="font-family:${BODY};font-size:10px;font-weight:800;color:#9a9088"><div style="width:30px;height:30px;line-height:30px;border-radius:50%;background:${bg};color:${color};border:${border};box-sizing:border-box;font-size:13px;margin:0 auto 4px">${icon}</div>${'MTWTFSS'[i]}</td>`;
  }).join('')}</tr></table>`;
}

/** a dark stripy block with a link: "tap to reveal" */
export const reveal = (title: string, sub: string, href: string, bg = '#2a2440') =>
  `<a href="${esc(href)}" style="display:block;border-radius:12px;background:${bg};padding:12px;text-align:center;text-decoration:none;font-family:${BODY}"><span style="display:block;color:#fff;font-size:13px;font-weight:800">${title}</span><span style="display:block;color:#fff;opacity:.7;font-size:11px;font-weight:600;margin-top:3px">${esc(sub)}</span></a>${gap(8)}`;

/** a row with a picture on the left and a few lines on the right */
export function media(img: string, lines: string, size = 48) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td valign="middle" style="padding-right:12px;font-size:0"><img src="${img}" width="${size}" height="${size}" alt="" style="display:block;border-radius:12px;border:0"></td><td valign="middle" style="font-family:${BODY};color:${INK};font-size:13px">${lines}</td></tr></table>`;
}

export type Shell = { preview: string; body: string; settings?: string; unsubscribe?: string; account?: boolean };

/** The whole email: the logo row, the content, then the footer (settings and one-click unsubscribe, or a line saying
    this is an account email). The hidden preview text is what inboxes show after the subject. */
export function shell(s: Shell) {
  const foot = s.account
    ? 'This is an account email. You get it even if Max’s emails are off.'
    : `You’re getting this because you have a StemGrid account. <a href="${esc(s.settings)}" style="color:#8a8178;font-weight:700">Email settings</a> · <a href="${esc(s.unsubscribe)}" style="color:#8a8178;font-weight:700">Unsubscribe</a>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
<title>StemGrid</title></head>
<body style="margin:0;padding:0;background:#ffffff">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(s.preview)}${'&#8204;&nbsp;'.repeat(40)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="background:#ffffff"><tr><td align="center" style="padding:0">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff">
<tr><td style="padding:10px 8px 0">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 10px 4px"><tr><td style="font-size:0"><img src="${asset('logo.png')}" width="26" height="26" alt="" style="display:block;border-radius:50%;border:0"></td><td style="padding-left:7px;font-family:${HEAD};font-size:17px;font-weight:800;color:#ff7a1a;letter-spacing:-.5px">stemgrid</td></tr></table>
  ${s.body}
</td></tr>
<tr><td align="center" bgcolor="#faf6f0" style="background:#faf6f0;padding:16px 16px 20px;font-family:${BODY};font-size:11px;line-height:1.6;color:#8a8178">
  <img src="${asset('logo.png')}" width="28" height="28" alt="" style="display:inline-block;border-radius:50%;border:0">
  <div style="font-weight:800;color:#5d554e;letter-spacing:.5px;margin:6px 0 6px">STEMGRID · LEARN ELECTRONICS THE FUN WAY</div>
  ${foot}<br>StemGrid Tech Labs · Chennai, India
</td></tr></table>
</td></tr></table></body></html>`;
}
