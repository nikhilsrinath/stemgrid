# StemGrid

The main StemGrid app: the fun, daily way to learn electronics, with Max the mascot. It holds the landing page,
sign-up and login, onboarding, projects, profile, TinkerAI tutorials, the course page and the 3D simulator of the
StemGrid Quark kit (from the shared package `packages/simulator`).

## How to run

This app lives in `apps/stemgrid` of the StemGrid monorepo and deploys to stemgrid.in and simulator.stemgrid.in
(one deployment, two domains). The Lab on Wheels site (`apps/lab`) links to it from its top bar. It is built with
Next.js and needs Node.js 20.9 or newer.

```
pnpm install      (run once, from the repo root)
pnpm dev:app      (or `pnpm dev` from the root to run this and the Lab site together)
```

Open http://localhost:3001. For a production build, run `pnpm build` and then `pnpm start` in this folder.
Copy `.env.example` to `.env.local` and fill it in first (Supabase keys and the rest).

## What's in the folder

```
apps/stemgrid/
├── src/
│   ├── app/              Next.js routes: / (landing), login/signup, onboarding, projects, profile,
│   │                     tinkerai, course, /simulator, /api/contact
│   ├── landing/          the landing page sections (Max's 3D scenes come from public/mascot/stage.js)
│   ├── simulator/        SimulatorHost (hosts the engine, saves builds) and the TinkerAI tutor
│   ├── lib/, ui/         Supabase clients, projects, shared UI
│   └── proxy.ts          sessions, sign-in redirects, the two-domain routing
├── public/               brand, mascot scenes, landing and TinkerAI pictures
│                         (the simulator's part pictures are copied in at dev/build time)
├── supabase/             the one migration history for the shared Supabase project (the portal's too)
└── README.md
```

The Poppins font loads from Google Fonts, so you need an internet connection. Sound (buzzer, servo hum) starts
after your first click on the page: browsers block audio until then.

More detail for contributors: `CLAUDE.md` here, and `packages/simulator/README.md` for the engine.
