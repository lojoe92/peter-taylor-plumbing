// All the facts and words for the site live here. Change them, then run: npm run build
export const site = {
  url: 'https://petertaylorplumbing.com',
  name: 'Peter Taylor Plumbing and Gas',
  phone: '0408 229 135',
  tel: '+61408229135',
  email: 'p_plumin@bigpond.net.au',
  licence: '97697C',
  analytics: 'G-ZEFS9E7VBF',
  reviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJ2aVkeaieGGsRSpX78iaiS-A',
  mapUrl: 'https://www.google.com/maps?cid=16162189975918187850',
  // Update these two when new Google reviews come in.
  rating: '5.0',
  reviewCount: 10,
  suburbs: ['Lake Albert', 'Tatton', 'Kooringal', 'Bourkelands', 'Lloyd', 'Tolland', 'Turvey Park', 'Mount Austin', 'Glenfield Park', 'Central Wagga'],
};

// Exact words from real Google reviews. Never edit or invent these.
export const quotes = {
  dean: ['Peter arrived at the time he said he would.', 'Dean Smith'],
  monique: ['Peter has helped us with all of our plumbing needs.', 'Monique Smith'],
  jeannine: ['…a shower that has been crook for years, in 5 minutes.', 'Jeannine Delemare'],
  barry: ['Very prompt service came when he said he would.', 'Barry Hutchinson'],
  dean2: ['…he completed the job in the time he said he would…', 'Dean Smith'],
};

export const pages = {
  home: { path: '', nav: 'Home', title: 'Plumber Wagga Wagga | Peter Taylor Plumbing & Gas', description: 'Local plumber and gas fitter in Wagga Wagga with over 40 years in the trade. Blocked drains, hot water, gas and repairs. Free quotes. Call Pete on 0408 229 135.' },
  drains: { path: 'blocked-drains-wagga/', nav: 'Blocked drains', title: 'Blocked Drains Wagga Wagga | Peter Taylor Plumbing', description: 'Blocked drain or toilet in Wagga Wagga? Pete can clear it, then put a camera down to find the cause. Free quotes before he starts. Call Pete on 0408 229 135.' },
  gas: { path: 'gas-fitter-wagga/', nav: 'Gas fitting', title: 'Gas Fitter Wagga Wagga | Peter Taylor Plumbing & Gas', description: 'Licensed gas fitter in Wagga Wagga for cooktops, heaters, barbecues and gas pipe repairs. Over 40 years in the trade. Free quotes. Call Pete on 0408 229 135.' },
  hotwater: { path: 'hot-water-wagga/', nav: 'Hot water', title: 'Hot Water Repairs Wagga Wagga | Peter Taylor Plumbing', description: 'No hot water in Wagga Wagga, or a leaking unit? Pete repairs, replaces and installs hot water units. Free quotes before he starts. Call Pete on 0408 229 135.' },
  roof: { path: 'roof-repairs-wagga/', nav: 'Roof repairs', title: 'Roof and Gutter Repairs Wagga | Peter Taylor Plumbing', description: 'Leaking metal roof or overflowing gutters in Wagga Wagga? Pete fixes metal roofs and repairs or replaces guttering. Free quotes. Call 0408 229 135.' },
  reviews: { path: 'reviews/', nav: 'Reviews', title: 'Reviews | Peter Taylor Plumbing & Gas, Wagga Wagga', description: 'Read what Wagga Wagga locals say about Peter Taylor Plumbing and Gas, or leave a Google review of your own. Need a plumber? Call Pete on 0408 229 135.' },
  privacy: { path: 'privacy/', nav: 'Privacy', title: 'Privacy and Cookies | Peter Taylor Plumbing & Gas', description: 'What this website collects when you send a message or visit, how cookies and Google Analytics are used, and how to ask about your details.' },
};

