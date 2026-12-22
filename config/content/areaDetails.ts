/**
 * Unique local copy for each area landing page (/[slug]).
 *
 * Keep it true: describe the area's homes in general terms a neighbor would
 * recognize, and what that means for cleaning. No customer counts, no reviews,
 * no "we've cleaned X homes here" until it is real.
 *
 * nearby: area slugs (from areas.ts) linked at the bottom of the page.
 * guides: blog slugs (from blog.ts) linked as further reading.
 */

export interface AreaDetail {
  intro:  string[]
  notes:  { title: string; body: string }[]
  nearby: string[]
  guides: string[]
}

export const AREA_DETAILS: Record<string, AreaDetail> = {
  'sugar-house': {
    intro: [
      'Sugar House is one of Salt Lake City\'s oldest neighborhoods, named for the pioneer-era sugar mill that once stood here. Today it mixes early-1900s brick bungalows and cottages on tree-lined streets with mid-century homes and newer condos and townhomes near the S-Line and the Sugar House business district.',
      'That range is exactly why flat pricing by home size works well here. A two-bedroom bungalow and a four-bedroom family home off 1700 East need very different amounts of time, so you see the exact price for your home before you book instead of waiting on a walkthrough.',
    ],
    notes: [
      { title: 'Original hardwood and tile', body: 'Many older Sugar House homes still have original floors and bathroom tile. Floors get a damp mop, never a soaking, and tile gets non-abrasive cleaners.' },
      { title: 'Park days and muddy paws', body: 'Between Sugar House Park, Fairmont Park and the Parley\'s Trail, entryways take a beating. Entries and mudroom floors get extra attention every visit.' },
      { title: 'Hard water on glass', body: 'Salt Lake\'s hard water leaves mineral film on shower glass and faucets. It comes off on every clean before it can etch.' },
      { title: 'Condos and townhomes', body: 'Smaller homes and condos near the business district usually fall in our under-1,500 sq ft band: $220 for the first deep clean, $160 per bi-weekly visit after that.' },
    ],
    nearby: ['liberty-wells', 'yalecrest', 'east-bench', 'millcreek'],
    guides: ['sugar-house-home-cleaning-guide', 'hard-water-stains-salt-lake-city'],
  },

  'the-avenues': {
    intro: [
      'The Avenues climbs the foothills north of downtown on a tight grid of lettered and numbered streets. It is one of the city\'s historic neighborhoods, full of Victorian and early-1900s homes, plus older homes split into duplexes and small apartment buildings.',
      'Older homes have more trim, more stairs and more character to clean around. The Crisp Standard checklist is the same in every home, and the first visit is a full deep clean that covers baseboards, door frames, sills and vents by hand.',
    ],
    notes: [
      { title: 'Trim, millwork and built-ins', body: 'Ornate baseboards, window casings and built-ins collect dust in every groove. The first deep clean wipes baseboards by hand and details door frames and sills; every visit after dusts them.' },
      { title: 'Stairs and multiple levels', body: 'Steep streets often mean multi-level homes. Every level is part of the price, with no extra charge for stairs.' },
      { title: 'Vintage bathrooms', body: 'Hex tile floors, clawfoot tubs and original subway tile get gentle, non-abrasive cleaners that won\'t dull the finish.' },
      { title: 'Tight street parking', body: 'If you have a driveway spot free on cleaning day, leaving it open saves your cleaner time on the hill.' },
    ],
    nearby: ['capitol-hill', 'federal-heights', 'east-bench'],
    guides: ['avenues-slc-home-cleaning', 'what-to-do-before-cleaners-come'],
  },

  'liberty-wells': {
    intro: [
      'Liberty Wells sits just south of Liberty Park, with streets of early-20th-century bungalows, brick cottages and smaller homes under mature trees. It is a walkable, dog-friendly neighborhood where many homes are under 1,500 square feet.',
      'Smaller older homes still need a careful clean: compact kitchens, a single well-used bathroom and original windows that collect dust on the sills. Your price is set by home size, so a smaller home pays a smaller flat rate.',
    ],
    notes: [
      { title: 'One hard-working bathroom', body: 'When one bathroom serves the whole house, buildup comes fast. Every visit covers toilet base to grout to fixtures.' },
      { title: 'Original windows and sills', body: 'Older sills and window tracks trap dust and grit. They are detailed on the first deep clean and kept up after.' },
      { title: 'Park walks and pet hair', body: 'Homes with pets are a flat $15 per visit for the extra time on hair and dander. You see it in your price before you book.' },
      { title: 'Smaller-home pricing', body: 'Homes under 1,500 sq ft: $220 for the first deep clean, then $160 bi-weekly or $145 weekly.' },
    ],
    nearby: ['sugar-house', 'south-salt-lake', 'yalecrest'],
    guides: ['how-much-does-house-cleaning-cost-salt-lake-city', 'hard-water-stains-salt-lake-city'],
  },

  'east-bench': {
    intro: [
      'The East Bench runs along the foothills on Salt Lake\'s east side, near the University of Utah. Much of it was built out after World War II, so you see a lot of ranches and split-levels with finished basements, big picture windows and views across the valley.',
      'Bench homes tend to be bigger than their street view suggests once you count the basement, so it helps that your price comes straight from your square footage. Up to three full bathrooms are included in every rate.',
    ],
    notes: [
      { title: 'Finished basements', body: 'Family rooms and guest rooms downstairs count toward your home size and get the same checklist as the main floor.' },
      { title: 'Big windows, foothill dust', body: 'Canyon wind carries dust onto sills, blinds and window ledges. They are dusted top to bottom every visit.' },
      { title: 'Trail traffic', body: 'Close to the Bonneville Shoreline Trail means boots and dogs. Entry floors get extra attention.' },
      { title: 'Typical pricing', body: 'Many bench homes fall in the 2,500 to 3,500 sq ft band: $390 for the first deep clean, $260 bi-weekly after that.' },
    ],
    nearby: ['foothill', 'federal-heights', 'yalecrest', 'sugar-house'],
    guides: ['deep-cleaning-vs-regular-cleaning', 'how-often-should-i-get-my-house-cleaned'],
  },

  'millcreek': {
    intro: [
      'Millcreek became its own city in 2016, but its neighborhoods are much older: 1950s and 1960s ramblers and split-levels on generous lots, with newer infill homes and townhomes mixed in. It stretches from the valley floor up toward the mouth of Millcreek Canyon.',
      'With that much variety, a quote that "depends" is the last thing you need. Pick your home size and how often you want cleaning, and you see the exact price. No walkthrough, no callback.',
    ],
    notes: [
      { title: 'Split-levels and stairs', body: 'Multiple short flights of stairs mean more edges and landings to vacuum. They are part of the standard clean.' },
      { title: 'Canyon and trail dust', body: 'Homes near the canyon and the trails see more tracked-in grit. Entries and floors get extra care.' },
      { title: 'Kitchens that get used', body: 'Counters and backsplash degreased, stovetop and range hood cleaned, and the inside of the microwave every visit.' },
      { title: 'Recurring plans', body: 'A Crisp Membership locks your rate for 12 months and keeps the same cleaner whenever possible.' },
    ],
    nearby: ['holladay', 'east-bench', 'sugar-house', 'south-salt-lake'],
    guides: ['recurring-cleaning-service-salt-lake-city', 'how-to-keep-house-clean-between-cleanings'],
  },

  'holladay': {
    intro: [
      'Holladay is one of the oldest settlements in the Salt Lake Valley and still feels it: large lots, big mature trees, Big Cottonwood Creek running through, and a mix of mid-century homes and large newer builds.',
      'Larger homes are where hourly billing hurts most, because the meter keeps running. Crisp charges one flat rate by home size, set before you book. Homes over 4,500 square feet get a custom quote rather than a guess.',
    ],
    notes: [
      { title: 'More bathrooms', body: 'Up to three full bathrooms are included. Each one beyond three adds $20 per visit, shown in your price before you pay.' },
      { title: 'Trees, leaves and pollen', body: 'Mature trees mean leaves and pollen tracked in for much of the year. Entries and floors get extra attention.' },
      { title: 'Lots of glass', body: 'Mirrors, glass tables and shower doors are left streak-free, and hard water film is removed before it builds up.' },
      { title: 'Larger-home pricing', body: '3,500 to 4,500 sq ft: $480 for the first deep clean, $320 bi-weekly, $290 weekly.' },
    ],
    nearby: ['millcreek', 'cottonwood-heights', 'murray', 'east-bench'],
    guides: ['what-to-look-for-in-a-house-cleaning-service', 'cleaning-service-vs-independent-cleaner-salt-lake-city'],
  },

  'foothill': {
    intro: [
      'The Foothill area along Foothill Drive sits between the University of Utah and Parley\'s Canyon, close to the Bonneville Shoreline Trail and This Is the Place Heritage Park. It is mostly mid-century homes, many with basements and yards that back toward the hills.',
      'Outdoor living is part of the appeal, and so is the dirt it brings inside. Crisp cleans to the same written checklist every visit and sends a photo report of each room, so you can see it was done even when you were at work.',
    ],
    notes: [
      { title: 'Boots, bikes and dogs', body: 'Trail access means more grit at the door. Entry floors and mudrooms get extra attention.' },
      { title: 'Basements', body: 'Basement rooms count toward your home size and get the full checklist, dusting through floors.' },
      { title: 'Inversion-season dust', body: 'Winter inversions keep fine dust indoors. Surfaces are damp-dusted top to bottom so it is removed, not moved around.' },
      { title: 'Photo report', body: 'Room-by-room photos checked against the Crisp Standard arrive when the clean is done.' },
    ],
    nearby: ['east-bench', 'yalecrest', 'federal-heights', 'sugar-house'],
    guides: ['how-often-should-i-get-my-house-cleaned', 'what-does-house-cleaning-include'],
  },

  'federal-heights': {
    intro: [
      'Federal Heights climbs the hillside just north of the University of Utah, with winding streets and some of Salt Lake\'s grandest early-20th-century homes: large brick and stone houses with formal rooms, wide staircases and plenty of original woodwork.',
      'Homes like these deserve a consistent, careful clean, not a different crew and a different standard every visit. Recurring Crisp Members get the same cleaner whenever possible and a rotating detail task each visit.',
    ],
    notes: [
      { title: 'Woodwork and staircases', body: 'Banisters, trim and built-ins are dusted every visit, and the first deep clean wipes baseboards and details door frames throughout.' },
      { title: 'Formal rooms', body: 'Rooms used mostly for guests still collect dust. Every room on the checklist gets cleaned, used or not.' },
      { title: 'Larger homes', body: 'Many homes here are 3,500 sq ft or more. Over 4,500 sq ft, we price your home with a custom quote.' },
      { title: 'Same cleaner', body: 'Members get the same cleaner whenever possible, someone who learns your home and how you like it.' },
    ],
    nearby: ['the-avenues', 'east-bench', 'foothill', 'capitol-hill'],
    guides: ['recurring-cleaning-service-salt-lake-city', 'what-to-look-for-in-a-house-cleaning-service'],
  },

  'yalecrest': {
    intro: [
      'Yalecrest is a historic district on Salt Lake\'s east side, known for its 1910s to 1930s Tudor Revival, English cottage and bungalow homes on quiet, tree-lined streets. Arched doorways, leaded windows and original tile are part of the charm.',
      'Period homes are lovely to live in and fussy to clean. Crisp uses gentle products on original surfaces, works to the same written checklist every visit, and re-cleans free within 48 hours if anything is missed.',
    ],
    notes: [
      { title: 'Original tile and fixtures', body: 'Vintage bathroom tile and fixtures get non-abrasive cleaners that won\'t scratch or dull them.' },
      { title: 'Leaded and divided-light windows', body: 'Sills and window ledges are detailed on the first deep clean, then dusted every visit.' },
      { title: 'Basements and stairs', body: 'Finished basements count toward your home size and get the full checklist.' },
      { title: 'Typical pricing', body: 'Many Yalecrest homes fall in the 1,500 to 2,500 sq ft band: $300 for the first deep clean, $200 bi-weekly after that.' },
    ],
    nearby: ['east-bench', 'sugar-house', 'foothill', 'liberty-wells'],
    guides: ['hard-water-stains-salt-lake-city', 'deep-cleaning-vs-regular-cleaning'],
  },

  'capitol-hill': {
    intro: [
      'Capitol Hill wraps around the Utah State Capitol and is one of the oldest neighborhoods in the city, including the historic Marmalade District. Expect steep streets, Victorian and pioneer-era homes, newer townhomes and condos, and some of the best views in Salt Lake.',
      'Whether it is a restored historic home or a condo with a view, your price is set by square footage, shown before you book, and locked the moment you do.',
    ],
    notes: [
      { title: 'Historic homes', body: 'Older floors, trim and tile get gentle products and a careful hand.' },
      { title: 'Condos and townhomes', body: 'Most condos fall in the under-1,500 sq ft band: $220 first deep clean, then $160 bi-weekly.' },
      { title: 'Steep driveways, tight parking', body: 'A note in your booking about where to park saves time on the hill.' },
      { title: 'Not home? No problem', body: 'A lockbox or door code works. You pick a 2-hour arrival window and get a photo report when it is done.' },
    ],
    nearby: ['the-avenues', 'federal-heights', 'rose-park'],
    guides: ['what-to-do-before-cleaners-come', 'how-much-does-house-cleaning-cost-salt-lake-city'],
  },

  'cottonwood-heights': {
    intro: [
      'Cottonwood Heights sits at the mouths of Big and Little Cottonwood Canyons and became a city in 2005. Most homes date from the 1960s through the 1990s, many of them split-levels and two-story family homes owned by people who would rather be skiing or on the trails than cleaning.',
      'That is the point of a flat-rate recurring plan: the house stays clean on a schedule you never have to think about, at a price locked for 12 months.',
    ],
    notes: [
      { title: 'Ski season grit', body: 'Winter brings road salt and grit inside. Entry floors get extra care, and salt film on tile comes up with the right cleaner.' },
      { title: 'Family homes', body: 'Kitchens, bathrooms and living areas get the full Crisp Standard every visit, bedrooms included.' },
      { title: 'Split-levels and basements', body: 'Every level counts toward your home size and is cleaned to the same checklist.' },
      { title: 'Weekly or bi-weekly', body: 'Busy households with kids or pets often do best weekly: $145 to $290 per visit by home size.' },
    ],
    nearby: ['holladay', 'sandy', 'millcreek', 'murray'],
    guides: ['how-often-should-i-get-my-house-cleaned', 'how-to-keep-house-clean-between-cleanings'],
  },

  'murray': {
    intro: [
      'Murray sits in the middle of the Salt Lake Valley with its own historic downtown, Murray Park and easy freeway access. Homes range from older bungalows near the historic core to mid-century ramblers and newer subdivisions further out.',
      'Central location means scheduling is simple: pick a date and a 2-hour arrival window, see your flat price, and book in a couple of minutes.',
    ],
    notes: [
      { title: 'Older and newer homes', body: 'The same written checklist applies to a 1920s bungalow and a 2010s two-story. Only the flat price changes with size.' },
      { title: 'Kitchens', body: 'Counters degreased, sink scrubbed, stovetop and range hood cleaned, and the outside of every appliance wiped.' },
      { title: 'Move-in and move-out', body: 'Moving within Murray? A one-time deep clean is priced by size, with oven and fridge interiors free on a first clean.' },
      { title: 'Pets welcome', body: 'Homes with pets are a flat $15 per visit, shown before you book.' },
    ],
    nearby: ['holladay', 'taylorsville', 'south-salt-lake', 'sandy'],
    guides: ['move-out-cleaning-salt-lake-city', 'how-long-does-a-house-cleaning-take'],
  },

  'rose-park': {
    intro: [
      'Rose Park in northwest Salt Lake City was built mostly in the years after World War II, with streets laid out in the shape of a rose. It is a neighborhood of modest ramblers and family homes near the Jordan River Parkway and Rose Park golf course.',
      'Most homes here fall in our smallest size band, which means a flat, affordable price with no hourly surprises: $220 for the first deep clean and $160 per bi-weekly visit after that.',
    ],
    notes: [
      { title: 'Compact kitchens', body: 'Small kitchens get used hard. Counters, sink, stovetop and microwave interior are cleaned every visit.' },
      { title: 'Shared bathrooms', body: 'One or two bathrooms for a busy household means faster buildup. Toilets, tubs and tile are scrubbed every time.' },
      { title: 'Families and pets', body: 'Kids and pets are no problem. Pets add a flat $15 per visit for hair and dander.' },
      { title: 'First clean', body: 'Every new home starts with a deep clean, including the inside of the oven and fridge, free.' },
    ],
    nearby: ['capitol-hill', 'the-avenues', 'south-salt-lake'],
    guides: ['how-much-does-house-cleaning-cost-salt-lake-city', 'is-a-cleaning-service-worth-it'],
  },

  'taylorsville': {
    intro: [
      'Taylorsville became a city in 1996, in the middle of the valley along the Jordan River. Much of it was built in the 1970s and 1980s, so split-levels and ramblers with basements are common, along with newer homes and townhomes.',
      'Family homes here usually land in our middle size bands. Choose your size and frequency and the price is fixed before you book, with up to three bathrooms included.',
    ],
    notes: [
      { title: 'Split-levels', body: 'Every level and landing is part of the standard clean. No extra charge for stairs.' },
      { title: 'Busy family kitchens', body: 'Degreased counters and backsplash, scrubbed sink, cleaned stovetop and microwave every visit.' },
      { title: 'Bedrooms and living areas', body: 'Surfaces dusted top to bottom, beds made, carpets vacuumed and hard floors mopped.' },
      { title: 'Typical pricing', body: '1,500 to 2,500 sq ft: $300 for the first deep clean, $200 bi-weekly, $180 weekly.' },
    ],
    nearby: ['murray', 'west-jordan', 'south-salt-lake'],
    guides: ['what-does-house-cleaning-include', 'how-often-should-i-get-my-house-cleaned'],
  },

  'draper': {
    intro: [
      'Draper sits at the south end of the Salt Lake Valley near the Point of the Mountain, with Corner Canyon\'s trails above it. Much of the city is newer construction: larger homes with open floor plans, high ceilings and plenty of bathrooms.',
      'Bigger homes are where flat pricing matters most. Your rate comes from your square footage and is shown before you book. Up to three full bathrooms are included, each extra bathroom is $20, and homes over 4,500 square feet get a custom quote.',
    ],
    notes: [
      { title: 'Open floor plans', body: 'Big shared spaces show dust and smudges fast. Surfaces, glass tables and light switches are wiped every visit.' },
      { title: 'More bathrooms', body: 'Four or five bathrooms is common here. The +$20 per bathroom beyond three is shown up front.' },
      { title: 'Trail dust', body: 'Corner Canyon riders and hikers bring the mountain home. Entry floors get extra attention.' },
      { title: 'Larger-home pricing', body: '3,500 to 4,500 sq ft: $480 first deep clean, then $320 bi-weekly or $290 weekly.' },
    ],
    nearby: ['sandy', 'cottonwood-heights', 'west-jordan'],
    guides: ['what-to-look-for-in-a-house-cleaning-service', 'how-long-does-a-house-cleaning-take'],
  },

  'west-jordan': {
    intro: [
      'West Jordan is a large, growing city on the west side of the valley, with many newer subdivisions of family homes alongside older neighborhoods closer to the Jordan River.',
      'New homes still need real cleaning, especially kitchens and bathrooms that get used every day by a busy family. Crisp keeps it simple: a flat price by size, a 2-hour arrival window you choose, and a photo report after every clean.',
    ],
    notes: [
      { title: 'Newer family homes', body: 'Three or more bathrooms is common. Up to three are included; each extra is $20 per visit.' },
      { title: 'Moving in?', body: 'A move-in deep clean before the boxes arrive is priced by size, with oven and fridge interiors free on your first clean.' },
      { title: 'Kids and pets', body: 'Weekly plans suit high-traffic homes: $145 to $290 per visit by size.' },
      { title: 'Guarantee', body: 'If anything is missed, tell us within 48 hours and we re-clean it free. Still not right? That clean is free.' },
    ],
    nearby: ['taylorsville', 'draper', 'sandy'],
    guides: ['move-out-cleaning-salt-lake-city', 'how-to-keep-house-clean-between-cleanings'],
  },

  'sandy': {
    intro: [
      'Sandy spreads across the southeast valley from Dimple Dell Regional Park to the foot of Little Cottonwood Canyon. Most neighborhoods were built from the 1970s through the 2000s, so two-story homes and split-levels with basements are the norm.',
      'For family homes that size, a flat recurring rate beats hourly billing that creeps up. You see your exact price before you book, and Crisp Members keep that price locked for 12 months.',
    ],
    notes: [
      { title: 'Basements and bonus rooms', body: 'Every finished level counts toward your home size and gets the full checklist.' },
      { title: 'Canyon season', body: 'Ski and trail season mean more grit at the door. Entry floors get extra care.' },
      { title: 'Membership perks', body: 'The same cleaner whenever possible, priority rescheduling, and one rotating detail task each visit.' },
      { title: 'Typical pricing', body: '2,500 to 3,500 sq ft: $390 for the first deep clean, $260 bi-weekly, $235 weekly.' },
    ],
    nearby: ['draper', 'cottonwood-heights', 'murray', 'west-jordan'],
    guides: ['recurring-cleaning-service-salt-lake-city', 'is-a-cleaning-service-worth-it'],
  },

  'south-salt-lake': {
    intro: [
      'South Salt Lake is a small city just south of Salt Lake City, with older single-family homes on its side streets and a growing number of apartments, condos and townhomes along State Street and the S-Line.',
      'Smaller homes deserve the same standard as big ones. Every clean follows the same written checklist, and your price is a flat rate by size: most condos and townhomes here are $220 for the first deep clean and $160 bi-weekly after that.',
    ],
    notes: [
      { title: 'Condos and townhomes', body: 'Compact kitchens and bathrooms get the full Crisp Standard: counters degreased, glass streak-free, floors vacuumed and mopped.' },
      { title: 'Older homes', body: 'Original floors and tile get gentle products and a careful hand.' },
      { title: 'Not home during the day?', body: 'Most people leave a lockbox or door code. You get a photo report of each room when the clean is done.' },
      { title: 'Move-in and move-out', body: 'Renting? A one-time deep clean helps with the deposit walkthrough, with oven and fridge interiors free on a first clean.' },
    ],
    nearby: ['liberty-wells', 'sugar-house', 'millcreek', 'murray'],
    guides: ['move-out-cleaning-salt-lake-city', 'how-much-does-house-cleaning-cost-salt-lake-city'],
  },
}
