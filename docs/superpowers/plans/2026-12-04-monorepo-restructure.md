# Monorepo Restructure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the folders match the product: `apps/stemgrid` is the main app, `packages/simulator` holds the one copy of the engine, `apps/simulator` is only the simulator, `apps/web` becomes `apps/lab`, Max's source lives in `packages/mascot`. No visible change.

**Architecture:** Pure moves with `git mv`, plus one new workspace package (`@stemgrid/simulator`) that the main app, the stand-alone simulator and the portal import through `transpilePackages`. The engine's pictures live in the package and a small script copies them into each app's `public/assets/` at dev/build time (gitignored), the pattern the portal already uses. Each task leaves the repo building.

**Tech Stack:** pnpm workspaces, Next.js 16.4.6 (App Router, Turbopack), React 19.3.1, three.js 0.160.0 (engine), Astro 7 (lab), esbuild (mascot).

**Spec:** `docs/superpowers/specs/2026-12-04-monorepo-restructure-design.md`

## Global Constraints

- No visible or behaviour change anywhere: same pages, URLs, domains, logins, saving, demo iframe, course turntable, TinkerAI and portal.
- Move files with `git mv` so history is kept. Never copy-then-delete a tracked file.
- No env var renames, no domain changes, no new features.
- three.js stays pinned at exactly `0.160.0` (now a dependency of `@stemgrid/simulator`).
- Ports: stemgrid **3001** (unchanged), portal **3002** (unchanged), stand-alone simulator **3003**, lab 4321 (unchanged).
- Package names: `stemgrid`, `simulator`, `lab`, `portal`, `@stemgrid/simulator`, `@stemgrid/mascot`.
- The engine loads pictures from `/assets/` (`IMG = '/assets/'` in engine.js): every app showing the simulator must serve `public/assets/modules` and `public/assets/products`.
- There is no test suite. A task's check is: `pnpm install` clean, the named app(s) `pnpm build` pass (this also type-checks), and the listed by-hand checks in the browser.
- Commit after every task, message ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Landing scroll demo**: `/` loads `/simulator?demo` in an iframe and drives `window.__sgDemo`; it must still build and undo the parking sensor when scrolling both ways. (Task 4 by-hand check.)
2. **Guest draft → sign in → `?claim=1`**: a guest build must become a project after sign-in. (Task 4 by-hand check.)
3. **Missing part pictures**: a fresh clone (copies not yet made) must still get pictures on first `pnpm dev`/`pnpm build`, in every app. Check by deleting the copied folders first. (Tasks 2, 3, 5.)
4. **Portal simulator**: student build autosaves to `student_projects`; teacher opens read-only. (Task 3 by-hand check.)
5. **Strict Mode double mount**: the engine's global style tag must not be left behind or doubled (one `style[data-stemgrid="simulator"]` in `<head>` on `/simulator`, none after navigating away). (Task 4 and 5 checks.)

---

### Task 1: Rename apps/web to apps/lab

**Files:**
- Move: `apps/web/` → `apps/lab/`
- Modify: `apps/lab/package.json` (`"name": "lab"`), root `package.json` scripts, `apps/lab/src/lib/site.ts` (comment only)

- [ ] **Step 1:** `git mv apps/web apps/lab`; set `"name": "lab"` in `apps/lab/package.json`.
- [ ] **Step 2:** Root `package.json`: replace every `--filter web` with `--filter lab`; rename `dev:web`/`build:web` to `dev:lab`/`build:lab`; `preview` filters `lab`.
- [ ] **Step 3:** Run `pnpm install` at the root, then `pnpm --filter lab build`. Expected: Astro build completes, `apps/lab/dist/` written.
- [ ] **Step 4:** Commit: `Rename apps/web to apps/lab (Lab on Wheels site)`.

### Task 2: Create @stemgrid/simulator and point today's app at it