const suburbsAnswer = ['Which suburbs does Pete cover?', 'He is based in Lake Albert and works across Wagga Wagga, including Tatton, Kooringal, Bourkelands, Tolland and Turvey Park.'];
const costAnswer = ['How much will it cost?', 'It depends on the job. Call Pete, tell him what is happening, and he can give you a free quote.'];

// Confirmed 24 December 2026: he services and repairs evaporative coolers but doesn't install them, and doesn't work on other air conditioning.
// He puts in new sprinkler systems and repairs existing ones. Both are on the home page.
export const services = {
  drains: {
    h1: 'Blocked drains in Wagga Wagga',
    intro: 'Toilet backing up or a drain overflowing? Call Pete. He can clear it, then put a camera down to find out why it blocked.',
    image: ['drain-cable', 'Pete feeding a drain cable into an outdoor drain', '40% 40%'],
    signsTitle: 'Signs of a blocked drain',
    signs: ['Water drains slowly from the sink or shower', 'The toilet rises or gurgles when you flush', 'The outside drain overflows', 'There is a bad smell near a drain'],
    does: [
      ['Clear the blockage', 'He uses a drain machine that runs a steel cable down the pipe to break up what is stuck.'],
      ['Look inside with a camera', 'A camera shows whether the cause is tree roots, a broken pipe or a build up, so you know what needs fixing.'],
      ['Fix the pipe', 'If a pipe is damaged, Pete can quote you for the repair.'],
    ],
    image2: ['drain-machine', "Pete's drain machine beside an outdoor drain"],
    quote: 'barry',
    faqs: [costAnswer, ['What should I do until Pete arrives?', 'Stop using water in the house, including the washing machine and dishwasher. Keep children and pets away from any overflow.'], suburbsAnswer],
    also: ['gas', 'hotwater', 'roof'],
  },
  gas: {
    h1: 'Gas fitter in Wagga Wagga',
    intro: 'Cooktops, heaters, barbecues and gas pipes, repaired and connected by a licensed plumber and gas fitter.',
    image: ['gas-cooktop', 'Pete working on a gas cooktop in a kitchen', '60% 40%'],
    signsTitle: 'Call Pete when',
    signs: ['A burner has a weak or yellow flame', 'The gas heater will not start or stay lit', 'You need a cooktop or barbecue connected', 'You want a gas pipe repaired or moved'],
    does: [
      ['Repair gas appliances', 'Cooktops, heaters and hot water units that have stopped working properly.'],
      ['Supply and install', 'Need a new cooktop or stove? Pete can help with that.'],
      ['Repair gas pipes', 'He repairs water and gas pipes at homes around Wagga Wagga.'],
    ],
    image2: ['gas-valve', 'Pete adjusting a gas control valve'],
    quote: 'monique',
    faqs: [['Can I connect a gas appliance myself?', "No. In NSW, gas fitting has to be done by someone licensed for it. Pete's licence number is 97697C."], costAnswer, suburbsAnswer],
    also: ['drains', 'hotwater', 'roof'],
  },
  hotwater: {
    h1: 'Hot water repairs in Wagga Wagga',
    intro: 'No hot water, or a unit that leaks? Call Pete. He repairs and installs hot water units.',
    image: ['hot-water-unit', 'Pete repairing an outdoor hot water unit', '55% 40%'],
    signsTitle: 'Signs your unit needs work',
    signs: ['There is no hot water at all', 'It runs out faster than it used to', 'Water is pooling around the unit', 'The water is rusty or discoloured'],
    does: [
      ['Find the fault', 'He checks the unit and tells you whether a repair makes sense.'],
      ['Repair it', 'Many faults come down to a single part, such as a valve or thermostat.'],
      ['Replace it', 'If the unit is finished, Pete can quote for a new one and install it.'],
    ],
    image2: ['gas-valve', 'Pete adjusting the valve on a hot water unit'],
    quote: 'dean2',
    faqs: [['Should I repair or replace it?', 'It depends on the age of the unit and the fault. A leaking tank usually means a replacement, while a faulty valve can often be repaired.'], costAnswer, suburbsAnswer],
    also: ['drains', 'gas', 'roof'],
  },
  // Confirmed on his old site: repair and replacement of leaking metal roofing, and guttering installation, maintenance and repairs.
  // Confirmed 24 December 2026: he mainly fixes metal roofs. He doesn't clean gutters. Don't mention gutter cleaning or tiled roofs on the site.
  roof: {
    h1: 'Roof and gutter repairs in Wagga Wagga',
    intro: 'Metal roof leaking, or gutters spilling over? Call Pete. He fixes metal roofs, and repairs and replaces guttering.',
    image: ['pete-toolbox', 'Pete walking across a lawn with his toolbox', '50% 22%'],
    signsTitle: 'Signs you need a repair',
    signs: ['There is a new stain on the ceiling after rain', 'Water drips inside when it rains', 'Gutters overflow or leak at the joins', 'Gutters are rusty, sagging or pulling away'],
    does: [
      ['Repair a leaking metal roof', 'He repairs metal roofing that lets water in.'],
      ['Replace damaged roofing', "If the metal is too far gone to repair, he can quote to replace it."],
      ['Fix or fit gutters', 'He repairs guttering, and installs new gutters when the old ones are finished.'],
    ],
    image2: ['pete-in-car', "Pete smiling from the driver's window"],
    quote: 'dean',
    faqs: [
      ['What should I do if the roof is leaking now?', "Put a bucket under the drip and move furniture out of the way. Stay off the roof, especially when it's wet. If water is near lights or power points, don't touch them, and call an electrician."],
      costAnswer, suburbsAnswer],
    also: ['drains', 'gas', 'hotwater'],
  },
};

