# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

See also `AGENTS.md`, which `next dev` writes: this Next.js version (16.x) may differ from what you know, so check the guides in `node_modules/next/dist/docs/` before using Next.js APIs.


## What this is

**StemGrid is the core product**: a fun, daily way to learn electronics, with Max the mascot. This app (`apps/stemgrid`) is the main app: the landing page, sign-up and login, onboarding, projects, profile, TinkerAI tutorials, the course page and the contact API. The 3D simulator of the StemGrid Quark kit is a tool *inside* it: the engine lives in the shared package `packages/simulator` (`@stemgrid/simulator`), and this app shows it at `/simulator` and `/simulator/[id]`.

It's a Next.js (App Router, Turbopack) app. Its routes:
- `/` (`src/app/page.tsx` + `landing.module.css`): the landing page, one full screen per section with snap scrolling (`src/landing/SmoothScroll.tsx`, every section marked `data-snap`): `TopBar`, `Hero` (Max floats among little electronics characters and plugs a cable into each; reaching for "Get started" powers them all), `Meet` (Max introduces himself over three lines and builds a robot), `Hop` (Max hops along FUN. EASY. REAL.), `Streak`, `Leagues` (eight weekly leagues), `Fly` (the apps are coming), `Finale` (Max in an atom of parts) and `Footer` (its links come from env vars, `src/lib/links.ts`; a blank one is hidden). Plus Jakarta Sans; the simulator itself stays on Poppins. All the 3D scenes are one bundle, `public/mascot/stage.js`, built from `packages/mascot` (`pnpm --filter @stemgrid/mascot build:stage`; then raise `?v=` in `src/landing/stage.ts`). It carries its own, newer three.js and is loaded at run time, so it never mixes with the engine's. `CanvasGuard.tsx` stops the scenes' canvases offering "Save image as". The older landing sections (`BuildDemo`, `Problem`, `Partners`, `Membership`, `Swirl`, `Scrub`, `HeroGrid`) are still in `src/landing/` but not on the page. Membership copy shows advantages only, never prices, the price lock or discounts.
- `/start` (`src/app/start/`, `src/onboard/`): the guest onboarding, modelled on Duolingo (design in `docs/superpowers/specs/2026-12-04-onboarding-design.md`). The landing's "Get started" links here. Max says hi, a few tap-only questions, a five-exercise lesson on four parts, then a real 3D build (LED + resistor + 9 V battery on a breadboard, solved by `@stemgrid/circuit`), rewards (XP, Maker level, streak, streak goal), and only then "Save your progress". Its 3D is `public/mascot/onboard.js` (`pnpm --filter @stemgrid/mascot build:onboard`; then raise `?v=` in `src/onboard/stage.ts`). Guest progress lives in `localStorage['sg:learner']` (`src/lib/learner.ts`); after sign-up `/start/saved` hands it to the `claim_guest_progress` RPC, which validates it into `learner_progress` (users can read their own row; writes only through the RPC). In development `/start?at=<screen>` jumps to a screen.
- `/simulator` (new build) and `/simulator/[id]` (a saved project): the simulator. Account pages are described under "Accounts and saved projects" below.
- `/dev/parts` (`src/app/dev/parts/`): the gallery of real hobby-electronics parts from `@stemgrid/parts` and live circuits run by `@stemgrid/circuit` (`demos.ts`). Development only: it is "not found" in production. These parts (not the Quark kit) are what the onboarding and lessons build with. three.js here is the app's own `^0.187`, the same as Max; the kit simulator keeps its 0.160 inside `@stemgrid/simulator`.

## Commands

- This app is `apps/stemgrid` in the StemGrid pnpm monorepo (`Desktop/Stemgrid`). The other apps: `apps/lab` (the Astro Lab on Wheels site), `apps/portal` (the institute portal) and `apps/simulator` (the simulator on its own, for testing). Install with `pnpm install` at the repo root.
- `pnpm dev` (in this folder, or `pnpm dev:app` at the root) starts the dev server at http://localhost:3001. `pnpm dev` at the root runs this and the Lab site (:4321).
- `pnpm build` creates a production build and also type-checks. `pnpm start` serves that build.
- `next.config.ts` calls `copyAssets()` from `@stemgrid/simulator/copy-assets` on every dev start and build, which copies the simulator's part pictures from `packages/simulator/assets` into `public/assets/modules` and `public/assets/products` (gitignored).
- There is no linter or test suite. To check a change, test it by hand in the browser.

Poppins loads from Google Fonts by name in `src/app/layout.tsx`. Don't switch it to `next/font`: the simulator draws "Poppins" by name onto canvas textures.

## The simulator in this app

The engine, its architecture and the rules for editing it are in `packages/simulator/README.md`; read that before changing the simulator, and change it there (the portal and the stand-alone simulator use the same package).