**Files:**
- Create: `packages/simulator/package.json`, `packages/simulator/src/markup.d.ts`, `packages/simulator/src/styles.d.ts`, `packages/simulator/src/types.ts`, `packages/simulator/src/SimulatorCanvas.tsx`, `packages/simulator/scripts/copy-assets.mjs`, `packages/simulator/README.md`
- Move: `apps/simulator/src/simulator/{engine.js,engine.d.ts,markup.js,styles.js}` → `packages/simulator/src/`; `apps/simulator/public/assets/{modules,products}` → `packages/simulator/assets/`
- Modify: `apps/simulator/package.json`, `apps/simulator/next.config.ts`, `apps/simulator/.gitignore`, `apps/simulator/src/lib/types.ts`, every file importing `@/simulator/engine|markup|styles` (`SimulatorHost.tsx`, `Tutor.tsx`, `src/lib/tutorials.ts`, any other hit of `grep -rn "@/simulator/\(engine\|markup\|styles\)" apps/simulator/src`)

**Interfaces:**
- Produces (package `exports` map):
  - `@stemgrid/simulator/engine` → `src/engine.js` with types `src/engine.d.ts`: `startSimulator(opts?: { onChange?: () => void }): Simulator`, types `Simulator`, `Tutor`, `TableFacts`, `PointSpec` (unchanged).
  - `@stemgrid/simulator/markup` → `src/markup.js` (default export `string`), `@stemgrid/simulator/styles` → `src/styles.js` (default export `string`).
  - `@stemgrid/simulator/types` → `src/types.ts`: `BuildData` (moved from `apps/simulator/src/lib/types.ts`, unchanged shape; `engine.d.ts` imports it from `./types` instead of `@/lib/types`). The app's `lib/types.ts` re-exports it: `export type { BuildData } from '@stemgrid/simulator/types'`.
  - `@stemgrid/simulator/canvas` → `src/SimulatorCanvas.tsx`: `export default function SimulatorCanvas(props: { onReady?: (sim: Simulator) => void }): JSX.Element` — a `'use client'` full-screen host with no accounts: on mount appends `<style data-stemgrid="simulator">` with `styles`, sets the host div's `innerHTML = markup`, calls `startSimulator()`, calls `onReady(sim)`; on unmount `sim.stop()`, clears the div, removes the style. Strict Mode safe.
  - `packages/simulator/scripts/copy-assets.mjs <publicDir>`: replaces `<publicDir>/assets/modules` and `<publicDir>/assets/products` with fresh copies from `packages/simulator/assets/`. Exits non-zero with a clear message if the source is missing.
- `package.json`: `"name": "@stemgrid/simulator"`, `"private": true`, `dependencies: { "three": "0.160.0" }`, `peerDependencies: react, react-dom`.

