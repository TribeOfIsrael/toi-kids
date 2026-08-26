# TOI Kids

TOI Kids is a curated, child-friendly viewing interface for personally verified YouTube channels. It currently features only:

- The Professor Paw
- Twinklelight Tales

Videos are not downloaded or re-uploaded. A child deliberately presses play, then the creator's original video loads through YouTube's official embedded player. YouTube determines valid views, watch time, advertising and creator revenue under its policies.

## Technology

- Next.js App Router + TypeScript
- PostgreSQL
- Drizzle ORM
- Tailwind CSS
- Official YouTube iframe player through `react-youtube`

## Local setup

1. Install Node.js 22 and PostgreSQL.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env` and set all three variables.
4. Apply the schema with `npx drizzle-kit push`.
5. Seed the verified catalog once with `npx tsx src/db/seed.ts`.
6. Start development with `npm run dev`.

The seed command resets all shows, episodes and play records. Do not run it against an active production database unless a full reset is intentional.

## Environment variables

- `DATABASE_URL`: PostgreSQL connection string. Use a pooled Neon URL in Vercel.
- `ADMIN_PASSWORD`: private control-room password; use at least 16 unique characters in production.
- `ADMIN_SESSION_SECRET`: random signing secret; use at least 32 characters.

Never commit `.env`. The repository includes `.env.example` with placeholders only.

## Administration

Public parent information is at `/parents`. The private control room is at `/grown-ups` and redirects unauthenticated visitors to `/grown-ups/login`. Every catalog-changing server action independently verifies the signed administrator session.

Imported channels enter the pending review shelf and remain invisible throughout the child-facing site until an administrator publishes them.

## Privacy model

- No child accounts, profiles, comments, messaging or uploads.
- Search terms are not saved by this application.
- Local play statistics store only the episode identifier and timestamp.
- One necessary HTTP-only cookie is used for the administrator session.
- YouTube/Google processing begins when the embedded player is loaded after a viewer presses play; their policies apply.

See `/privacy` and `/terms` for the public notices.

## Deployment

Follow [DEPLOYMENT.md](./DEPLOYMENT.md) for the exact GitHub + Neon + Vercel launch procedure using a free `vercel.app` address.
