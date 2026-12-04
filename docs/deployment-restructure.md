# Deploying after the monorepo restructure

The `monorepo-restructure` branch moves the apps into new folders. Your hosting settings still point at the old
folders, so change them **right after merging** (or the next deploy builds a folder that no longer exists and fails).

| Before | After |
|---|---|
| `apps/simulator` (stemgrid.in + simulator.stemgrid.in) | `apps/stemgrid` |
| `apps/web` (lab.stemgrid.in) | `apps/lab` |
| `apps/portal` | `apps/portal` (unchanged folder) |
| (engine copied by a script) | `packages/simulator`, imported by stemgrid and portal |

## 1. The main app (stemgrid.in and simulator.stemgrid.in)

In Vercel, open the project that serves **stemgrid.in** and **simulator.stemgrid.in**:
1. **Settings → Build and Deployment → Root Directory**: change `apps/simulator` to `apps/stemgrid`.
2. In the same place, turn **"Include files outside the root directory in the Build Step"** **on**. The app now
   needs `packages/simulator` (the engine and its part pictures) from outside its folder.
3. Save. Leave the framework (Next.js), build command and install command as they are.
4. **Environment variables: no change.** Same names, same values.
5. **Domains: no change.**

## 2. The Lab on Wheels site (lab.stemgrid.in)

1. **Settings → Build and Deployment → Root Directory**: change `apps/web` to `apps/lab`.
2. Nothing else changes (it does not use any package outside its folder except `packages/tokens`, as before).

## 3. The portal (learn.stemgrid.in and admin.stemgrid.in)

- Root directory stays `apps/portal`.
- **"Include files outside the root directory"** must stay **on**: it now uses `packages/simulator` instead of
  copying files out of `apps/simulator`.

## 4. The stand-alone simulator

`apps/simulator` is for testing the simulator on its own. **Don't deploy it.** If Vercel offers to create a project
for it, skip.

## 5. Supabase

Same project, nothing to change online. Migrations now live in `apps/stemgrid/supabase/migrations/`, so run
`supabase db push` from `apps/stemgrid` from now on.

## 6. Order

1. Merge the branch.
2. Make the changes in sections 1 and 2 straight away.
3. Redeploy the main app and the Lab site (Deployments → ⋯ → Redeploy), then open stemgrid.in, simulator.stemgrid.in,
   lab.stemgrid.in and a portal page to check them.

If a build fails with "cannot resolve `@stemgrid/simulator`" or "copy-assets: missing …", the "Include files
outside the root directory" switch is off for that project.
