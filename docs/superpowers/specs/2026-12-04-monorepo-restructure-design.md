# Monorepo restructure: StemGrid becomes the main app

Date: 2026-12-04 · Status: awaiting approval

## Intent

StemGrid's core product is the Duolingo-style app for learning electronics: the landing page, onboarding,
sign-up and login, the home path, lessons, streaks, leagues, projects and profile. The 3D simulator is a tool
**inside** that product, used wherever a lesson or project needs it. It has no sign-up of its own.

Today the repo says the opposite: `apps/simulator` holds the landing page, accounts, onboarding, TinkerAI and
the course *and* the simulator. This restructure makes the folders match the product, so the next projects
(the electronics parts library and the new onboarding) are built in the right place.

This is project 1 of 3:
1. **This restructure.** No visible change.
2. The electronics parts list, the 3D parts library (real but friendly) and a small circuit engine.
3. The onboarding and sign-up flow with Max, sound and the first build.

## Target layout

```
apps/
  stemgrid/    NEW, the main app. Everything in today's apps/simulator except the simulator itself.
  simulator/   Only the simulator: a stand-alone page that mounts the simulator package (for building and
               testing the simulator on its own). No accounts, no Supabase.
  lab/         Renamed from apps/web: the Lab on Wheels site (lab.stemgrid.in). Content unchanged.
  portal/      Unchanged, except it uses the simulator package instead of copying files.
packages/
  simulator/   NEW, @stemgrid/simulator: the engine and a plain React host. Used by stemgrid, simulator, portal.
  mascot/      NEW, Max's source, copied in from the stemgrid-app repo (mascot/). Builds the stage.js the
               landing page loads.
  tokens/      Unchanged.
```

## Approaches considered

- **A. The simulator becomes a shared package (chosen).** The engine lives in `packages/simulator`. The main
  app shows it at `/simulator`, `/simulator/[id]`, inside tutorials and (later) inside onboarding.
  One login, one deployment, and saving works exactly as now. It also removes the portal's copy script
  (`apps/portal/scripts/copy-sim.mjs`), which today copies the engine out of `apps/simulator`.
- B. The simulator stays its own website (simulator.stemgrid.in) and the app embeds it in a frame. Rejected:
  two deployments, a login shared through a cross-subdomain cookie, saving through messages between the two
  sites, and a slower onboarding.
- C. The main app keeps its own copy of the engine. Rejected: two copies drift apart.

The user picked A and the name `apps/stemgrid`.

## What moves where

### packages/simulator (`@stemgrid/simulator`)
- From `apps/simulator/src/simulator/`: `engine.js`, `engine.d.ts`, `markup.js`, `styles.js`.
- A plain React host component (split out of today's `SimulatorHost.tsx`): adds the style tag, sets the markup,
  calls `startSimulator(opts)`, calls `stop()` on unmount, and hands the `Simulator` handle to its parent. It
  knows nothing about accounts, Supabase, drafts or projects.
- `Tutor.tsx` + `tutor.module.css` and the tutorial step logic from `src/lib/tutorials.ts` (step types,
  `currentStep`, `PARTS`, checks), because they talk to the engine's TUTOR HOOKS. Fetching tutorial rows from
  Supabase stays in the main app.
- The simulator's pictures (`public/assets/modules`, `public/assets/products`). The engine loads them from
  `/assets/` (`IMG = '/assets/'`), so every app that shows the simulator must serve them at that path.
  How they get into each app's `public/` (a small copy step at dev/build time, gitignored, as the portal does
  now, or another way) is the builder's call.
- three.js stays pinned at **0.160.0**, now as the package's dependency.

### apps/stemgrid (the main app)
Everything else from `apps/simulator`, with `git mv` so history is kept:
- `src/app/`: `page.tsx` + `landing.module.css`, `layout.tsx`, `ViewportGuard.tsx`, icons, `(auth)/`, `(app)/`
  (onboarding, projects, profile, tinkerai, course), `auth/callback`, `api/contact`, and the `simulator/` routes.
  The routes now render the package's host.
- `src/landing/`, `src/ui/`, `src/lib/` (minus what moved to the package), `src/proxy.ts`.
- The account side of `SimulatorHost.tsx` (autosave, retries, thumbnails, guest draft, `?claim=1`, the account
  menu portal, Ctrl/⌘+S) becomes main-app code that wraps the package's host. Behaviour stays identical.
