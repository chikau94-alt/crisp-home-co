# Launching a new client — step by step

This is the checklist for turning this template into a live website for a new
client (cleaning, HVAC, lawn care — any home-service business). Follow it top
to bottom. Nothing here requires being a programmer — a few steps use a
terminal, but every command is copy-paste ready.

**Total hands-on time: about 3 hours**, spread across the 8 steps below.
(Domain setup can take a few extra hours to "propagate" in the background —
that's waiting, not work.)

---

## Step 1 — Duplicate the template (5 minutes)

This makes a fresh copy of the whole project for the new client, so changes
to their site never touch anyone else's.

1. Go to the template repo on GitHub.
2. Click the green **Use this template** button → **Create a new repository**.
   *(If you don't see that button, go to the repo's **Settings** tab once and
   turn on **Template repository** — you only ever have to do this once.)*
3. Name the new repo after the client, e.g. `sparkle-clean-co`.
4. Set it to **Private**.
5. On your computer, open a terminal and download it:

   ```
   git clone https://github.com/YOUR-GITHUB-NAME/sparkle-clean-co.git
   cd sparkle-clean-co
   npm install
   ```

---

## Step 2 — Fill out their config file (45–60 minutes)

This is the single most important step. One file controls the client's
entire brand: name, colors, phone number, pricing, homepage wording — all of
it.

1. In the project, open `config/site.config.example.ts` — this is the blank
   starter with placeholder values (you can preview what it looks like as a
   real webpage if you want a reminder of the layout).
2. Copy it and save the copy as `config/site.config.ts` (replacing the one
   that's there).
3. Go through the file top to bottom and replace every `TODO` comment with
   the client's real information — you'll typically get this from an intake
   form or a call with the client:
   - Business name, tagline, phone, email
   - Brand colors (if they have a logo or brand guide, pick colors from that;
     otherwise 2–3 colors that feel right for their business)
   - Their city and service area
   - Pricing — their actual rates by home/job size and how often they visit
   - Homepage headline and short description
   - Referral program amounts (or set `enabled: false` if they don't want one)
4. Save the file.

**You don't need to touch any other file for a normal rebrand.**

---

## Step 3 — Swap their photos and logo (20 minutes)

1. If the client has a logo file, drop it in the `public/` folder (e.g.
   `public/logo.svg`), then set `branding.logo.imagePath` in
   `site.config.ts` to `/logo.svg`. If they don't have one yet, leave it
   blank — the site will just show their business name as text, which looks
   clean on its own.
2. For homepage/hero photos: either use their real photos (drop them in
   `public/` and reference them the same way), or keep the placeholder stock
   photos already in the config for now and swap them later.

---

## Step 4 — Set up their database (20 minutes)

Every client gets their own private database — nobody's customer data ever
mixes with anyone else's.

1. Go to [supabase.com](https://supabase.com) and click **New project**.
2. Name it after the client, pick a region close to their customers, save
   the database password somewhere safe.
3. Once it's ready, go to **Settings → API** in the sidebar. You'll need two
   values from this page in a minute: the **Project URL** and the **anon
   public key**. Also grab the **service_role key** — keep this one extra
   private, it has full access.
4. Go to the **SQL Editor** tab (left sidebar).
5. Open the file `supabase/migrations/20260101000000_core_schema.sql` in the
   project, copy its entire contents, paste into the SQL Editor, and click
   **Run**.
6. Do the same with the second file,
   `supabase/migrations/20260101000001_row_level_security.sql`.
   *(These two files build every table the site needs and lock them down
   securely — you're just running them once, in order.)*
7. Back in your terminal, create a file called `.env.local` in the project
   (copy `.env.example` and rename it), and paste in the three Supabase
   values from step 3.
8. Run the seeding script — this creates the client's neighborhood promo
   codes automatically from their config:

   ```
   npm run seed-client
   ```

---

## Step 5 — Connect their Stripe account (15 minutes)

This is how the client actually gets paid.

1. Have the client create a Stripe account at [stripe.com](https://stripe.com)
   (or use your own if you're handling payments on their behalf — confirm
   with them which makes sense).
2. In the Stripe dashboard, go to **Developers → API keys** and copy the
   **Secret key** and **Publishable key**.
3. Add both to your `.env.local` file (`STRIPE_SECRET_KEY` and
   `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`).
4. Run the setup script, replacing the URL with the client's real domain:

   ```
   npm run setup-stripe -- https://theirdomain.com
   ```

   This automatically sets up the piece that tells your app "a payment just
   went through" — you don't have to configure anything in Stripe by hand.
   It'll print one more value at the end (`STRIPE_WEBHOOK_SECRET`) — copy it,
   you'll need it in the next step.

**Important:** double-check the keys start with `sk_live_` / `pk_live_`, not
`sk_test_` / `pk_test_`, before the site goes live — test keys can't collect
real money.

---

## Step 6 — Deploy the site (20 minutes + DNS wait)

1. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import
   the client's GitHub repo.
2. Before clicking Deploy, open **Environment Variables** and add every value
   from `.env.example` — Supabase (3 values), Stripe (3 values), Resend,
   Twilio (3 values), admin email/phone, and a random cron secret (any long
   random string works, e.g. mash the keyboard for 30 characters).
3. Click **Deploy**.
4. Once it's live, go to **Settings → Domains**, add the client's real
   domain, and follow the on-screen instructions to point it at Vercel
   (this is a couple of settings changed at wherever they bought their
   domain — GoDaddy, Namecheap, etc.). This can take a few hours to fully
   go through — that's normal.

---

## Step 7 — Test everything for real (15 minutes)

Before telling the client it's ready, actually use the site yourself:

- [ ] Book a real appointment through the site, start to finish
- [ ] Pay with a real card (small test amount, or use Stripe's test mode
      first if you want a trial run before going live)
- [ ] Confirm you get a text message about the new booking
- [ ] Confirm you get an email about the new booking
- [ ] Confirm the customer gets their confirmation email
- [ ] Log into `/admin` on the site and confirm the booking shows up there

---

## Step 8 — Final go-live checklist (20 minutes)

- [ ] Page title and description look right (check the browser tab and
      Google preview — these come from `seo` in `site.config.ts`)
- [ ] Favicon (the little icon in the browser tab) — swap
      `src/app/favicon.ico` if the client wants their own
- [ ] If they're running Google Ads: add their Ads ID to
      `integrations.googleAds` in the config
- [ ] If they want Google Analytics: add their ID to `integrations.ga4Id`
- [ ] If they want Facebook/Meta ads: add their pixel ID to
      `integrations.metaPixelId`
- [ ] **Privacy policy and terms of service pages — not included in this
      template yet.** Every real business needs these, especially one taking
      payments. Add simple ones before sending real traffic (a lawyer or a
      generator service like Termly can produce a basic one quickly).
- [ ] Once Google Business Profile is verified, add the real review link to
      `integrations.googleReviewUrl`

---

That's it — the client is live. From here, day-to-day changes (new pricing,
new wording, new colors) only ever mean editing `config/site.config.ts` and
redeploying.
