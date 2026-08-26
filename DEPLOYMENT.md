# Deploy TOI Kids with a free web address

This guide deploys TOI Kids using GitHub, Neon and Vercel. Vercel supplies an HTTPS address such as `https://toi-kids.vercel.app`; purchasing a domain is optional.

> Vercel Hobby is intended for personal, non-commercial projects. Review Vercel's current plan terms before using the site commercially.

## 1. Install the required desktop tools

Install:

- Node.js 22 LTS
- Git
- GitHub Desktop (optional, but easiest for uploading the project)

Open a terminal in the TOI Kids project folder and run:

```bash
npm install
npm run build
```

The build must pass before continuing.

## 2. Choose production administrator secrets

Create:

1. A unique administrator password with at least 16 characters.
2. A random session secret with at least 32 characters.

A session secret can be generated with:

```bash
openssl rand -base64 32
```

Keep both values private. Do not put them in GitHub, screenshots, chat messages or public documentation.

## 3. Create a private GitHub repository

1. Create an account at https://github.com.
2. Create a new **private** repository named `toi-kids`.
3. Upload/push the project using GitHub Desktop or Git.
4. Confirm the repository does not contain `.env`.

Useful check:

```bash
git status --ignored
```

`.env` should appear as ignored. The safe placeholder file `.env.example` should be committed.

## 4. Create the Neon database

1. Create an account at https://neon.tech.
2. Create a project named `toi-kids`.
3. Choose a region near the expected viewers.
4. Open **Connect**.
5. Copy the connection string. Use `sslmode=require`.

Neon may show pooled and direct URLs. Use the direct/unpooled URL for the one-time schema setup if offered. Use the pooled URL for the live Vercel application.

## 5. Create tables and seed the two verified channels

Temporarily replace `DATABASE_URL` in your local, ignored `.env` with the new Neon direct connection string. Keep the production administrator values in the same local file.

Apply the schema:

```bash
npx drizzle-kit push
```

Load The Professor Paw and Twinklelight Tales:

```bash
npx tsx src/db/seed.ts
```

Expected result:

- 2 live shows
- 11 episodes
- 0 pending shows

**Important:** the seed command resets shows, episodes and play history. It is intended for initial setup. Do not rerun it after the production site begins collecting real data unless a reset is intentional.

In the Neon dashboard, verify that the `shows`, `episodes` and `plays` tables exist.

## 6. Import the GitHub repository into Vercel

1. Create/sign in to https://vercel.com with GitHub.
2. Select **Add New → Project**.
3. Import the private `toi-kids` repository.
4. Confirm Vercel detects **Next.js**.
5. Keep the default build settings.
6. Do not deploy until the environment variables are added.

## 7. Add Vercel environment variables

Add these under the project setup screen or **Settings → Environment Variables**:

| Name | Value |
| --- | --- |
| `DATABASE_URL` | Neon pooled PostgreSQL connection string |
| `ADMIN_PASSWORD` | Your unique production administrator password |
| `ADMIN_SESSION_SECRET` | Your random 32+ character signing secret |

Enable each variable for **Production** and **Preview**. Never use the `NEXT_PUBLIC_` prefix for any of them.

The official Neon integration in the Vercel Marketplace can provide `DATABASE_URL` automatically. If using it, ensure the resulting production database is the same database that received the schema and seed.

## 8. Deploy

Select **Deploy**. Vercel installs dependencies, builds the application and issues a public HTTPS address.

The main branch becomes the production site. Future pushes to `main` deploy automatically.

## 9. Run the launch test

On the real Vercel address, verify:

1. `/api/health` returns `{ "ok": true }`.
2. The homepage shows only The Professor Paw and Twinklelight Tales.
3. `/shows/cocomelon` returns the not-found page.
4. Every episode opens and the YouTube player starts after a deliberate tap.
5. Finishing an episode shows the large **Next episode** choice.
6. Search works.
7. `/parents`, `/privacy` and `/terms` load.
8. `/grown-ups` redirects to `/grown-ups/login` when signed out.
9. The production administrator password signs in successfully.
10. Signing out prevents access to `/grown-ups` again.
11. A wrong password does not sign in.
12. The site works on a phone/tablet and a desktop browser.

Some creators disable embedding per video. Test every episode on the final Vercel hostname even if it worked locally.

## 10. Share the site

Share the assigned `vercel.app` URL directly, through WhatsApp/email, or as a QR code. HTTPS is automatic and a paid domain is not required.

## Ongoing operation

- Add single approved videos in the private control room.
- Imported channels remain pending and invisible to children until manually published.
- Do not rerun the seed command for normal updates.
- Rotate `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` in Vercel immediately if either is exposed. Rotating the session secret signs out all current administrator sessions.
- Review Vercel and Neon usage dashboards as traffic grows.
- Keep the Privacy and Terms pages updated when adding analytics, accounts, advertising or other data collection.

## Troubleshooting

### Vercel build fails with `DATABASE_URL is required`

Add `DATABASE_URL` in Vercel project settings, then redeploy.

### `/api/health` returns an error

The database URL is incorrect, Neon is unavailable, or the schema has not been pushed.

### Login reports a configuration error

Check that `ADMIN_PASSWORD` is at least 12 characters and `ADMIN_SESSION_SECRET` is at least 32 characters in Vercel. Use at least 16 characters for the real password.

### The site loads but shows no programs

Run the seed once against the same Neon database used by Vercel.

### A video says it must be watched on YouTube

The creator has disabled embedding or YouTube has restricted that upload. Remove or replace that episode in the control room.
