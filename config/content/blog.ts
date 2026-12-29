export interface BlogPost {
  slug:        string
  title:       string
  seoTitle:    string
  description: string
  category:    string
  readTime:    number
  publishedAt: string
  updatedAt?:  string // set when the content changes meaningfully
  content:     string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug:        'inversion-season-cleaning-salt-lake-city',
    title:       'How to Keep Your Home Clean During Salt Lake\'s Inversion Season',
    seoTitle:    'Inversion Season Cleaning Tips for Salt Lake City Homes',
    description: 'Inversion season keeps Salt Lake homes shut tight, so indoor dust builds up. The furnace filter to use, a weekly cleaning routine and swaps for red air days.',
    category:    'Seasonal',
    readTime:    7,
    publishedAt: '2026-12-23',
    content: `
If the valley has been gray for days and the coffee table needs dusting again by midweek, there's a reason. Inversion season closes Salt Lake homes up tight: the windows stay shut, the furnace runs for hours, everyone spends more time inside, and the dust made indoors stays indoors.

You can't clear the haze outside, but you can do a lot about the air and surfaces inside. Here's where to start, a weekly routine for the season, and what to swap on red air days.

## What an Inversion Does to Indoor Air

Utah's Department of Environmental Quality [explains it simply](https://deq.utah.gov/communication/news/frequently-asked-questions-about-utahs-inversion-season): temperatures invert, with warmer air sitting on top of cooler air, and that warm "lid" traps pollutants in Utah's valleys. Its [inversion page](https://deq.utah.gov/air-quality/inversions) says a typical Utah winter sees about five to six multi-day inversion episodes, and that a strong storm or low-pressure system is often needed to clear one out.

On those days, [University of Utah Health](https://healthcare.utah.edu/healthfeed/2024/12/how-protect-your-health-during-winter-inversions) says it's best to stay indoors as much as possible. That moves more of daily life into a house that isn't airing out: more cooking, more foot traffic, more pet hair. Salt Lake City's [indoor air quality page](https://www.slc.gov/sustainability/air-quality/indoorair/) points out that dust, dirt and pet dander create particulate matter too, and that cooking can create a surprisingly high amount of it, even more than being outside on a polluted day.

The winter goal: capture dust and take it out of the house, instead of stirring it back up.

## Start With the Furnace Filter

The furnace filter is the one part of your cleaning routine that keeps working while you sleep. [Salt Lake City recommends](https://www.slc.gov/sustainability/air-quality/indoorair/) changing it at least every 3 months, and more often when pollution is high. The same page says most home furnaces can use a MERV 10 or 11 filter, some can take MERV 13, and higher-rated filters can capture as much as 85 percent of the smallest particles in air pollution. Check your owner's manual or ask an HVAC specialist before you upgrade, so you don't overtax the system.

Write the install date on the filter's frame, keep a spare in your size, and check it monthly through the winter. If it looks gray, change it, whatever the date says.

While you're there, vacuum the supply vents and return grilles with a brush attachment, then wipe them with a damp cloth. Utah DEQ's [winterizing tips](https://deq.utah.gov/communication/news/ways-to-winterize-your-home-clean-the-air-and-cut-emissions) put it plainly: keep the vents clean. The same tips say to protect indoor air by keeping floors and carpets clean and free of dust, which is where the weekly routine comes in.

## A Weekly Routine for Inversion Season

Dust settles, then rises again every time someone walks past or the furnace starts up. This routine catches it without taking over your weekend:

| **Task** | **How often in winter** |
| Shake out entry mats and wipe the entry floor | Every few days |
| Vacuum high-traffic floors and rugs | Twice a week |
| Damp-dust surfaces, top to bottom | Weekly |
| Wet-mop hard floors | Weekly |
| Vacuum upholstery and curtains | Every two weeks |
| Check the furnace filter and clean the vents | Monthly |

### Dust Damp, From the Top Down

A dry feather duster mostly moves dust around. Use a microfiber cloth that's barely damp, and work from high to low: ceiling fan blades, light fixtures and the tops of door frames first, then shelves and furniture, baseboards last. Salt Lake City [says regularly cleaning](https://www.slc.gov/sustainability/air-quality/indoorair/) floors and surfaces with a wet mop or rag makes a big difference. Rinse the cloth often.

### Vacuum With a HEPA Filter

Use a vacuum with a HEPA filter, and change or clean the filter as often as the maker says. Salt Lake County's health department explains why in its [smoke-day tips](https://www.saltlakecounty.gov/health/news/tips-for-improving-indoor-air-quality-during-wildfire-or-smoke-events/): vacuuming can temporarily make indoor air worse unless the vacuum has HEPA filtration. Go slowly, and get the edges of each room, where dust collects.

### Mop Last, and Mind the Entry

Wet-mop hard floors after you vacuum, with warm water and a few drops of dish soap. Give the entry extra attention: winter boots carry in grit and the white film of de-icing salt, and the grit wears down floor finishes. Two mats, one outside the door and one in, plus a boot tray, stop most of it at the threshold.

## Easy Swaps for Red Air Days

A few everyday habits add particles indoors just when the air outside is at its worst. On red air days:

- **Skip the fireplace.** Utah DEQ [says wood burning](https://deq.utah.gov/communication/news/ways-to-winterize-your-home-clean-the-air-and-cut-emissions) can contribute up to 15 percent of the pollution during an inversion episode, and its easiest solution is not to burn. If you do light a fire, check [air.utah.gov](https://air.utah.gov/) first so you aren't burning on a no-burn day.
- **Use flameless candles, and run the range hood.** Salt Lake City's [indoor air tips](https://www.slc.gov/sustainability/air-quality/indoorair/) call flameless candles a festive and easy way to improve the air you breathe, and say to always turn on the exhaust fan when cooking, especially when sautéing, frying or using oil.
- **Go easy on sprays.** Utah DEQ [advises staying away](https://deq.utah.gov/communication/news/ways-to-winterize-your-home-clean-the-air-and-cut-emissions) from aerosols and chemical cleaning agents. For the cleaners you do buy, the city's [indoor air page](https://www.slc.gov/sustainability/air-quality/indoorair/) suggests looking for the EPA Safer Choice label.
- **Run a HEPA air purifier where you sleep.** The [EPA says](https://www.epa.gov/indoor-air-quality-iaq/what-hepa-filter-1) a HEPA filter can theoretically remove at least 99.97% of dust, pollen, mold, bacteria and other airborne particles 0.3 microns in size.
- **Keep the windows shut.** Save airing out for a clear day after a storm.

## The Reset Clean, Once the Air Clears

Once a storm sweeps the inversion out, check [current conditions](https://air.utah.gov/) for Salt Lake County, and if the air is good, open a few windows while you give the house a reset.

Start with fabrics: wash the curtains, pillow covers and throw blankets, and vacuum the upholstery, the mattresses and under the beds. Then go high to low: ceiling fans, light fixtures, vents and blinds, then baseboards, door frames and switch plates by hand, and the window sills and tracks, where winter condensation leaves grime. Degrease the range hood, mop every hard floor last, and change the furnace filter if it's due.

That's a full Saturday, and much of it is what a [deep clean](/deep-cleaning) covers. At Crisp, every new client's first visit is a deep clean, which adds baseboards wiped by hand, door frames and window sills, vents, blinds and ceiling fans, and behind and under reachable furniture to our standard checklist. The fabrics and the furnace filter are still yours. Come spring, our [Salt Lake spring cleaning guide](/blog/spring-cleaning-salt-lake-city) picks up from here.

## Wildfire Smoke Days Work the Same Way

Summer smoke calls for the same habits. Salt Lake County's health department [suggests keeping](https://www.saltlakecounty.gov/health/news/tips-for-improving-indoor-air-quality-during-wildfire-or-smoke-events/) the most obvious entry points to your home closed during smoke events and limiting swamp cooler use, since evaporative coolers pull in outside air. It even suggests putting off house cleaning until the smoke passes.

## If You'd Rather Hand It Off

I'm Chika, and I run Crisp Home Co., a new cleaning company here in Salt Lake. If you'd rather spend the gray weeks on something other than dusting, a [regular clean](/recurring-cleaning) takes the dusting, vacuuming, mopping, kitchen and bathrooms off your list, on the same written checklist every visit. Every cleaner is vetted and insured.

Prices are flat and set by home size. For homes up to 4,500 square feet, the first clean, which is always a deep clean, is $220 to $480. After that it's $160 to $320 every two weeks or $145 to $290 a week. Up to 3 bathrooms are included (each extra one is $20 per visit), and the inside of the oven and fridge is free on your first clean. Pets add $15, and a home that hasn't had a professional clean in 3 months or more adds 20% to the base price.

You get a photo report after every visit, and if anything is missed, tell us within 48 hours and we'll come back and re-clean it. If it's still not right, that clean is free. Whenever you're ready, you can [see your exact price online](/book) before you commit to anything.

Until the next storm comes through, keep the filter fresh and the windows shut.
    `,
  },
  {
    slug:        'cleaning-checklist-selling-home-salt-lake-city',
    title:       'House Cleaning Checklist for Selling a Home in Salt Lake City',
    seoTitle:    'Cleaning Checklist for Selling a Home in Salt Lake City',
    description: 'Selling a Salt Lake City home? A room-by-room cleaning checklist for photos and showings, and what Utah\'s purchase contract expects when you hand over the keys.',
    category:    'Guides',
    readTime:    6,
    publishedAt: '2026-12-16',
    content: `
If you're getting ready to sell, cleaning is the part of the job that's fully in your hands. You can't change the floor plan or the market, but you can control how your home looks in the listing photos and how it feels when a buyer walks through the front door.

Agents put it near the top of the list, too. In the National Association of Realtors' [2025 Profile of Home Staging](https://www.nar.realtor/press-releases/nar-report-reveals-home-staging-boosts-sale-prices-and-reduces-time-on-market), the most common home improvement recommendations agents made to home sellers were decluttering the home (91%), cleaning the entire home (88%) and improving curb appeal (77%).

Here's the order to work in, a room-by-room checklist, a 15-minute reset for showing days, and what Utah's purchase contract expects from you when you hand over the keys.

## Work in This Order

Cleaning before you declutter means cleaning twice. This sequence saves you the second round:

| **When** | **What to do** |
| 3 to 4 weeks before listing | Declutter and start packing. Clear counters, shelves and closets so they're quick to clean. |
| 1 to 2 weeks before | Finish small repairs and paint touch-ups, so their dust is gone before the deep clean. |
| 1 to 3 days before photos | The deep clean, top to bottom, using the checklist below. |
| While you're listed | A quick reset before every showing. |
| After the movers leave | A final clean before the buyer gets the keys. |

## The Deep Clean, Room by Room

Work top to bottom in every room: ceiling fans, light fixtures and vents first, then walls and baseboards, floors last. And assume buyers will open everything, including cabinets, closets, the oven and the fridge.

### Kitchen

Start with the **oven and fridge**. Clean the oven interior and racks and the stovetop under the grates, then empty the fridge, wash the shelves and drawers, and wipe the door seals.

Next come the **cabinets, hood and microwave**. Wipe cabinet fronts and handles, plus the insides of any cabinets you've already emptied. Degrease the range hood and its filter, and clean the microwave inside and out.

Finish with the **sink, counters and backsplash**. Scrub the sink and polish the faucet, clear the counters down to two or three items, and scrub the backsplash grout. If white mineral spots keep coming back on the fixtures, our [hard water guide](/blog/hard-water-stains-salt-lake-city) covers how to remove them without damaging the finish.

### Bathrooms

In the **shower and tub**, scrub the tile and grout and clear the film off the glass door. If the caulk is stained or peeling, replacing it is a small job that makes an older bathroom look cared for.

Clean the **toilet from top to floor**: the bowl, the seat hinges, the base and the floor behind it.

Then polish the **mirror and fixtures**, wipe the exhaust fan cover, and clear the vanity. Fresh, matching towels finish the room.

### Living Rooms and Bedrooms

On **walls and trim**, wipe switch plates, door frames and baseboards, and lift scuffs off the walls. Test any scuff remover on a hidden spot first.

For **windows and blinds**, clean the inside glass, sills and tracks, and dust the blinds slat by slat, so every room gets all the daylight it has.

On the **floors**, vacuum carpets, including the edges and under furniture, and mop hard floors last. If carpets have pet or traffic stains, get a quote for professional carpet cleaning.

Pack **closets** down to half full and keep their floors clear. Buyers will open the doors, so let them see the space.

### Entry, Basement and Garage

In winter, the **entry** works hardest. A Salt Lake winter listing comes with slush, grit and de-icing salt on every pair of boots, so put a sturdy mat outside and inside the door, set out a boot tray, and wipe salt residue off the entry floor before each showing.

If your basement has **window wells**, clear out the leaves and debris and wash the glass from outside. Clean glass lets more daylight into the basement.

Sweep the **garage** and clear the floor. Then wipe down the **front door**, the porch light and the house numbers, the first things a buyer sees up close.

## Clear the Air

Aim for a home that smells like nothing at all rather than like a candle. Take the trash out before showings, wash pet bedding, run the bathroom fans, and air the house out when the weather allows. On showing days, cook meals that don't leave a strong smell behind.

## The 15-Minute Showing Reset

Once you're listed, the job is keeping a lived-in home ready on short notice. Before each showing:

- Make the beds and straighten the towels.
- Clear the kitchen and bathroom counters.
- Load the dishwasher and wipe the sink dry.
- Empty the trash cans and take the bags out.
- Put away shoes, coats and pet gear.
- Wipe the entry floor and shake out the mats.
- Turn on the lights and open the blinds.

## Do You Have to Clean Before Closing in Utah?

Yes, by the time the buyer takes possession. Utah's state-approved [Real Estate Purchase Contract](https://db.realestate.utah.gov/real-estate/documents/purchase-contract.pdf), the form published by the Utah Division of Real Estate, has the seller deliver the property "in broom-clean condition and free of debris and personal belongings." A revised version of the contract took effect November 1, 2026, and it [keeps the broom-clean requirement](https://bestutahrealestate.com/news/utah-new-real-estate-purchase-contract-changes-2026).

Broom-clean is a floor, not a finish, and it's loosely defined. [A real estate agent writing in the Standard-Examiner](https://www.standard.net/lifestyle/home_and_family/2023/dec/01/fischer-dont-get-swept-up-in-selling-a-home-that-isnt-broom-clean) calls it "subject to wide interpretation." The safe reading: everything you aren't leaving for the buyer goes with you, down to the last boxes in the basement and garage, and every floor is swept or vacuumed.

If you want a smooth handoff, go a step further. After the last load leaves, wipe down the kitchen and bathrooms, empty and clean the fridge, and do the floors one more time. Your agent can tell you exactly what your contract and any addenda require.

## Doing It Yourself or Handing It Off

A full deep clean is a big job, and it lands in the same weeks as packing, repairs and showings. If you'd rather hand off the inside of the house, that's the work we do. I'm Chika, and Crisp Home Co. is the cleaning company I started here in Salt Lake. We're new, so here's exactly what you'd get.

A one-time clean with us is a full deep clean, priced flat by home size: $220 under 1,500 square feet, $300 for 1,500 to 2,500, $390 for 2,500 to 3,500 and $480 for 3,500 to 4,500. Homes over 4,500 square feet get a custom quote. Up to 3 full bathrooms are included (each extra one is $20), and the inside of the oven and fridge is free on every first clean. Pets add $15, and a home that hasn't been professionally cleaned in 3 months or more adds 20% to the base price.

What's covered is written down: the [Crisp Standard checklist](/#standard), plus baseboards, door frames, window sills, vents, blinds and ceiling fans on a first clean. Interior window glass is an add-on at $8 a window. Inside cabinets, the garage and outdoor jobs like window wells aren't included.

Your cleaner is vetted and insured, and sends you a photo report when they finish. That helps if you've already moved and can't see the house yourself. If any room isn't right, tell us within 48 hours and we'll come back and re-clean it at no charge. Still not right after that? That clean is free.

If you'd like a hand before the listing photos or after the movers leave, you can [check your exact price online](/book) and choose a date and a 2-hour arrival window. You'll see the total before you pay anything.
    `,
  },
  {
    slug:        'hard-water-stains-salt-lake-city',
    title:       'How to Remove Hard Water Stains in a Salt Lake City Home',
    seoTitle:    'Hard Water Stains in Salt Lake City: How to Remove Them',
    description: 'Salt Lake City\'s tap water tests hard to very hard. Here\'s how to remove hard water stains from shower glass, faucets, tile and toilets, and keep them off.',
    category:    'Guides',
    readTime:    6,
    publishedAt: '2026-12-09',
    content: `
If your shower door looks foggy a day after you clean it, or a white crust keeps coming back around the faucet, it probably isn't your cleaning. It's the water. Salt Lake City's tap water is hard, and the minerals in it are what's left behind when it dries.

Below you'll find how hard the water really is (by the city's own numbers), how to clear the buildup room by room without damaging anything, and a short routine to keep it off.

## How Hard Is Salt Lake City's Water?

Salt Lake City Public Utilities publishes the numbers. Its [2026 water quality report](https://www.slc.gov/utilities/wp-content/uploads/sites/22/2026/06/2026-04_Water-Quality-Report-2026-digital-FNL.pdf) lists the total hardness of each source that feeds the city's system:

| **Water source** | **Total hardness (ppm)** | **USGS rating** |
| Big Cottonwood treatment plant | 136 | Hard |
| Parleys treatment plant | 175 | Hard |
| City Creek treatment plant | 212 | Very hard |
| City wells and springs | 154 to 571 | Hard to very hard |
| Metropolitan Water District plants | 152 to 164 | Hard |
| Jordan Valley Water Conservancy District | 184 | Very hard |

The [U.S. Geological Survey](https://www.usgs.gov/water-science-school/science/hardness-water) rates water at 121 to 180 milligrams per liter as hard and anything above 180 as very hard, and [Penn State Extension](https://extension.psu.edu/water-softening) notes that parts per million and milligrams per liter are the same measure. So every source on the list is hard or very hard.

Penn State also says hardness below 7 grains per gallon will probably not cause major scaling and soap film. In grains per gallon, the city's three treatment plants run 8.0 to 12.4, and its wells and springs go as high as 33.4.

Your exact number depends on where your tap draws from. The city's utility serves Salt Lake City and parts of Millcreek, Holladay, Cottonwood Heights and other communities, and in summer, when mountain runoff drops, it adds well water to the mix. If another provider serves your street, check its water quality report or call and ask.

## What Hard Water Does Around the House

Hardness isn't a health concern, but [the USGS says](https://www.usgs.gov/water-science-school/science/hardness-water) hard water can cause mineral buildup in plumbing and fixtures and make soaps and detergents work less well. It's also one of the most common causes of cloudy dishes and glassware, and it's behind soap scum: soap reacts with the calcium in hard water to form it.

That's the spotty shower glass, the chalky crust around the faucet, the clogged showerhead, the ring at the toilet's waterline, and the soap scum that grows back overnight.

## What You Need

Nothing fancy: white vinegar, a spray bottle, a little dish soap, microfiber cloths, a non-scratch scrub pad, a soft old toothbrush, a zip-top bag with a rubber band, and a squeegee.

Both [Delta](https://www.deltafaucet.com/node/271) and [Moen](https://solutions.moen.com/Article_Library/Faucet_Finish_Care_and_Cleaning) list a 50/50 mix of vinegar and water for hard water spots on their faucets, so that's the base for everything below: white vinegar and water, half and half, in the spray bottle.

## Two Rules Before You Start

First, never mix vinegar and bleach, and rinse well before you switch products. [Washington State's Department of Health](https://doh.wa.gov/community-and-environment/contaminants/bleach-mixing-dangers) warns that bleach mixed with an acid gives off chlorine gas, and it lists vinegar and toilet bowl cleaners among the products that contain acids.

Second, keep vinegar off natural stone. [Daltile's stone care guide](https://www.daltile.com/how-to/how-to-care-for-and-maintain-tile/how-to-care-for-and-maintain-natural-stone) warns that even a light solution of vinegar and water will etch many natural stones, marble and limestone especially, and that etching can't be removed without refinishing the stone. On a stone shower or vanity, use a neutral cleaner made for stone instead. When in doubt, test a small hidden spot first.

## Room by Room

### Shower Glass

Spray the glass until it's wet all over, with a few drops of dish soap in the bottle if there's soap scum too. Wait 10 to 15 minutes, scrub in small circles with the non-scratch pad, rinse with warm water and squeegee dry. Heavy spots may need a second round.

If a haze is still there after two rounds, it may be etching rather than buildup. [The Glass Guru](https://www.theglassguru.com/how-to-remove-hard-water-stains-from-shower-glass/), a glass company, says the longer hard water stains sit, the more likely they are to permanently etch the glass, and that cleaning may not fully restore clarity once they have. The signs it lists include cloudiness that won't disappear and white staining that returns right after cleaning.

### Faucets and Fixtures

Faucets need a gentler touch, because the finish is what you're protecting. [Moen's care guide](https://solutions.moen.com/Article_Library/Faucet_Finish_Care_and_Cleaning) allows the 50/50 mix for water spots, on many finishes only for a limited time, followed by a plain-water rinse and a soft dry cloth. It warns against lime scale removers and green fibrous scrub pads, which can scratch, and says not following its instructions may void the warranty. Check your faucet maker's care page first.

Then hold a cloth soaked in the mix on the crusty spots for a few minutes, work around the base and handles with the toothbrush, rinse and dry. The kitchen faucet gets the same treatment.

### Showerheads and Aerators

Scale builds up inside showerheads and faucet aerators too. If one unscrews easily, soak it in a cup of the mix for 15 to 30 minutes, brush the openings with the toothbrush, rinse and reinstall. If it won't come off, fill the zip-top bag with the mix and secure it around the head with the rubber band so the nozzles sit in the liquid. Keep the soak short on specialty finishes, then brush, rinse and run the water for a minute.

### Tile and Tub

On ceramic or porcelain tile and on the tub, spray the mix, wait about 10 minutes, scrub with the non-scratch pad and rinse well. Work from the top of the wall down.

### The Toilet Ring

For a crusty ring at the waterline, turn off the supply valve behind the toilet and flush to lower the water so the ring is exposed. Spray the ring with the mix, let it sit about 30 minutes, scrub with the toilet brush, then turn the water back on and flush. If you use a store-bought toilet bowl cleaner instead, remember: some contain acid, so never follow one with bleach.

## Keep It From Coming Back

Removing buildup is the hard part. Keeping it off takes a few minutes a week:

- After every shower: squeegee the glass and walls. The [Natural Stone Institute](https://www.naturalstoneinstitute.org/consumers/care/) recommends the same habit to keep soap scum down in stone showers.
- After using a sink: blot the faucet dry. [Delta](https://www.deltafaucet.com/node/271) notes that letting water evaporate on the surface can lead to mineral buildup.
- Once a week: spray glass, faucets and tile (not stone) with the 50/50 mix, wait a few minutes, wipe, rinse and dry.
- Once a month: soak the aerators and showerhead, and check the toilet ring.
- To treat the cause: a water softener, which [Penn State Extension](https://extension.psu.edu/water-softening) describes as an ion exchange unit that reduces the calcium and magnesium in your water. A plumber can test your water and size one.

## If You'd Rather Hand It Off

Hard water never takes a week off. If you'd rather not spend Saturdays scrubbing, that's what we're here for. I'm Chika, and I run Crisp Home Co., a new cleaning company here in Salt Lake.

Every new home starts with a [deep clean](/deep-cleaning), and every visit follows the same written checklist, the Crisp Standard, which covers the shower, tub and tile, the glass doors and the fixtures. Prices are flat and set by home size, for homes up to 4,500 square feet: $220 to $480 for the first clean, then $160 to $320 every two weeks or $145 to $290 weekly. Up to 3 bathrooms are included, and each extra one is $20 per visit. If anything is missed, we come back within 48 hours to re-clean it, and if it's still not right, that clean is free.

One honest note: if your glass is already etched, cleaning may not fully undo it, ours included.

When you're ready, you can [see your exact price online](/book) before you commit to anything. No call, no walkthrough.
    `,
  },
  {
    slug:        'how-to-find-a-house-cleaner-salt-lake-city',
    title:       'How to Find a House Cleaner in Salt Lake City',
    seoTitle:    'How to Find a House Cleaner in Salt Lake City (2026 Guide)',
    description: 'Everything you need to know about finding a reliable, vetted house cleaner in Salt Lake City — what to look for, what to avoid, and how to book.',
    category:    'Guides',
    readTime:    5,
    publishedAt: '2026-05-01',
    content: `
## The Short Answer

The best way to find a house cleaner in Salt Lake City is to look for a service that offers flat-rate pricing, background-checked cleaners, and transparent booking — no callbacks, no custom quotes.

That's exactly what [Crisp Home Co.](/book) offers.

## Why Finding a Good Cleaner Is Harder Than It Looks

Most people search "house cleaning Salt Lake City," get a list of names, and start calling. Then come the callbacks. The in-home estimates. The vague pricing. The "it depends on how dirty it is."

It doesn't have to be that way.

## What to Look For

### 1. Transparent, Flat-Rate Pricing
Avoid any service that won't give you a price upfront. Hourly billing creates uncertainty — you never know what you'll pay until it's done. A flat-rate service gives you the exact number before you commit.

### 2. Background-Checked Cleaners
Anyone entering your home should be vetted. Ask whether cleaners are background-checked and insured. If a company can't answer that question clearly, move on.

### 3. Online Booking
A professional service shouldn't require you to play phone tag. If you can't book online in under 5 minutes, that's a signal of how they'll treat you as a customer.

### 4. Reviews From Local Customers
Look for Google reviews specifically from Salt Lake City homeowners — not national platforms with reviews from across the country.

### 5. Clear Cancellation Policy
Life happens. Make sure the service has a straightforward cancellation policy before you book.

## Red Flags to Avoid

- **No online pricing** — if they won't show you the price, they're going to upsell you
- **Cash only** — a professional business accepts cards
- **No insurance** — if something breaks, you're on your own
- **Pushy upsells** — one flat price should include everything standard

## Salt Lake City-Specific Considerations

SLC homes vary a lot — from compact Sugar House bungalows to large Federal Heights properties. Make sure your cleaner has experience with your home type and size. A service that covers the whole valley is better than one that only serves a specific ZIP code.

For a deeper checklist, see [what to look for in a house cleaning service](/blog/what-to-look-for-in-a-house-cleaning-service).

## The Easiest Option

[Crisp Home Co.](/book) was built specifically for Salt Lake City homeowners. You get your exact price instantly, book in under 2 minutes, and come home to a crisp house. No callbacks, no surprises.

[**Book your first clean →**](/book)
    `,
  },
  {
    slug:        'how-much-does-house-cleaning-cost-salt-lake-city',
    title:       'How Much Does House Cleaning Cost in Salt Lake City?',
    seoTitle:    'House Cleaning Cost in Salt Lake City (2026 Pricing Guide)',
    description: 'Real pricing data for house cleaning services in Salt Lake City. What you should expect to pay, and why flat-rate beats hourly every time.',
    category:    'Pricing',
    readTime:    4,
    publishedAt: '2026-05-05',
    updatedAt:   '2026-12-22',
    content: `
## Salt Lake City Cleaning Prices at a Glance

Here's what you can expect to pay for professional home cleaning in Salt Lake City in 2026:

| Home Size | One-Time Clean | Bi-Weekly | Weekly |
|-----------|---------------|-----------|--------|
| Under 1,500 sq ft | $220 | $160 | $145 |
| 1,500–2,500 sq ft | $300 | $200 | $180 |
| 2,500–3,500 sq ft | $390 | $260 | $235 |
| 3,500–4,500 sq ft | $480 | $320 | $290 |

These are the exact prices at [Crisp Home Co.](/book) — no estimates, no surprises.

## Why Prices Vary So Much

You'll see everything from $80 to $500+ for a house clean in SLC. Here's why:

### Hourly vs. Flat-Rate
Most cleaning companies charge by the hour — anywhere from $35–$60 per cleaner, per hour. A "2-bedroom apartment" quote might mean 2 cleaners for 3 hours: $210–$360, depending on how things go.

Flat-rate pricing like Crisp Home Co. gives you one number upfront. Your home size determines the price — not how long it takes.

### First Clean vs. Recurring
Every professional service charges more for the first clean. Why? Because an initial deep clean takes longer. After that, maintenance cleans are faster and cheaper.

At Crisp Home Co., your first visit is always a deep clean at the one-time rate. Every visit after that drops to your recurring rate.

### Add-Ons
Standard pricing covers the main areas of your home. Some items cost extra:

- Inside oven: +$30
- Inside fridge: +$30
- Interior windows: +$8 per window
- Laundry wash & fold: +$25 per load
- Pets in the home: +$15
- Heavy/extra dirty: +20% of base price

## What You Get at Each Price Point

Price alone won't tell you what you're getting. At any price, ask four things: Is the price in writing before anyone comes over? Is the cleaner insured? Is there a written checklist? What happens if something is missed?

Here is how [Crisp Home Co.](/book) answers them: your exact price is online before you book, every cleaner is background-checked and insured, every visit follows the same written checklist, and if anything is missed you tell us within 48 hours and we come back. Bi-weekly visits are $160 to $320 by home size, and the first clean, always a deep clean, is $220 to $480.

## Is It Worth It?

Keeping up with a house easily takes 6+ hours a month. A bi-weekly clean at $160–$200 a visit for most homes gives those hours back every month. For the full breakdown, see [whether a cleaning service is worth it](/blog/is-a-cleaning-service-worth-it).

[**See your exact price →**](/book)
    `,
  },
  {
    slug:        'move-out-cleaning-salt-lake-city',
    title:       'Move-Out Cleaning in Salt Lake City: What You Need to Know',
    seoTitle:    'Move-Out Cleaning Salt Lake City: What It Covers and Costs (2026)',
    description: 'Moving out of a Salt Lake City home or apartment? What a move-out clean covers, what your landlord will check, and what it costs.',
    category:    'Guides',
    readTime:    4,
    publishedAt: '2026-05-10',
    content: `
## Before the Walkthrough

Your landlord will open the oven and the fridge, look at the shower glass and check the floors. Your lease spells out how clean the place needs to be, so read its move-out clause first, then clean to it or hand it off.

A professional move-out clean is the simplest way to get there.

## What a Move-Out Clean Includes

A Crisp move-out clean is a full deep clean: the standard checklist plus the details regular visits skip.

**Kitchen**
- Counters and backsplash degreased, sink scrubbed, faucet polished
- Stovetop and range hood cleaned
- Inside of the oven and fridge, free on your first Crisp clean
- Outside of the dishwasher and microwave wiped, inside of the microwave cleaned
- Cabinet fronts wiped (inside cabinets aren't included, so wipe them out as you empty them)

**Bathrooms**
- Toilet cleaned and disinfected, base included
- Shower, tub and tile scrubbed, built-up grime removed
- Glass, mirrors, sink and fixtures polished

**Throughout the Home**
- Baseboards wiped by hand, door frames and window sills detailed
- Vents, blinds and ceiling fans dusted
- Light switches and door handles wiped
- Floors vacuumed and mopped

## How Much Does Move-Out Cleaning Cost in SLC?

At Crisp Home Co., a move-out clean is priced the same as our one-time deep clean rate:

- Under 1,500 sq ft: **$220**
- 1,500–2,500 sq ft: **$300**
- 2,500–3,500 sq ft: **$390**
- 3,500–4,500 sq ft: **$480**

That includes the inside of the oven and fridge on your first Crisp clean, and a photo of every room by email when it's done.

## When to Book

Book your move-out clean for the day **after** you've moved all your furniture out. An empty home is faster to clean, and your cleaner can access every corner without furniture in the way.

Online booking covers any day from tomorrow to eight days out. For a date further ahead, call or text (385) 237-5485.

## Salt Lake City Neighborhoods We Serve

We clean move-outs across the entire SLC valley — from [Sugar House](/sugar-house) and [The Avenues](/the-avenues) to Millcreek, Holladay, and beyond.

See what's included and the full price list on our [move-out cleaning](/move-out-cleaning) page, or if you're on the other side of the move, our [move-in cleaning](/move-in-cleaning) page.

[**Book your move-out clean →**](/book)
    `,
  },
  {
    slug:        'deep-cleaning-vs-regular-cleaning',
    title:       'Deep Cleaning vs. Regular Cleaning: What\'s the Difference?',
    seoTitle:    'Deep Cleaning vs Regular Cleaning: What\'s the Difference? | SLC',
    description: 'Not sure whether you need a deep clean or a regular clean? Here\'s exactly what each one covers and how to decide which is right for your Salt Lake City home.',
    category:    'Guides',
    readTime:    4,
    publishedAt: '2026-05-15',
    content: `
## The Simple Difference

**Regular cleaning** maintains a clean home. **Deep cleaning** restores a home that needs extra attention.

Think of it like this: a regular haircut keeps your hair looking good. A deep clean is what you do after letting it go for three months.

## What a Regular Clean Covers

A standard recurring clean — done weekly or bi-weekly — focuses on keeping your home consistently clean:

- Vacuuming and mopping all floors
- Dusting surfaces, shelves, and furniture
- Cleaning bathrooms (toilets, sinks, showers, mirrors)
- Wiping down kitchen counters and stovetop
- Emptying trash cans

This takes 2–4 hours depending on home size, and keeps things from building up.

## What a Deep Clean Covers

A deep clean goes further — it addresses the buildup that regular cleaning skips:

- Baseboards wiped by hand, door frames and window sills detailed
- Vents, blinds and ceiling fans dusted
- Behind and under reachable furniture
- Built-up grime in the kitchen and bathrooms removed
- At Crisp, the inside of the oven and fridge, free on your first clean

Inside cabinets and closets aren't part of a Crisp deep clean.

## When Do You Need a Deep Clean?

- **Moving in or out** — always do a deep clean
- **First professional clean** — every new client starts with a deep clean
- **After a renovation** — construction dust gets everywhere
- **Seasonal reset** — once or twice a year
- **Home hasn't been professionally cleaned in 3+ months**

## The Crisp Home Co. Approach

Every new client gets a deep clean on their first visit, regardless of plan. This is our baseline — we don't do a half-job on the first visit and a better job on the second.

After the first deep clean, recurring clients switch to the maintenance rate (weekly or bi-weekly), which is significantly lower because your home stays clean between visits.

| Plan | First Visit | Recurring Visits |
|------|-------------|-----------------|
| Weekly (under 1,500 sq ft) | $220 | $145/week |
| Bi-weekly (under 1,500 sq ft) | $220 | $160/2 weeks |

See the full deep clean checklist on our [deep cleaning](/deep-cleaning) page.

[**Book your first deep clean →**](/book)
    `,
  },
  {
    slug:        'airbnb-cleaning-service-salt-lake-city',
    title:       'Airbnb Cleaning Service in Salt Lake City',
    seoTitle:    'Airbnb Cleaning Service Salt Lake City | Crisp Home Co.',
    description: 'Airbnb turnover cleaning in Salt Lake City: what a turnover should cover, flat prices per turnover by home size, and how to book around your guest calendar.',
    category:    'Services',
    readTime:    3,
    publishedAt: '2026-05-25',
    updatedAt:   '2026-12-22',
    content: `
## Between One Guest and the Next

Your guests notice the hair in the shower, the ring in the toilet and the smudge on the mirror, and they mention it in the review. A full turnover clean between every stay is the simplest protection your listing has.

## What Airbnb Turnover Cleaning Includes

A proper turnover clean is a full reset — treating the space as if it hasn't been touched:

**All rooms**
- Floors vacuumed and mopped
- Surfaces dusted top to bottom, light switches and door handles wiped
- Mirrors and glass tables cleaned
- Trash emptied and liners replaced

**Kitchen**
- Counters, backsplash and stovetop degreased
- Sink scrubbed and faucet polished
- Outside of the fridge, oven, dishwasher and microwave wiped, inside of the microwave cleaned
- Inside of the oven and fridge free on your first clean

**Bathrooms**
- Toilets cleaned and disinfected, base included
- Shower, tub and tile scrubbed, glass streak-free
- Towels folded or hung
- Supplies set out from what you leave on site

**Bedrooms**
- Beds made with the linens you leave out
- Surfaces dusted, floors vacuumed or mopped

## Pricing for Short-Term Rentals in SLC

Airbnb turnover cleans are priced at our one-time rate — because each turnover is a full clean, not a maintenance visit:

- Under 1,500 sq ft: **$220**
- 1,500–2,500 sq ft: **$300**
- 2,500–3,500 sq ft: **$390**
- 3,500–4,500 sq ft: **$480**

## What You Get With Crisp Home Co.

- **A flat price per turnover**, set by home size before you book
- **Any day from tomorrow to eight days out**, in a 2-hour arrival window that starts after checkout
- **The same written checklist** every turnover
- **A photo of every room** by email when the clean is done

## Popular SLC Airbnb Neighborhoods We Serve

[Sugar House](/sugar-house), [The Avenues](/the-avenues), Capitol Hill, Liberty Wells, and throughout the Salt Lake Valley.

More on how turnovers work on our [Airbnb cleaning](/airbnb-cleaning) page.

[**Book your next turnover clean →**](/book)
    `,
  },
  {
    slug:        'sugar-house-home-cleaning-guide',
    title:       'The Sugar House Homeowner\'s Guide to a Clean Home',
    seoTitle:    'Sugar House Home Cleaning Guide | Crisp Home Co. Salt Lake City',
    description: 'A complete guide to keeping your Sugar House home clean year-round — from seasonal deep cleans to the right recurring schedule for SLC\'s climate.',
    category:    'Neighborhoods',
    readTime:    4,
    publishedAt: '2026-06-05',
    content: `
## Keeping a Sugar House Home Clean

Sugar House is one of Salt Lake City's most beloved neighborhoods — a mix of craftsman bungalows, modern condos, and everything in between. Whether you're in a 1920s home on Elm Avenue or a new build near the park, keeping it clean in Salt Lake City's climate takes the right approach.

## The SLC Climate Challenge

Salt Lake City's four seasons create unique cleaning challenges:

**Winter (Nov–Mar):** Tracking in road salt and sand is the biggest issue. Door mats and more frequent floor cleaning are a must.

**Spring (Apr–May):** Cottonwood fluff and pollen find their way into everything. Filters, vents, and window sills need extra attention.

**Summer (Jun–Sep):** Dust from open windows and smoke from the occasional wildfire season. More frequent surface cleaning.

**Fall (Oct–Nov):** Leaves and outdoor debris. Garage and entryway need attention.

## Sugar House Home Types and Cleaning Needs

**Craftsman Bungalows (Under 1,500 sq ft)**
The older the home, the more attention detail work needs — original trim, hardwood floors, and vintage tile all require gentle, correct cleaning methods. Our bi-weekly plan starts at **$160/visit**.

**Mid-Size Family Homes (1,500–2,500 sq ft)**
The most common Sugar House home size. Bi-weekly cleaning keeps ahead of a family's natural entropy. Starts at **$200/visit**.

**Modern Condos and Townhomes**
Often easier to maintain due to less square footage and newer finishes. Monthly or bi-weekly depending on lifestyle. Starts at **$160/visit**.

## Your Sugar House Cleaning Schedule

| Season | Recommended Focus |
|--------|------------------|
| Spring | Deep clean after winter, windows, vents |
| Summer | Regular maintenance, entryways |
| Fall | Pre-winter deep clean, garage |
| Winter | More frequent floor cleaning, entryways |

## Ready to Come Home to Crisp?

Every first clean includes the inside of your oven and fridge, free. See prices and booking for [house cleaning in Sugar House](/sugar-house).

[**Book your Sugar House clean →**](/book)
    `,
  },
  {
    slug:        'what-to-look-for-in-a-house-cleaning-service',
    title:       'What to Look for in a House Cleaning Service',
    seoTitle:    'What to Look for in a House Cleaning Service | SLC Guide 2026',
    description: 'Not all cleaning services are equal. Here are the 7 things that separate a great house cleaning service from a frustrating one.',
    category:    'Guides',
    readTime:    4,
    publishedAt: '2026-06-08',
    updatedAt:   '2026-12-22',
    content: `
## 7 Things That Separate Great Cleaners from Average Ones

Shopping for a house cleaning service in Salt Lake City? Here's your checklist.

### 1. Upfront, Flat-Rate Pricing
A common frustration with cleaning services is unexpected costs. A great service tells you the exact price before you commit — no "it depends," no in-home estimates, no hourly billing that spirals past budget.

[Crisp Home Co.](/book) shows you your price instantly based on home size. Takes 30 seconds.

### 2. Background-Checked, Insured Cleaners
Every cleaner who enters your home should be background-checked and fully insured. This protects you if something goes wrong — a breakage, an injury, anything. Ask directly and expect a clear answer.

### 3. Consistent Assigned Cleaners
The best services try to send the same cleaner each time. Your cleaner learns your home, your preferences, and your standards. Inconsistency in staff is one of the biggest complaints about large franchise services.

### 4. Transparent Cancellation Policy
Life happens. Can you reschedule without a penalty? What's the notice period? A service that makes cancellation difficult is one that doesn't trust its own product.

### 5. Real Local Reviews
National platforms aggregate reviews from everywhere. Look specifically for Google reviews from Salt Lake City homeowners. Ask the service to show you reviews from your neighborhood.

### 6. Clear Communication
Does someone answer when you contact them? Do they confirm your appointment? Do they follow up afterward? The communication style before you book tells you everything about how they'll treat you as a customer.

### 7. A Satisfaction Guarantee
A confident cleaning service stands behind its work. If something isn't right, they fix it — simple as that.

## How Crisp Home Co. Stacks Up

| What to Look For | Crisp Home Co. |
|-----------------|---------------|
| Flat-rate pricing | ✓ Instant online |
| Background-checked | ✓ All cleaners |
| Insurance | ✓ Fully covered |
| Online booking | ✓ Under 2 minutes |
| Satisfaction guarantee | ✓ Always |

[**Book your first clean →**](/book)
    `,
  },
  {
    slug:        'spring-cleaning-salt-lake-city',
    title:       'Spring Cleaning in Salt Lake City: The Complete Guide',
    seoTitle:    'Spring Cleaning Salt Lake City 2026 | Crisp Home Co.',
    description: 'Spring cleaning in Salt Lake City means dealing with winter salt, cottonwood, and post-season deep clean needs. Here\'s your complete SLC spring cleaning guide.',
    category:    'Seasonal',
    readTime:    4,
    publishedAt: '2026-03-01',
    updatedAt:   '2026-12-22',
    content: `
## Why Spring Cleaning Hits Different in SLC

Salt Lake City winters are real. Road salt, inversions, closed-up homes, and heavy use of heating systems all leave their mark. When spring finally arrives, your home has accumulated months of winter buildup — and the cottonwood is about to make it worse.

A proper spring clean in SLC isn't just about dusting. It's a reset.

## The SLC Spring Cleaning Checklist

### Phase 1: Winter Residue
- **Entryways and floors** — salt and sand from winter boots has scratched and dulled your floors. A thorough mop with the right solution is essential.
- **Heating vents and filters** — your HVAC has been running all winter, circulating dust and allergens.
- **Window sills** — condensation from cold windows creates grime buildup over winter.

### Phase 2: The Deep Reset
- **Inside the oven** — winter is baking season. Your oven needs it.
- **Inside the fridge** — purge and clean before farmers markets return and you start stocking up.
- **Baseboards and trim** — dust accumulates here all winter while windows are shut.
- **Ceiling fans** — reversed direction all winter, now covered in dust.

### Phase 3: Pre-Cottonwood Prep
Cottonwood poplar fluff arrives in Salt Lake City every May. It covers everything — screens, entryways, and surfaces. Clean and close up vulnerable areas before it hits.

## When to Schedule Your Spring Clean

**March–April:** Ideal. Before cottonwood season. Book early — spring is our busiest time.

**May:** Getting late, but still worth it. Book for after a good wind storm clears the initial cottonwood wave.

## What It Costs

A spring deep clean is priced at our one-time rate:
- Under 1,500 sq ft: **$220**
- 1,500–2,500 sq ft: **$300**
- 2,500–3,500 sq ft: **$390**
- 3,500–4,500 sq ft: **$480**

If it's your first clean with us, the inside of the oven and fridge is included free (on later visits each is +$30).

## Book Ahead

If you want a specific date, book a week or two ahead. Here's everything a [deep clean](/deep-cleaning) covers.

[**Book your spring clean →**](/book)
    `,
  },
  {
    slug:        'avenues-slc-home-cleaning',
    title:       'Home Cleaning in The Avenues, Salt Lake City',
    seoTitle:    'Home Cleaning in The Avenues SLC | Crisp Home Co.',
    description: 'Home cleaning in The Avenues, Salt Lake City: flat prices by home size, a first deep clean that wipes the trim by hand, and the oven and fridge insides free on your first clean.',
    category:    'Neighborhoods',
    readTime:    3,
    publishedAt: '2026-06-10',
    updatedAt:   '2026-12-22',
    content: `
## What Avenues Homes Need

The Avenues is one of Salt Lake City's most architecturally rich neighborhoods — historic Victorian and craftsman homes, original hardwood floors, ornate trim, and vintage tile. Cleaning these homes requires a different level of care than a cookie-cutter suburban house.

Here's what that means when you clean one.

## Cleaning Historic Avenues Homes

### Hardwood Floors
Original hardwood floors in Avenues homes are often 80–100 years old. They need cleaning products that don't strip finish or leave residue. We use hardwood-safe solutions on every visit.

### Vintage Tile and Grout
The bathrooms in older Avenues homes are a feature — not a flaw. Hexagonal tile floors, clawfoot tub surrounds, and original subway tile need gentle scrubbing, not abrasive chemicals.

### Original Trim and Millwork
The ornate baseboards, window casings, and built-ins that make Avenues homes special also collect dust in every groove. We take our time on trim work.

## Avenues Cleaning Rates

| Home Size | One-Time | Bi-Weekly | Weekly |
|-----------|----------|-----------|--------|
| Under 1,500 sq ft | $220 | $160 | $145 |
| 1,500–2,500 sq ft | $300 | $200 | $180 |
| 2,500–3,500 sq ft | $390 | $260 | $235 |
| 3,500–4,500 sq ft | $480 | $320 | $290 |

Every rate includes up to 3 full bathrooms. Homes over 4,500 sq ft get a custom quote.

## What Comes With Your First Avenues Clean

Your first visit is a full deep clean, and it includes the inside of your oven and fridge at no charge. After every clean you get a photo report of each room, and if anything is missed, tell us within 48 hours and we re-clean it free. Still not right? That clean is free.

See prices and booking for [house cleaning in The Avenues](/the-avenues).

[**Book your Avenues clean →**](/book)

---

Also serving nearby neighborhoods: [Sugar House](/sugar-house), [Federal Heights](/federal-heights), [Capitol Hill](/capitol-hill), and [East Bench](/east-bench).
    `,
  },
  {
    slug:        'recurring-cleaning-service-salt-lake-city',
    title:       'Why a Recurring Cleaning Service Is Worth It in Salt Lake City',
    seoTitle:    'Recurring Home Cleaning Service Salt Lake City | Crisp Home Co.',
    description: 'One-time cleans feel good. Recurring cleans change your life. Here\'s why a weekly or bi-weekly cleaning plan is the right move for most SLC homeowners.',
    category:    'Services',
    readTime:    4,
    publishedAt: '2026-06-12',
    content: `
## The Difference Between Clean and Consistently Clean

There's a version of clean that lasts a weekend. Then there's a version where your home is always guest-ready, always feels like a retreat, always crisp.

One-time cleans are great. But recurring cleans are life-changing.

## What Changes With a Recurring Plan

### Your Home Never Gets Bad
The biggest difference is that you never reach the "oh no" moment — the one where you realize you've let things go for too long and now a clean feels like a project. Recurring visits keep that from happening.

### Each Visit Is Faster (and Cheaper)
A home that was professionally cleaned two weeks ago doesn't need a deep scrub. Maintenance cleans are faster, and we pass those savings on: recurring rates are significantly lower than one-time rates.

| Home Size | One-Time | Bi-Weekly | Savings |
|-----------|----------|-----------|---------|
| Under 1,500 sq ft | $220 | $160 | $60/visit |
| 1,500–2,500 sq ft | $300 | $200 | $100/visit |
| 2,500–3,500 sq ft | $390 | $260 | $130/visit |

### You Get Your Time Back
The average Salt Lake City household spends 6+ hours cleaning per month. That's 72+ hours per year. A recurring plan gives that back to you — every month, indefinitely.

### Your Card Is Charged After Each Visit
At Crisp Home Co., recurring clients have their card charged after each completed visit — not in advance. Your card is securely saved after your first booking and charged automatically each time. No invoices, no chasing payments.

## How the First Visit Works

Every new recurring client starts with a deep clean at the one-time rate. This is our baseline — we make sure your home is truly clean before shifting into maintenance mode.

After that, your recurring rate kicks in.

## Which Frequency Is Right for You?

- **Weekly** — families with kids and pets, high-traffic homes
- **Bi-weekly** — most households, most lifestyles (what we recommend for most homes)
- **Monthly** — smaller households, low traffic, low pet count

Not sure which? Read [how often you should get your house cleaned](/blog/how-often-should-i-get-my-house-cleaned), or compare plans on our [recurring cleaning](/recurring-cleaning) page.

[**Start your recurring plan →**](/book)
    `,
  },
  {
    slug:        'how-often-should-i-get-my-house-cleaned',
    title:       'How Often Should You Get Your House Cleaned?',
    seoTitle:    'How Often Should You Get Your House Cleaned? | Salt Lake City Guide',
    description: 'Weekly, bi-weekly, or monthly? How to pick the right house cleaning schedule for your Salt Lake City home, with flat prices for each.',
    category:    'Guides',
    readTime:    5,
    publishedAt: '2026-06-01',
    updatedAt:   '2026-12-22',
    content: `
## The honest answer: it depends on your household

There's no universal right answer, but there is a right answer for your home. The two factors that matter most are **how many people live there** and **how quickly your home gets dirty**.

Here's a framework that works for most Salt Lake City households.

## Weekly cleaning: when it makes sense

Weekly cleaning is the right choice when:

- You have kids under 10 in the home
- You have multiple pets (especially dogs)
- You host guests frequently
- You have allergies or respiratory sensitivities
- Your home gets genuinely messy within a week

For households that check two or more of these boxes, weekly cleaning isn't a luxury. Dust, pet hair and kitchen grime build up fast, and a week is about the longest a high-traffic home can go between cleans.

**SLC-specific note:** Salt Lake City's winter inversions trap fine dust and particulates. If anyone in your home has asthma or allergies, weekly cleaning with HEPA vacuuming makes a real difference.

**At Crisp Home Co.:** weekly visits run $145 to $290, depending on home size.

## Bi-weekly cleaning: the sweet spot for most homes

Bi-weekly (every two weeks) is what we recommend for most households. It works well for:

- 1–2 person households
- Homes with one pet
- People who keep things reasonably tidy between cleans
- Households where the kitchen and bathrooms get moderate use

Two weeks is about as long as a bathroom can go before buildup becomes noticeable. Bi-weekly catches it right at that point, so the home stays consistently clean without paying for more visits than you need.

**At Crisp Home Co.:** bi-weekly visits run $160 to $320, depending on home size.

## Monthly cleaning: when it's enough

Monthly cleaning works if:

- You live alone or with one other adult
- You actively clean between professional visits
- You don't have pets
- Your home is on the smaller side

The honest caveat: monthly cleans take longer because more has built up since the last visit. That's why we price monthly visits at the one-time rate ($220 to $480): each one is effectively a deep clean.

## The "first clean is always a deep clean" rule

Whatever frequency you choose, every new home starts with a deep clean at the one-time rate. Before a home can be maintained, it needs a clean baseline: baseboards, door frames, vents and built-up grime. With us, that first clean also includes the inside of your oven and fridge, free.

After that, recurring visits maintain the standard instead of starting from scratch each time.

## The cost of waiting

The longer the gap between professional cleans, the longer each clean takes. A home cleaned every week or two stays in a state where each visit is efficient. That's why recurring visits cost less per visit than one-time cleans: we're maintaining a clean home, not rescuing one.

## Quick guide by household type

| Household | Recommended frequency |
|---|---|
| Single adult, small home | Monthly or bi-weekly |
| Couple, no pets | Bi-weekly |
| Family with kids | Bi-weekly or weekly |
| Family with kids + pets | Weekly |
| Multiple pets | Weekly |
| Short-term rental / Airbnb | Every turnover |

## Still not sure?

Start bi-weekly. It's the right call for most households, and you can move to weekly or scale back to monthly at any time. Compare plans on our [recurring cleaning](/recurring-cleaning) page or see [weekly](/weekly-cleaning) and [bi-weekly](/biweekly-cleaning) pricing.

[**See your exact price and book →**](/book)
    `,
  },
  {
    slug:        'is-a-cleaning-service-worth-it',
    title:       'Is Hiring a Cleaning Service Actually Worth It?',
    seoTitle:    'Is Hiring a Cleaning Service Worth It? | Crisp Home Co.',
    description: 'The honest breakdown of whether a professional cleaning service is worth the cost — time, money, and mental load considered.',
    category:    'Guides',
    readTime:    6,
    publishedAt: '2026-06-03',
    updatedAt:   '2026-12-22',
    content: `
## The real question isn't "can I afford it" — it's "what is my time worth"

Most people who are on the fence about hiring a cleaning service are thinking about it the wrong way. They compare the cost of the service to zero, as if cleaning their own home costs nothing.

It doesn't. It costs time.

## The time math

A thorough clean of a 1,500–2,000 sq ft home takes most people 3–4 hours. Do that bi-weekly and you're spending 6–8 hours a month cleaning.

At $25/hour of personal time (a conservative estimate), that's $150–200 a month of your time. A bi-weekly plan for a home that size is $200 per visit, about $430 a month, so you're paying for 6–8 hours back every month and a more thorough clean than most people manage on a weekend.

Except the professional does it better, faster, and you get that time back entirely.

## What you actually get when you hire a cleaner

**Consistency.** Your home gets cleaned the same way, to the same standard, every time. There's no "I'll just do the bathroom this week and skip the floors" because you're tired.

**Expertise.** Professional cleaners know which products work on which surfaces, how to clean grout properly, and how to get a house truly clean rather than surface-clean.

**Mental load removed.** For many people, this is the biggest benefit. The ongoing awareness that you need to clean — the mental drain of a task permanently on your to-do list — disappears.

**A genuinely clean home.** Most people don't realize how differently a professionally cleaned home looks and feels until they experience it.

## When a cleaning service is clearly worth it

- You work full-time and value your weekend time
- You have kids or pets and cleaning feels like a treadmill
- You're hosting guests and need reliable results
- You're moving in or out of a home
- You're renting on Airbnb and need consistent turnovers
- You have allergies and need thorough HEPA vacuuming

## When it might not be the right fit

- Your home is very small (under 600 sq ft) and you genuinely don't mind cleaning it
- You're currently in a tight financial situation
- You actively enjoy cleaning as a habit

For most working adults in Salt Lake City, a bi-weekly or monthly professional clean is worth it. The question is usually just about timing.

## The cost in Salt Lake City

At Crisp Home Co., a bi-weekly clean for a home under 1,500 sq ft costs $160/visit. That's $320/month to have a professionally cleaned home, every two weeks, without lifting a finger.

Compare that to 6–8 hours of your own time every month. For most people, the math is clear.

[**See your exact price in 30 seconds →**](/book)
    `,
  },
  {
    slug:        'what-to-do-before-cleaners-come',
    title:       'What to Do Before the Cleaners Come',
    seoTitle:    'What to Do Before Your Cleaning Service Arrives | Crisp Home Co.',
    description: 'How to prepare your home for a professional cleaner: a 15-minute pre-clean checklist, what you can skip, and how to handle access, pets and parking.',
    category:    'Guides',
    readTime:    4,
    publishedAt: '2026-06-05',
    updatedAt:   '2026-12-22',
    content: `
## You don't need to clean before the cleaners come. But a few things help.

"Should I tidy up before you arrive?" is one of the most common questions people have before a first clean. The short answer: a little, but not much. Fifteen minutes of prep means your cleaner spends the visit cleaning instead of working around clutter.

## Things that actually help

**Clear flat surfaces of personal items.** Cleaners clean surfaces: countertops, tables, desks. If they're covered in mail and personal items, they can't be wiped down. You don't need to organize anything, just move the clutter off.

**Pick clothes and items up off the floor.** Floors get vacuumed and mopped. Shoes, clothes and toys on the floor keep a cleaner from reaching it.

**Deal with the dishes.** If you want the kitchen counters done, dishes need to be in the dishwasher or stacked to one side. If you'd like dishes done, add it to your booking notes.

**Secure your pets.** Mention pets when you book. On cleaning day, a dog in a separate room or crate makes the visit faster and calmer for everyone, including the dog.

**Save a parking spot.** In neighborhoods like [The Avenues](/the-avenues) and [Sugar House](/sugar-house), street parking can be tight. If you have a driveway spot free, leaving it open saves your cleaner time.

**Point out priorities.** Just moved in? Hosting this weekend? A room you want skipped? Put it in your booking notes so the visit goes where it matters most.

## Things you don't need to do

- **Pre-clean anything.** That's the job.
- **Buy supplies.** Your cleaner brings everything.
- **Worry about closets.** Insides of closets aren't part of a standard clean unless you ask.
- **Be home.** Plenty of people aren't. A lockbox, a smart-lock code or a key left with a neighbor works.

## Access instructions

The most helpful thing you can do before your first clean is make sure your cleaner can get in:

- Use a lockbox or leave a key with a trusted neighbor (not under the mat)
- Share a door code if you have a smart lock
- Note any alarm codes in your booking

With Crisp, you pick a 2-hour arrival window when you book, and you get a photo report of each room when the clean is done.

## After the clean

Take a quick walk-through when you get home. If anything was missed, tell us within 48 hours and we'll come back and re-clean it free. If it's still not right, that clean is free. Here's [what a standard clean includes](/blog/what-does-house-cleaning-include), so you know what to expect.

[**Book your next clean →**](/book)
    `,
  },
  {
    slug:        'how-long-does-a-house-cleaning-take',
    title:       'How Long Does a Professional House Cleaning Take?',
    seoTitle:    'How Long Does a House Cleaning Take? | Crisp Home Co. Salt Lake City',
    description: 'Estimated cleaning times by home size, plus what affects how long your clean will take.',
    category:    'Guides',
    readTime:    4,
    publishedAt: '2026-06-07',
    content: `
## Time estimates by home size

The biggest factor is square footage. Here are realistic ranges for a professional clean:

| Home size | Standard clean | Deep / first clean |
|---|---|---|
| Under 1,000 sq ft (studio/1-bed) | 1.5–2 hrs | 2.5–3.5 hrs |
| 1,000–1,500 sq ft (2-bed) | 2–3 hrs | 3–4.5 hrs |
| 1,500–2,500 sq ft (3-bed) | 3–4 hrs | 4–6 hrs |
| 2,500–3,500 sq ft (4-bed) | 4–5 hrs | 5–7 hrs |
| 3,500–4,500 sq ft (5+ bed) | 5–6 hrs | 6–8+ hrs |

These are estimates for a single cleaner. If we send a team of two, times roughly halve.

## What makes a clean take longer

**It's a first clean (deep clean).** Every new client starts with a deep clean, which covers what maintenance cleans skip: baseboards by hand, door frames, window sills, vents, blinds and fans, and built-up grime in the kitchen and baths, plus the inside of the oven and fridge. Plan for the longer end of the range.

**The home hasn't been professionally cleaned in a while.** If it's been 3+ months since the last professional clean, buildup in bathrooms and kitchens adds time. This is what our "heavy/extra dirty" add-on covers.

**Add-ons selected.** Inside oven, inside fridge, interior windows, and laundry each add time. Factor in 30–45 minutes per add-on.

**Layout complexity.** Homes with lots of stairs, tight spaces, or complex layouts take longer than open-floor-plan homes of the same square footage.

## You don't need to be home

Leave access instructions in your booking notes and the clean happens while you're at work, running errands, or doing whatever you'd rather be doing.

When it's done, you get a photo of every room by email.

## How we price time

We don't charge by the hour — we charge a flat rate by home size. So a clean that takes 3 hours costs the same as one that takes 4 hours. You're not penalized if your home takes longer than expected.

[**See flat-rate pricing for your home size →**](/book)
    `,
  },
  {
    slug:        'should-you-tip-your-house-cleaner',
    title:       'Should You Tip Your House Cleaner?',
    seoTitle:    'Should You Tip Your House Cleaner? | Crisp Home Co.',
    description: 'Tipping etiquette for cleaning services — what\'s standard, what\'s expected, and what actually makes a difference.',
    category:    'Guides',
    readTime:    4,
    publishedAt: '2026-06-09',
    content: `
## The short answer: tips are appreciated but never expected

Unlike restaurants, tipping in the home cleaning industry is not an assumed part of the payment structure. Your cleaner is paid for their work. A tip is a genuine gesture of appreciation — not an obligation.

That said, tips do mean a lot to the people who clean homes for a living. Here's how to think about it.

## When to tip

**After a particularly great clean.** If you came home to a result that exceeded your expectations, a tip is a natural way to say so.

**After a first clean or deep clean.** First cleans are significantly more work than recurring maintenance visits. Many clients tip after the initial deep clean as a thank-you for the extra effort.

**During the holidays.** A holiday tip (often equivalent to one visit's cost) is a thoughtful way to recognize someone who takes care of your home all year.

**When the cleaner handled something difficult.** A particularly messy space, a move-out clean after years in a home, a post-construction clean — extra effort deserves recognition.

## When you don't need to tip

- If it was a standard recurring visit that met (but didn't exceed) expectations, no tip is expected
- If you're on a budget, your cleaner understands — the tip culture in cleaning is genuinely optional

## How much to tip

| Situation | Typical tip |
|---|---|
| Standard recurring visit | $10–$20 |
| First clean / deep clean | $20–$40 |
| Move-out or difficult clean | $25–$50 |
| Holiday tip | Cost of one visit |

These are guidelines, not rules. Tip what feels right for the work done.

## How to tip

**Cash is cleanest** — leave it on the counter with a note so it's clear it's a tip. If you pay by card online, you can also add a tip note in your next booking and we'll make sure it gets to your cleaner.

## The bigger picture

Regular cleaners who feel appreciated tend to do better work, remember your preferences, and stay consistent. A small tip here and there builds a relationship that benefits you over time. It's not about obligation — it's about treating the person who takes care of your home well.

[**Book your next clean →**](/book)
    `,
  },
  {
    slug:        'how-to-keep-house-clean-between-cleanings',
    title:       'How to Keep Your House Clean Between Professional Cleanings',
    seoTitle:    'How to Keep Your House Clean Between Cleanings | Crisp Home Co.',
    description: 'Simple daily habits that keep your home looking great between professional cleaning visits.',
    category:    'Guides',
    readTime:    5,
    publishedAt: '2026-06-11',
    content: `
## The goal isn't perfection — it's preventing the big resets

When you have a recurring cleaning service, the goal between visits isn't to deep clean your home yourself. It's to slow down the accumulation enough that your professional clean stays effective.

Here are the habits that actually make a difference.

## Daily: 10 minutes or less

**Wipe the kitchen counters after cooking.** Grease and food residue hardens overnight and becomes much harder to clean. A 30-second wipe after cooking saves 5 minutes of scrubbing later.

**Do dishes the same day.** Dishes left overnight attract pests and make the kitchen feel chaotic. A clean kitchen sink makes the whole space feel cleaner.

**Hang up clothes immediately.** The floor is not a wardrobe. Clothes on the floor create the visual chaos that makes a home feel dirty even when it isn't.

**Squeegee the shower after each use.** Takes 20 seconds. Prevents soap scum and mildew from building up between cleans. This one habit has the single highest return in the bathroom.

## Weekly: 20–30 minutes total

**Quick vacuum of high-traffic areas.** You don't need to vacuum every room — just the kitchen, living room, and hallways where dust and debris accumulate fastest.

**Wipe bathroom surfaces.** Sink, faucet, toilet seat. Takes 5 minutes and prevents the buildup that makes bathrooms feel gross.

**Take out trash before it overflows.** Overflowing trash is a hygiene and smell issue. Empty bins when they're ¾ full, not when they're overflowing.

## What you don't need to do between cleans

- Mop floors (your professional cleaner does this)
- Scrub the toilet bowl (your professional cleaner does this)
- Deep clean appliances (your professional cleaner does this)
- Dust blinds and ceiling fans (your professional cleaner does this)

The point of a recurring clean is that the heavy work stays off your plate. Your job is maintenance, not deep cleaning.

## The SLC dust problem

Salt Lake City generates more household dust than most cities due to the valley's geography, inversions, and proximity to the Great Salt Lake. If you're between bi-weekly cleans and notice dust accumulating quickly, a quick wipe of surfaces with a microfiber cloth takes 5 minutes and makes a visible difference.

## The 5-minute reset

Before bed, spend 5 minutes doing one lap of the main living areas: put things back where they belong, wipe one surface, toss anything in the trash. It sounds trivial but a home that gets a 5-minute reset daily stays significantly cleaner than one that doesn't.

[**Set up a recurring cleaning plan →**](/recurring-cleaning)
    `,
  },
  {
    slug:        'what-does-house-cleaning-include',
    title:       'What Does a Professional House Cleaning Actually Include?',
    seoTitle:    'What Does a Professional House Cleaning Include? | Crisp Home Co.',
    description: 'A full breakdown of what\'s included in a standard clean, a deep clean, and common add-ons — so you know exactly what you\'re paying for.',
    category:    'Guides',
    readTime:    5,
    publishedAt: '2026-06-13',
    content: `
## The problem with vague cleaning checklists

Most cleaning companies say something like "we clean bathrooms, kitchens, and floors." That tells you almost nothing. Here's exactly what Crisp Home Co. includes — room by room.

## Standard recurring clean

### Kitchen
- Countertops wiped and sanitized
- Stovetop cleaned (exterior surfaces, burner grates wiped)
- Exterior of appliances (fridge, dishwasher, microwave exterior)
- Sink scrubbed and faucet polished
- Cabinet fronts wiped
- Floors vacuumed and mopped
- Trash emptied and liner replaced

### Bathrooms
- Toilet scrubbed inside and out
- Sink and faucet scrubbed and polished
- Mirror cleaned
- Tub and shower scrubbed (surfaces and fixtures)
- Floor mopped
- Trash emptied

### Bedrooms
- Floors vacuumed (rugs and hardwood)
- Surfaces dusted (nightstands, dressers, shelves)
- Mirrors cleaned
- Bed made (linens changed if left out)

### Living areas
- Floors vacuumed and mopped
- Surfaces dusted
- Glass surfaces cleaned
- Throw pillows and blankets straightened

### Throughout
- Light switches and door handles wiped
- Baseboards dusted (light pass)
- Trash emptied in all rooms

## Deep clean / first clean (everything above, plus)

- Baseboards wiped by hand
- Window sills and door frames detailed
- Vents, blinds and ceiling fans dusted
- Built-up grime in the kitchen and bathrooms removed
- Behind and under reachable furniture
- Inside of the oven and fridge, free on your first clean

## Available add-ons

These can be added at checkout. The inside of the oven and fridge is free on your first clean, then $30 each; interior windows are $8 each and laundry is $25 a load:

| Add-on | What's covered |
|---|---|
| Inside oven | Interior racks, walls, door |
| Inside fridge | Shelves, drawers, walls, door seals |
| Interior windows | Inside-facing glass and sills |
| Laundry (per load) | Wash, dry, and fold |

## What we don't clean

- Inside cabinets and drawers
- Exterior windows
- Garage or unfinished basement
- Dishes
- Items on the floor that need to be picked up before vacuuming

## The bottom line

A standard recurring clean covers everything that needs to be done to maintain a clean home. A deep clean covers everything plus the areas that accumulate over time. Add-ons let you customize beyond that.

[**Book and see your exact price →**](/book)
    `,
  },
  {
    slug:        'cleaning-service-vs-independent-cleaner-salt-lake-city',
    title:       'Cleaning Service vs. Independent Cleaner in Salt Lake City: Which Is Better?',
    seoTitle:    'Cleaning Service vs. Independent Cleaner SLC | Crisp Home Co.',
    description: 'The honest comparison between hiring a cleaning company and hiring an independent cleaner in Salt Lake City — cost, reliability, and risk.',
    category:    'Guides',
    readTime:    6,
    publishedAt: '2026-06-15',
    updatedAt:   '2026-12-22',
    content: `
## There are two ways to hire a house cleaner

**Option 1: A cleaning company** — you book through a company that employs or contracts vetted cleaners, handles scheduling, and stands behind the work.

**Option 2: An independent cleaner** — you find and hire an individual cleaner directly, usually through a referral, Craigslist, or a platform like Care.com.

Both can work. But they have meaningfully different trade-offs.

## Cost

**Independent cleaners** typically charge $20–$35/hour. A 3-hour clean of a 1,500 sq ft home runs $60–$105 per visit.

**Cleaning companies** in Salt Lake City typically charge $150–$300+ per visit, flat-rate or hourly, depending on home size.

At face value, independent cleaners look cheaper. But the full cost comparison is more complicated.

## What you're actually paying for with a company

### Background checks and vetting
Reputable cleaning companies background-check every cleaner before they enter your home. With an independent cleaner, you're doing your own due diligence — or skipping it.

### Insurance and bonding
If a cleaning company's cleaner breaks something or is injured in your home, the company's liability insurance covers it. With an independent cleaner, you may be liable for injuries on your property, and breakage is handled between you and the cleaner directly.

### Reliability
When an independent cleaner calls in sick or stops returning messages (it happens), you have no backup. A cleaning company can send a replacement.

### Consistency
Companies have checklists, quality standards, and accountability structures. The quality of an independent cleaner varies entirely by individual.

## What's better about independent cleaners

**Lower cost per visit.** If you find a great independent cleaner and they're reliable, you'll pay less.

**Personal relationship.** Many people prefer working directly with the same person over time. You can communicate preferences easily and build real trust.

**Flexibility.** Independent cleaners are often more flexible about timing, specific requests, and customization.

## The risks with independent cleaners

- No recourse if something is broken or stolen
- No replacement if they cancel
- Potential tax and legal complexity (you may technically be their employer)
- Quality varies widely and is hard to assess upfront

## Which is right for you?

**Choose a cleaning company if:** You want one price in writing and someone accountable when a visit goes wrong. You're willing to pay more for that.

**Choose an independent cleaner if:** You have a trusted referral, you've done proper vetting, and you prioritize cost savings over the assurance of a company structure.

Here's what that looks like at Crisp Home Co.: a flat price by home size you see before you book, background-checked and insured cleaners, the same written checklist every visit, and a free re-clean if you tell us within 48 hours that anything was missed.

[**See Crisp Home Co. pricing for your home →**](/book)
    `,
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find(p => p.slug === slug)
}

export function getBlogCategories(): string[] {
  return [...new Set(BLOG_POSTS.map(p => p.category))]
}
