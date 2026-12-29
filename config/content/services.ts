/**
 * Service landing pages (/[slug]).
 *
 * Voice (Chika, 2026-12-28): show the certainty, never claim it. Write to the
 * reader ("you"), open on a moment they recognize, and prove it with specifics
 * the reader can check: the exact price, the 2-hour window, the written
 * checklist, the photo report, what happens if something is missed. Never
 * write luxury, premium, comfort and the like.
 *
 * Every line is a promise. Only state what Crisp does today: no customer
 * counts, no "most clients", no turnaround times we haven't measured, and no
 * product promises (cleaners bring their own supplies).
 */

export interface ServicePage {
  slug:          string
  seoTitle:      string
  seoDescription: string
  hero:          { headline: string; subheadline: string }
  promoCode?:    string
  badge?:        string
  features:      { title: string; body: string }[]
  pricing:       { label: string; price: string; note?: string }[]
  faq:           { q: string; a: string }[]
  cta:           { headline: string; sub: string; button: string }
  /** Where the main buttons go. Defaults to /book; quote-only services use /quote. */
  ctaHref?:      string
  schema:        'Service' | 'LocalBusiness'
}

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug:           "move-out-cleaning",
    seoTitle:       "Move-Out Cleaning Salt Lake City | Flat-Rate | Crisp Home Co.",
    seoDescription: "Move-out cleaning in Salt Lake City at a flat price by home size, inside of the oven and fridge included. See your exact price online and book in minutes.",
    hero: {
      headline:    "The truck is packed. The walkthrough is Friday.",
      subheadline: "Book the move-out clean in two minutes: a flat price by home size, the inside of the oven and fridge included, and a photo of every room by email to save for your landlord.",
    },
    badge: "Inside oven and fridge included",
    features: [
      { title: "Inside the oven and fridge, included", body: "Landlords open both. On your first Crisp clean, both are cleaned inside at no charge." },
      { title: "Done once the boxes are out", body: "Book it for after the movers leave. With the furniture gone, nothing is in the way of the baseboards, sills and floor edges." },
      { title: "Photos for the walkthrough", body: "Your cleaner emails a photo of every room when they finish. Save them, and you have a record of how you left the place." },
      { title: "On your timeline", body: "Pick any day from tomorrow to eight days out and a 2-hour arrival window. You don't need to be there." },
    ],
    pricing: [
      { label: "Under 1,500 sq ft", price: "$220", note: "Oven and fridge insides included" },
      { label: "1,500–2,500 sq ft", price: "$300", note: "Oven and fridge insides included" },
      { label: "2,500–3,500 sq ft", price: "$390", note: "Oven and fridge insides included" },
      { label: "3,500–4,500 sq ft", price: "$480", note: "Oven and fridge insides included" },
    ],
    faq: [
      { q: "Do I need to be there?", a: "No. Leave a key or a lockbox code, and you get a photo of every room by email when the clean is done." },
      { q: "Do you clean before or after I move out?", a: "After. With the furniture gone, nothing blocks the baseboards, sills and floors." },
      { q: "Are the insides of cabinets included?", a: "No. Inside cabinets and drawers aren't part of the clean, so wipe them out as you empty them." },
      { q: "What if my landlord finds something we missed?", a: "Tell us within 48 hours and we come back and re-clean it at no charge. If it's still not right, that clean is free." },
      { q: "Which areas do you cover?", a: "Salt Lake City and the valley around it: Sugar House, The Avenues, Millcreek, Holladay, Cottonwood Heights, Murray, Draper and more, at the same price everywhere." },
    ],
    cta: { headline: "Book the move-out clean and get back to packing.", sub: "A flat price by home size, the oven and fridge included, and photos of every room when it's done.", button: "See My Price →" },
    schema: "Service",
  },
  {
    slug:           "airbnb-cleaning",
    seoTitle:       "Airbnb Cleaning Service Salt Lake City | Crisp Home Co.",
    seoDescription: "Airbnb turnover cleaning in Salt Lake City at a flat price per turnover by home size. Book each one online and get a photo report when it's done.",
    hero: {
      headline:    "Checkout at 11. The next guest is already booked.",
      subheadline: "A flat price per turnover by home size, a 2-hour arrival window you pick, and a photo of every room in your inbox when it's done.",
    },
    badge: "Flat rate per turnover",
    features: [
      { title: "The whole reset", body: "Bathrooms, kitchen, floors and every surface guests touch, on the same written checklist every turnover, with beds made in the linens you leave out." },
      { title: "Your cost, set before checkout", body: "One flat price per turnover by home size, never by the hour." },
      { title: "A photo of every room", body: "Your cleaner emails a photo of every room when they finish, so you can check the place from wherever you are." },
      { title: "Booked around your calendar", body: "Pick any day from tomorrow to eight days out, and the 2-hour arrival window that starts after checkout." },
    ],
    pricing: [
      { label: "Under 1,500 sq ft", price: "$220", note: "Per turnover" },
      { label: "1,500–2,500 sq ft", price: "$300", note: "Per turnover" },
      { label: "2,500–3,500 sq ft", price: "$390", note: "Per turnover" },
      { label: "3,500–4,500 sq ft", price: "$480", note: "Per turnover" },
    ],
    faq: [
      { q: "Can you clean between back-to-back guests?", a: "Pick the first arrival window after checkout and put your check-in time in the booking notes. A turnover is a full clean and bigger homes take longer, so for a same-day check-in, call or text first and we'll tell you if the timing works." },
      { q: "Do you restock supplies?", a: "Leave the supplies on site and say what goes where in your booking notes; your cleaner restocks from what you leave." },
      { q: "How do I give you access?", a: "Put the lockbox or smart lock code in your booking notes. The notes go straight to your cleaner." },
      { q: "Can I set up recurring turnovers?", a: "Book each turnover on its own, so the timing follows your guest calendar instead of a fixed schedule." },
    ],
    cta: { headline: "Book your next turnover.", sub: "A flat price per turnover, a window that fits your calendar, and photos when it's done.", button: "Book a Turnover Clean →" },
    schema: "Service",
  },
  {
    slug:           "deep-cleaning",
    seoTitle:       "Deep Cleaning Service Salt Lake City | Crisp Home Co.",
    seoDescription: "Deep cleaning in Salt Lake City at a flat price by home size: baseboards by hand, vents, blinds and fans, and the oven and fridge insides free on a first clean.",
    hero: {
      headline:    "The baseboards you stopped noticing, wiped by hand.",
      subheadline: "A deep clean goes past the regular list: door frames, window sills, vents, blinds, ceiling fans and the grime built up in the kitchen and baths. One flat price by home size.",
    },
    badge: "Every first clean is a deep clean",
    features: [
      { title: "What it adds", body: "Baseboards wiped by hand, door frames and window sills detailed, vents, blinds and ceiling fans dusted, and behind and under reachable furniture." },
      { title: "Inside the oven and fridge, free", body: "Both are cleaned inside at no charge on your first clean. After that, they're $30 each whenever you want them." },
      { title: "Kitchen and bath buildup", body: "Built-up grime in the kitchen and bathrooms gets removed, not wiped over: shower, tub and tile scrubbed, fixtures polished." },
      { title: "Where every plan starts", body: "Every new Crisp home starts with a deep clean at the one-time rate. Weekly and bi-weekly visits then drop to the lower plan rate." },
    ],
    pricing: [
      { label: "Under 1,500 sq ft", price: "$220" },
      { label: "1,500–2,500 sq ft", price: "$300" },
      { label: "2,500–3,500 sq ft", price: "$390" },
      { label: "3,500–4,500 sq ft", price: "$480" },
    ],
    faq: [
      { q: "How is a deep clean different from a regular clean?", a: "It covers the full regular checklist, plus baseboards by hand, door frames, window sills, vents, blinds, ceiling fans, behind and under reachable furniture, and built-up grime in the kitchen and baths. Inside cabinets are not included." },
      { q: "How long does a deep clean take?", a: "Plan on 3 to 6 hours, depending on the size and condition of your home. You don't need to be there." },
      { q: "My home is already pretty clean. Do I still need one?", a: "Yes. Every new home's first visit is a deep clean, so every visit after it starts from the same baseline." },
      { q: "What should I do to prepare?", a: "Clear personal clutter off counters and floors so your cleaner can reach the surfaces. Leave the rest to us." },
    ],
    cta: { headline: "Start with the deep clean.", sub: "Every new home starts here. See your exact price before you book.", button: "Book My Deep Clean →" },
    schema: "Service",
  },
  {
    slug:           "maid-service",
    seoTitle:       "Maid Service Salt Lake City | Crisp Home Co.",
    seoDescription: "Maid service in Salt Lake City: background-checked, insured cleaners, a flat price by home size and a photo report after every visit. Book online in minutes.",
    hero: {
      headline:    "No estimate. No meter. Nothing to manage.",
      subheadline: "Choose your home size and how often, and the price on the screen is what you pay. A background-checked cleaner works through the same written checklist every visit.",
    },
    features: [
      { title: "Background-checked cleaners", body: "Every Crisp cleaner passes a background check, is insured, and does a paid trial clean before taking a job." },
      { title: "Flat rate, never hourly", body: "The price is set by home size before you book. It doesn't change with how long the clean takes." },
      { title: "Booked in two minutes", body: "No in-home estimate and no callback. Pick your size, a day and a 2-hour window, and you're done." },
      { title: "Weekly, every two weeks, monthly or once", body: "Every plan starts with a deep clean at the one-time rate. Recurring plans are a Crisp Membership: your price locked for 12 months and the same cleaner whenever possible." },
    ],
    pricing: [
      { label: "Weekly (under 1,500 sq ft)", price: "$145/visit" },
      { label: "Bi-weekly (under 1,500 sq ft)", price: "$160/visit" },
      { label: "Monthly (under 1,500 sq ft)", price: "$220/visit" },
      { label: "One-time (under 1,500 sq ft)", price: "$220" },
    ],
    faq: [
      { q: "What's included in a standard visit?", a: "The full Crisp Standard: counters degreased, sink and stovetop cleaned, bathrooms scrubbed, surfaces dusted top to bottom, floors vacuumed and mopped, and trash emptied. Laundry and interior windows are add-ons." },
      { q: "Do I need to be home?", a: "No. Leave a key or a lockbox code, and you get a photo of every room by email when the clean is done." },
      { q: "What if I need to reschedule?", a: "Contact us and we'll find a new time. Members get first pick of open slots." },
      { q: "Are your cleaners employees or contractors?", a: "Independent local cleaners, paid a flat rate for every job, well above the local average. Each one is background-checked and insured, and works through the same written checklist." },
    ],
    cta: { headline: "Come home to a crisp house.", sub: "A flat price by home size, background-checked cleaners, and a photo report after every visit.", button: "See My Price →" },
    schema: "LocalBusiness",
  },
  {
    slug:           "apartment-cleaning",
    seoTitle:       "Apartment Cleaning Service Salt Lake City | Crisp Home Co.",
    seoDescription: "Apartment cleaning in Salt Lake City: a $220 first deep clean for homes under 1,500 sq ft, then $145 to $160 a visit. Book online, no walkthrough.",
    hero: {
      headline:    "A one-bedroom gets the same checklist as a five-bedroom.",
      subheadline: "Under 1,500 square feet: $220 for the first deep clean, then $160 every two weeks or $145 weekly. Never by the hour.",
    },
    badge: "From $145 a visit",
    features: [
      { title: "Priced for apartments", body: "Studios and one- and two-bedrooms under 1,500 sq ft are in our smallest band, the lowest flat price on the rate card." },
      { title: "Moving out?", body: "A move-out clean is a full deep clean with the inside of the oven and fridge included on your first clean, and a photo of every room by email." },
      { title: "Recurring or one-time", body: "A plan every week or two keeps it there. A one-time deep clean resets it whenever you need it." },
      { title: "Building access, in your notes", body: "Put the gate code, buzzer or parking instructions in your booking notes. They go straight to your cleaner." },
    ],
    pricing: [
      { label: "Studio / 1 bed (under 1,500 sq ft) — One-time", price: "$220" },
      { label: "Studio / 1 bed — Bi-weekly", price: "$160/visit" },
      { label: "Studio / 1 bed — Weekly", price: "$145/visit" },
      { label: "2 bed (1,500–2,500 sq ft) — Bi-weekly", price: "$200/visit" },
    ],
    faq: [
      { q: "Do you clean apartments in high-rises?", a: "Yes, as long as your cleaner can get in. Put building access and parking instructions in your booking notes." },
      { q: "Can I book a move-out clean for my apartment?", a: "Yes. It's a full deep clean, and on your first Crisp clean the inside of the oven and fridge is included." },
      { q: "What if my apartment has a loft or an unusual layout?", a: "Pick the square footage band that matches your total space. Not sure? Email hello@crisphomeco.com and we'll tell you which one." },
      { q: "Which neighborhoods do you cover?", a: "Downtown, Sugar House, The Avenues, Liberty Wells, Capitol Hill and across the valley." },
    ],
    cta: { headline: "See your apartment's price in two minutes.", sub: "A flat price by size, a deep clean first, and photos of every room when it's done.", button: "Book My Apartment Clean →" },
    schema: "Service",
  },
  {
    slug:           "recurring-cleaning",
    seoTitle:       "Recurring Home Cleaning Service Salt Lake City | Crisp Home Co.",
    seoDescription: "Weekly and bi-weekly house cleaning in Salt Lake City from $145 a visit, with your price locked for 12 months and a photo report after every clean.",
    hero: {
      headline:    "Thursday comes, and the house just gets cleaned.",
      subheadline: "A Crisp Membership puts your clean on the calendar every week or two, with your price locked for 12 months and the same cleaner whenever possible.",
    },
    badge: "Recommended plan: bi-weekly",
    features: [
      { title: "Already on the calendar", body: "No more cleaning the night before company comes. Your clean is booked on a schedule you set once." },
      { title: "A lower rate per visit", body: "Recurring visits cost less than the first clean: a maintained home takes less time, and the plan rate reflects it." },
      { title: "How you're charged", body: "Your first visit, the deep clean, is charged when you book, and your card is saved. Every visit after that is charged once it's done. No invoices to pay." },
      { title: "It starts with a deep clean", body: "Your first visit is a full deep clean at the one-time rate. After that, each visit follows the regular checklist plus one rotating detail task." },
    ],
    pricing: [
      { label: "Weekly (under 1,500 sq ft)", price: "$145/visit", note: "Best value" },
      { label: "Bi-weekly (under 1,500 sq ft)", price: "$160/visit", note: "Recommended" },
      { label: "Weekly (1,500–2,500 sq ft)", price: "$180/visit" },
      { label: "Bi-weekly (1,500–2,500 sq ft)", price: "$200/visit" },
    ],
    faq: [
      { q: "Can I pause or cancel my plan?", a: "Yes, anytime. There's no contract." },
      { q: "What if I need to skip a visit?", a: "Tell us and we skip it. A little notice helps us plan the week." },
      { q: "Do I get the same cleaner every time?", a: "Whenever possible, yes. That's part of the membership: someone who learns your home and how you like it." },
      { q: "How does billing work?", a: "Your first visit, the deep clean, is charged when you book. After that, your card is charged after each completed visit at your plan rate." },
    ],
    cta: { headline: "Set it once.", sub: "Your first visit is a deep clean. After that, the house gets cleaned on your schedule at a price locked for 12 months.", button: "Choose My Plan →" },
    schema: "Service",
  },
  {
    slug:           "same-day-cleaning",
    seoTitle:       "Same-Day House Cleaning Salt Lake City | Crisp Home Co.",
    seoDescription: "Need a house cleaner fast in Salt Lake City? Book online for any day from tomorrow at a flat price by home size, or call or text to ask about today.",
    hero: {
      headline:    "People coming tomorrow? Book tonight.",
      subheadline: "Online, the calendar starts tomorrow and runs eight days out. For today, call or text and you'll get a straight answer.",
    },
    badge: "Book for tomorrow",
    features: [
      { title: "Booked in two minutes", body: "No callback and no estimate. Pick your size, tomorrow's date and a 2-hour window, and the booking is confirmed when you pay." },
      { title: "No rush fee", body: "Booking for tomorrow costs the same flat price as booking for next week." },
      { title: "Today? Ask us.", body: "Same-day isn't bookable online. Call or text and we'll tell you straight whether a cleaner can get there today." },
      { title: "Background-checked cleaners", body: "Every cleaner is background-checked and insured, and works through the same written checklist, however short the notice." },
    ],
    pricing: [
      { label: "Under 1,500 sq ft", price: "$220" },
      { label: "1,500–2,500 sq ft", price: "$300" },
      { label: "2,500–3,500 sq ft", price: "$390" },
      { label: "3,500–4,500 sq ft", price: "$480" },
    ],
    faq: [
      { q: "Can I get a cleaner today?", a: "Not through online booking; the earliest day there is tomorrow. Call or text (385) 237-5485 to ask about today." },
      { q: "Is there a rush fee?", a: "No. The flat rate is the same whenever you book." },
      { q: "What if I need to cancel at the last minute?", a: "Contact us as soon as you know, and we'll sort it out." },
      { q: "Which areas do you cover?", a: "All of Salt Lake City and the valley around it, including Sugar House, The Avenues, Millcreek, Murray and more." },
    ],
    cta: { headline: "Tomorrow is on the calendar.", sub: "A flat price by home size, a 2-hour window you choose, and photos of every room when it's done.", button: "Pick My Day →" },
    schema: "Service",
  },
  {
    slug:           "post-construction-cleaning",
    seoTitle:       "Post-Construction Cleaning Salt Lake City | Crisp Home Co.",
    seoDescription: "Post-construction cleaning in Salt Lake City: drywall dust off vents, sills, floors and fixtures after the contractors leave. Starting prices by size, by quote.",
    hero: {
      headline:    "The contractors are gone. The dust isn't.",
      subheadline: "Fine drywall dust settles on vents, sills, fixtures and floors long after the crew leaves. We clean it out so the house is ready for your furniture.",
    },
    badge: "Construction dust, top to bottom",
    features: [
      { title: "Construction dust is different", body: "Drywall and concrete dust is fine enough to settle in vents and on every ledge, and it comes back if it's only pushed around. It gets wiped up, not spread." },
      { title: "Light debris included", body: "Packaging and light debris left after the work go out with the clean. Have your contractor haul bulk material first." },
      { title: "Care for new finishes", body: "Tell us what's new in your booking notes, like fresh paint, stone counters or new floors, so your cleaner handles each one the right way." },
      { title: "Priced by quote", body: "Post-construction cleans start at the prices below and are confirmed by quote, because every project leaves a different amount behind." },
    ],
    pricing: [
      { label: "Under 1,500 sq ft", price: "$300+", note: "Starting price, confirmed by quote" },
      { label: "1,500–2,500 sq ft", price: "$420+", note: "Starting price, confirmed by quote" },
      { label: "2,500–3,500 sq ft", price: "$540+", note: "Starting price, confirmed by quote" },
      { label: "Custom quote for larger projects", price: "Contact us" },
    ],
    faq: [
      { q: "How is this different from a deep clean?", a: "Construction leaves its own mess: drywall dust, paint specks, adhesive residue and packaging. It takes more time and different techniques than a regular deep clean." },
      { q: "Do I need to remove the debris first?", a: "Light debris is included. Have your contractor haul away bulk material before the clean." },
      { q: "How long does it take?", a: "Plan on 4 to 8 hours for a full home, depending on the size and the scope of the work." },
      { q: "Can you clean during an active renovation?", a: "Post-construction cleans happen after the contractors finish. For a clean in the middle of a project, contact us first." },
    ],
    cta: { headline: "Tell us about the project.", sub: "Send the home size and what was done, and we'll come back with an exact price.", button: "Request a Quote →" },
    ctaHref: "/quote",
    schema: "Service",
  },
  {
    slug:           "eco-friendly-cleaning",
    seoTitle:       "Eco-Friendly House Cleaning Salt Lake City | Crisp Home Co.",
    seoDescription: "Eco-friendly house cleaning in Salt Lake City on your terms: leave the products you trust and your cleaner uses them. Flat price by home size, book online.",
    hero: {
      headline:    "Your products. Our checklist.",
      subheadline: "Leave out the plant-based or fragrance-free products you trust, say so in your booking, and your cleaner uses them for the whole clean.",
    },
    badge: "Your products, your call",
    features: [
      { title: "You choose what's used", body: "Leave your products out and note it in your booking. Your cleaner works with what you leave." },
      { title: "Easier on inversion days", body: "Utah DEQ suggests going easy on aerosols and harsh cleaning chemicals during inversions. Using your own products keeps that choice in your hands." },
      { title: "Allergies and sensitivities", body: "Put any allergies or sensitivities in your booking notes, so your cleaner knows before they arrive." },
      { title: "The same checklist", body: "Whatever the products, the clean follows the same written Crisp Standard, room by room, with a photo report at the end." },
    ],
    pricing: [
      { label: "Under 1,500 sq ft — One-time", price: "$220" },
      { label: "Under 1,500 sq ft — Bi-weekly", price: "$160/visit" },
      { label: "1,500–2,500 sq ft — One-time", price: "$300" },
      { label: "1,500–2,500 sq ft — Bi-weekly", price: "$200/visit" },
    ],
    faq: [
      { q: "What products do you use?", a: "Cleaners bring their own supplies. If you want specific products, plant-based, fragrance-free or otherwise, leave them out and note it in your booking, and your cleaner will use them." },
      { q: "Do plant-based products really clean?", a: "For everyday cleaning, yes. Hard water buildup takes more time, not harsher chemicals: a vinegar and water mix handles most glass and fixtures, though never natural stone." },
      { q: "Can I request specific products?", a: "Yes. Leave them out and say so in your booking notes." },
      { q: "What about pets?", a: "Tell us about your pets when you book (pets are $15 a visit). If you want pet-safe products used, leave them out and your cleaner will use them." },
    ],
    cta: { headline: "Leave the products. We'll do the rest.", sub: "A flat price by home size, your products, and the same written checklist.", button: "Book an Eco-Friendly Clean →" },
    schema: "Service",
  },
  {
    slug:           "condo-cleaning",
    seoTitle:       "Condo Cleaning Service Salt Lake City | Crisp Home Co.",
    seoDescription: "Condo cleaning in Salt Lake City: most condos are under 1,500 sq ft, so $220 for the first deep clean, then $145 to $160 a visit. Book online, no walkthrough.",
    hero: {
      headline:    "Leave the buzzer code. Come back to a clean condo.",
      subheadline: "Most condos are under 1,500 square feet: $220 for the first deep clean, then $160 every two weeks or $145 weekly.",
    },
    features: [
      { title: "Priced for condos", body: "Under 1,500 sq ft is our smallest band, with recurring visits from $145." },
      { title: "Building access in your notes", body: "Gate, buzzer, elevator and parking instructions go in your booking notes, straight to your cleaner." },
      { title: "Buying or selling?", body: "A deep clean before listing photos or after the movers leave, with the inside of the oven and fridge free on your first clean." },
      { title: "Downtown to Millcreek", body: "Condos across the city, from downtown and Liberty Wells to The Avenues and Millcreek." },
    ],
    pricing: [
      { label: "Under 1,500 sq ft — One-time", price: "$220" },
      { label: "Under 1,500 sq ft — Bi-weekly", price: "$160/visit" },
      { label: "Under 1,500 sq ft — Weekly", price: "$145/visit" },
      { label: "1,500–2,500 sq ft — Bi-weekly", price: "$200/visit" },
    ],
    faq: [
      { q: "How do you handle parking at condo buildings?", a: "Put parking instructions in your booking notes: a visitor spot, street parking or a temporary pass." },
      { q: "Can you clean my condo before I sell it?", a: "Yes. A one-time deep clean before listing photos covers baseboards, sills, vents and the kitchen and baths." },
      { q: "Do you clean balconies?", a: "Balconies and other outdoor spaces aren't part of the standard clean." },
      { q: "What neighborhoods do you serve?", a: "All of Salt Lake City: downtown, Sugar House, Capitol Hill, Liberty Wells, The Avenues, East Bench and more." },
    ],
    cta: { headline: "Your condo price, before anyone buzzes up.", sub: "A flat price by size, a 2-hour arrival window, and photos of every room.", button: "Book My Condo Clean →" },
    schema: "Service",
  },
  {
    slug:           "move-in-cleaning",
    seoTitle:       "Move-In Cleaning Salt Lake City | Start Fresh | Crisp Home Co.",
    seoDescription: "Move-in cleaning in Salt Lake City before you unpack: a flat-price deep clean by home size, with the oven and fridge insides free on your first clean.",
    hero: {
      headline:    "Keys today. Boxes Saturday.",
      subheadline: "Book the deep clean for the day in between, so your first groceries go into a fridge that's been cleaned inside, free on your first clean.",
    },
    badge: "Book before move-in day",
    features: [
      { title: "Clean before you unpack", body: "An empty home is the easiest one to deep clean. Book the day before your furniture arrives." },
      { title: "What the last people left", body: "Baseboards by hand, door frames, sills and vents, and the grime built up in the kitchen and baths." },
      { title: "Inside the oven and fridge, free", body: "Both are cleaned inside at no charge on your first Crisp clean, the parts of a new place you least want to inherit." },
      { title: "A photo of every room", body: "Your cleaner emails room-by-room photos when they finish, so you can check the place before the truck shows up." },
    ],
    pricing: [
      { label: "Under 1,500 sq ft", price: "$220", note: "Oven and fridge insides included" },
      { label: "1,500–2,500 sq ft", price: "$300", note: "Oven and fridge insides included" },
      { label: "2,500–3,500 sq ft", price: "$390", note: "Oven and fridge insides included" },
      { label: "3,500–4,500 sq ft", price: "$480", note: "Oven and fridge insides included" },
    ],
    faq: [
      { q: "When should I schedule the move-in clean?", a: "The day before your furniture arrives. An empty home is the easiest to clean thoroughly." },
      { q: "Is the inside of the oven and fridge included?", a: "Yes, at no charge on your first Crisp clean." },
      { q: "Do you clean houses and apartments?", a: "Yes, any home in our service area up to 4,500 sq ft at a flat price. Larger homes get a custom quote." },
      { q: "What if the last owners left a real mess?", a: "Choose the heavy or extra dirty option (+20%) for a home that hasn't had a professional clean in 3 months or more." },
    ],
    cta: { headline: "Clean first. Unpack after.", sub: "Book your move-in clean before the boxes arrive, anywhere in the Salt Lake valley.", button: "Book My Move-In Clean →" },
    schema: "Service",
  },
  {
    slug:           "house-cleaning-near-me",
    seoTitle:       "House Cleaning Near Me — Salt Lake City | Crisp Home Co.",
    seoDescription: "House cleaning near you in Salt Lake City and across the valley, at the same flat price by home size everywhere. See your exact price online in two minutes.",
    hero: {
      headline:    "Same price in Sugar House as in Draper.",
      subheadline: "Salt Lake City and the valley around it, priced by home size, never by distance. Your exact price is online before you book.",
    },
    features: [
      { title: "Made for Salt Lake homes", body: "Hard water on the shower glass, inversion dust on the shelves, grit at the door in ski season: the checklist is built around them." },
      { title: "Every neighborhood, one rate card", body: "Sugar House, The Avenues, Liberty Wells, Millcreek, East Bench, Capitol Hill, Murray, Holladay, Cottonwood Heights and more." },
      { title: "No travel fees", body: "Your price comes from your home size, not your address. Draper pays what Sugar House pays." },
      { title: "Your day, your window", body: "Pick any day from tomorrow to eight days out, and a 2-hour arrival window that fits it." },
    ],
    pricing: [
      { label: "Under 1,500 sq ft — One-time", price: "$220" },
      { label: "Under 1,500 sq ft — Bi-weekly", price: "$160/visit" },
      { label: "1,500–2,500 sq ft — One-time", price: "$300" },
      { label: "1,500–2,500 sq ft — Bi-weekly", price: "$200/visit" },
    ],
    faq: [
      { q: "What areas do you serve?", a: "All of Salt Lake City, plus Sugar House, The Avenues, Liberty Wells, Millcreek, Holladay, East Bench, Capitol Hill, Cottonwood Heights, Murray, Taylorsville, Draper, West Jordan, Sandy and South Salt Lake." },
      { q: "Is there a travel fee?", a: "No. The price is set by home size, anywhere in the valley." },
      { q: "How do I know if you serve my address?", a: "Check the list above. If your street is outside it, call or text (385) 237-5485 and ask before you book." },
      { q: "How soon can you come?", a: "Online, you can book any day from tomorrow to eight days out." },
    ],
    cta: { headline: "Your neighborhood. The same flat price.", sub: "See your price and book online in two minutes.", button: "See My Price →" },
    schema: "LocalBusiness",
  },
  {
    slug:           "office-cleaning",
    seoTitle:       "Small Office Cleaning Salt Lake City | Crisp Home Co.",
    seoDescription: "Small office and studio cleaning in Salt Lake City at the same flat rates as a home the same size. Weekly or bi-weekly, with a photo report after every clean.",
    hero: {
      headline:    "Monday morning, and the office is already clean.",
      subheadline: "Small offices and studios pay the same flat rate as a home their size, with a photo report after every clean.",
    },
    badge: "Studios & small offices",
    features: [
      { title: "Made for small spaces", body: "Studios, small offices and practices laid out like a home: a few rooms, a bathroom, a kitchenette." },
      { title: "Daytime arrival windows", body: "Windows start at 8 AM, and the last one is 4 to 6 PM. A Friday afternoon clean means a clean office on Monday." },
      { title: "The same written checklist", body: "Bathroom, kitchenette, floors and surfaces on the same checklist every visit, with photos to show it was done." },
      { title: "The same flat-rate pricing", body: "Residential rates apply to comparable spaces, starting with a deep clean at the one-time rate. No commercial markup." },
    ],
    pricing: [
      { label: "Under 1,500 sq ft — Weekly", price: "$145/visit" },
      { label: "Under 1,500 sq ft — Bi-weekly", price: "$160/visit" },
      { label: "1,500–2,500 sq ft — Weekly", price: "$180/visit" },
      { label: "1,500–2,500 sq ft — Bi-weekly", price: "$200/visit" },
    ],
    faq: [
      { q: "Do you clean commercial offices?", a: "Small offices and studios about the size and layout of a home, yes. Large commercial spaces need a commercial cleaning service." },
      { q: "Can you clean after hours?", a: "Arrival windows run from 8 AM to 6 PM. For anything earlier or later, call or text before you book." },
      { q: "What does office cleaning include?", a: "Floors vacuumed and mopped, surfaces wiped, the bathroom and kitchenette cleaned, and trash emptied." },
      { q: "Do you bring your own supplies?", a: "Yes. Your cleaner brings the supplies and equipment. Just leave the space accessible." },
    ],
    cta: { headline: "Book the office clean for Friday afternoon.", sub: "A flat price by size, the same checklist every visit, and a photo report when it's done.", button: "Book Office Cleaning →" },
    schema: "Service",
  },
  {
    slug:           "one-time-cleaning",
    seoTitle:       "One-Time Cleaning Service Salt Lake City | Crisp Home Co.",
    seoDescription: "One-time house cleaning in Salt Lake City: a full deep clean at a flat price by home size, with no plan required. Book online for any day from tomorrow.",
    hero: {
      headline:    "One clean. Nothing to cancel later.",
      subheadline: "A one-time clean is a full deep clean at a flat price by home size. No plan, no contract.",
    },
    badge: "No recurring commitment",
    features: [
      { title: "Pay once", body: "One charge when you book. No recurring billing and nothing to cancel." },
      { title: "It's a full deep clean", body: "Baseboards by hand, door frames, sills, vents and fans, plus the inside of the oven and fridge free on your first clean." },
      { title: "For the weeks that need it", body: "Before family arrives, after the party, before listing photos, or when the week got away from you." },
      { title: "From tomorrow on", body: "Pick any day from tomorrow to eight days out, in a 2-hour arrival window you choose." },
    ],
    pricing: [
      { label: "Under 1,500 sq ft", price: "$220" },
      { label: "1,500–2,500 sq ft", price: "$300" },
      { label: "2,500–3,500 sq ft", price: "$390" },
      { label: "3,500–4,500 sq ft", price: "$480" },
    ],
    faq: [
      { q: "Will I be pressured to sign up for a plan?", a: "No. A one-time clean stands on its own. If you want a plan later, you can add one." },
      { q: "Is a one-time clean as thorough as a recurring clean?", a: "More, because it's a deep clean: baseboards, door frames, sills, vents and the buildup in the kitchen and baths, plus the inside of the oven and fridge on a first clean." },
      { q: "How far ahead do I need to book?", a: "Online, any day from tomorrow to eight days out. For a date further ahead, call or text." },
      { q: "Can I add extras?", a: "Yes: interior windows ($8 each) and laundry ($25 a load) at checkout. The inside of the oven and fridge is free on your first clean." },
    ],
    cta: { headline: "Book your one-time clean.", sub: "No commitment. A flat price by home size, and a photo of every room when it's done.", button: "See My Price →" },
    schema: "Service",
  },
  {
    slug:           "biweekly-cleaning",
    seoTitle:       "Bi-Weekly House Cleaning Salt Lake City | Crisp Home Co.",
    seoDescription: "Bi-weekly house cleaning in Salt Lake City from $160 a visit, with your price locked for 12 months, the same cleaner whenever possible, and a photo report.",
    hero: {
      headline:    "Every other Thursday, the house resets.",
      subheadline: "The plan we recommend for most homes: often enough that it never gets away from you, at $160 to $320 a visit by size.",
    },
    badge: "Recommended plan",
    features: [
      { title: "Often enough, not too often", body: "Frequent enough that the bathrooms and floors never get away from you, spaced enough to keep the cost down." },
      { title: "Lower than the one-time rate", body: "Under 1,500 sq ft: $160 a visit instead of $220. A maintained home takes less time, and the price reflects it." },
      { title: "It starts with a deep clean", body: "Your first visit is a full deep clean at the one-time rate. After that, each visit follows the regular checklist plus one rotating detail task." },
      { title: "No contract", body: "Your first deep clean is charged when you book; every visit after is charged once it's done. Pause or cancel anytime." },
    ],
    pricing: [
      { label: "Under 1,500 sq ft", price: "$160/visit", note: "Recommended" },
      { label: "1,500–2,500 sq ft", price: "$200/visit" },
      { label: "2,500–3,500 sq ft", price: "$260/visit" },
      { label: "3,500–4,500 sq ft", price: "$320/visit" },
    ],
    faq: [
      { q: "Does bi-weekly mean every two weeks?", a: "Yes, every 14 days, on a regular day that fits your schedule." },
      { q: "What if I want to skip a visit?", a: "Tell us and we skip that one. A little notice helps us plan." },
      { q: "How does bi-weekly compare to one-time?", a: "Under 1,500 sq ft: $220 one-time vs $160 bi-weekly, so you save $60 every visit." },
      { q: "Can I switch to weekly or monthly later?", a: "Yes, anytime. Contact us and we change it." },
    ],
    cta: { headline: "Start your bi-weekly plan.", sub: "Your first visit is a deep clean. After that, the house resets every two weeks at a price locked for 12 months.", button: "Start Bi-Weekly Plan →" },
    schema: "Service",
  },
  {
    slug:           "weekly-cleaning",
    seoTitle:       "Weekly House Cleaning Service Salt Lake City | Crisp Home Co.",
    seoDescription: "Weekly house cleaning in Salt Lake City from $145 a visit, the lowest rate per visit. Your price locked for 12 months and a photo report every week.",
    hero: {
      headline:    "You didn't clean this week. The house doesn't show it.",
      subheadline: "Weekly is the lowest rate per visit, $145 to $290 by size after a first deep clean at the one-time rate. Made for homes with kids, pets or a full calendar.",
    },
    badge: "Best value per visit",
    features: [
      { title: "The lowest rate per visit", body: "Under 1,500 sq ft is $145 a visit, the lowest price on the rate card." },
      { title: "Company-ready, every week", body: "No more scramble before guests. The house gets the full checklist every seven days." },
      { title: "The same cleaner whenever possible", body: "Your Crisp Membership keeps the same cleaner whenever possible, someone who learns your home and how you like it." },
      { title: "No contract", body: "Your first deep clean is charged when you book; every visit after is charged once it's done. Change the frequency or pause anytime." },
    ],
    pricing: [
      { label: "Under 1,500 sq ft", price: "$145/visit", note: "Best value" },
      { label: "1,500–2,500 sq ft", price: "$180/visit" },
      { label: "2,500–3,500 sq ft", price: "$235/visit" },
      { label: "3,500–4,500 sq ft", price: "$290/visit" },
    ],
    faq: [
      { q: "Is weekly cleaning worth it?", a: "If you have kids, pets or a full calendar, usually yes: it costs less per visit than bi-weekly, and the house never gets far behind." },
      { q: "What's included in a weekly visit?", a: "The full Crisp Standard every time: bathrooms, kitchen, dusting, floors and trash. Not a lighter visit." },
      { q: "Do I get the same cleaner every week?", a: "Whenever possible, yes. It's part of the membership." },
      { q: "How does billing work?", a: "Your first visit, the deep clean, is charged when you book. After that, your card is charged after each completed visit at the weekly rate." },
    ],
    cta: { headline: "Start weekly, and take cleaning off your list.", sub: "The lowest rate per visit, a price locked for 12 months, and a photo report every week.", button: "Start Weekly Plan →" },
    schema: "Service",
  },
]

export function getServicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find(p => p.slug === slug)
}

export const SERVICE_SLUGS = SERVICE_PAGES.map(p => p.slug)
