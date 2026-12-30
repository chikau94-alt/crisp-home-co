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
    slug:        'move-in-cleaning-checklist-salt-lake-city',
    title:       'Move-In Cleaning Checklist for a New Salt Lake City Home',
    seoTitle:    'Move-In Cleaning Checklist for Salt Lake City Homes',
    description: 'Just got the keys to a Salt Lake City home? A room-by-room move-in cleaning checklist, the order to work in, and what a Utah seller has to leave behind.',
    category:    'Guides',
    readTime:    7,
    publishedAt: '2026-12-30',
    content: `
You picked up the keys this afternoon. The movers come Saturday. In between, the house is as empty as it will ever be again, and the last owners' crumbs are still in the silverware drawer.

That gap is when a home is easiest to clean, because nothing is in the way. Here's what a Utah seller has to leave you, the order to work in, a room-by-room move-in cleaning checklist, and two local details that are easy to miss.

## What a Utah Seller Has to Leave You

Utah's state-approved [Real Estate Purchase Contract](https://db.realestate.utah.gov/real-estate/documents/purchase-contract.pdf) has the seller deliver the home broom-clean and free of debris and personal belongings, and repair any damage from their move. A Utah brokerage's [summary of the revised contract](https://bestutahrealestate.com/news/utah-new-real-estate-purchase-contract-changes-2026), in effect since November 1, 2026, notes that the seller isn't responsible for nail holes, screw holes or similar marks from pictures and decorations.

So expect an empty house with swept floors, not a scrubbed shower or a wiped-out fridge, and plan the clean for the days between possession and the movers. The same brokerage [explains](https://bestutahrealestate.com/news/settlement-closing-possession-utah-when-buyer-gets-keys) that the contract's possession line can hand you the home when the deed records, or a set number of hours or days after that. Your agent can tell you what yours says.

## Clean in This Order

Work top to bottom, and finish each room at the door. This order keeps you from cleaning anything twice:

| **When** | **What to do** |
| Before you start | Walk every room. Photograph anything the sellers' move damaged and send it to your agent. Patch nail holes and touch up paint, so that dust is gone before you clean. |
| First | Change the furnace filter. Then the kitchen and bathrooms, so you can cook and shower the first night. |
| Next | Bedrooms, living areas and closets, high to low. |
| Last | Floors, room by room, ending at the front door. |
| After the truck leaves | Wipe the kitchen counters again and redo the entry and the main path. |

## The Room-by-Room Move-In Checklist

### Kitchen

- **Inside every cabinet and drawer.** Vacuum out the crumbs with a crevice tool, then wipe with warm water and a little dish soap, before a single dish goes in.
- **The fridge.** Take out the shelves and drawers and wash them in the sink, wipe the inside and the door seals, and let it all dry before the groceries arrive.
- **The oven, stovetop and hood.** Clean the oven interior and racks and the stovetop under the grates, and degrease the hood. If its filter pops out, soak it in hot water with dish soap.
- **The dishwasher.** If it has a removable filter, take it out and rinse it, then wipe the door edges and gasket.
- **Microwave, sink and counters.** Clean the microwave inside and out, scrub the sink, and wipe the counters and backsplash.

### Bathrooms

- **The toilet, top to floor.** The bowl, seat, hinges, base and the floor behind it.
- **Shower, tub and glass.** Scrub the tile and grout, and clear the film off the glass door.
- **Faucets and showerhead.** A white crust here is likely hard water scale. See the Salt Lake section below.
- **Inside the vanity and medicine cabinet.** Vacuum, then wipe, the same as the kitchen cabinets.
- **The fan cover and mirror.** Dust the exhaust fan cover, then polish the mirror and fixtures.

### Bedrooms, Living Areas and Closets

- **High first.** Ceiling fans, light fixtures, the tops of door frames and the vent covers.
- **Windows and blinds.** Dust the blinds slat by slat, wipe the sills, and vacuum the tracks.
- **What hands touch.** Light switches, door handles and outlet covers.
- **Closets.** Wipe the shelves and rods before anything gets hung.
- **Baseboards.** By hand, with a damp cloth, while no furniture is in the way.
- **Floors last.** Vacuum the carpet edges and corners, then mop the hard floors. Salt Lake City's [indoor air page](https://www.slc.gov/sustainability/air-quality/indoorair/) suggests a vacuum with a HEPA filter.

### Laundry and Entry

- **The dryer.** Clean the lint filter and check the vent duct before your first load. The [U.S. Fire Administration](https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/appliance-and-electrical) says failure to clean, at 31%, was the leading factor contributing to home clothes dryer fires from 2018 to 2020.
- **The entry.** Wipe the front door, the threshold and the floor just inside. A Salt Lake winter move brings slush, grit and de-icing salt in on every pair of boots, so put a mat outside and inside the door, lay runners along the main path, and save the final mop for after the last load.

## Two Salt Lake Details to Get Right

### Change the Furnace Filter on Day One

You don't know when the last owners changed it, so replace it before you start cleaning. Note the size printed on the old filter's frame when you get the keys. [Salt Lake City recommends](https://www.slc.gov/sustainability/air-quality/indoorair/) a new filter at least every 3 months, and more often during periods of high pollution. The city says most home furnaces can use a MERV 10 or 11 filter, and some systems can use MERV 13. Check the furnace manual before you go higher, so you don't overtax the system. Write the install date on the new one's frame. Our [inversion season guide](/blog/inversion-season-cleaning-salt-lake-city) has the rest of the winter routine.

### Expect Hard Water

Salt Lake City's [2026 water quality report](https://www.slc.gov/utilities/wp-content/uploads/sites/22/2026/06/2026-04_Water-Quality-Report-2026-digital-FNL.pdf) lists total hardness of 136 to 212 parts per million at the city's three treatment plants, and up to 571 at its wells and springs. The [U.S. Geological Survey](https://www.usgs.gov/water-science-school/science/hardness-water) says hard water can cause mineral buildup in plumbing, fixtures and water heaters. In a new-to-you house, that's the white crust around the faucets, the haze on the shower glass and the ring in the toilet. Our [hard water guide](/blog/hard-water-stains-salt-lake-city) covers how to clear each one, and where vinegar should never go. If another utility serves your street, check its report instead.

## Renting Instead? Record the Condition First

Under [Utah Code 57-22-4](https://le.utah.gov/xcode/Title57/Chapter22/C57-22-S4_2021050520210505.pdf), the owner has to give you a written condition inventory, a form to fill in yourself, or the chance to walk through the unit before you sign. If you got the form, photograph each room and fill it in before you clean, so the record shows how you found the place.

## Doing It Yourself or Handing It Off

Of everything on your list this week, the cleaning is one job that doesn't need you there. I'm Chika, and I started Crisp Home Co. here in Salt Lake. We're new, so here's exactly what you'd get.

A [move-in clean](/move-in-cleaning) with us is a full deep clean at a flat price set by your home's size:

| **Home size** | **Move-in deep clean** |
| Under 1,500 sq ft | $220 |
| 1,500 to 2,500 sq ft | $300 |
| 2,500 to 3,500 sq ft | $390 |
| 3,500 to 4,500 sq ft | $480 |

Homes over 4,500 square feet get a custom quote. Each price includes up to 3 bathrooms ($20 for each extra one) and, on a first clean, the inside of the oven and fridge. A home that hasn't been professionally cleaned in 3 months or more adds 20% to the base price.

Your cleaner works through the written [Crisp Standard](/#standard), plus the deep clean extras: baseboards by hand, door frames and window sills, vents, blinds and ceiling fans, and the buildup the last owners left in the kitchen and bathrooms. Inside window glass can be added at $8 a window. The insides of cabinets and drawers aren't part of our clean, and neither is the furnace filter, so keep those two on your own list. Bought a brand-new build? [Post-construction cleaning](/post-construction-cleaning) is priced by quote.

You don't need to be there. Leave a key or a door code, and a vetted, insured cleaner arrives in the 2-hour window you picked, with their own supplies, so yours can stay in the boxes. When they finish, a photo of every room lands in your inbox, so you see the finished house before the movers do. Spot something we missed? Tell us within 48 hours and we come back and re-clean it at no cost. If it's still not right, you don't pay for that clean.

Once you know your possession date, you can [see your exact price online](/book) and pick any day from tomorrow through the next 30 days. The total is on the screen before you pay.
    `,
  },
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

