# Deploying after the monorepo restructure

The `monorepo-restructure` branch moves the apps into new folders. Your Vercel projects still point at the old
folders, so **change their settings before you merge**.

Why the order matters: `apps/simulator` still exists, but it is now only the bare simulator (no landing page, no
sign-in, no projects, no contact API). If the project behind stemgrid.in still pointed at `apps/simulator` when
the merge deploys, it would put that bare simulator live on stemgrid.in and simulator.stemgrid.in. As a safety
net, `apps/simulator/vercel.json` tells Vercel to skip building that folder (`ignoreCommand: exit 0`), so a
project left pointing at it keeps serving its last good deployment instead. Still, change the settings first.

| Before | After |
|---|---|
| `apps/simulator` (stemgrid.in + simulator.stemgrid.in) | `apps/stemgrid` |
| `apps/web` (lab.stemgrid.in) | `apps/lab` |
| `apps/portal` | `apps/portal` (unchanged folder) |
| (engine copied by a script) | `packages/simulator`, imported by stemgrid and portal |

## Order

1. **Before merging**, make the changes in sections 1 and 2.
2. Merge the branch.
3. Check the new deployments (section 6).

## 1. The main app (stemgrid.in and simulator.stemgrid.in)

In Vercel, open the project that serves **stemgrid.in** and **simulator.stemgrid.in**:
1. **Settings → Build and Deployment → Root Directory**: change `apps/simulator` to `apps/stemgrid`.
2. In the same place, turn **"Include files outside the root directory in the Build Step"** **on**. The app now
   needs `packages/simulator` (the engine and its part pictures) from outside its folder.
3. Leave the **Build Command** at its default (don't override it with `next build`).
4. Save. **Environment variables: no change. Domains: no change.**

Saving the root directory does not redeploy by itself; the current live version keeps running until the merge.

## 2. The Lab on Wheels site (lab.stemgrid.in)

1. **Settings → Build and Deployment → Root Directory**: change `apps/web` to `apps/lab`.
2. Nothing else changes.

## 3. The portal (learn.stemgrid.in and admin.stemgrid.in)

- Root directory stays `apps/portal`.
- **"Include files outside the root directory"** must stay **on**: it now uses `packages/simulator` instead of
  copying files out of `apps/simulator`.

## 4. The stand-alone simulator

`apps/simulator` is for testing the simulator on its own. **Don't deploy it.** Its `vercel.json` skips every build.

## 5. Supabase

Same project, nothing to change online. Migrations now live in `apps/stemgrid/supabase/migrations/`, so run
`supabase db push` from `apps/stemgrid` from now on.

## 6. After the merge deploys

Open each and check:
- stemgrid.in (landing page with Max), simulator.stemgrid.in/login, and simulator.stemgrid.in/simulator;
- a part picture: simulator.stemgrid.in/assets/modules/module-01_quark-c3-controller.png must load;
- lab.stemgrid.in, and its contact form;
- a portal page with the simulator.

If a build fails with "cannot resolve `@stemgrid/simulator`" or "copy-assets: missing …", the "Include files
outside the root directory" switch is off for that project.

## Renamed commands

`pnpm dev:web` / `build:web` are now `pnpm dev:lab` / `build:lab`, and `pnpm dev:sim` / `build:sim` now run the
stand-alone simulator; the main app is `pnpm dev:app` / `build:app`.
