import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import HeroPrice from "@/components/HeroPrice";
import { SiteHeader, SiteFooter, NAV_SERVICES, serviceName } from "@/components/SiteChrome";
import { siteConfig } from "@config/site.config";
import { NEIGHBORHOODS } from "@config/content/areas";
import { CRISP_STANDARD, HOME_FAQ, PAIN_POINTS, FOUNDER_PROMISE, MEMBERSHIP_PERKS, CLEANER_PAY_LINE, GUARANTEE } from "@config/content/home";
import { jsonLd, faqSchema } from "@/lib/seo";

// Photography: licensed Unsplash interiors used as atmosphere only, never
// captioned or presented as Crisp's own work. Replace with real job photos.
import homeDusk from "../../public/images/home-dusk.jpg";
import livingWarm from "../../public/images/living-warm.jpg";
import bathMarble from "../../public/images/bath-marble.jpg";
import kitchenWhite from "../../public/images/kitchen-white.jpg";
import bedroomHotel from "../../public/images/bedroom-hotel.jpg";

const { business, services } = siteConfig;

export const metadata: Metadata = {
  alternates: { canonical: business.siteUrl },
};

const display = "font-[family-name:var(--font-display)]";
const btnPrimary =
  "inline-flex items-center justify-center min-h-13 px-8 rounded-md bg-sage text-navy font-semibold shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)] hover:bg-sage-soft transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-soft";
const btnGhostLight =
  "inline-flex items-center justify-center min-h-13 px-8 rounded-md border border-white/35 text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-soft";
const h2Big = `${display} text-balance font-light text-[2.6rem] leading-[1.05] md:text-6xl md:leading-[1.02] tracking-[-0.015em]`;

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-cream font-[family-name:var(--font-body)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(HOME_FAQ)) }}
      />
      <Hero />
      <Problem />
      <Interlude />
      <Price />
      <Standard />
      <Membership />
      <FounderPromise />
      <HowItWorks />
      <ServicesAndAreas />
      <Faq />
      <FinalCta />
      <SiteFooter />
    </main>
  );
}

/* Hero: the moment the brand is named after */
function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col bg-navy-deep text-white overflow-hidden">
      <Image
        src={homeDusk}
        alt="A modern home at dusk, every window lit"
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="object-cover object-[62%_center]"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, color-mix(in srgb, var(--color-navy-deep) 96%, transparent) 0%, color-mix(in srgb, var(--color-navy-deep) 55%, transparent) 45%, color-mix(in srgb, var(--color-navy-deep) 20%, transparent) 75%, color-mix(in srgb, var(--color-navy-deep) 45%, transparent) 100%)",
        }}
      />
      <SiteHeader variant="overlay" />

      <div className="relative z-10 mt-auto px-5 md:px-8 pb-14 md:pb-20 pt-40">
        <div className="max-w-6xl mx-auto">
          <p className="text-sage-soft text-base md:text-lg mb-5">Flat-rate house cleaning in {business.serviceAreaLabel}</p>
          <h1 className={`${display} font-light text-[3.6rem] leading-[0.95] md:text-[7.5rem] md:leading-[0.92] tracking-[-0.02em] max-w-4xl`}>
            Come home to <em className="italic font-normal">crisp.</em>
          </h1>
          <div className="mt-8 md:mt-10 grid gap-8 md:grid-cols-[minmax(0,34rem)_auto] md:items-end md:justify-between">
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              You walk in after work and it&apos;s done: counters wiped, shower glass clear, a photo of
              every room already in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#price" className={btnPrimary}>See your price</a>
              <a href="#standard" className={btnGhostLight}>What every clean includes</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* The problem, in the client's own words */
