@AGENTS.md

# Suds & Whiskers

Resume project: website and booking demo for a fictional pet grooming salon in Montreal. English is the default language, French is the second. Next.js 16 App Router, Tailwind v4, shadcn/ui on Base UI (`render` prop instead of Radix `asChild`). `README.md` explains the architecture and the decisions behind it.

## Rules

- Keep it fictional. No real business's name, address, phone, reviews or photos. Phone numbers use 555-01xx, email uses `.example`.
- Keep the scope small. The owner wants this finished, not grown.
- All visible text lives in `src/content/en.ts` and `src/content/fr.ts`. Never write text directly in a component. Change both files together.
- Internal links go through `pageHref(lang, page)` in `src/lib/pages.ts`.
- Client components receive their text as props, so only one language is sent to the browser. Functions can't be passed that way: use `{placeholders}` with `fill()`.
- Rules shared by the booking form and the server live in `src/lib/booking-rules.ts`. The server never trusts the form.
- Every query on `bookings` for the owner page goes through `visibleTo(session)`: the demo is public.
- Login is Better Auth (`src/lib/auth.ts`). Don't hand-write login code. Any valid Better Auth session is treated as the owner, so sign-ups must stay closed (`disableSignUp`).
- `src/lib/auth-options.ts` is also loaded by plain Node in `scripts/setup-db.mjs`: no `@/` imports there.

## Design

- Colors are in `src/app/globals.css`: `plum` primary, `ink` text, `rose` for main buttons only (always with ink text), `paper` page background, `mist` tinted surfaces.
- Bricolage Grotesque for headings (`font-heading`), Instrument Sans for body text, 17 px.
- Buttons are pills, cards and images use `rounded-2xl`. No boxes around sections.
- Mobile first: check 390 px before desktop. No horizontal scrolling, tap targets of at least 44 px, nothing hidden under the floating call bar.
- French formatting: `45 $`, `9 h`, with non-breaking spaces.

## Next 16 notes

- `preload` replaces `priority` on `next/image`.
- `<html>` needs `data-scroll-behavior="smooth"` with CSS smooth scrolling.
- Base UI components that render links need `nativeButton={false}`.
- The 404 page is `src/app/global-not-found.tsx`, because the main layout sits under `[lang]`.