- `public/mascot/`, `public/brand/`, `public/assets/landing/`, `public/assets/tinkerai/`, `qbitio-logo.png`.
- `supabase/` (config and the single migration history, including the portal's migrations).
- `.env.example`, `.env.local` (local only, never committed), `CLAUDE.md`, `README.md`, `AGENTS.md`.
- Dev server stays on **port 3001**, so every existing local URL and env default keeps working.
- Package name `stemgrid`.

### apps/simulator (only the simulator)
- A minimal Next.js app: one page that mounts the package's host full screen, with the same demo modes
  (`?demo`, `?demo=parts`) so the simulator can be built and checked without the main app.
- No Supabase, no accounts, no landing page. Dev port **3003**. Not deployed for now.
- Keeps the `legacy/` prototype folder.

### apps/lab (renamed from apps/web)
- `git mv apps/web apps/lab`, package name `lab`. Content and behaviour unchanged.
- Its link to the app keeps reading `PUBLIC_SIMULATOR_URL` (renaming that variable is a non-goal).

### apps/portal
- Imports the engine from `@stemgrid/simulator` instead of copying it. Delete `scripts/copy-sim.mjs` and the
  generated `src/simulator/engine/` copy. It still needs the pictures at `/assets/` (see above).
- Its tutorial checks (`apps/portal/src/lib/tutorials.ts`) must stay in step with the step format. If they can
  import it from the package now without changing behaviour, do that; otherwise leave them and update the
  pointer comments.
- Update docs and scripts that point at `apps/simulator/supabase` to `apps/stemgrid/supabase`
  (`CLAUDE.md`, `DEPLOYMENT.md`, `scripts/local.mjs`).

### packages/mascot
- Copy `C:\Users\Nikhil\Desktop\stemgrid-app\mascot` in (source, build scripts, exports, `mascot.html`;
  not `node_modules`). Its build writes `stage.js` into `apps/stemgrid/public/mascot/` (today it is built in
  the other repo and copied by hand; `src/landing/stage.ts` holds the `?v=` cache buster, keep that working).
- The stemgrid-app repo itself is left untouched.

### Root
- `package.json` scripts: `dev` runs stemgrid + lab, plus `dev:app` (stemgrid), `dev:sim` (stand-alone
  simulator), `dev:lab`, `dev:portal`; `build` builds all four apps.
- Update `CODEBASE.md`, every `CLAUDE.md`/`README.md` that names the old folders, and the pointer comments in
  code (`links.ts`, `site.ts`, the portal's tutorials comments).

## Deployment

- The Vercel project serving stemgrid.in and simulator.stemgrid.in: root directory changes from
  `apps/simulator` to `apps/stemgrid`, with "include files outside the root directory" on (it now needs
  `packages/`). Env vars and domains are unchanged. **The user makes the dashboard changes**; the
  implementation gives the exact steps.
- The Lab on Wheels project: root directory `apps/web` → `apps/lab`.
- The portal project: still includes files outside its root (now for `packages/simulator`).
- `apps/simulator` is not deployed.
- Supabase: same project, migrations now pushed from `apps/stemgrid`.

## Goals
- Folders match the product: `stemgrid` is the main app, `simulator` holds only the simulator.
- One copy of the engine, used by the main app, the stand-alone simulator and the portal.
- All four apps build (`pnpm build`) and run.

## Non-goals
- No visible or behaviour change anywhere: same pages, URLs, domains, logins, saving, demo iframe, course
  turntable, TinkerAI and portal.
- No renaming of env vars, no domain changes, no new features, no redesign.
- Deciding the main app's long-term domain (simulator.stemgrid.in no longer fits its name). Later.

## Anti-goals (a failure even if it builds)
- Losing git history of moved files (use `git mv`).
- Breaking the landing page's scroll demo: it loads `/simulator?demo` in an iframe and drives
  `window.__sgDemo`, so it must stay same-origin on the main app.
- Breaking the portal's simulator, or guest drafts, `?claim=1`, autosave or tutorials.
- Leaving any doc pointing at a folder that no longer exists.

## How to check it
- `pnpm build` at the root passes for stemgrid, simulator, lab and portal.
- By hand, on the main app (localhost:3001): the landing page with every Max scene and the scroll demo; login and
  sign-up; a guest build, then sign in with `?claim=1`; autosave of a signed-in build; `/simulator/[id]`;
  a TinkerAI tutorial; the course turntable; the contact API.
- The stand-alone simulator (localhost:3003) opens, and `?demo` works.
- The lab site builds and its link to the app works; the portal's simulator view works.

## Left to the builder
- How the simulator pictures reach each app's `public/assets/`.
- The exact split line inside `SimulatorHost.tsx` between the package's host and the main app's wrapper, as
  long as behaviour is identical.
- Whether the package ships source (transpiled by each Next app via `transpilePackages`) or a build step.
- The order of the moves, as long as each commit leaves the repo building.