`src/simulator/SimulatorHost.tsx` (rendered by `src/app/simulator/page.tsx` and `src/app/simulator/[id]/page.tsx`) is the client component that hosts it. On mount it adds the `<style>` tag, sets the host div's innerHTML, and calls `startSimulator()` (all imported from `@stemgrid/simulator`). On unmount it calls `stop()` and removes both. The simulator's CSS styles `html`, `body` and every `button` globally, so it must only be on the page while `/simulator` is mounted. Don't import it as a global stylesheet. `SimulatorHost` also owns saving (below). `/simulator?demo=parts` is the Course page's turntable (`src/app/(app)/course/Explorer.tsx` embeds it); new parts show up there once they're in the engine's `MODULES`; add them to `course/parts.ts` too.

## Accounts and saved projects (Supabase)

- The Supabase project is **stemgrid** (ref `otynoieladqnxrhkfhfs`, ap-south-1). Its schema lives in `supabase/migrations/`; apply it with `supabase db push`. Auth settings live in `supabase/config.toml`; apply them with `supabase config push`. (CLI 2.106 fails on the storage section, so set `[storage] enabled = false` temporarily, push, then put it back.)
- Env vars go in `.env.local` (see `.env.example`): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, plus `SUPABASE_DB_PASSWORD` for the CLI. Set `NEXT_PUBLIC_APP_URL` in production so email links point at the right host.
- Tables:
  - `profiles` (one per auth user, created by the `handle_new_user` trigger; `onboarded` flips at the end of `/onboarding`)
  - `projects` (`data` jsonb = `serialize()` output, `thumbnail_path` in the public `thumbnails` bucket)
  - RLS limits every row and storage file (`<uid>/...`) to its owner.
  - RPCs: `username_available`, `delete_my_account`.
- Clients:
  - `src/lib/supabase/client.ts` for the browser.
  - `src/lib/supabase/server.ts` for the server: `getSession()` returns user + profile and is cached per request.
  - Client-side project CRUD and the guest draft store are in `src/lib/projects.ts`.
- `src/proxy.ts` (Next 16's renamed middleware):
  - refreshes the session
  - sends signed-out visitors on `/projects`, `/profile` and `/onboarding` to `/login?next=…`
  - sends signed-in users who haven't onboarded to `/onboarding`
- `src/app/auth/callback/route.ts` swaps the code for a session. Google / Apple sign-in, email confirmation and password reset all land there.
- Routes:
  - `(auth)/`: login, signup, forgot-password, reset-password (Server Actions in `actions.ts`; learner forms in `learner.tsx`, the institution enquiry in `forms.tsx`)
  - `(app)/`: onboarding, projects, profile
  - The learner auth pages (login, signup, forgot/reset password; forms in `(auth)/learner.tsx`) use `src/ui/AuthCard.tsx` + `signin.module.css`, in the onboarding's Duolingo-style look: a white page, a close button and a Log in / Sign up switch on top, one narrow column, Max (the onboarding's `MaxProvider`/`Say`) greeting from above and reading out any error in a rose bubble, the onboarding's chunky red button, then OR and Google / Apple side by side. `/signup` is for learners only. `/signup?as=institution` (linked from the footer and the onboarding) is a separate page, `InstitutionFlow` in `(auth)/forms.tsx`, still on `src/ui/AuthSplit.tsx` + `auth.module.css` (red panel with three step cards): a three-step enquiry form (institution, point of contact, needs), not an account: `submitEnquiry` inserts into `institution_enquiries` (insert-only RLS; the team reads rows in the Supabase dashboard and tracks `status`/`notes`), returns a reference like `SG-7KQ2MX`, and emails the team through Resend when `RESEND_API_KEY`, `ENQUIRY_NOTIFY_TO` and `ENQUIRY_NOTIFY_FROM` are set. The proxy lets signed-in users open `/signup?as=institution`.
  - `src/app/api/contact/route.ts`: the business contact form on lab.stemgrid.in (`apps/lab/src/components/Contact.astro`, five fields) posts here cross-origin (CORS allows lab.stemgrid.in, stemgrid.in, www, localhost:4321 and optional `CONTACT_ALLOWED_ORIGIN`). It inserts into `business_contacts` (insert-only RLS, same pattern as enquiries) and emails the team with the same Resend env vars.
  - Projects and profile share `src/ui/ui.module.css` (same look as the auth pages: Plus Jakarta Sans, white and zinc surfaces, hairline borders, red only as an accent), `AppNav` and `Avatar`; profile is a settings layout (`.panel` rows: title on the left, `.panelBody` card on the right). `/onboarding` has its own page and styles (`onboarding/onboarding.module.css`): one centred card on a soft red glow with a step pill above it. Social sign-in goes through `signInWithProvider` (`google` or `apple`). In production a button only shows when its provider is switched on in Supabase (`providersOn()` in `src/lib/origin.ts` reads `/auth/v1/settings`); in development both always show, and pressing one that is off brings you back with Max saying so. Switch them on in the Supabase dashboard (Authentication → Providers); Apple needs an Apple Developer account and its client secret expires every 6 months.
