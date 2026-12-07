import Link from "next/link";
import type { Metadata } from "next";
import HeroPrice from "@/components/HeroPrice";
import { SiteHeader, SiteFooter, NAV_SERVICES, serviceName } from "@/components/SiteChrome";
import { siteConfig } from "@config/site.config";
import { NEIGHBORHOODS } from "@config/content/areas";
import { CRISP_STANDARD, HOME_FAQ } from "@config/content/home";
import { jsonLd, faqSchema } from "@/lib/seo";

const { business, services } = siteConfig;

export const metadata: Metadata = {
  alternates: { canonical: business.siteUrl },
};

const display = "font-[family-name:var(--font-display)]";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-cream font-[family-name:var(--font-body)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(HOME_FAQ)) }}
      />
      <SiteHeader />
      <Hero />
      <Standard />
      <Pricing />
      <HowItWorks />
      <ServicesAndAreas />
      <Faq />
      <BookingSection />
      <SiteFooter />
    </main>
  );
}

const PROMISES = [
  "Arrives in the 2-hour window you pick",
  "Price locked the moment you book",
  "Missed a spot? Free re-clean within 48 hours",
];

function Hero() {
  return (
    <section className="bg-navy-deep text-white px-5 md:px-8 pt-10 pb-20 md:pt-16 md:pb-28">
      <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 items-center">
        <div>
          <p className="text-sage-soft text-base mb-6">House cleaning in {business.serviceAreaLabel}</p>
          <h1 className={`${display} text-[2.75rem] leading-[1.04] md:text-7xl md:leading-[1.02] tracking-tight`}>
            Your exact price, before we ever see your home.
          </h1>
          <p className="text-white/70 text-lg md:text-xl leading-relaxed mt-6 max-w-xl">
            Flat-rate cleaning, priced by home size and schedule. No walkthrough, no hourly billing,
            no callback. Pick your options and the number is right there.
          </p>
          <ul className="mt-8 flex flex-col gap-3 text-white/85">
            {PROMISES.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <svg className="mt-1 shrink-0 text-sage" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <HeroPrice />
      </div>
    </section>
  );
}

function Standard() {
  return (
    <section className="px-5 md:px-8 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl">
          <h2 className={`${display} text-navy text-4xl md:text-5xl leading-tight tracking-tight`}>
            The Crisp Standard
          </h2>
          <p className="text-ink-soft text-lg leading-relaxed mt-4">
            One checklist, every home, every visit. Your cleaner works through it room by room, and
            your first clean adds the deep-clean details that make every visit after it faster.
          </p>
        </div>

        <div className="mt-12 grid gap-px bg-cream-deep border border-cream-deep rounded-lg overflow-hidden md:grid-cols-2 lg:grid-cols-4">
          {CRISP_STANDARD.map((group, i) => (
            <div key={group.room} className={`p-6 md:p-7 ${i === CRISP_STANDARD.length - 1 ? "bg-navy text-white" : "bg-white"}`}>
              <h3 className={`${display} text-xl mb-5 ${i === CRISP_STANDARD.length - 1 ? "text-white" : "text-navy"}`}>
                {group.room}
              </h3>
              <ul className="flex flex-col">
                {group.tasks.map((t) => (
                  <li
                    key={t}
                    className={`flex items-start gap-3 py-2.5 text-[0.9375rem] leading-snug border-t first:border-t-0 ${
                      i === CRISP_STANDARD.length - 1 ? "border-white/10 text-white/85" : "border-cream-deep text-ink"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-[3px] h-3.5 w-3.5 shrink-0 rounded-[3px] border ${
                        i === CRISP_STANDARD.length - 1 ? "border-sage-soft" : "border-navy/50"
                      }`}
                    />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const a = services.addonPricing;
  const addons = [
    ["Pets in the home", `+$${a.pets}`],
    ["Heavy or extra dirty", `+${Math.round(a.heavyDirtyPct * 100)}%`],
    ["Inside the oven", `+$${a.oven}`],
    ["Inside the fridge", `+$${a.fridge}`],
    ["Interior windows", `$${a.windowPerUnit} each`],
    ["Laundry, washed and folded", `$${a.laundryPerLoad} per load`],
  ];

  return (
    <section id="pricing" className="scroll-mt-6 bg-white border-y border-cream-deep px-5 md:px-8 py-20 md:py-28">
      <div className="max-w-6xl mx-auto grid gap-14 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className={`${display} text-navy text-4xl md:text-5xl leading-tight tracking-tight`}>
            Every price, published.
          </h2>
          <p className="text-ink-soft text-lg leading-relaxed mt-4">
            Most cleaning companies make you wait for a quote. Here is our whole rate card. The first
            visit is always a deep clean at the one-time rate; recurring visits drop to the rate in
            their column.
          </p>
          <p className="text-ink-soft mt-4">
            Monthly visits are priced at the one-time rate. Over 4,500 sq ft?{" "}
            <Link href="/quote" className="text-navy underline underline-offset-4 decoration-sage hover:decoration-navy">
              Get a custom quote
            </Link>
            .
          </p>
        </div>

        <div className="min-w-0">
          {/* Phones: one block per home size, all three prices visible */}
          <ul className="md:hidden flex flex-col">
            {services.sizeBands.map((b) => (
              <li key={b.id} className="border-t border-cream-deep py-5">
                <p className="text-ink font-medium">{b.label}</p>
                <p className="text-ink-soft text-sm">{b.description}</p>
                <dl className="mt-3 grid grid-cols-3 gap-2">
                  {([["First clean", b.rates.onetime], ["Every 2 weeks", b.rates.biweekly], ["Weekly", b.rates.weekly]] as const).map(([label, price]) => (
                    <div key={label}>
                      <dt className="text-ink-soft text-xs">{label}</dt>
                      <dd className={`${display} text-navy text-2xl tabular-nums`}>${price}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <div className="hidden md:block">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">Flat-rate cleaning prices by home size and frequency</caption>
              <thead>
                <tr className="text-ink-soft text-sm">
                  <th scope="col" className="font-normal py-3 pr-4">Home size</th>
                  <th scope="col" className="font-normal py-3 px-4 text-right">First or one-time clean</th>
                  <th scope="col" className="font-normal py-3 px-4 text-right">Every 2 weeks</th>
                  <th scope="col" className="font-normal py-3 pl-4 text-right">Weekly</th>
                </tr>
              </thead>
              <tbody>
                {services.sizeBands.map((b) => (
                  <tr key={b.id} className="border-t border-cream-deep">
                    <th scope="row" className="py-5 pr-4 text-left font-normal">
                      <span className="block text-ink font-medium">{b.label}</span>
                      <span className="block text-ink-soft text-sm">{b.description}</span>
                    </th>
                    <td className={`${display} py-5 px-4 text-right text-2xl text-navy tabular-nums`}>${b.rates.onetime}</td>
                    <td className={`${display} py-5 px-4 text-right text-2xl text-navy tabular-nums`}>${b.rates.biweekly}</td>
                    <td className={`${display} py-5 pl-4 text-right text-2xl text-navy tabular-nums`}>${b.rates.weekly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-ink font-medium mt-10 mb-3">Add-ons</h3>
          <dl className="grid sm:grid-cols-2 gap-x-10">
            {addons.map(([label, price]) => (
              <div key={label} className="flex justify-between gap-4 py-2.5 border-t border-cream-deep text-[0.9375rem]">
                <dt className="text-ink-soft">{label}</dt>
                <dd className="text-ink font-medium tabular-nums">{price}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { title: "Pick your home size and schedule", body: "Your total updates as you choose. Add pets, an oven or laundry if you need them." },
  { title: "Choose a day and a 2-hour window", body: "Mornings through early evening, with same-week openings when the schedule allows." },
  { title: "Come home to crisp", body: "A vetted, insured cleaner works through the Crisp Standard. Not right? We re-clean free." },
];

function HowItWorks() {
  return (
    <section className="px-5 md:px-8 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <h2 className={`${display} text-navy text-4xl md:text-5xl leading-tight tracking-tight max-w-2xl`}>
          Booked in two minutes.
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t-2 border-navy pt-6">
              <span className={`${display} text-sage text-3xl tabular-nums`} aria-hidden="true">{i + 1}</span>
              <h3 className="text-ink text-lg font-medium mt-3">{s.title}</h3>
              <p className="text-ink-soft leading-relaxed mt-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ServicesAndAreas() {
  return (
    <section className="bg-navy text-white px-5 md:px-8 py-20 md:py-28">
      <div className="max-w-6xl mx-auto grid gap-16 lg:grid-cols-2">
        <div id="services" className="scroll-mt-6">
          <h2 className={`${display} text-4xl md:text-5xl leading-tight tracking-tight`}>Services</h2>
          <p className="text-white/65 text-lg mt-4 max-w-md">
            Recurring cleaning is what we do best. These cover everything else.
          </p>
          <ul className="mt-8 grid sm:grid-cols-2 gap-x-8">
            {NAV_SERVICES.map((s) => (
              <li key={s.slug} className="border-t border-white/10">
                <Link href={`/${s.slug}`} className="flex py-3 text-white/85 hover:text-white transition-colors">
                  {serviceName(s.seoTitle)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div id="areas" className="scroll-mt-6">
          <h2 className={`${display} text-4xl md:text-5xl leading-tight tracking-tight`}>Where we clean</h2>
          <p className="text-white/65 text-lg mt-4 max-w-md">
            Salt Lake City and the neighborhoods around it, from the Avenues down to Draper.
          </p>
          <ul className={`${display} mt-8 flex flex-wrap gap-x-5 gap-y-2 text-2xl md:text-[1.75rem] leading-snug`}>
            {NEIGHBORHOODS.map((n) => (
              <li key={n.slug}>
                <Link href={`/${n.slug}`} className="text-white/85 hover:text-sage-soft transition-colors underline-offset-[6px] hover:underline decoration-1">
                  {n.name}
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
    <section className="px-5 md:px-8 py-20 md:py-28">
      <div className="max-w-3xl mx-auto">
        <h2 className={`${display} text-navy text-4xl md:text-5xl leading-tight tracking-tight`}>Questions</h2>
        <div className="mt-10 border-b border-cream-deep">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="group border-t border-cream-deep">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-sage text-2xl leading-none transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
              </summary>
              <p className="pb-6 -mt-1 text-ink-soft leading-relaxed max-w-2xl">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingSection() {
  return (
    <section id="book" className="scroll-mt-6 bg-sage/25 border-t border-cream-deep px-5 md:px-8 py-20 md:py-24">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className={`${display} text-navy text-4xl md:text-5xl leading-tight tracking-tight`}>
            Ready when you are.
          </h2>
          <p className="text-ink mt-4 text-lg leading-relaxed">
            Five short steps. You see the full total, first deep clean included, before you pay anything.
          </p>
        </div>
        <Link
          href="/book"
          className="inline-flex items-center justify-center min-h-14 px-10 rounded-md bg-navy text-white text-lg font-semibold hover:bg-navy-deep transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        >
          See my price and book
        </Link>
      </div>
    </section>
  );
}