// Pages for Google Ads only. They are hidden from search results so they don't compete with the real pages.
// Pete confirmed on 24 December 2026 that he always gives a price before he starts.
export const landings = {
  adPlumber: { path: 'quote/', title: 'Need a Plumber in Wagga? | Peter Taylor Plumbing & Gas', description: 'Call Pete on 0408 229 135 for a free quote. Over 40 years in plumbing and gas fitting, based in Lake Albert.',
    h1: 'Need a plumber in Wagga Wagga?', intro: 'Call Pete. He has over 40 years in the trade and gives free quotes.', image: ['pete-clearing-drain', 'Pete clearing a blocked outdoor drain with a drain machine', '50% 40%'] },
  adDrains: { path: 'quote/blocked-drains/', title: 'Blocked Drain in Wagga? | Peter Taylor Plumbing & Gas', description: 'Blocked drain or toilet in Wagga Wagga? Call Pete on 0408 229 135 for a free quote before any work starts.',
    h1: 'Blocked drain in Wagga Wagga?', intro: 'Call Pete. He can clear it, then put a camera down to find out why it blocked.', image: ['pete-clearing-drain', 'Pete clearing a blocked outdoor drain with a drain machine', '50% 40%'] },
  adGas: { path: 'quote/gas-fitter/', title: 'Need a Gas Fitter in Wagga? | Peter Taylor Plumbing & Gas', description: 'Licensed gas fitter in Wagga Wagga. Call Pete on 0408 229 135 for a free quote before any work starts.', gasLeakAlert: true,
    h1: 'Need a gas fitter in Wagga Wagga?', intro: 'Call Pete. He is a licensed plumber and gas fitter for cooktops, heaters and gas pipes.', image: ['gas-cooktop', 'Pete working on a gas cooktop in a kitchen', '60% 40%'] },
  adHotwater: { path: 'quote/hot-water/', title: 'No Hot Water in Wagga? | Peter Taylor Plumbing & Gas', description: 'No hot water in Wagga Wagga? Call Pete on 0408 229 135 for a free quote before any work starts.',
    h1: 'No hot water in Wagga Wagga?', intro: 'Call Pete. He repairs and replaces hot water units, and gives free quotes.', image: ['hot-water-unit', 'Pete repairing an outdoor hot water unit', '55% 40%'] },
};
