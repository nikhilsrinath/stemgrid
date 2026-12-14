/* A lesson's share card, 1200 x 630 (Open Graph and X): the lesson's question as a big cover-style headline on the
   orange sunburst, its unit, and Max on the sun (the app icon), as in StemGrid's other share pictures. Fonts and the
   icon are read from the repo, so building a card never needs the network. */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getGuide, getUnit, isLive } from '@/content/guides';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const root = process.cwd();
const assets = Promise.all([
  readFile(join(root, 'src/guides/og/bricolage-grotesque-800.ttf')),
  readFile(join(root, 'src/guides/og/plus-jakarta-sans-700.ttf')),
  readFile(join(root, 'public/icons/icon-512.png'), 'base64'),
]);

/** One card per lesson, at /guides/<slug>/opengraph-image/card (and twitter-image/card), with the lesson's own alt text. */
export async function cardMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  return [{ id: 'card', size, contentType, alt: g ? `${g.h1} A free StemGrid lesson with Max.` : 'A free StemGrid lesson with Max.' }];
}

export async function card({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  const [head, body, icon] = await assets;
  const title = g && isLive(g) ? g.h1 : 'Free electronics lessons';
  const label = g ? `${getUnit(g.unit).name} · Lesson ${g.lessonNumber}` : 'StemGrid guides';
  const fontSize = title.length > 48 ? 70 : title.length > 30 ? 84 : 100;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', fontFamily: 'Jakarta',
        background: 'radial-gradient(circle at 78% 52%, #FFE9A8 0%, #FFB13D 30%, #FF8A0D 60%, #F06A00 100%)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 0 0 72px', width: 760 }}>
          <div style={{ display: 'flex', alignSelf: 'flex-start', background: '#24150C', color: '#FFE14D', fontSize: 30,
            borderRadius: 999, padding: '10px 26px', marginBottom: 28 }}>{label}</div>
          <div style={{ display: 'flex', fontFamily: 'Bricolage', fontSize, lineHeight: 1.02, color: '#fff', letterSpacing: -2,
            WebkitTextStroke: '10px #24150C', paintOrder: 'stroke fill', textShadow: '0 8px 0 #24150C' }}>{title}</div>
          <div style={{ display: 'flex', marginTop: 36, fontSize: 30, color: '#24150C' }}>Learn it free with Max · stemgrid.in/guides</div>
        </div>
        <img src={`data:image/png;base64,${icon}`} width={360} height={360} alt=""
          style={{ position: 'absolute', right: 70, top: 135, borderRadius: 80, border: '8px solid #24150C', boxShadow: '0 14px 0 #24150C' }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Bricolage', data: head, style: 'normal', weight: 800 },
        { name: 'Jakarta', data: body, style: 'normal', weight: 700 },
      ],
    },
  );
}
