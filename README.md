# Apex Educate website

The new apex-educate.co.uk: public pages, checkout, and the member area (courses, toolkits, EquiLead).
Built with Next.js. Designs come from the Claude design canvas.

## Try it on your Mac

You need Node.js 22 or newer (`node -v` to check; get it from nodejs.org).

```bash
cd apex-educate
npm install            # first time only
npm run db:push        # creates the local database in .data/
npm run db:seed        # adds two test accounts (logins are written in scripts/seed.ts)
npm run dev
```

Open http://localhost:3000. Log in at http://localhost:3000/login with a test account from `scripts/seed.ts`.

On your laptop you don't need any accounts set up: there's a local database, and emails are printed in the
terminal (with their links) instead of being sent. Checkout needs a Stripe test key (see below).

## Where things are

| What | Where |
|---|---|
| Public pages (home, about, product pages…) | `src/app/(site)/…/page.tsx` — one folder per web address. Edit the words directly. |
| Header menu and footer | `src/components/site/nav.ts`, `SiteHeader.tsx`, `SiteFooter.tsx` |
| Colours, fonts, spacing | `src/app/globals.css` (top of the file) |
| Prices and plans | `src/lib/products.ts` |
| Course content (modules, tasks, quiz and survey questions) | `src/content/learn-challenge-apply.ts` |
| Toolkit, Handling Racist Incidents and Betty documents | `src/content/toolkits.ts` |
| EquiLead months and workbooks | `src/content/equilead.ts` |
| Emails | `src/lib/emails/templates.ts` |
| Member area pages | `src/app/(members)/…` |
| Course documents (PDFs etc.) | `private-files/` — only sent to members with access |
| Photos and logos | `public/images/` |
| Old Wix addresses → new pages | `redirects.ts` |

### Adding the real course content
Open `src/content/learn-challenge-apply.ts`. Anything in `[square brackets]` is a placeholder. Replace the
task, quiz and survey wording; for a quiz question, `answer: 0` means the first option is right, `1` the second, and so on.

### Adding a document
Put the file in `private-files/<product>/` (products: `lca`, `toolkit`, `hri`, `betty`, `equilead`) and add
`file: "lca/eradication-tasks.pdf"` to that document in the content file. For the toolkits, give one file per
language version: `files: { england: "toolkit/x.pdf", wales: "toolkit/x-wales.pdf", cymraeg: "toolkit/x-cy.pdf" }`.

### Adding a video
Upload it to Bunny Stream, copy the video ID, and add `bunnyId: "…"` to that video in the content file.

### Giving someone access after an invoice is paid
```bash
npm run grant -- someone@school.org.uk lca small "School name"
```
Products and plans are in `src/lib/products.ts`. They then use "Forgot your password?" (or you send them the
set-password link) to log in. For the Handling Racist Incidents GEMS edition, set `edition` to `gems` on their licence.

## Going live: accounts to set up

1. **GitHub** — create a private repository and push this folder.
2. **Vercel** (Pro plan) — import the repository. Add the settings from `.env.example` under Settings → Environment Variables.
3. **Neon** — in Vercel, Storage → Create → Neon. It adds `DATABASE_URL` for you. Then run `npm run db:push` once with that `DATABASE_URL` in your `.env.local`.
4. **Stripe** — copy the secret key. Under Developers → Webhooks, add `https://YOUR-SITE/api/stripe/webhook` with these events:
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `invoice.paid`, `invoice.payment_failed`,
   `customer.subscription.updated`, `customer.subscription.deleted`. Copy its signing secret into `STRIPE_WEBHOOK_SECRET`.
   Also: Settings → Billing → Customer portal → turn it on (lets customers update cards and cancel), and
   Settings → Billing → Subscriptions → Manage failed payments → retry for up to 2 weeks, then cancel the subscription.
   Turn off Stripe's own "upcoming renewal" emails: the site sends its own.
5. **Resend** — add and verify the apex-educate.co.uk domain, then create an API key.
6. **MailerLite** — create an API key and copy the ID of the newsletter group.
7. **Bunny Stream** — create a video library, turn on token authentication, copy the library ID and token key.
8. **Domain** — point apex-educate.co.uk at Vercel (Vercel shows the exact records) once everything is tested.

Testing payments locally: install the Stripe CLI and run `stripe listen --forward-to localhost:3000/api/stripe/webhook`.
Use card number 4242 4242 4242 4242, any future date and any CVC.

## Useful commands
| Command | What it does |
|---|---|
| `npm run dev` | Runs the site on your Mac |
| `npm run build` | Checks everything builds, as Vercel will |
| `npm run db:push` | Updates the database after changing `src/lib/db/schema.ts` |
| `npm run db:studio` | Opens a browser view of the database |
| `npm run grant -- …` | Gives someone access (see above) |
