# Suds & Whiskers

A bilingual website (English and French) for a fictional pet grooming salon in Montreal, with a working online booking flow and a private page where the owner accepts or declines requests.

**Live site:** https://suds-and-whiskers.vercel.app

**Owner page:** https://suds-and-whiskers.vercel.app/en/admin (choose "Try the demo", no password needed)

The salon, address, phone number, prices and reviews are invented. This is a personal project.

## Features

- **Booking form:** up to 4 pets, several services per pet, a month calendar that follows the salon's opening days, and a preferred time of day.
- **Owner page:** new, accepted and declined requests. Visitors can open it in demo mode without a password.
- **Email:** the owner gets a message for each new request.
- **Two languages:** every public page exists in English (`/en`) and French (`/fr`), prebuilt as static HTML.
- **Mobile first:** custom touch and momentum handling on the hero animation, no horizontal scrolling from 360 px up.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Base UI), Framer Motion, Postgres on Neon, Better Auth, Zod, Resend, deployed on Vercel.

## How a booking works

1. The form (`src/components/site/booking-calendar.tsx`) calls the `submitBooking` server action.
2. The server checks everything again with the same rules as the form (`src/lib/booking-rules.ts`, `src/lib/booking-schema.ts`).
3. The request is saved in Postgres (`src/lib/bookings.ts`).
4. After the response is sent, the owner gets an email and requests older than 30 days are deleted.

## Decisions worth explaining

- **Better Auth handles the owner's login** (`src/lib/auth.ts`): hashed password, sessions in the database, and 5 tries per minute. Sign-ups are closed. The setup script creates the only account.
- **The demo is not a login.** It is open to everyone, so it stays outside Better Auth. Each browser gets a random id in a cookie the page's code can't read, and demo mode only reads and updates rows with that id.
- **Access is checked on the server** (`src/lib/session.ts`), in the page and again in the action, not only in the interface.
- **Booking limit:** 5 per hour per IP address. Bookings only store a keyed hash of that address.
- **Pets are one JSON column.** They are always read with their booking and never searched on their own.
- **A failed email never loses a booking.** The database is the source of truth, and email errors are logged.
- **The site asks search engines not to index it,** because people looking for a real groomer shouldn't land on a fake one.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run db:setup             # creates the tables and the owner account
npm run dev
```

Open http://localhost:3000. The public pages work without any settings. Booking and the owner page need `DATABASE_URL` and `BETTER_AUTH_SECRET`. The setup script reads `OWNER_EMAIL` and `OWNER_PASSWORD`. Run it again to change either one: it keeps the bookings and closes open sessions. Email needs `RESEND_API_KEY` and `OWNER_EMAIL`.

The setup script needs Node 22.18 or newer.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content/en.ts`, `src/content/fr.ts` | All the text. TypeScript fails if a French text is missing |
| `src/content/business.ts` | What is the same in both languages: prices, address, photos |
| `src/app/[lang]/(site)` | Public pages |
| `src/app/[lang]/admin` | Owner login and requests |
| `src/actions` | Server actions |
| `src/lib` | Booking rules, database, login, email |
| `db/schema.sql` | The bookings table. Better Auth creates its own tables |

Photos and video are free stock media.