- `/simulator` is a new build; `/simulator/[id]` opens a saved one. Both render `src/simulator/SimulatorHost.tsx`, which owns saving:
  - **Signed in**: autosave about 1.5 s after a change, plus a 5 s poll, because knob drags in 3D don't always call `changed()`. Retries with backoff. Ctrl/⌘+S saves. Thumbnails upload at most every 30 s and on leave. The first change to a new build creates the row and `history.replaceState`s to `/simulator/<id>`.
  - **Guests**: the build is kept in `localStorage['sg:draft']`. Save/Sign in goes to `/login?next=/simulator?claim=1`, and `?claim=1` turns the draft into a project. A plain `/simulator` visit with a draft offers to restore it.
  - The app bar's account menu is a React portal into `#acct`; its styles (`.acct-*`, `.sg-modal`, the `#saveState` pill) are in `styles.js`.
- Before launch, set up custom SMTP in Supabase: the built-in mailer only sends a few emails an hour.

## TinkerAI (guided tutorials)

No real AI: scripted tutorials that feel like a tutor.
- Data: `tutorials` (published rows readable by anyone) and `tutorial_progress` (own rows) in migration `20261129100000_tinkerai_tutorials.sql`, which also seeds the first tutorial (`led-ultrasonic`); `20261130100000_tinkerai_more_tutorials.sql` adds eight more (hello-oled, night-light, knob-colours, button-light, doorbell, parking-sensor, thermometer, servo-knob), inserted `on conflict (slug) do nothing`. The StemGrid team adds and edits tutorials on the portal console's **Tutorials** page (`apps/portal`, service role). The step format is documented at the top of `src/lib/tutorials.ts`; the console's checks (`apps/portal/src/lib/tutorials.ts`) must stay in step with it.
- `/tinkerai` (`(app)/tinkerai/`): the gallery (level tabs, search, part filter, sort incl. "by components"); cards link to `/simulator?tutorial=<slug>`. Each card shows `public/assets/tinkerai/<slug>.webp`, the finished build rendered by the simulator (960×600, `snapshot(960, 600)`), and falls back to the drawn parts picture when there is none (new tutorials from the console). They were rendered by `load()`ing each build: plate at 0,0; Quark at lx −1.5, lz 2.5; the first module at −0.5, −4.5 wired to Quark port index 2, a second at 4.5, −3.5 to port 3; ultrasonic `state.distance` 12; camera pos [5.4, 18.5, 12.4], target [0.6, 0, −0.9]. Re-render them the same way if the 3D look changes.
- In the simulator, `SimulatorHost` with a `tutorial` prop turns off autosave and drafts and mounts `src/simulator/Tutor.tsx` (portal into `#stage`): the Next step card, the progress panel, a beacon, and on "add" steps a hand that shows the part being dragged from the library (dark red pulsing outline, `.item.tut` in `styles.js`) onto the table. When the library is closed (either layout) the hand taps the Parts button (`#partsFab`, also outlined) instead, and opening the library scrolls to the part (`scrollToTut`). While the panel is open the Parts dock moves left of it. The current step is always the first one not done (`currentStep`), from `sim.tutor.inspect()` polled every 250 ms, so undoing a step goes back to it. The engine side is the **TUTOR HOOKS** section of `engine.js` (in `packages/simulator`) (`inspect`, `highlightPart`, `pointAt`, `setCode` read-only, `markLines`, `openCode`). At the end the code unlocks and signed-in students can save the build as a project.

## Hosting and the services site

This app is served on **two domains from one deployment**:
- **stemgrid.in** (`NEXT_PUBLIC_HOME_URL`): the main StemGrid site. It serves only the landing page `/` (plus `/api/*` and the landing demo iframe `/simulator?demo`, which must stay same-origin).
- **simulator.stemgrid.in** (`NEXT_PUBLIC_APP_URL`): login, signup, the simulator, projects, profile. All sessions live here.

`splitHosts()` at the top of `src/proxy.ts` does the routing: any other path on stemgrid.in (or www) redirects to the same path on simulator.stemgrid.in, and `/` on simulator.stemgrid.in redirects to stemgrid.in. Links between the two go through `src/lib/hosts.ts` (`appHref()` for links into the app from the landing, `HOME_HREF` for "home" links on app pages). With both env vars unset (dev), everything stays relative on localhost:3001 and the proxy does no host routing.

The Lab on Wheels services site (`apps/lab`) is on **lab.stemgrid.in**. Its top bar links here through `PUBLIC_SIMULATOR_URL` (defaulting to `http://localhost:3001` in dev). This landing page links to it via `SITE_URL` in `src/app/page.tsx` (`NEXT_PUBLIC_SITE_URL`, defaulting to `http://localhost:4321` in dev and `https://lab.stemgrid.in` in production).