function Problem() {
  return (
    <section className="px-5 md:px-8 py-24 md:py-36">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:items-end">
          <h2 className={`${h2Big} text-navy`}>You hired help. Then you ended up managing it.</h2>
          <p className="text-ink-soft text-lg leading-relaxed">
            Chasing a quote. Waiting on a window that slides. Explaining your home to a new face
            every few weeks. Redoing the corners on Saturday. A cleaning service is supposed to give
            you time back, not hand you another job.
          </p>
        </div>

        <div className="mt-16 md:mt-24">
          <div className="hidden md:grid grid-cols-2 gap-16 pb-4 text-sm text-ink-soft">
            <p>What you have been putting up with</p>
            <p>What Crisp does instead</p>
          </div>
          <ul className="border-t border-navy/20">
            {PAIN_POINTS.map((p) => (
              <li key={p.pain} className="grid gap-3 md:grid-cols-2 md:gap-16 py-8 md:py-10 border-b border-navy/20">
                <p className="text-ink-soft text-lg leading-snug">{p.pain}</p>
                <p className={`${display} text-navy text-2xl md:text-[1.75rem] leading-snug`}>{p.fix}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* A breath between sections: what the result feels like */
function Interlude() {
  return (
    <section className="relative h-[70svh] min-h-[420px] md:h-[85vh] overflow-hidden bg-navy-deep">
      <Image
        src={livingWarm}
        alt="A sunlit living room, cushions straight and the rug clear"
        fill
        placeholder="blur"
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 px-5 md:px-8 pb-10 md:pb-16">
        <p className={`${display} font-light italic text-white max-w-6xl mx-auto text-4xl md:text-6xl leading-tight`}>
          Saturday, given back.
        </p>
      </div>
    </section>
  );
}

/* Price: the differentiator, shown not described */
function Price() {
  const a = services.addonPricing;
  const addons = [
    ["Pets in the home", `+$${a.pets}`],
    ["Heavy or extra dirty", `+${Math.round(a.heavyDirtyPct * 100)}%`],
    ["Inside the oven", `Free on first clean, then $${a.oven}`],
    ["Inside the fridge", `Free on first clean, then $${a.fridge}`],
    [`Each bathroom over ${a.includedBathrooms}`, `+$${a.extraBathroom}`],
    ["Interior windows", `$${a.windowPerUnit} each`],
    ["Laundry, washed and folded", `$${a.laundryPerLoad} per load`],
  ];

  return (
    <section id="price" className="scroll-mt-4 bg-navy-deep text-white px-5 md:px-8 py-24 md:py-36">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20 items-center">
          <div>
            <h2 className={h2Big}>Your exact price, before anyone sets foot inside.</h2>
            <p className="text-white/70 text-lg leading-relaxed mt-6 max-w-lg">
              No walkthrough, no estimate, no hourly meter running. Choose your home size and how
              often, and the number you see is the number you pay.
            </p>
            <p className="text-white/70 leading-relaxed mt-4 max-w-lg">
              Every new home starts with a deep clean at the one-time rate. Weekly and every-2-weeks
              visits then drop to the lower rate and stay there; monthly visits stay at the one-time rate.
            </p>
          </div>
          <HeroPrice />
        </div>

        <div id="pricing" className="scroll-mt-4 mt-24 md:mt-32 grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h3 className={`${display} font-light text-3xl md:text-4xl`}>The full rate card</h3>
            <p className="text-white/65 leading-relaxed mt-4">
              Published, because you should not have to ask. Every rate includes up to{" "}
              {services.addonPricing.includedBathrooms} full bathrooms, and every first clean includes the inside
              of the oven and fridge, free. Monthly visits are priced at the one-time rate. Over 4,500 sq ft?{" "}
              <Link href="/quote" className="text-white underline underline-offset-4 decoration-sage hover:decoration-white">
                Request a custom quote
              </Link>
              .
            </p>
          </div>

          <div className="min-w-0">
            <ul className="md:hidden flex flex-col">
              {services.sizeBands.map((b) => (
                <li key={b.id} className="border-t border-white/15 py-5">
                  <p className="text-white font-medium">{b.label}</p>
                  <p className="text-white/55 text-sm">{b.description}</p>
                  <dl className="mt-3 grid grid-cols-3 gap-2">
                    {([["First clean", b.rates.onetime], ["Every 2 weeks", b.rates.biweekly], ["Weekly", b.rates.weekly]] as const).map(([label, price]) => (
                      <div key={label}>
                        <dt className="text-white/55 text-xs">{label}</dt>
                        <dd className={`${display} text-2xl tabular-nums`}>${price}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
            <table className="hidden md:table w-full text-left border-collapse">
              <caption className="sr-only">Flat-rate cleaning prices by home size and frequency</caption>
              <thead>
                <tr className="text-white/55 text-sm">
                  <th scope="col" className="font-normal py-3 pr-4">Home size</th>
                  <th scope="col" className="font-normal py-3 px-4 text-right">First or one-time</th>
                  <th scope="col" className="font-normal py-3 px-4 text-right">Every 2 weeks</th>
                  <th scope="col" className="font-normal py-3 pl-4 text-right">Weekly</th>
                </tr>
              </thead>
              <tbody>
                {services.sizeBands.map((b) => (
                  <tr key={b.id} className="border-t border-white/15">
                    <th scope="row" className="py-5 pr-4 text-left font-normal">
                      <span className="block text-white">{b.label}</span>
                      <span className="block text-white/55 text-sm">{b.description}</span>
                    </th>
                    <td className={`${display} py-5 px-4 text-right text-3xl tabular-nums`}>${b.rates.onetime}</td>
                    <td className={`${display} py-5 px-4 text-right text-3xl tabular-nums`}>${b.rates.biweekly}</td>
                    <td className={`${display} py-5 pl-4 text-right text-3xl tabular-nums`}>${b.rates.weekly}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h4 className="text-white font-medium mt-12 mb-3">Add-ons</h4>
            <dl className="grid sm:grid-cols-2 gap-x-10">
              {addons.map(([label, price]) => (
                <div key={label} className="flex justify-between gap-4 py-3 border-t border-white/15">
                  <dt className="text-white/65">{label}</dt>
                  <dd className="text-white tabular-nums">{price}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* The Crisp Standard: the written promise behind "consistent" */
function Standard() {
  return (
    <section id="standard" className="scroll-mt-4 px-5 md:px-8 py-24 md:py-36">
      <div className="max-w-6xl mx-auto grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-8 lg:self-start">
          <h2 className={`${h2Big} text-navy`}>The Crisp Standard.</h2>
          <p className="text-ink-soft text-lg leading-relaxed mt-6">
            Quality that depends on who shows up is not a standard. Ours is written down, and every
            cleaner works through it, room by room, every visit.
          </p>
          <div className="relative mt-10 aspect-[4/5] rounded-md overflow-hidden">
            <Image
              src={bathMarble}
              alt="A marble bathroom with a freestanding tub and a clear vanity"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-14">
          {CRISP_STANDARD.map((group, i) => {
            const isDeep = i === CRISP_STANDARD.length - 1;
            return (
              <div key={group.room} className={isDeep ? "bg-navy text-white rounded-md p-7 md:p-10" : ""}>
                <h3 className={`${display} text-3xl ${isDeep ? "text-white" : "text-navy"}`}>{group.room}</h3>
                {isDeep && <p className="text-white/65 mt-2">Your first visit is a deep clean. It adds all of this.</p>}
                <ul className="mt-6">
                  {group.tasks.map((t) => (
                    <li
                      key={t}
                      className={`flex items-start gap-4 py-3.5 border-t leading-snug ${
                        isDeep ? "border-white/15 text-white/85" : "border-navy/15 text-ink"
                      }`}
                    >
                      <svg aria-hidden="true" className={`mt-0.5 shrink-0 ${isDeep ? "text-sage-soft" : "text-sage"}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* Recurring plans, sold as a membership */
function Membership() {
  return (
    <section id="membership" className="scroll-mt-4 bg-white border-y border-cream-deep px-5 md:px-8 py-24 md:py-36">
      <div className="max-w-6xl mx-auto grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <h2 className={`${h2Big} text-navy`}>Crisp Membership.</h2>
          <p className="text-ink-soft text-lg leading-relaxed mt-6">
            Every weekly, every-2-weeks and monthly plan is a membership. No contract, no sign-up fee:
            just the rate card, and these on every visit.
          </p>
          <p className="text-ink leading-relaxed mt-6 border-l-2 border-sage pl-5">{CLEANER_PAY_LINE}</p>
          <div className="mt-10">
            <Link href="/book" className={btnPrimary}>Start a membership</Link>
          </div>
        </div>
        <ul className="border-t border-navy/15">
          {MEMBERSHIP_PERKS.map((p) => (
            <li key={p.title} className="py-6 border-b border-navy/15">
              <h3 className={`${display} text-navy text-2xl`}>{p.title}</h3>
              <p className="text-ink-soft leading-relaxed mt-2">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* The founder's promise */
function FounderPromise() {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white px-5 md:px-8 py-24 md:py-36">
      <Image src={kitchenWhite} alt="" fill placeholder="blur" sizes="100vw" className="object-cover opacity-[0.12]" />
      <figure className="relative max-w-4xl mx-auto text-center">
        <blockquote className={`${display} font-light italic text-[2rem] leading-[1.2] md:text-5xl md:leading-[1.18]`}>
          {FOUNDER_PROMISE.quote}
        </blockquote>
        <p className="relative mt-8 text-white/70 max-w-2xl mx-auto">{GUARANTEE}</p>
        <figcaption className="mt-8 text-sage-soft">
          {FOUNDER_PROMISE.name}, {FOUNDER_PROMISE.role}
        </figcaption>
      </figure>
    </section>
  );
}

/* How it works: a real sequence, so it is numbered */
const STEPS = [
  { title: "Choose your home and schedule", body: "Your total updates as you go. Add pets, interior windows or laundry if you need them." },
  { title: "Pick a day and a 2-hour window", body: "Any day in the next 30 days, starting tomorrow. Leave a key or a code, plus notes on how you like things; they go straight to your cleaner." },
  { title: "Walk in to a crisp home", body: "A vetted, insured cleaner works through the Crisp Standard and emails you a photo of every room. Anything missed, we come back for free." },
];

function HowItWorks() {
  return (
    <section className="px-5 md:px-8 pb-24 md:pb-36">
      <div className="max-w-6xl mx-auto border-t border-navy/20 pt-24 md:pt-36">
        <h2 className={`${h2Big} text-navy max-w-3xl`}>Booked in two minutes. Handled from there.</h2>
        <ol className="mt-14 md:mt-20 grid gap-12 md:grid-cols-3 md:gap-10">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className={`${display} font-light text-sage text-7xl leading-none tabular-nums`} aria-hidden="true">{i + 1}</span>
              <h3 className="text-ink text-xl font-medium mt-6">{s.title}</h3>
              <p className="text-ink-soft leading-relaxed mt-3">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16">
          <Link href="/book" className={btnPrimary}>Book your first clean</Link>
        </div>
      </div>
    </section>
  );
}

/* Services and neighborhoods: every landing page, linked */
function ServicesAndAreas() {
  return (
    <section className="bg-white border-y border-cream-deep px-5 md:px-8 py-24 md:py-32">
      <div className="max-w-6xl mx-auto grid gap-20 lg:grid-cols-2">
        <div id="areas" className="scroll-mt-4">
          <h2 className={`${display} font-light text-navy text-4xl md:text-5xl tracking-[-0.01em]`}>Where we clean</h2>
          <p className="text-ink-soft text-lg mt-4 max-w-md">
            Salt Lake City and the neighborhoods around it, from the Avenues down to Draper, at the
            same flat price in every one.
          </p>
          <ul className={`${display} mt-8 flex flex-wrap gap-x-5 gap-y-2 text-2xl md:text-[1.75rem] leading-snug text-navy`}>
            {NEIGHBORHOODS.map((n) => (
              <li key={n.slug}>
                <Link href={`/${n.slug}`} className="hover:text-sage transition-colors underline-offset-[6px] decoration-1 hover:underline">
                  {n.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div id="services" className="scroll-mt-4">
          <h2 className={`${display} font-light text-navy text-4xl md:text-5xl tracking-[-0.01em]`}>Services</h2>
          <p className="text-ink-soft text-lg mt-4 max-w-md">
            Most weeks, a regular clean is all a house needs. These cover the rest: a move, a rental
            turnover, a house that needs a full reset.
          </p>
          <ul className="mt-8 grid sm:grid-cols-2 gap-x-8">
            {NAV_SERVICES.map((s) => (
              <li key={s.slug} className="border-t border-cream-deep">
                <Link href={`/${s.slug}`} className="flex py-3 text-ink hover:text-navy transition-colors">
                  {serviceName(s.seoTitle)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="px-5 md:px-8 py-24 md:py-36">
      <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 className={`${h2Big} text-navy`}>Questions, answered plainly.</h2>
        <div className="border-b border-navy/20">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="group border-t border-navy/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-sage text-2xl leading-none transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
              </summary>
              <p className="pb-7 -mt-1 text-ink-soft leading-relaxed max-w-2xl">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="book" className="relative min-h-[80svh] flex items-end overflow-hidden bg-navy-deep text-white">
      <Image
        src={bedroomHotel}
        alt="A made bed with pressed linens and soft lamplight"
        fill
        placeholder="blur"
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/60 to-navy-deep/10" />
      <div className="relative w-full px-5 md:px-8 pb-16 md:pb-24">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <h2 className={`${display} font-light text-[2.8rem] leading-[1.02] md:text-7xl md:leading-[0.98] tracking-[-0.02em] max-w-3xl`}>
            Tonight could be the last night you clean.
          </h2>
          <div className="flex flex-col gap-3 md:items-end">
            <Link href="/book" className={btnPrimary}>See your price and book</Link>
            <a href={`tel:${business.phone}`} className="text-white/75 hover:text-white transition-colors text-center">
              Or call {business.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
