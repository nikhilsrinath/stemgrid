# SEO, GEO and AEO audit: stemgrid.in

Audited 14 December 2026, before the /guides lessons are added. Server HTML was read with curl from a local
production build (`next build` then `next start`) and from the live site; no browser was used for it. Lighthouse
ran once, mobile, against the local production build of the home page.

## 1. What serves stemgrid.in

- **App:** `apps/stemgrid`, one Next.js deployment on Vercel.
- **Next.js 16.4.6, App Router** (`src/app/`). The middleware is `src/proxy.ts` (Next 16's name for it).
- **The live host is www.stemgrid.in.** `https://stemgrid.in/` answers `308` to `https://www.stemgrid.in/` (set at
  Vercel, not in the code). `simulator.stemgrid.in` also serves the app. The two-host split in `proxy.ts`
  (landing on stemgrid.in, app on simulator.stemgrid.in) is not active in production.
- **/guides** is plain static HTML in `public/guides`, rewritten to clean addresses in `next.config.ts`
  (`/guides` is `index.html`, `/guides/<slug>` is `<slug>.html`). Live today: all return 200 on www.

## 2. Is the text in the raw server HTML?

Words of visible text in the first response, scripts and styles removed:

| Route | Status | Words | Verdict |
|---|---|---|---|
| `/` | 200 | 685 | Server rendered. Headline, sections and FAQ are all in the HTML. |
| `/privacy` | 200 | 1,058 | Server rendered (prerendered from `content/legal/privacy.md`). |
| `/guides` | 200 | 99 | Static HTML, all text present. |
| `/guides/what-is-a-resistor` | 200 | 1,703 | Static HTML, all text present, including the FAQ and the activities' fallback text. |
| `/login` | 200 | 44 | Server rendered form. |
| `/start` | 200 | 6 | **Client only.** Only the title is in the HTML; the onboarding is drawn by JavaScript. |

`/start` is the only public route whose text appears only after JavaScript runs. It is an interactive app flow,
not a page meant to rank, so this is acceptable; any text meant for search belongs on `/` or in `/guides`.

## 3. Metadata (before this change)

| | Home `/` | Inner pages (`/privacy`, `/terms`, `/login`, `/start`) | Guides (static HTML) |
|---|---|---|---|
| Title | Set (default) | Set, each by hand ("Log in · StemGrid", "Privacy Policy &#124; StemGrid") | Set |
| Description | Set | Set on legal pages and `/start`; others inherit the home one | Set |
| Canonical | `https://stemgrid.in` | **Missing** | Set, `https://stemgrid.in/...` |
| Open Graph | Complete, with 1200 x 630 image | **Copied from the home page**: `og:url` and `og:title` said they were the home page | Complete |
| Twitter / X | Complete | Copied from the home page | Complete |

Problems found:

1. **Every canonical, the sitemap and llms.txt name `https://stemgrid.in`, which only redirects to www.** Google
   treats a canonical that points at a redirect as a conflicting signal and may pick www itself. This needs one
   decision at Vercel (see "Do by hand").
2. Inner pages inherited the home page's `og:url` and title, so a shared `/privacy` link previewed as the home
   page and told crawlers it was `/`.
3. `/privacy` and `/terms` had no canonical.
4. Titles were written out per page with two separators (`·` and `|`), with no template.

## 4. Crawler files and structured data (before this change)

| Item | State |
|---|---|
| `robots.txt` (`src/app/robots.ts`) | Present. Allows all; names GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended and others. **Bingbot not named.** Points to the sitemap. |
| `sitemap.xml` (`src/app/sitemap.ts`) | Present, but **from a hand-kept list** (`src/lib/guides.ts`). `/privacy` and `/terms` missing. Would not pick up new lessons. |
| `llms.txt` (`public/llms.txt`) | Present. Factual; no list of the key pages besides the guides. |
| JSON-LD, home | WebSite, Organization (name, url, logo), FAQPage. **No `sameAs`, no description, not linked to each other.** |
| JSON-LD, guides | Rich: Organization, Person (author), DefinedTerm, WebPage, CollectionPage, BreadcrumbList, FAQ. |
| IndexNow | Missing. |

No social profile URLs are written in the code: the footer reads them from env vars (`NEXT_PUBLIC_X_URL`,
`NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_YOUTUBE_URL`, `NEXT_PUBLIC_FACEBOOK_URL`),
and none is set locally.

## 5. Lighthouse, home page, mobile

| Category | Score |
|---|---|
| Performance | **38** |
| Accessibility | 96 |
| Best practices | 100 |
| SEO | 100 |

| Metric | Value |
|---|---|
| First Contentful Paint | 3.9 s |
| Largest Contentful Paint | 4.9 s (the `h1` headline) |
| Total Blocking Time | **7,350 ms** |
| Cumulative Layout Shift | 0 |
| Speed Index | 7.3 s |

Performance is held down by JavaScript, not by the HTML: one Next.js chunk takes about 5.0 s of script time and the
3D scenes' bundle (`/mascot/stage.js`) about 2.4 s, on Lighthouse's slowed mobile CPU. About 177 KiB of JavaScript
is unused on first load. Accessibility loses points on colour contrast (the top bar's logo and Get started link,
one section eyebrow). These are design and feature work, outside this change, and listed under "Next" below.

## 6. Fonts and images

- **Fonts:** Google Fonts by name, one stylesheet with `display=swap` and `preconnect` to both Google hosts. Text
  paints at once in a fallback font; Lighthouse's font-display check passes. The stylesheet asks for five families
  (Bricolage Grotesque, Plus Jakarta Sans, Poppins, Big Shoulders Display, Lexend) in many weights; the landing
  uses two. `next/font` is not an option: the simulator draws "Poppins" by name onto canvas textures.
- **Render blocking:** only Next.js's own two CSS chunks. No blocking script.
- **Images:** pass Lighthouse's image checks (webp, sized). The LCP element is text, not an image.

## 7. What this change does

- **Proxy** (`src/proxy.ts`): `/guides` and `/guides/*` already served on the home host with no redirect and no
  login; that is kept and proven below. Added: the IndexNow key file is let through on the home host too, and the
  host split now switches off when one host is the other's `www.` (home on stemgrid.in with the app on
  www.stemgrid.in sent the app's pages back to themselves in a loop).
- **One public address**: `SITE_URL` in `src/lib/hosts.ts` (`NEXT_PUBLIC_HOME_URL`, else `https://stemgrid.in`) is
  used by `metadataBase`, canonicals, Open Graph, robots.txt, the sitemap, structured data and IndexNow.
- **Root metadata** (`src/app/layout.tsx`): title template `%s | StemGrid` with the old title as default; Open
  Graph and X defaults without an address. Every page title trimmed to its bare name. `/`, `/start`, `/privacy`
  and `/terms` set their own canonical and Open Graph `url`.
- **robots.txt**: Bingbot added by name (the AI crawlers were already there).
- **sitemap.xml**: built from the files that exist: `public/guides/*.html` (dated by each page's `dateModified`,
  left out if `noindex`) and `content/learn/*.mdx` (front matter `slug`, `updated`, `draft`), plus `/`, `/privacy`
  and `/terms`. The hand-kept list `src/lib/guides.ts` is removed.
  (Later the same day the lessons became typed files in `src/content/guides/`; the sitemap now lists the live ones
  from that registry. See `docs/guides/WRITING.md`.)
- **llms.txt**: rewritten plainly: what StemGrid is, who it is for, the key pages, and that /guides holds free
  electronics lessons.
- **Home JSON-LD**: Organization (with description, and `sameAs` from the social env vars when set) and WebSite,
  linked by `@id`.
- **IndexNow**: key file `public/10dffd5b3e12553d99ac2b5bf7b09a6b.txt` and `scripts/indexnow.ts` (POST to Bing,
  `--dry-run`, `--sitemap`). Not run.

### Proof (curl, local production build with home host stemgrid.in and app host simulator.stemgrid.in)

```
Host stemgrid.in   /guides                                 200, no redirect
Host stemgrid.in   /guides/what-is-a-resistor              200, no redirect, 1,703 words in raw HTML:
                   "A resistor is a small part that holds back how much electric current flows in a circuit."
Host stemgrid.in   /guides/resistors                       200, no redirect
Host stemgrid.in   /robots.txt, /sitemap.xml, /llms.txt    200, no redirect
Host stemgrid.in   /10dffd5b3e12553d99ac2b5bf7b09a6b.txt    200, no redirect
Host stemgrid.in   /learn                                  307 to the app host (unchanged)
Host simulator...  /learn                                  307 to /login?next=/learn (signed-in lesson player, unchanged)
Host simulator...  /guides/what-is-a-resistor              308 to stemgrid.in (one address per guide, unchanged)
```

With home stemgrid.in and app www.stemgrid.in: www `/`, `/privacy` and the guides answer 200 and www `/learn`
goes to `/login`; before the fix www `/learn` redirected to itself.

## 8. Do by hand

1. **Pick one host and make the other redirect to it.** The code names `https://stemgrid.in`; Vercel sends it to
   www. Either:
   - in Vercel, Domains: make `stemgrid.in` the primary domain and redirect `www.stemgrid.in` to it (recommended:
     the guides, share pictures and llms.txt already say stemgrid.in). Signed-in learners on www sign in once
     more, as their session cookie belongs to www. Then set `NEXT_PUBLIC_APP_URL=https://stemgrid.in` so email
     links skip the redirect; or
   - keep www and set `NEXT_PUBLIC_HOME_URL=https://www.stemgrid.in` in Vercel, then change the guides' canonicals,
     Open Graph and JSON-LD addresses and `public/llms.txt` to www.
2. **Social profiles:** set `NEXT_PUBLIC_X_URL`, `NEXT_PUBLIC_LINKEDIN_URL` and `NEXT_PUBLIC_INSTAGRAM_URL` (and
   YouTube or Facebook if there are any) in Vercel and redeploy; they become the Organization's `sameAs` and the
   footer's links.
3. **Google Search Console:** add a Domain property for `stemgrid.in` (one DNS TXT record), submit
   `https://stemgrid.in/sitemap.xml`, and inspect `/guides/what-is-a-resistor`.
4. **Bing Webmaster Tools:** import the site from Search Console, submit the sitemap. After the next deploy, check
   that `https://stemgrid.in/10dffd5b3e12553d99ac2b5bf7b09a6b.txt` answers 200, then run
   `node scripts/indexnow.ts --sitemap` from `apps/stemgrid`.

Checked, nothing to do: production answers crawlers with 200 and sends no `X-Robots-Tag` header.

## 9. Next (not in this change)

- Home page performance: load the 3D scenes after first paint or on interaction, and split the large first-load
  chunk; target Total Blocking Time under 600 ms on mobile.
- Colour contrast on the top bar's logo, Get started link and section eyebrows.
- Trim the Google Fonts request to the families and weights each page uses.
- Add dates (`dateModified`) to `/guides` and `/guides/resistors` so the sitemap can date them.
