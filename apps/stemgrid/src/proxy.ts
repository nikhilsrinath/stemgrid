import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { getGuide, isLive } from '@/content/guides';
import { APP_HOST, APP_URL, HOME_HOST, HOME_URL } from '@/lib/hosts';
import { isParked } from '@/lib/parked';
import { hasDoneStart } from '@/lib/start-gate';

/* Runs before every page request:
   - refreshes the Supabase session cookie (Server Components can't write cookies)
   - signed-out visitors to account pages go to /login?next=...
   - signed-in visitors to /login or /signup go to their home, /learn
   - signed-in users who haven't finished onboarding go to /start (a new account that never played the guest
     onboarding, e.g. Google from /login), then to /onboarding (the profile questions)
   - a signed-out "Get started" on a device that has had an account goes to /login (sg_member) */
const PRIVATE = ['/learn', '/universes', '/marketplace', '/projects', '/tinkerai', '/course', '/profile', '/onboarding'];
const AUTH_ONLY_GUESTS = ['/login', '/signup', '/forgot-password'];
const NEEDS_PROFILE = ['/learn', '/universes', '/marketplace', '/projects', '/tinkerai', '/course', '/profile', '/simulator/'];

const ONBOARDED = 'sg_onboarded';
// set once someone has been signed in on this device: a signed-out "Get started" there goes to /login, not the guest onboarding
const MEMBER = 'sg_member';

const under = (path: string, list: string[]) => list.some(p => p.endsWith('/') ? path.startsWith(p) : path === p || path.startsWith(p + '/'));

/* The public, crawlable pages: the lessons on /guides (src/app/guides) and the files crawlers read. They live on
   stemgrid.in, need no session and never redirect to a login. */
const PUBLIC_DOCS = ['/robots.txt', '/sitemap.xml', '/llms.txt', '/llms-full.txt'];
// IndexNow's key file (public/<key>.txt, see scripts/indexnow.ts): Bing fetches it at the site's root to check the key
const INDEXNOW_KEY = /^\/[a-f0-9]{32}\.txt$/;
const isGuide = (path: string) => path === '/guides' || path.startsWith('/guides/');
/** /guides/<slug> (or a file under it, like its share picture) where <slug> is not a live lesson. /guides/assets/ is
    the lessons' static files. */
function unknownGuide(path: string) {
  const [, section, slug] = path.split('/');
  if (section !== 'guides' || !slug || slug === 'assets') return false;
  let name = slug;
  try { name = decodeURIComponent(slug); } catch { return true; }
  const g = getGuide(name);
  return !g || !isLive(g);
}
const isPublicDoc = (path: string) => isGuide(path) || PUBLIC_DOCS.includes(path) || INDEXNOW_KEY.test(path);

/* stemgrid.in serves the landing page, the legal pages and the guides; simulator.stemgrid.in serves everything else.
   Keeping logins on one host means one session cookie. Off in dev (no HOME_URL). */
// Google's OAuth review checks the privacy policy on the homepage's own domain, so /privacy (and /terms beside it) live on stemgrid.in.
const HOME_PAGES = ['/', '/privacy', '/terms'];

function splitHosts(request: NextRequest) {
  if (!HOME_HOST || !APP_HOST || HOME_HOST === APP_HOST) return null;
  // stemgrid.in and www.stemgrid.in are one site, not two: splitting them would send the app's pages back to the
  // same host in a loop (production serves everything on www, with the bare domain redirecting there)
  if (APP_HOST === `www.${HOME_HOST}` || HOME_HOST === `www.${APP_HOST}`) return null;
  const host = (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '').toLowerCase();
  const { pathname: path, search, searchParams } = request.nextUrl;
  if (host === HOME_HOST || host === `www.${HOME_HOST}`) {
    // The landing's scroll demo embeds /simulator?demo and drives it through window.__sgDemo, so it must stay same-origin.
    const keep = HOME_PAGES.includes(path) || path.startsWith('/api/') || isPublicDoc(path) || (path === '/simulator' && searchParams.has('demo'));
    return keep ? null : NextResponse.redirect(`${APP_URL}${path}${search}`);
  }
  if (host === APP_HOST && HOME_PAGES.includes(path)) return NextResponse.redirect(`${HOME_URL}${path}${search}`);
  // a guide has one address, on stemgrid.in: send any copy on the app host there for good
  if (host === APP_HOST && isGuide(path)) return NextResponse.redirect(`${HOME_URL}${path}${search}`, 308);
  return null;
}

