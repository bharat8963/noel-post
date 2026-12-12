# Noel Post — immersive Christmas card studio

A Next.js Christmas card maker upgraded with a real-time Three.js winter scene, interactive snow globe, responsive editorial landing page, animated ambience, and the original shareable-card flow.

## Stack
- Next.js 15 / React 19 / TypeScript
- Three.js (loaded from cdnjs at runtime to avoid adding a heavy local bundle)
- Framer Motion for card and studio transitions
- Supabase for persistent shareable cards

## Run locally
```bash
npm install
cp .env.example .env.local
# Fill in the Supabase values (see below)
npm run dev
```

The 3D snow globe loads Three.js r160 from cdnjs, so the browser needs an internet connection for that scene. If WebGL is unavailable, the rest of the card studio remains usable.

## Supabase
Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`, then run `supabase/schema.sql` in the Supabase SQL editor. Never expose the service-role key in client-side code.

## Deploy
Deploy the Next.js app to Vercel and configure the same environment variables. Set `NEXT_PUBLIC_SITE_URL` to the public site URL for correct metadata and sharing previews.

## Notes
- The existing `/api/cards` endpoint and `/c/[id]` shareable card route are retained.
- The hero scene is real-time WebGL/Three.js, not a static image or CSS-only mockup.
- The scene adapts its pixel ratio and snow particle count for smaller screens and respects reduced-motion preferences.