I'm Chika, and I run Crisp Home Co., a new cleaning company here in Salt Lake. If you'd rather spend the gray weeks on something other than dusting, a [regular clean](/biweekly-cleaning) takes the dusting, vacuuming, mopping, kitchen and bathrooms off your list, on the same written checklist every visit. Every cleaner is vetted and insured.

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
    description: 'How to find a house cleaner in Salt Lake City you can trust: what to check on price, vetting and insurance, the red flags, and how to book without a single phone call.',
    category:    'Guides',
    readTime:    5,
    publishedAt: '2026-05-01',
    updatedAt:   '2026-12-28',
    content: `
## The Short Answer

Before you let anyone into your home, get four answers: the exact price, in writing, before anyone comes over. Whether the cleaners are background-checked and insured. What's on the checklist. And what happens if something is missed.

If a company answers all four on its website, you can book without a single phone call. That's how [Crisp Home Co.](/book) works.

## Why Finding a Good Cleaner Is Harder Than It Looks

You search "house cleaning Salt Lake City," get a list of names, and start calling. Then come the callbacks, the in-home estimates, and the "it depends on how dirty it is." A week later, you still don't have a price.

It doesn't have to go that way.

## What to Look For

### 1. Transparent, Flat-Rate Pricing
Skip any service that won't give you a price upfront. With hourly billing, you don't know what you'll pay until the cleaner leaves. A flat-rate service gives you the exact number before you commit.

### 2. Background-Checked Cleaners
Anyone entering your home should be vetted. Ask whether every cleaner is background-checked and insured, and who pays for the check. If a company can't answer clearly, move on.

### 3. Online Booking
You shouldn't have to play phone tag to get on the calendar. If you can't see a price and pick a date online, expect the same friction every time you need to reschedule.

### 4. Reviews From Local Customers
Look for Google reviews from Salt Lake City homeowners, not national platforms with reviews from across the country. A new company won't have many yet, so ask what it puts in writing instead: the checklist, the guarantee, and how it vets cleaners.

### 5. Clear Cancellation Policy
Plans change. Make sure the cancellation and rescheduling policy is written down before you book.

## Red Flags to Avoid

- **No online pricing.** If they won't show you the price, expect it to move once they're in your house.
- **Cash only.** A professional business takes cards.
- **No insurance.** If something breaks, you're on your own.
- **Pushy upsells.** Everything on the standard checklist should be in the price you were shown.

## Salt Lake City-Specific Considerations

SLC homes vary a lot, from compact Sugar House bungalows to large Federal Heights properties. Ask how the price changes with your home's size and number of bathrooms, and get that answer in writing. Then check that the service covers your neighborhood before you book.

For a deeper checklist, see [what to look for in a house cleaning service](/blog/what-to-look-for-in-a-house-cleaning-service).

## The Easiest Option

I'm Chika, and I run Crisp Home Co. here in Salt Lake. We're new, so instead of a wall of reviews, here's exactly what you get.

Your exact price is online before you book. For homes up to 4,500 square feet, the first clean, which is always a deep clean, is $220 to $480 by home size. Every cleaner is background-checked (we pay for it), insured, and has done a paid trial clean before their first job. Every visit follows the same written checklist, and your cleaner emails you room-by-room photos when they finish. If anything is missed, tell us within 48 hours and we re-clean it free. If it's still not right, that clean is free.

Pick any day in the next 30 days, starting tomorrow, and the 2-hour arrival window that fits your week.

[**See your exact price →**](/book)
    `,
  },
  {
    slug:        'how-much-does-house-cleaning-cost-salt-lake-city',
    title:       'How Much Does House Cleaning Cost in Salt Lake City?',
    seoTitle:    'House Cleaning Cost in Salt Lake City (2026 Pricing Guide)',
    description: 'What house cleaning costs in Salt Lake City in 2026: flat prices by home size for one-time, weekly and bi-weekly cleans, every add-on, and how hourly billing compares.',
    category:    'Pricing',
    readTime:    4,
    publishedAt: '2026-05-05',
    updatedAt:   '2026-12-28',
    content: `
## Salt Lake City Cleaning Prices at a Glance

Here's exactly what you'll pay at [Crisp Home Co.](/book) in 2026, set by home size:

| Home Size | One-Time Clean | Bi-Weekly | Weekly |
|-----------|---------------|-----------|--------|
| Under 1,500 sq ft | $220 | $160 | $145 |
| 1,500–2,500 sq ft | $300 | $200 | $180 |
| 2,500–3,500 sq ft | $390 | $260 | $235 |
| 3,500–4,500 sq ft | $480 | $320 | $290 |

Monthly visits are priced at the one-time rate. Homes over 4,500 square feet get a custom quote. Every rate includes up to 3 bathrooms, and each extra bathroom adds $20 per visit.

## Why Prices Vary So Much

You'll see everything from $80 to $500+ for a house clean in SLC. Here's why.

### Hourly vs. Flat-Rate
Many cleaning companies charge by the hour, anywhere from $35 to $60 per cleaner, per hour. A "2-bedroom apartment" quote might mean 2 cleaners for 3 hours: $210 to $360, depending on how the day goes.

A flat rate gives you one number upfront. At Crisp, your home's size sets the price, not how long the clean takes.

### First Clean vs. Recurring
Many services charge more for the first clean, because a first deep clean takes longer. After that, maintenance cleans are faster and cost less.

At Crisp, your first visit is always a deep clean at the one-time rate. Weekly and bi-weekly visits after that drop to the recurring rate.

### Add-Ons
The flat rate covers the full written checklist. A few things cost extra:

- Inside oven: free on your first clean, then +$30
- Inside fridge: free on your first clean, then +$30
- Interior windows: +$8 per window
- Laundry wash and fold: +$25 per load
- Pets in the home: +$15 per visit
- Each bathroom over 3: +$20 per visit
- Heavy/extra dirty: +20% of the base price, for a home that hasn't been professionally cleaned in 3+ months

## What You Get at Each Price Point

Price alone won't tell you what you're getting. At any price, ask four things: Is the price in writing before anyone comes over? Is the cleaner insured? Is there a written checklist? What happens if something is missed?

Here's how [Crisp Home Co.](/book) answers them. Your exact price is online before you book. Every cleaner is background-checked and insured. Every visit follows the same written checklist, and your cleaner emails room-by-room photos when they finish. If anything is missed, tell us within 48 hours and we re-clean it free. If it's still not right, that clean is free.

Your first deep clean is charged when you book, and your card is saved. On a weekly or bi-weekly plan, each visit after that is charged once it's done. There's no contract.

## Is It Worth It?

If the bathrooms and floors take your Saturday morning every other week, that's 6 hours or more a month. A bi-weekly clean is $160 a visit for a home under 1,500 square feet and $200 for 1,500 to 2,500. For the full breakdown, see [whether a cleaning service is worth it](/blog/is-a-cleaning-service-worth-it).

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
    updatedAt:   '2026-12-28',
    content: `
## Before the Walkthrough

Your landlord will open the oven and the fridge, look at the shower glass and check the floors. Your lease spells out how clean the place needs to be, so read its move-out clause first, then clean to it or hand it off.

## What a Move-Out Clean Includes

A Crisp move-out clean is a full deep clean: the standard checklist, plus the details regular visits skip.

**Kitchen**
- Counters and backsplash degreased, sink scrubbed, faucet polished
- Stovetop and range hood cleaned
- Inside of the oven and fridge, free on your first Crisp clean
- Outside of the dishwasher and microwave wiped, inside of the microwave cleaned
- Cabinet fronts spot-cleaned (inside cabinets aren't included, so wipe them out as you empty them)

**Bathrooms**
- Toilet cleaned and disinfected, base included
- Shower, tub and tile scrubbed, built-up grime removed
- Glass, mirrors, sink and fixtures polished

**Throughout the Home**
- Baseboards wiped by hand, door frames and window sills detailed
- Vents, blinds and ceiling fans dusted
- Behind and under reachable furniture
- Light switches and door handles wiped
- Floors vacuumed and mopped

Not included: inside cabinets, drawers and closets, exterior windows, the garage, balconies and outdoor spaces. Interior window glass is an add-on at $8 a window.

## How Much Does Move-Out Cleaning Cost in SLC?

At Crisp Home Co., a move-out clean is priced at our one-time deep clean rate:

- Under 1,500 sq ft: **$220**
- 1,500–2,500 sq ft: **$300**
- 2,500–3,500 sq ft: **$390**
- 3,500–4,500 sq ft: **$480**

That includes up to 3 bathrooms (each extra one is $20) and, on your first Crisp clean, the inside of the oven and fridge. If the place hasn't had a professional clean in 3 months or more, the heavy/extra dirty option adds 20% to the base price. Homes over 4,500 square feet get a custom quote.

When your cleaner finishes, they email you a photo of every room. The links last 7 days, so save the photos: they're your record of how you left the place.

## When to Book

Book your move-out clean for the day **after** the last of the furniture goes. An empty home is faster to clean, and your cleaner can reach every corner.

Leave a day or two between the clean and the walkthrough if you can. If anything's missed, tell us within 48 hours and we come back and re-clean it free, and you'll want that done before your landlord walks in. If it's still not right, that clean is free.

You can book online for any day in the next 30 days, starting tomorrow. Need it today? Call or text (385) 237-5485.

## Salt Lake City Neighborhoods We Serve

We clean move-outs across the Salt Lake Valley, from [Sugar House](/sugar-house) and [The Avenues](/the-avenues) to [Millcreek](/millcreek), [Holladay](/holladay) and beyond.

See what's included and the full price list on our [move-out cleaning](/move-out-cleaning) page, or if you're on the other side of the move, our [move-in cleaning](/move-in-cleaning) page.

[**Book your move-out clean →**](/book)
    `,
  },
  {
    slug:        'deep-cleaning-vs-regular-cleaning',
    title:       'Deep Cleaning vs. Regular Cleaning: What\'s the Difference?',
    seoTitle:    'Deep Cleaning vs Regular Cleaning: What\'s the Difference? | SLC',
    description: 'Deep clean or regular clean? Exactly what each one covers, when you need a deep clean, and what each costs for a Salt Lake City home.',
    category:    'Guides',
    readTime:    4,
    publishedAt: '2026-05-15',
    updatedAt:   '2026-12-28',
    content: `
## The Simple Difference

**Regular cleaning** keeps a clean home clean. **Deep cleaning** gets a home back to that point.

A regular clean is the counters, floors and bathrooms you'd notice by Friday. A deep clean is the dust along the baseboards and the gray film on the blind slats you stopped seeing months ago.

## What a Regular Clean Covers

A regular clean, done weekly or bi-weekly, keeps the rooms you use every day from building up. At Crisp, every visit follows the same written checklist:

- Kitchen counters and backsplash degreased, stovetop and range hood cleaned
- Sink scrubbed, faucet polished, outside of the appliances wiped, inside of the microwave cleaned
- Toilets cleaned and disinfected, base included
- Showers, tubs and tile scrubbed, glass and mirrors cleaned
- Surfaces dusted top to bottom, light switches and door handles wiped
- Carpets vacuumed, hard floors mopped, trash emptied

For a single cleaner, that's typically 2 to 4 hours, depending on home size.

## What a Deep Clean Covers

A deep clean is everything above, plus the buildup a regular clean skips:

- Baseboards wiped by hand, door frames and window sills detailed
- Vents, blinds and ceiling fans dusted
- Behind and under reachable furniture
- Built-up grime in the kitchen and bathrooms removed
- At Crisp, the inside of the oven and fridge, free on your first clean

Inside cabinets, drawers and closets aren't part of a Crisp deep clean.

## When Do You Need a Deep Clean?

- **Moving in or out:** always do a deep clean
- **First professional clean:** at Crisp, every new home starts with one
- **After a renovation:** construction dust gets everywhere
- **Seasonal reset:** once or twice a year
- **Your home hasn't been professionally cleaned in 3+ months**

## The Crisp Home Co. Approach

Your first visit is a deep clean, whatever plan you choose. It sets the baseline every later visit keeps up, so your second clean starts from the same place as your tenth.

After the first deep clean, weekly and bi-weekly visits drop to the lower recurring rate, because there's less to catch up on. Monthly visits stay at the one-time rate, since four weeks leaves more to clean.

| Plan (under 1,500 sq ft) | First Visit | Every Visit After |
|------|-------------|-----------------|
| Weekly | $220 | $145/week |
| Bi-weekly | $220 | $160 every 2 weeks |
| Monthly | $220 | $220/month |

If your home hasn't had a professional clean in 3 months or more, the heavy/extra dirty option adds 20% to the base price.

See the full deep clean checklist and prices for every home size on our [deep cleaning](/deep-cleaning) page.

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
    updatedAt:   '2026-12-28',
    content: `
## Between One Guest and the Next

Your guests notice the hair in the shower, the ring in the toilet and the smudge on the mirror, and they mention it in the review. A full turnover clean between every stay is the simplest protection your listing has.

## What Airbnb Turnover Cleaning Includes

A turnover is a full reset, from the same written checklist every time:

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
- Supplies restocked from what you leave on site

**Bedrooms**
- Beds made with the linens you leave out
- Surfaces dusted, floors vacuumed or mopped

Washing the linens and towels is an add-on at $25 a load.

## Pricing for Short-Term Rentals in SLC

Each turnover is a full clean, so it's priced at our one-time rate:

- Under 1,500 sq ft: **$220**
- 1,500–2,500 sq ft: **$300**
- 2,500–3,500 sq ft: **$390**
- 3,500–4,500 sq ft: **$480**

Up to 3 bathrooms are included, and each extra one is $20. If guests bring pets, add $15.

## What You Get With Crisp Home Co.

- **A flat price per turnover**, set by home size before you book
- **Any day in the next 30 days, starting tomorrow**, in the 2-hour arrival window you pick after checkout
- **The same written checklist** every turnover
- **A photo of every room** by email when the clean is done, so you can check the place from wherever you are (save them: the links last 7 days)
- **A re-clean if anything is missed:** tell us within 48 hours and we come back free. Still not right? That clean is free.

Put the lockbox code and your next check-in time in the booking notes; they go straight to your cleaner. For a same-day check-in, or a turnover you need today, call or text (385) 237-5485 first.

## Popular SLC Airbnb Neighborhoods We Serve

[Sugar House](/sugar-house), [The Avenues](/the-avenues), [Capitol Hill](/capitol-hill), [Liberty Wells](/liberty-wells), and throughout the Salt Lake Valley.

More on how turnovers work on our [Airbnb cleaning](/airbnb-cleaning) page.

[**Book your next turnover clean →**](/book)
    `,
  },
  {
    slug:        'sugar-house-home-cleaning-guide',
    title:       'The Sugar House Homeowner\'s Guide to a Clean Home',
    seoTitle:    'Sugar House Home Cleaning Guide | Crisp Home Co. Salt Lake City',
    description: 'How to keep a Sugar House home clean through every Salt Lake season, the right cleaning schedule for your home type, and flat prices by home size.',
    category:    'Neighborhoods',
    readTime:    4,
    publishedAt: '2026-06-05',
    updatedAt:   '2026-12-28',
    content: `
## Keeping a Sugar House Home Clean

Whether you're in a 1920s bungalow off Elm Avenue or a new build near the park, Sugar House homes get the full Salt Lake year: salt on the boots in January, cottonwood on the screens in spring, dust through open windows all summer. Here's how to stay ahead of each season.

## The SLC Climate Challenge

Salt Lake City's four seasons each bring their own mess:

**Winter (Nov–Mar):** Road salt and sand tracked in on boots. Mats inside and outside the door, and more frequent floor cleaning, keep it off the hardwood.

**Spring (Apr–May):** Cottonwood fluff and pollen find their way into everything. Filters, vents and window sills need extra attention.

**Summer (Jun–Sep):** Dust from open windows, and smoke in a bad wildfire season. Surfaces need dusting more often.

**Fall (Oct–Nov):** Leaves and outdoor debris. The garage and the entry need attention.

## Sugar House Home Types and Cleaning Needs

**Craftsman Bungalows (Under 1,500 sq ft)**
Original trim, hardwood floors and vintage tile need gentle cleaning: a damp microfiber cloth on the trim, a cleaner made for finished wood on the floors, and nothing abrasive on old tile. At Crisp, bi-weekly cleaning for a home this size is **$160 a visit**.

**Mid-Size Family Homes (1,500–2,500 sq ft)**
With kids and a kitchen in daily use, every two weeks keeps the bathrooms and floors from getting ahead of you. Bi-weekly is **$200 a visit**, weekly **$180**.

**Modern Condos and Townhomes**
Less square footage and newer finishes make these quicker to keep up. Bi-weekly starts at **$160 a visit**. Monthly visits are priced at the one-time rate, from **$220**, because four weeks leaves more to clean.

## Your Sugar House Cleaning Schedule

| Season | Recommended Focus |
|--------|------------------|
| Spring | Deep clean after winter, windows, vents |
| Summer | Regular maintenance, entryways |
| Fall | Pre-winter deep clean, garage |
| Winter | More frequent floor cleaning, entryways |

## Ready to Come Home to Crisp?

Your first clean is a full deep clean, from $220 under 1,500 square feet to $480 for 3,500 to 4,500, and it includes the inside of your oven and fridge, free. Your cleaner emails you a photo of every room when they finish, and if anything is missed, tell us within 48 hours and we re-clean it free.

See prices and booking for [house cleaning in Sugar House](/sugar-house).

[**Book your Sugar House clean →**](/book)
    `,
  },
  {
    slug:        'what-to-look-for-in-a-house-cleaning-service',
    title:       'What to Look for in a House Cleaning Service',
    seoTitle:    'What to Look for in a House Cleaning Service | SLC Guide 2026',
    description: 'The 7 things to check before you hire a house cleaning service in Salt Lake City, the questions to ask, and how Crisp Home Co. answers each one.',
    category:    'Guides',
    readTime:    4,
    publishedAt: '2026-06-08',
    updatedAt:   '2026-12-28',
    content: `
## 7 Things That Separate Great Cleaners from Average Ones

Shopping for a house cleaning service in Salt Lake City? Here's your checklist.

### 1. Upfront, Flat-Rate Pricing
The most common surprise with cleaning services is the bill. A good service tells you the exact price before you commit: no "it depends," no in-home estimate, no hourly meter running past your budget.

At [Crisp Home Co.](/book), you enter your home size and see your exact total online before you pay anything.

### 2. Background-Checked, Insured Cleaners
Every cleaner who enters your home should be background-checked and insured. That protects you if something goes wrong: a broken lamp, an injury, anything. Ask directly and expect a clear answer.

### 3. The Same Cleaner Each Time
Ask whether you'll see the same person each visit. A cleaner who's been in your home before knows the dog stays in the laundry room and the guest bath gets skipped. With a new face every time, you explain it all again.

### 4. Transparent Cancellation Policy
Plans change. Can you reschedule without a penalty? What's the notice period? Get the answer in writing before you book.

### 5. Real Local Reviews
National platforms gather reviews from everywhere. Look for Google reviews from Salt Lake City homeowners. A new company won't have many yet, so look at what it commits to in writing instead.

### 6. Clear Communication
Does someone answer when you reach out? Is the booking confirmed in writing? How a company handles you before you book is how it will handle you after.

### 7. A Guarantee You Can Read
"Satisfaction guaranteed" means nothing until it says what happens. Ask: how long do I have to report a problem? Do you come back? And if it's still not right, then what?

## How Crisp Home Co. Answers Them

| What to Look For | Crisp Home Co. |
|-----------------|---------------|
| Flat-rate pricing | Your exact price online, before you book |
| Background checks | Every cleaner, paid for by Crisp |
| Insurance | Every cleaner is insured |
| Same cleaner | Whenever possible, on weekly, bi-weekly and monthly plans |
| Online booking | Any day in the next 30 days, starting tomorrow, in a 2-hour arrival window |
| Proof of the work | Room-by-room photos by email when your cleaner finishes |
| Guarantee | Tell us within 48 hours and we re-clean free. Still not right? That clean is free. |
| Reviews | We're new, so not many yet. That's why the rest is in writing. |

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
    updatedAt:   '2026-12-28',
    content: `
## Why Spring Cleaning Hits Different in SLC

The first warm Saturday in March, you open the windows and see it: a gray film on the sills, salt ground into the entry floor, a ceiling fan that hasn't been dusted since October. Road salt, inversions, a closed-up house and a furnace running for months all leave their mark, and the cottonwood is about to add its own.

A spring clean in SLC is a reset, not a dusting.

## The SLC Spring Cleaning Checklist

### Phase 1: Winter Residue
- **Entryways and floors:** salt and sand from winter boots dull the finish on your floors. Vacuum the grit first, then mop with warm water and a few drops of dish soap.
- **Heating vents and filters:** your furnace has run all winter, moving dust through every room. Vacuum the vents and change the filter.
- **Window sills:** condensation on cold windows leaves grime on the sills and tracks.

### Phase 2: The Deep Reset
- **Inside the oven:** winter is baking season, and the oven shows it.
- **Inside the fridge:** clear it out and wipe it down before the farmers markets return.
- **Baseboards and trim:** dust settles here all winter while the windows stay shut.
- **Ceiling fans:** months of dust on the blades, ready to fly the first time you switch them on.

### Phase 3: Pre-Cottonwood Prep
Cottonwood fluff arrives in Salt Lake City every May. It covers screens, entryways and surfaces. Clean the screens and the entry before it hits, then keep the windows shut on the fluffiest days.

## When to Schedule Your Spring Clean

**March–April:** Ideal, before cottonwood season.

**May:** Late, but still worth it. Book for after a good wind storm clears the first wave of cottonwood.

## What It Costs

At Crisp, a spring deep clean is priced at our one-time rate:
- Under 1,500 sq ft: **$220**
- 1,500–2,500 sq ft: **$300**
- 2,500–3,500 sq ft: **$390**
- 3,500–4,500 sq ft: **$480**

It covers our full checklist plus baseboards wiped by hand, door frames and window sills, vents, blinds and ceiling fans, behind and under reachable furniture, and built-up grime in the kitchen and baths. If it's your first clean with us, the inside of the oven and fridge is included free (on later visits each is +$30). Up to 3 bathrooms are included, and each extra one is $20. If your home hasn't had a professional clean in 3 months or more, add 20% to the base price.

The furnace filter, window screens and anything outside are still yours.

## Book Ahead

You can book online for any day in the next 30 days, starting tomorrow, so if you have a date in mind, book it as soon as it's inside that window. Here's everything a [deep clean](/deep-cleaning) covers.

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
    updatedAt:   '2026-12-28',
    content: `
## What Avenues Homes Need

If you live in The Avenues, you know the details: Victorian and craftsman homes, original hardwood, trim with a groove for every bit of dust, and bathroom tile older than anyone in the house. A house like that needs a gentler hand than a new build.

Here's what that means when you clean one.

## Cleaning Historic Avenues Homes

### Hardwood Floors
Original hardwood in Avenues homes is often 80 to 100 years old. Use a cleaner made for finished wood, a barely damp mop, and nothing that leaves a film. If your refinisher recommended a product, leave it out and say so in your booking notes: they go straight to your cleaner.

### Vintage Tile and Grout
The bathrooms in older Avenues homes are a feature, not a flaw. Hexagonal tile floors, clawfoot tub surrounds and original subway tile need gentle scrubbing, not abrasive chemicals.

### Original Trim and Millwork
The ornate baseboards, window casings and built-ins that make Avenues homes special also collect dust in every groove. On your first Crisp clean, baseboards are wiped by hand, and door frames and window sills are detailed.

## Avenues Cleaning Rates

| Home Size | One-Time | Bi-Weekly | Weekly |
|-----------|----------|-----------|--------|
| Under 1,500 sq ft | $220 | $160 | $145 |
| 1,500–2,500 sq ft | $300 | $200 | $180 |
| 2,500–3,500 sq ft | $390 | $260 | $235 |
| 3,500–4,500 sq ft | $480 | $320 | $290 |

Every rate includes up to 3 bathrooms, and each extra one is $20 per visit. Monthly visits are priced at the one-time rate. Homes over 4,500 sq ft get a custom quote.

## What Comes With Your First Avenues Clean

Your first visit is a full deep clean, and it includes the inside of your oven and fridge at no charge. When your cleaner finishes, they email you a photo of each room. If anything is missed, tell us within 48 hours and we re-clean it free. Still not right? That clean is free.

On a weekly, bi-weekly or monthly plan, you get the same cleaner whenever possible, so the person who learned your trim the first time keeps coming back.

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
    description: 'What changes when your Salt Lake City home is cleaned every week or two: the price per visit, the time you get back, how billing works, and what a Crisp Membership adds.',
    category:    'Services',
    readTime:    4,
    publishedAt: '2026-06-12',
    updatedAt:   '2026-12-28',
    content: `
## The Difference Between Clean and Consistently Clean

You know the cycle. A big Saturday gets the house clean for the weekend. By Thursday there's toothpaste on the mirror and crumbs under the toaster, and by the next Saturday it's a project again.

A one-time clean resets the house. A recurring clean keeps it from sliding back.

## What Changes With a Recurring Plan

### The House Never Becomes a Project
With a cleaner in every week or two, you never reach the point where cleaning means clearing a whole Saturday. The bathrooms get scrubbed before the buildup shows, and the floors get mopped before you notice the grit.

### Each Visit Costs Less
A home cleaned two weeks ago doesn't need a deep scrub, so weekly and bi-weekly visits are priced well below the one-time rate.

| Home Size | One-Time | Bi-Weekly | Difference |
|-----------|----------|-----------|---------|
| Under 1,500 sq ft | $220 | $160 | $60/visit |
| 1,500–2,500 sq ft | $300 | $200 | $100/visit |
| 2,500–3,500 sq ft | $390 | $260 | $130/visit |
| 3,500–4,500 sq ft | $480 | $320 | $160/visit |

Weekly is lower still: $145 to $290 by home size. Monthly visits are priced at the one-time rate, because four weeks leaves more to clean.

### You Get Your Time Back
If cleaning takes you three hours every other Saturday, that's 6 hours a month and more than 70 hours a year. A bi-weekly plan hands those hours back.

### Your Card Is Charged After Each Visit
Your first deep clean is charged when you book, and your card is saved. After that, each visit is charged once it's done, never in advance. No invoices to chase, and no contract.

## What a Crisp Membership Adds

Weekly, bi-weekly and monthly plans are a Crisp Membership:

- **The same cleaner, whenever possible**, so the person who learned your home keeps coming back
- **Your price, locked for 12 months** at the rate you booked
- **One extra detail every visit**, on rotation: baseboards, then the inside of the fridge, then window sills, and around again
- **Priority rescheduling**, with first pick of open slots when your plans change
- **A photo report after every clean**, room by room

## How the First Visit Works

Every new home starts with a deep clean at the one-time rate: baseboards by hand, door frames and window sills, vents, blinds and ceiling fans, and the inside of the oven and fridge, free. Every visit after it keeps that baseline instead of starting over.

After that, your recurring rate starts.

## Which Frequency Is Right for You?

- **Weekly:** kids, dogs, a kitchen that's never really off duty
- **Bi-weekly:** one or two adults, maybe one pet, a home that stays reasonably tidy between visits
- **Monthly:** a smaller home, low traffic, no pets, and you keep up the basics yourself

Not sure which? Read [how often you should get your house cleaned](/blog/how-often-should-i-get-my-house-cleaned), or see the plan details on our [bi-weekly cleaning](/biweekly-cleaning) and [weekly cleaning](/weekly-cleaning) pages.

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
    updatedAt:   '2026-12-28',
    content: `
## The honest answer: it depends on your household

There's no universal answer, but there is one for your home. The two things that matter most are **how many people live there** and **how fast your home gets dirty**.

Here's how to work out yours.

## Weekly cleaning: when it makes sense

Weekly cleaning is the right choice when:

- You have kids under 10 in the home
- You have more than one pet (especially dogs)
- You host guests often
- Someone in the house has allergies or asthma
- Your home is visibly messy again within a week

If two or more of these sound like your house, weekly is the schedule that keeps up. Dust, pet hair and kitchen grime build up fast, and a week is about as long as a high-traffic home can go between cleans.

**SLC-specific note:** Salt Lake City's winter inversions keep the windows shut, so the dust made indoors stays indoors. If anyone at home has asthma or allergies, weekly cleaning keeps it from settling in. Our [inversion season guide](/blog/inversion-season-cleaning-salt-lake-city) covers furnace filters and HEPA purifiers for the rest of the week.

**At Crisp Home Co.:** weekly visits are $145 to $290, by home size.

## Bi-weekly cleaning: the sweet spot

Bi-weekly (every two weeks) is the schedule we'd suggest if you're unsure. It fits:

- 1–2 person households
- Homes with one pet
- People who keep things reasonably tidy between cleans
- Households where the kitchen and bathrooms get moderate use

Two weeks is about as long as a bathroom can go before buildup shows. A bi-weekly clean catches it right at that point, so the home stays clean without paying for visits you don't need.

**At Crisp Home Co.:** bi-weekly visits are $160 to $320, by home size.

## Monthly cleaning: when it's enough

Monthly cleaning works if:

- You live alone or with one other adult
- You keep up the basics between professional visits
- You don't have pets
- Your home is on the smaller side

The honest caveat: monthly cleans take longer, because more builds up in four weeks. That's why we price monthly visits at the one-time rate, $220 to $480.

## The "first clean is always a deep clean" rule

Whatever schedule you choose, every new home starts with a deep clean at the one-time rate. A home needs a clean baseline before it can be kept up: baseboards by hand, door frames, vents, blinds, ceiling fans and built-up grime. With us, that first clean also includes the inside of your oven and fridge, free.

After that, each visit keeps the baseline instead of starting from scratch.

## The cost of waiting

The longer the gap between professional cleans, the longer each one takes. A home cleaned every week or two stays at the point where each visit is quick. That's why weekly and bi-weekly visits cost less than a one-time clean: we're keeping a clean home clean, not rescuing it.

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

Start bi-weekly. There's no contract, so if two weeks turns out to be the wrong rhythm, you're not locked into it. Weekly, bi-weekly and monthly plans all come with the same cleaner whenever possible and a price locked for 12 months. See [weekly](/weekly-cleaning) and [bi-weekly](/biweekly-cleaning) pricing.

[**See your exact price and book →**](/book)
    `,
  },
  {
    slug:        'is-a-cleaning-service-worth-it',
    title:       'Is Hiring a Cleaning Service Actually Worth It?',
    seoTitle:    'Is Hiring a Cleaning Service Worth It? | Crisp Home Co.',
    description: 'An honest breakdown of whether a professional cleaning service is worth the cost, with the time math, the real price in Salt Lake City, and when it isn\'t worth it.',
    category:    'Guides',
    readTime:    6,
    publishedAt: '2026-06-03',
    updatedAt:   '2026-12-28',
    content: `
## The real question isn't "can I afford it." It's "what is my time worth?"

If you're on the fence about hiring a cleaning service, you're probably comparing its cost to zero, as if cleaning your own home were free.

It isn't. It costs your time.

## The time math

A thorough clean of a 1,500–2,000 sq ft home takes 3–4 hours if you do it yourself. Do that every other week and you're spending 6–8 hours a month cleaning.

At $25 an hour for your own time, that's $150 to $200 a month. A bi-weekly plan for a home that size at Crisp is $200 a visit, about $430 a month. So on paper, you pay more than your time is worth at that rate.

What you're buying is the Saturday morning back, and a clean that gets the toilet base and the range hood every time, not only on the weeks you have the energy.

## What you actually get when you hire a cleaner

**Consistency.** Your home gets cleaned the same way, from the same written checklist, every time. Nobody skips the floors because it's been a long week.

**A cleaner who's been checked.** At Crisp, every cleaner is background-checked and insured, and does a paid trial clean before their first job in a client's home.

**Mental load removed.** For many people, this is the biggest one. The task that never leaves your to-do list leaves it.

**Proof, without checking.** Your cleaner emails you room-by-room photos when they finish, so you see the result from work. If anything's missed, tell us within 48 hours and we re-clean it free.

## When a cleaning service is clearly worth it

- You work full-time and your weekends are already spoken for
- You have kids or pets and cleaning feels like a treadmill
- You're hosting guests and need it done by a set day
- You're moving in or out of a home
- You're renting on Airbnb and need consistent turnovers
- Someone at home has allergies and the dust builds up fast

## When it might not be the right fit

- Your home is very small (under 600 sq ft) and you don't mind cleaning it
- Money is tight right now
- You enjoy cleaning as a habit

If three or more of the first list sound like your week, it's worth it. If the second list sounds more like you, keep your Saturdays and your money.

## The cost in Salt Lake City

At Crisp Home Co., a bi-weekly clean for a home under 1,500 sq ft is $160 a visit, about $347 a month over 26 visits a year. The first clean is a deep clean at $220, with the inside of the oven and fridge included free. After that, each visit is charged once it's done, and there's no contract.

Set that against 6–8 hours of your own time every month, and decide what those hours are worth to you.

[**See your exact price →**](/book)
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
    updatedAt:   '2026-12-28',
    content: `
## You don't need to clean before the cleaners come. But a few things help.

"Should I tidy up before you arrive?" is the question almost everyone has before a first clean. The short answer: a little, not much. Fifteen minutes of prep means your cleaner spends the visit cleaning instead of working around clutter.

## Things that actually help

**Clear flat surfaces of personal items.** Countertops, tables and desks get wiped down, but not under a pile of mail. You don't need to organize anything. Just move the clutter off.

**Pick clothes and items up off the floor.** Floors get vacuumed and mopped. Shoes, clothes and toys on the floor keep your cleaner from reaching it.

**Deal with the dishes.** Dishes aren't part of the clean, so load the dishwasher or stack them to one side if you want the counters and sink done.

**Secure your pets.** Mention pets when you book (it's $15 per visit). On cleaning day, a dog in a separate room or crate makes the visit faster and calmer for everyone, including the dog.

**Save a parking spot.** In neighborhoods like [The Avenues](/the-avenues) and [Sugar House](/sugar-house), street parking can be tight. If your driveway has a free spot, leaving it open saves your cleaner time.

**Point out priorities.** Just moved in? Hosting this weekend? A room you want skipped? Put it in your booking notes. They go straight to your cleaner.

## Things you don't need to do

- **Pre-clean anything.** That's the job.
- **Buy supplies.** Your cleaner brings their own.
- **Tidy closets, cabinets or drawers.** The insides aren't part of the clean.
- **Be home.** A lockbox, a smart-lock code or a key left with a neighbor works.

## Access instructions

The most helpful thing you can do before your first clean is make sure your cleaner can get in:

- Use a lockbox or leave a key with a trusted neighbor (not under the mat)
- Share a door code if you have a smart lock
- Note any alarm codes in your booking

With Crisp, you pick a 2-hour arrival window when you book. When the clean is done, your cleaner emails you a photo of each room. The links last 7 days, so save any you want to keep.

## After the clean

Take a quick walk-through when you get home. If anything was missed, tell us within 48 hours and we'll come back and re-clean it free. If it's still not right, that clean is free. Here's [what a standard clean includes](/blog/what-does-house-cleaning-include), so you know what to expect.

[**Book your next clean →**](/book)
    `,
  },
  {
    slug:        'how-long-does-a-house-cleaning-take',
    title:       'How Long Does a Professional House Cleaning Take?',
    seoTitle:    'How Long Does a House Cleaning Take? | Crisp Home Co. Salt Lake City',
    description: 'How long a professional house cleaning takes by home size, standard and deep, what makes a clean run longer, and why a flat rate means the clock doesn\'t change your price.',
    category:    'Guides',
    readTime:    4,
    publishedAt: '2026-06-07',
    updatedAt:   '2026-12-28',
    content: `
## Time estimates by home size

You picked the 10-to-12 arrival window and you're working from home that day. Here's how long to plan for. The biggest factor is square footage:

| Home size | Standard clean | Deep / first clean |
|---|---|---|
| Under 1,000 sq ft (studio/1-bed) | 1.5–2 hrs | 2.5–3.5 hrs |
| 1,000–1,500 sq ft (2-bed) | 2–3 hrs | 3–4.5 hrs |
| 1,500–2,500 sq ft (3-bed) | 3–4 hrs | 4–6 hrs |
| 2,500–3,500 sq ft (4-bed) | 4–5 hrs | 5–7 hrs |
| 3,500–4,500 sq ft (5+ bed) | 5–6 hrs | 6–8+ hrs |

These are typical ranges for a single cleaner. With a team of two, times roughly halve.

## What makes a clean take longer

**It's a first clean (deep clean).** At Crisp, every new home starts with a deep clean, which covers what regular visits skip: baseboards by hand, door frames, window sills, vents, blinds and fans, behind and under reachable furniture, and built-up grime in the kitchen and baths, plus the inside of the oven and fridge. Plan for the longer end of the range.

**The home hasn't been professionally cleaned in a while.** If it's been 3+ months, buildup in the bathrooms and kitchen adds time. That's what our heavy/extra dirty option covers, at 20% of the base price.

**Add-ons selected.** Inside oven, inside fridge, interior windows and laundry each add time. Allow roughly 30–45 minutes per add-on.

**Layout.** Homes with lots of stairs, tight spaces or a chopped-up floor plan take longer than open-plan homes of the same square footage.

## You don't need to be home

Leave access instructions in your booking notes, and the clean happens while you're at work, running errands, or anywhere else.

When it's done, your cleaner emails you a photo of every room.

## How we price time

We don't charge by the hour. We charge a flat rate by home size, so a clean that takes 3 hours costs the same as one that takes 4. Your cleaner is paid a flat rate for the job too, so nobody gains by stretching the visit, and you don't pay more if your home takes longer than expected.

[**See flat-rate pricing for your home size →**](/book)
    `,
  },
  {
    slug:        'should-you-tip-your-house-cleaner',
    title:       'Should You Tip Your House Cleaner?',
    seoTitle:    'Should You Tip Your House Cleaner? | Crisp Home Co.',
    description: 'Tipping etiquette for house cleaners: when to tip, how much is typical, how to give it, and when you don\'t need to.',
    category:    'Guides',
    readTime:    4,
    publishedAt: '2026-06-09',
    updatedAt:   '2026-12-28',
    content: `
## The short answer: tips are appreciated but never expected

Unlike at a restaurant, a tip isn't built into what a house cleaner earns. Your cleaner is paid for the work. At Crisp, every cleaner is paid a flat rate for each job, well above the local average, so a tip is a thank-you, not part of their pay.

That said, a tip means a lot to someone who cleans homes for a living. Here's how to think about it.

## When to tip

**After a clean that stood out.** If you walked in and noticed the difference before you put your bag down, a tip is a natural way to say so.

**After a first clean or deep clean.** A first clean is a lot more work than a maintenance visit. A thank-you for the extra effort is common.

**During the holidays.** A holiday tip, often about the cost of one visit, is a way to recognize someone who takes care of your home all year.

**When the cleaner handled something difficult.** A messy space, a move-out after years in a home, the week after a party: extra effort deserves recognition.

## When you don't need to tip

- A standard recurring visit that met expectations doesn't call for a tip
- If money is tight, skip it. In house cleaning, tipping really is optional

## How much to tip

| Situation | Typical tip |
|---|---|
| Standard recurring visit | $10–$20 |
| First clean / deep clean | $20–$40 |
| Move-out or difficult clean | $25–$50 |
| Holiday tip | Cost of one visit |

These are guidelines, not rules. Tip what feels right for the work done.

## How to tip

**Cash is simplest.** Leave it on the counter with a short note, so it's clear it's for your cleaner.

## The bigger picture

A cleaner who feels appreciated remembers that you like the towels folded in thirds and the bedroom door left shut for the cat. On a Crisp weekly, bi-weekly or monthly plan, you get the same cleaner whenever possible, so that relationship has time to build. It isn't about obligation. It's about treating the person who takes care of your home well.

[**Book your next clean →**](/book)
    `,
  },
  {
    slug:        'how-to-keep-house-clean-between-cleanings',
    title:       'How to Keep Your House Clean Between Professional Cleanings',
    seoTitle:    'How to Keep Your House Clean Between Cleanings | Crisp Home Co.',
    description: 'The 10-minute daily habits and 30-minute weekly routine that keep your home clean between professional cleanings, and what to leave for your cleaner.',
    category:    'Guides',
    readTime:    5,
    publishedAt: '2026-06-11',
    updatedAt:   '2026-12-28',
    content: `
## The goal isn't perfection. It's preventing the big resets.

The cleaner left on Tuesday, and by Sunday night the kitchen counter is back under the mail. Between visits, your job isn't to deep clean. It's to slow the buildup enough that every professional clean starts from a good place.

Here are the habits that make a difference.

## Daily: 10 minutes or less

**Wipe the kitchen counters after cooking.** Grease and food residue harden overnight. A 30-second wipe after dinner saves 5 minutes of scrubbing later.

**Do dishes the same day.** Dishes left overnight attract pests and make the kitchen feel chaotic. A clear sink makes the whole room feel cleaner.

**Hang up clothes right away.** The floor is not a wardrobe. Clothes on the floor make a home look messy even when it's clean.

**Squeegee the shower after each use.** It takes 20 seconds and keeps soap scum and mildew from building up between cleans. In a Salt Lake bathroom, it's the habit that pays off most. Our [hard water guide](/blog/hard-water-stains-salt-lake-city) explains why.

## Weekly: 20–30 minutes total

**Quick vacuum of high-traffic areas.** You don't need to vacuum every room, just the kitchen, living room and hallways, where dust and crumbs collect fastest.

**Wipe bathroom surfaces.** Sink, faucet, toilet seat. Five minutes keeps the buildup from getting ahead of you.

**Take the trash out before it overflows.** Empty bins when they're ¾ full, not when the lid won't close.

## What you don't need to do between cleans

At Crisp, these are on the checklist every visit:

- Mop the floors
- Scrub the toilet, shower and tub
- Clean the stovetop and range hood
- Wipe the outside of the fridge, oven, dishwasher and microwave

Baseboards by hand, blinds and ceiling fans are part of your first deep clean, not every visit. On a weekly, bi-weekly or monthly plan, one extra detail rotates into each clean: baseboards, then the inside of the fridge, then window sills, and around again.

The point of a recurring clean is that the heavy work stays off your plate. Your job is upkeep, not deep cleaning.

## The SLC dust problem

In winter, inversions keep the windows shut, and the dust made inside stays inside. Our [inversion season guide](/blog/inversion-season-cleaning-salt-lake-city) covers why. If the coffee table needs dusting again by Wednesday, a slightly damp microfiber cloth over the main surfaces takes 5 minutes and makes a visible difference.

## The 5-minute reset

Before bed, take one lap of the main rooms: put things back where they belong, wipe one surface, toss anything that belongs in the trash. It sounds trivial, but a home that gets a 5-minute reset every night stays noticeably cleaner than one that doesn't.

[**Set up a recurring cleaning plan →**](/biweekly-cleaning)
    `,
  },
  {
    slug:        'what-does-house-cleaning-include',
    title:       'What Does a Professional House Cleaning Actually Include?',
    seoTitle:    'What Does a Professional House Cleaning Include? | Crisp Home Co.',
    description: 'Room by room, what a standard house cleaning includes, what a deep clean adds, what the add-ons cost and what isn\'t included, so you know exactly what you\'re paying for.',
    category:    'Guides',
    readTime:    5,
    publishedAt: '2026-06-13',
    updatedAt:   '2026-12-28',
    content: `
## The problem with vague cleaning checklists

Most cleaning companies say something like "we clean bathrooms, kitchens, and floors." That tells you almost nothing. Here's exactly what Crisp Home Co. includes, room by room. It's the same written checklist, the Crisp Standard, that your cleaner works from on every visit and photographs against when they finish.

## Standard recurring clean

### Kitchen
- Counters and backsplash wiped and degreased
- Sink scrubbed and faucet polished
- Stovetop and range hood cleaned
- Outside of the fridge, oven, dishwasher and microwave wiped
- Inside of the microwave cleaned
- Cabinet fronts spot-cleaned
- Floors vacuumed and mopped

### Bathrooms
- Toilet cleaned and disinfected, base included
- Shower, tub and tile scrubbed
- Glass doors and mirrors streak-free
- Sink, counter and fixtures polished
- Towels folded or hung
- Floors vacuumed and mopped

### Bedrooms and living areas
- Surfaces dusted, top to bottom
- Beds made (linens changed if left out)
- Light switches and door handles wiped
- Glass tables and mirrors cleaned
- Carpets vacuumed, hard floors mopped
- Trash emptied and liners replaced

## Deep clean / first clean (everything above, plus)

Every new home's first visit is a deep clean, which adds:

- Baseboards wiped by hand
- Door frames and window sills detailed
- Vents, blinds and ceiling fans dusted
- Behind and under reachable furniture
- Built-up grime in the kitchen and baths removed
- Inside of the oven and fridge, free on your first clean

On a weekly, bi-weekly or monthly plan, one extra detail rotates into every visit after that: baseboards, then the inside of the fridge, then window sills, and around again.

## Available add-ons

Add these when you book. The inside of the oven and fridge is free on your first clean, then $30 each. Interior windows are $8 each, and laundry is $25 a load:

| Add-on | What's covered |
|---|---|
| Inside oven | Interior racks, walls, door |
| Inside fridge | Shelves, drawers, walls, door seals |
| Interior windows | Inside-facing glass and sills |
| Laundry (per load) | Wash, dry, and fold |

Every rate includes up to 3 bathrooms, and each extra one is $20 per visit. Pets add $15 per visit. A home that hasn't been professionally cleaned in 3 months or more adds 20% to the base price.

## What we don't clean

- Inside cabinets, drawers and closets
- Dishes
- Exterior windows
- The garage
- Balconies and outdoor spaces
- Items on the floor that need to be picked up before vacuuming

## The bottom line

A standard clean covers every item on that list, every visit. A deep clean adds the buildup that collects over months. Add-ons cover the rest. Your cleaner brings their own supplies, emails you room-by-room photos when they finish, and if anything on the list is missed, tell us within 48 hours and we re-clean it free.

[**Book and see your exact price →**](/book)
    `,
  },
  {
    slug:        'cleaning-service-vs-independent-cleaner-salt-lake-city',
    title:       'Cleaning Service vs. Independent Cleaner in Salt Lake City: Which Is Better?',
    seoTitle:    'Cleaning Service vs. Independent Cleaner SLC | Crisp Home Co.',
    description: 'An honest comparison of hiring a cleaning company or an independent cleaner in Salt Lake City: cost, reliability, insurance and risk.',
    category:    'Guides',
    readTime:    6,
    publishedAt: '2026-06-15',
    updatedAt:   '2026-12-28',
    content: `
## There are two ways to hire a house cleaner

**Option 1: A cleaning company.** You book through a company that employs or contracts vetted cleaners, handles scheduling, and answers for the work.

**Option 2: An independent cleaner.** You find and hire an individual directly, usually through a referral, Craigslist, or a platform like Care.com.

Both can work. They come with different trade-offs.

## Cost

**Independent cleaners** typically charge $20–$35 an hour. A 3-hour clean of a 1,500 sq ft home runs $60–$105 per visit.

**Cleaning companies** in Salt Lake City typically charge $150–$300+ per visit, flat-rate or hourly, depending on home size.

At face value, an independent cleaner looks cheaper. The full comparison is more complicated.

## What you're actually paying for with a company

### Background checks and vetting
A good cleaning company background-checks every cleaner before they enter your home. With an independent cleaner, you do your own due diligence, or skip it.

### Insurance and bonding
If a company's cleaner breaks something or is hurt in your home, insurance should cover it. With an independent cleaner, you may be liable for injuries on your property, and breakage gets settled between the two of you.

### Reliability
When an independent cleaner gets sick or stops returning messages, you have no backup. A company can send someone else.

### Consistency
A company works from a checklist and answers for the result. With an independent cleaner, quality depends entirely on the individual.

## What's better about independent cleaners

**Lower cost per visit.** If you find a great independent cleaner who shows up reliably, you'll pay less.

**Personal relationship.** Many people prefer the same person over time. You can share preferences easily and build real trust.

**Flexibility.** Independent cleaners are often more flexible about timing, special requests and one-off jobs.

## The risks with independent cleaners

- No recourse if something is broken or stolen
- No replacement if they cancel
- Possible tax and legal complexity (you may technically be their employer)
- Quality varies widely and is hard to judge upfront

## Which is right for you?

**Choose a cleaning company if:** you want one price in writing and someone accountable when a visit goes wrong, and you're willing to pay more for that.

**Choose an independent cleaner if:** you have a trusted referral, you've done proper vetting, and you'd rather save money than have a company behind the work.

## Where Crisp Home Co. fits

I'm Chika, and I run Crisp Home Co. here in Salt Lake. Our cleaners are independent professionals too. What Crisp adds is everything around them.

Every cleaner is background-checked (we pay for it), insured, and does a paid trial clean before their first job. Each is paid a flat rate per job, well above the local average, so the good ones stay. You see a flat price by home size before you book, every visit follows the same written checklist, and your cleaner emails you room-by-room photos when they finish. If anything is missed, tell us within 48 hours and we re-clean it free. If it's still not right, that clean is free.

On a weekly, bi-weekly or monthly plan, you get the same cleaner whenever possible: the personal relationship of an independent cleaner, with a company answering for the work.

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
