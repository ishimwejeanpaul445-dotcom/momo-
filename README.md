# MoMo Tracker Waitlist (Next.js)

Landing page + email waitlist for the MoMo Expense Tracker, built with Next.js
(App Router) and a Postgres database.

## What it does

- Single landing page: hero, how it works, features, waitlist CTA.
- Two waitlist forms posting to `/api/waitlist`.
- Signups are stored in a `waitlist` table (email is unique; duplicates return
  the existing position instead of a second row).
- The page shows the live signup count as social proof.

## Run it

1. Install dependencies:

   ```bash
   npm install
   ```

2. Point it at a Postgres database. Any works; a Neon connection string is
   used in production:

   ```bash
   export DATABASE_URL="postgres://user:pass@host/dbname"
   ```

3. Start:

   ```bash
   npm run dev    # development, http://localhost:3000
   # or
   npm run build && npm start
   ```

The `waitlist` table is created automatically on the first signup.

## Deploy notes

- Set `DATABASE_URL` in your host's environment (Vercel → Project Settings →
  Environment Variables).
- Database: Neon is a good fit (serverless Postgres, free tier).

## Stack

- Next.js 15 (App Router, React 19)
- `@neondatabase/serverless` for DB access over HTTP (serverless-friendly)
- No CSS framework; plain CSS in `app/globals.css`