export async function proxy(request: NextRequest) {
  const moved = splitHosts(request);
  if (moved) return moved;
  // a lesson address that names no live lesson (unknown, or scheduled for a later midnight) is a real 404, not a
  // "soft 404" page with a 200: rewriting to a path with no route renders not-found.tsx with status 404
  if (unknownGuide(request.nextUrl.pathname)) return NextResponse.rewrite(new URL('/__not-found', request.url));
  // guides and crawler files: served as they are, no session refresh, no login
  if (isPublicDoc(request.nextUrl.pathname)) return NextResponse.next();

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(list, headers) {
          list.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          Object.entries(headers ?? {}).forEach(([k, v]) => response.headers.set(k, v));
        },
      },
    },
  );

  // Don't put code between createServerClient and getClaims(): it refreshes the session.
  const { data } = await supabase.auth.getClaims();
  const uid = data?.claims?.sub as string | undefined;
  const path = request.nextUrl.pathname;

  const redirect = (to: string, params?: Record<string, string>) => {
    const url = request.nextUrl.clone();
    url.pathname = to; url.search = '';
    for (const [k, v] of Object.entries(params ?? {})) url.searchParams.set(k, v);
    const res = NextResponse.redirect(url);
    response.cookies.getAll().forEach(c => res.cookies.set(c));
    return res;
  };

  // parked pages (src/lib/parked.ts) are off for now: everyone goes to the learner home
  if (isParked(path) || (path === '/simulator' && request.nextUrl.searchParams.has('tutorial') && isParked('/tinkerai'))) {
    return redirect(uid ? '/learn' : '/login', uid ? undefined : { next: '/learn' });
  }
  if (uid && !request.cookies.has(MEMBER)) {
    response.cookies.set(MEMBER, '1', { path: '/', httpOnly: true, sameSite: 'lax', secure: request.nextUrl.protocol === 'https:', maxAge: 60 * 60 * 24 * 365 });
  }
  if (!uid && path === '/start' && request.cookies.has(MEMBER)) {
    return redirect('/login', { next: '/learn' });
  }
  if (!uid && under(path, PRIVATE)) {
    return redirect('/login', { next: path + request.nextUrl.search });
  }
  // (the institution enquiry form on /signup?as=institution stays open to signed-in users)
  if (uid && under(path, AUTH_ONLY_GUESTS) && !(path === '/signup' && request.nextUrl.searchParams.get('as') === 'institution')) {
    return redirect('/learn');
  }
  // Once a user is onboarded we note it in a cookie (holding their id), so later clicks skip the
  // profile lookup, a round trip to Supabase. It only gates the onboarding redirect, nothing private.
  if (uid && under(path, NEEDS_PROFILE) && request.cookies.get(ONBOARDED)?.value !== uid) {
    const { data: p } = await supabase.from('profiles').select('onboarded').eq('id', uid).single();
    if (p && !p.onboarded) {
      if (!(await hasDoneStart(supabase, uid))) return redirect('/start');
      return redirect('/onboarding', { next: path + request.nextUrl.search });
    }
    if (p?.onboarded) response.cookies.set(ONBOARDED, uid, { path: '/', httpOnly: true, sameSite: 'lax', secure: request.nextUrl.protocol === 'https:', maxAge: 60 * 60 * 24 * 365 });
  }
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|assets/|mascot/|favicon.ico|manifest.webmanifest|icons/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
};
