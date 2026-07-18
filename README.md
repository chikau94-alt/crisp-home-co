# Home-service booking site — reusable template

A flat-rate booking website for a local home-service business (cleaning,
HVAC, lawn care, and similar), built so the whole brand — name, colors,
pricing, wording — can be swapped for a new client by editing one file:
`config/site.config.ts`.

**Launching a new client?** See **[NEW_CLIENT.md](./NEW_CLIENT.md)** for the
full step-by-step checklist — no programming background required.

## Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS — brand colors flow in from `site.config.ts` as
  CSS variables, so there's no per-component color editing
- **Database:** Supabase — schema lives in `supabase/migrations/`, so a new
  client's project is set up by running two SQL files
- **Payments:** Stripe — prices are calculated live from config, never
  hardcoded as Stripe products
- **Email:** Resend
- **SMS:** Twilio
- **Deploy:** Vercel

## How the template is organized

| Path | What it is |
|---|---|
| `config/site.config.ts` | Everything business-specific: name, colors, pricing, copy, integrations |
| `config/site.config.example.ts` | Blank starter to copy for a new client |
| `config/content/` | Longer content packs (blog posts, service pages, area pages) — swappable per client |
| `supabase/migrations/` | Run once against a fresh Supabase project to create the whole schema |
| `scripts/seed-client.ts` | Seeds a new client's promo codes and area pages from their config |
| `scripts/setup-stripe.ts` | Verifies a new client's Stripe keys and sets up their payment webhook |
| `NEW_CLIENT.md` | The full launch runbook |

## Local development

```bash
npm install
cp .env.example .env.local   # fill in real values — see .env.example for what each one does
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Note on included content

The sample blog posts, service pages, and area-page testimonials are
illustrative placeholder content demonstrating the intended tone and layout
— they are marked in code and should be replaced with a client's real
content and real reviews before their site goes live.