- [ ] **Step 1:** `git mv` the four engine files and the two asset folders into the package. Write the package files above. Change `engine.d.ts`'s `BuildData` import to `./types`.
- [ ] **Step 2:** In `apps/simulator`: add `"@stemgrid/simulator": "workspace:*"` to dependencies and drop `three` (now from the package); `next.config.ts` gets `transpilePackages: ['@stemgrid/simulator']`; scripts `"predev": "node ../../packages/simulator/scripts/copy-assets.mjs public"` and the same as `"prebuild"`; `.gitignore` adds `/public/assets/modules/` and `/public/assets/products/` with a comment naming the script.
- [ ] **Step 3:** Replace the imports: `@/simulator/engine` → `@stemgrid/simulator/engine`, `@/simulator/styles` → `@stemgrid/simulator/styles`, `@/simulator/markup` → `@stemgrid/simulator/markup`. `SimulatorHost.tsx` keeps all of its own logic (saving, drafts, claim, account menu): only its imports change. `SimulatorCanvas` is not used by this app.
- [ ] **Step 4:** Run `pnpm install`, then delete `apps/simulator/public/assets/modules` and `products` if present, then `pnpm --filter simulator build`. Expected: prebuild prints the copy, build passes, the two folders exist again and `git status` does not list them.
- [ ] **Step 5:** By hand (`pnpm --filter simulator dev`, http://localhost:3001/simulator): parts library shows pictures; drag a module, cable it, run example code; `/simulator?demo=parts` turntable shows a part. Exactly one `style[data-stemgrid="simulator"]` in `<head>`.
- [ ] **Step 6:** Commit: `Move the simulator engine into @stemgrid/simulator`.

### Task 3: Portal uses the package

**Files:**
- Delete: `apps/portal/scripts/copy-sim.mjs`, the generated `apps/portal/src/simulator/engine/` (gitignored, delete from disk)
- Modify: `apps/portal/package.json` (dependency + predev/prebuild), `apps/portal/next.config.ts` (`transpilePackages`), `apps/portal/.gitignore`, `apps/portal/src/simulator/PortalSimulatorHost.tsx` (imports), `apps/portal/src/lib/types.ts` if it declares `BuildData` (re-export from the package only if the shape is identical; otherwise leave it)

**Interfaces:**
- Consumes: Task 2's `@stemgrid/simulator/{engine,markup,styles}` and `scripts/copy-assets.mjs`.

- [ ] **Step 1:** Add `"@stemgrid/simulator": "workspace:*"`; `predev` becomes `node ../../packages/simulator/scripts/copy-assets.mjs public`; `prebuild` becomes `node scripts/guard-build.mjs && node ../../packages/simulator/scripts/copy-assets.mjs public`. `transpilePackages: ['@stemgrid/simulator']`. `.gitignore`: drop `/src/simulator/engine/`, keep/adjust the assets lines.
- [ ] **Step 2:** `PortalSimulatorHost.tsx` imports from `@stemgrid/simulator/engine|styles|markup`; replace the comment about copy-sim with one about the package. Delete `copy-sim.mjs` and `src/simulator/engine/`.
- [ ] **Step 3:** `pnpm install`; delete `apps/portal/public/assets/{modules,products}`; `pnpm --filter portal build`. Expected: passes (note `guard-build.mjs` may require its env; if it blocks a local build, run what DEPLOYMENT.md says for a local build and record it).
- [ ] **Step 4:** By hand (`pnpm portal:local` or `pnpm dev:portal` per `apps/portal/CLAUDE.md`): a student's simulator autosaves; a teacher opens a student build read-only; pictures load.
- [ ] **Step 5:** Commit: `Portal imports the simulator package instead of copying the engine`.

### Task 4: apps/simulator becomes apps/stemgrid

**Files:**
- Move: `apps/simulator/` → `apps/stemgrid/` (whole folder, one `git mv`). `legacy/` goes along for now; Task 5 moves it to the new `apps/simulator/`.
- Modify: `apps/stemgrid/package.json` (`"name": "stemgrid"`, port stays 3001), root `package.json`, `apps/portal/scripts/local.mjs`, `apps/portal/CLAUDE.md`, `apps/portal/DEPLOYMENT.md`, `apps/portal/src/lib/tutorials.ts` (comment paths)

- [ ] **Step 1:** Make sure no dev server is running (Windows locks `.next`). `git mv apps/simulator apps/stemgrid`; set `"name": "stemgrid"`. Keep the folder `src/simulator/` as it is (it still holds `SimulatorHost.tsx`, `Tutor.tsx`, `tutor.module.css`), so no import paths change.
- [ ] **Step 2:** Root `package.json`: `dev` runs `--filter stemgrid --filter lab`; add `dev:app` / `build:app` (`stemgrid`); `dev:sim` / `build:sim` now filter `simulator` (created in Task 5; leave them pointing there); `build` filters `lab`, `stemgrid`, `portal` (Task 5 adds `simulator`).
- [ ] **Step 3:** Point the portal at the new migration folder: in `scripts/local.mjs` replace the `apps/simulator/supabase` path with `apps/stemgrid/supabase`; same in `CLAUDE.md`, `DEPLOYMENT.md` (including "push migrations from `apps/stemgrid`") and the `tutorials.ts` comment.
- [ ] **Step 4:** `pnpm install`; `pnpm --filter stemgrid build` and `pnpm --filter portal build`. Expected: both pass. `cd apps/stemgrid && supabase migration list` (if the CLI is linked) still lists the same migrations.
- [ ] **Step 5:** By hand on http://localhost:3001: landing page with every Max scene; the scroll demo builds and undoes the parking sensor both ways (Review Focus 1); sign up/log in; as a guest build something, sign in, land on `?claim=1` and get a project (Review Focus 2); signed-in autosave and `/simulator/<id>`; a TinkerAI tutorial to the end; `/course` turntable; POST to `/api/contact` from the lab dev site. Navigate `/simulator` → `/projects`: no simulator style tag left (Review Focus 5).
- [ ] **Step 6:** Commit: `Rename apps/simulator to apps/stemgrid: the main app`.

### Task 5: The stand-alone apps/simulator

**Files:**
- Create: `apps/simulator/package.json`, `apps/simulator/next.config.ts`, `apps/simulator/tsconfig.json`, `apps/simulator/.gitignore`, `apps/simulator/src/app/layout.tsx`, `apps/simulator/src/app/page.tsx`, `apps/simulator/README.md`, `apps/simulator/CLAUDE.md`
- Move: `apps/stemgrid/legacy/` → `apps/simulator/legacy/`

**Interfaces:**
- Consumes: `@stemgrid/simulator/canvas` (`SimulatorCanvas`), `copy-assets.mjs`.

- [ ] **Step 1:** `package.json`: `"name": "simulator"`, scripts `dev: next dev --port 3003`, `build`, `start --port 3003`, `predev`/`prebuild` run copy-assets into `public`; deps `next 16.4.6`, `react`/`react-dom 19.3.1`, `@stemgrid/simulator workspace:*`; same devDependencies as the main app. `next.config.ts`: `reactStrictMode: true`, `transpilePackages`. `tsconfig.json`: copy of the main app's.
- [ ] **Step 2:** `layout.tsx`: loads Poppins from Google Fonts by name (as the main app's root layout does: the engine draws "Poppins" onto canvas textures), the no-zoom viewport from the main app's `src/app/simulator/layout.tsx`, title "StemGrid Simulator". `page.tsx`: renders `<SimulatorCanvas />` full screen. `?demo` and `?demo=parts` work because the engine reads them itself.
- [ ] **Step 3:** `git mv apps/stemgrid/legacy apps/simulator/legacy`. Write README/CLAUDE.md: what this app is (only the simulator, for building and testing it alone; not deployed; no accounts), where the engine lives (`packages/simulator`) and that the engine rules from the old CLAUDE.md now live in `packages/simulator/README.md` (move that section there in Task 7).
- [ ] **Step 4:** Root `package.json`: `build` also filters `simulator`. `pnpm install`; delete `apps/simulator/public/assets/*`; `pnpm --filter simulator build`. Expected: passes.
- [ ] **Step 5:** By hand on http://localhost:3003: the simulator opens with pictures, Poppins on the 3D labels, drag/cable/run works; `/?demo` starts demo mode. The save button/account menu may show inert (no host wiring): acceptable, note it in README.
- [ ] **Step 6:** Commit: `Add the stand-alone simulator app`.

### Task 6: packages/mascot

**Files:**
- Create (copied from `C:\Users\Nikhil\Desktop\stemgrid-app\mascot`): `packages/mascot/{build.mjs,build-stage.mjs,mascot.html,README.md,source/,exports/,concepts/}` — not `node_modules/`, not `references/` (inspiration images, not for shipping), not `package-lock.json`.
- Modify: `packages/mascot/package.json` (`"name": "@stemgrid/mascot"`, scripts), `packages/mascot/build-stage.mjs` (default output), `apps/stemgrid/src/landing/stage.ts` (comment), `apps/stemgrid/src/landing/Hero.tsx` and the other scene comments that say "stemgrid-app repo"

- [ ] **Step 1:** Copy the folders (this is new content for this repo, so a plain copy is right; the other repo stays untouched). `package.json`: `"name": "@stemgrid/mascot"`, `"private": true`, scripts `"build": "node build.mjs"`, `"build:stage": "node build-stage.mjs ../../apps/stemgrid/public/mascot/stage.js"`; keep its `esbuild` and `three ^0.187.0` devDependencies (its own three, never mixed with the engine's 0.160.0).
- [ ] **Step 2:** `build-stage.mjs` default output becomes `../../apps/stemgrid/public/mascot/stage.js`. README: after `build:stage`, raise `?v=` in `apps/stemgrid/src/landing/stage.ts`.
- [ ] **Step 3:** `pnpm install`; `pnpm --filter @stemgrid/mascot build:stage`. Expected: prints the path and size. `git diff --stat apps/stemgrid/public/mascot/stage.js`: either no change or a rebuild of the same source; if it differs, open the landing page and check every scene still works before keeping it, otherwise `git checkout` the file and note why in the commit.
- [ ] **Step 4:** Update the scene comments ("built from the stemgrid-app repo" → "built from packages/mascot").
- [ ] **Step 5:** Commit: `Bring Max's source into packages/mascot`.

### Task 7: Docs, pointers and the full check

**Files:**
- Modify: `CODEBASE.md`, `apps/stemgrid/CLAUDE.md`, `apps/stemgrid/README.md`, `apps/stemgrid/AGENTS.md` (if it names paths), `apps/stemgrid/.env.example` (comments), `apps/stemgrid/src/lib/links.ts` (comment), `apps/lab/src/lib/site.ts` (comment), `packages/simulator/README.md`, `apps/portal/CLAUDE.md`
- Create: `docs/deployment-restructure.md`

- [ ] **Step 1:** `apps/stemgrid/CLAUDE.md`: it is the main app (StemGrid, the core product); the simulator section says the engine lives in `packages/simulator` and is hosted by `src/simulator/SimulatorHost.tsx`; move the engine-only sections ("How the simulator is hosted", "Rules for editing engine.js", "Engine architecture", the `?demo=parts` and DEMO DRIVER notes) into `packages/simulator/README.md` and link to it. Fix every folder name.
- [ ] **Step 2:** `CODEBASE.md`: the apps table (stemgrid, simulator, lab, portal), packages (simulator, mascot, tokens), the cross-links and the folder trees.
- [ ] **Step 3:** Sweep: `grep -rn "apps/web\|apps/simulator\|stemgrid-app\|copy-sim" --include=*.{md,ts,tsx,js,mjs,json,astro,toml} . | grep -v node_modules | grep -v "\.next/" | grep -v "docs/superpowers"`. Expected after fixes: only hits that correctly mean the new stand-alone `apps/simulator`.
- [ ] **Step 4:** `docs/deployment-restructure.md`: the exact Vercel steps for the user: (a) the project serving stemgrid.in + simulator.stemgrid.in: Settings → Build & Deployment → Root Directory `apps/simulator` → `apps/stemgrid`, "Include files outside the root directory" **on**, redeploy; (b) Lab on Wheels project: Root Directory `apps/web` → `apps/lab`; (c) portal: "Include files outside the root directory" stays on; (d) env vars unchanged; (e) Supabase migrations are now pushed from `apps/stemgrid`; (f) merge order: change the Vercel settings right after merging, or the next deploy builds the old path and fails.
- [ ] **Step 5:** Full check from a clean state: stop dev servers; delete every app's `.next` and copied `public/assets/{modules,products}`; `pnpm install`; `pnpm build` at the root. Expected: lab, stemgrid, simulator and portal all pass. Re-run Task 4 Step 5's by-hand list once on the final tree.
- [ ] **Step 6:** Commit: `Update docs for the new layout and add the deployment steps`. Push the branch.

## Calls made while planning (differ from the spec's first draft)

- **TinkerAI's `Tutor.tsx` and `src/lib/tutorials.ts` stay in the main app**, not the package. They also save projects and read Supabase, which is account work; moving them would mean rewiring that, with risk and no gain now. The package holds only what is purely the simulator.
- **`SimulatorHost.tsx` and `PortalSimulatorHost.tsx` keep their own mounting code**; only their imports change. The package's `SimulatorCanvas` is a new, account-free host for the stand-alone app. Splitting the two existing hosts' single effect apart risks the "behaviour identical" rule for little benefit; it can be done later.
