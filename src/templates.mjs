import { site, pages, landings, quotes, services } from './content.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const call = (text) => `<a class="btn call" href="tel:${site.tel}">${text}</a>`;
const review = () => `<a class="btn review" href="${esc(site.reviewUrl)}" rel="noopener">Leave a Google review</a>`;
const star = '<svg aria-hidden="true" viewBox="0 0 24 24" width="44" height="44" fill="#F2A900"><path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3 1.8 9.3l7.1-.9z"/></svg>';

// Every photo in src/img has a 480 and an 800 pixel version.
const ratio = { 'pete-clearing-drain': 1067, 'drain-cable': 533, 'gas-valve': 1067, 'hot-water-unit': 600, 'pete-toolbox': 1067, 'pete-in-car': 600, 'drain-machine': 600, 'gas-cooktop': 533 };

export function render(key, ctx) {
  const { root, v, preview } = ctx;
  const ad = landings[key];
  const page = ad || pages[key];
  const to = (k) => `${root}${pages[k].path}` || './';
  const pic = (name, alt, { cls = '', sizes = '(max-width:860px) 100vw, 560px', pos = '', first = false } = {}) =>
    `<img${cls ? ` class="${cls}"` : ''} src="${root}img/${name}-800.webp" srcset="${root}img/${name}-480.webp 480w, ${root}img/${name}-800.webp 800w" sizes="${sizes}" width="800" height="${ratio[name]}" alt="${esc(alt)}"${pos ? ` style="object-position:${pos}"` : ''} ${first ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
  const quote = (id) => `<figure><blockquote>“${esc(quotes[id][0])}”</blockquote><figcaption>${esc(quotes[id][1])}, Google review</figcaption></figure>`;
  const smallStars = `<span class="ministars" role="img" aria-label="5 out of 5 stars">${star.replace('width="44" height="44"', 'width="22" height="22"').repeat(5)}</span>`;
  const proof = ad ? `<p class="proof">${smallStars}<strong>${site.rating} from ${site.reviewCount} Google reviews</strong></p>` : `<p class="proof"><a href="${to('reviews')}">${site.rating} from ${site.reviewCount} Google reviews</a>. <span class="nowrap">Licence No. ${site.licence}.</span></p>`;
  const links = ['drains', 'gas', 'hotwater', 'roof', 'reviews'].map((k) => `<a href="${to(k)}"${k === key ? ' aria-current="page"' : ''}>${pages[k].nav}</a>`).join('');

  const hero = ({ h1, intro, image, big }) => `
<section class="hero${big ? ' big' : ''}"><div class="inner">
<div class="words">
<h1>${h1}</h1>
<p>${esc(intro)}</p>
<a class="bigcall" href="tel:${site.tel}">Call Pete for a free quote <b>${site.phone}</b></a>
${proof}
</div>
${pic(image[0], image[1], { pos: image[2], first: true, sizes: '(max-width:860px) 100vw, 590px' })}
</div></section>`;

  const gasAlert = `<section class="alert"><p class="wrap"><strong>Smell gas right now?</strong> Don't use switches or flames. Get everyone outside, then call the gas leak line on <a class="nowrap" href="tel:1800427532">1800 427 532</a>, any time. If anyone is in danger, call <a href="tel:000">000</a>.</p></section>`;

  const form = `<div class="card">
<form action="${root}send.php" method="post" data-enquiry>
${ad ? '<h2>Rather Pete called you?</h2>\n<p>Leave your number. It takes about 30 seconds.</p>' : "<h2>Can't call right now?</h2>\n<p>Send Pete a message and he can call you back.</p>"}
<label>Your name<input name="name" type="text" autocomplete="name" maxlength="80" required></label>
<label>Phone number<input name="phone" type="tel" autocomplete="tel" maxlength="30" required></label>
<label>What needs fixing?<textarea name="message" rows="${ad ? 2 : 3}" maxlength="1500" required></textarea></label>
<div class="hp" aria-hidden="true"><label>Leave this empty<input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>
<input name="started" type="hidden" value=""><input name="page" type="hidden" value="/${page.path}">
<p class="error" role="alert" hidden></p>
<button class="btn send" type="submit">${ad ? 'Ask Pete to call me' : 'Send to Pete'}</button>
<p class="small">We only use your details to help with your enquiry. See our <a href="${to('privacy')}">privacy page</a>.</p>
</form>
<div class="done" tabindex="-1" hidden>
<h2>${preview ? 'Preview only' : 'Sent to Pete'}</h2>
<p>${preview ? 'This is what people see after they send the form. Nothing was sent from this preview.' : "If it can't wait, call him now."}</p>
${call(`Call ${site.phone}`)}
</div>
</div>`;

  const faq = ([q, a]) => `<details class="q" open><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`;

  let body;
  if (ad) {
    const jobs = ['Blocked drains and toilets', 'Drain camera inspections', 'No hot water', 'New hot water units', 'Gas cooktops and heaters', 'Gas and water pipe repairs', 'Leaking taps and toilets', 'Metal roof and gutter repairs'];
    const facts = [['Over 40 years', 'in plumbing and gas fitting'], ['Free quotes', 'before any work starts'], ['Licensed', `plumber and gas fitter, No.&nbsp;${site.licence}`], ['Local', 'based in Lake Albert, Wagga&nbsp;Wagga']];
    const steps = [["Tell Pete what's wrong.", 'A quick description is enough.'], ['Get a free quote.', 'You know the price before he starts.'], ['Pete fixes it.', 'He comes fully equipped for the job.']];
    body = `${hero({ h1: ad.h1.replace('Wagga Wagga', 'Wagga&nbsp;Wagga'), intro: ad.intro, image: ad.image })}
${ad.gasLeakAlert ? gasAlert : ''}
<section class="facts pale"><ul class="wrap">${facts.map(([a, b]) => `<li><strong>${a}</strong>${b}</li>`).join('')}</ul></section>
<section class="band"><div class="wrap split">
<div class="stack"><h2>Jobs Pete can sort out</h2><ul class="lines two">${jobs.map((x) => `<li>${x}</li>`).join('')}</ul><p>Not on the list? Call and ask. Pete will tell you straight away if it's a job for him.</p>${call(`Call ${site.phone}`)}</div>
${form}
</div></section>
<section class="band pale"><div class="wrap"><h2>What Wagga locals say about Pete</h2><div class="quotes boxed">${['dean', 'monique', 'barry'].map(quote).join('')}</div></div></section>
<section class="band"><div class="wrap split middle">
${pic('pete-in-car', "Pete smiling from the driver's window", { cls: 'photo' })}
<div class="stack"><h2>What happens when you call</h2><ol class="steps">${steps.map(([a, b]) => `<li><span><strong>${a}</strong> ${b}</span></li>`).join('')}</ol></div>
</div></section>`;
  } else if (key === 'home') {
    const job = (k, img, alt, text) => `<a class="job" href="${to(k)}">${pic(img, alt, { sizes: '(max-width:860px) 100vw, 370px' })}<strong>${pages[k].nav}</strong><span>${text}</span></a>`;
    body = `${hero({ h1: 'Plumber in Wagga&nbsp;Wagga', intro: 'All your maintenance plumbing needs, including leaking pipes, blocked drains, gas, hot water and repairs. Pete has over 40 years in the trade and gives free quotes.', image: ['pete-clearing-drain', 'Pete clearing a blocked outdoor drain with a drain machine', '50% 40%'], big: true })}
<section class="band"><div class="wrap">
<h2>What do you need fixed?</h2>
<div class="three">
${job('drains', 'drain-machine', 'Drain machine with its cable running into an outdoor drain', 'Slow sinks, blocked toilets and overflowing drains. Pete can clear the blockage and put a camera down to find the cause.')}
${job('gas', 'gas-cooktop', 'Pete working on a gas cooktop in a kitchen', 'Cooktops, heaters, barbecues and gas pipe repairs, by a licensed plumber and gas fitter.')}
${job('hotwater', 'hot-water-unit', 'Pete repairing an outdoor hot water unit', 'No hot water, leaking units and replacements. Pete repairs and installs hot water units.')}
</div>
<div class="more">
<div><h3>Evaporative coolers</h3><p>Pete services and repairs evaporative coolers. He doesn't install new ones.</p></div>
<div><h3>Sprinkler systems</h3><p>Need a new sprinkler system, or the old one fixed? Pete does both.</p></div>
</div>
<p class="also">Pete can also update your bathroom and kitchen tapware and fixtures, supplied and installed, and replace toilets. He fixes leaking taps, toilets and water pipes, and does <a href="${to('roof')}"><b>roof repairs and guttering</b></a> and the plumbing for kitchen and bathroom renovations. Not sure if it's a job for Pete? <a href="tel:${site.tel}"><b>Call and ask</b></a>.</p>
</div></section>
<section class="band pale"><div class="wrap split middle">
${pic('pete-in-car', "Pete smiling from the driver's window", { cls: 'photo' })}
<div class="stack">
<h2>Meet Pete</h2>
<p>Peter Taylor has worked in plumbing and gas fitting for over 40 years, and has spent more than 25 years of that helping people around Wagga Wagga. He's based in Lake Albert.</p>
<p>He comes fully equipped, and takes on jobs from a dripping tap to a new hot water unit.</p>
${call(`Call Pete on ${site.phone}`)}
</div>
</div></section>
<section class="band"><div class="wrap">
<h2>What locals say</h2>
<div class="quotes">${['dean', 'monique', 'barry'].map(quote).join('')}</div>
<div class="ask row"><p>Has Pete done a job for you?</p>${review()}</div>
</div></section>
<section class="band pale"><div class="wrap split">
<div class="stack">
<h2>Where Pete works</h2>
<p>Pete is based in Lake Albert and works across Wagga Wagga, including:</p>
<ul class="suburbs">${site.suburbs.map((s) => `<li>${s}</li>`).join('')}</ul>
</div>
${form}
</div></section>`;
  } else if (key === 'privacy') {
    // Keep this true: if the form, email service or tracking changes, change these words and the date.
    body = `
<section class="band"><div class="wrap"><div class="stack policy">
<h1>Privacy and cookies</h1>
<p>This page explains what happens to your details when you use this website, which is run by ${site.name}. Last updated 23 December 2026.</p>
<h2>When you send a message</h2>
<p>The form asks for your name, phone number and what needs fixing. We use these to reply to you, quote and do the work. We don't sell them or add you to a mailing list.</p>
<p>Your message is emailed to us through Brevo, an email service based in France, so it may be stored overseas. A copy is also kept on our web server in case the email fails. That copy is deleted after about a year.</p>
<p>To stop spam, the form also keeps a scrambled version of your internet address for a short time.</p>
<h2>When you visit</h2>
<p>We use Google Analytics to see how many people visit, which pages they read, and whether they tap to call, send the form or open our review link. It sets cookies, which are small files saved by your browser, and collects things like your device type, rough location and how you found us. We also use it to see how well our Google ads work. We don't send Google your name, phone number or message.</p>
<p>Google may store this information overseas. Read <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses information from sites that use its services</a>.</p>
<h2>Turning cookies off</h2>
<p>You can block or delete cookies in your browser settings, or install <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">Google's Analytics opt-out add-on</a>. This website works the same without them.</p>
<h2>Other websites</h2>
<p>If you leave a review, you do that on Google, and Google's privacy policy applies.</p>
<h2>Your details</h2>
<p>To see, correct or delete the details we hold about you, or to raise a concern, email <a href="mailto:${site.email}">${site.email}</a> or call <a class="nowrap" href="tel:${site.tel}">${site.phone}</a>.</p>
</div>
</div></section>`;
  } else if (key === 'reviews') {
    body = `
<section class="hero"><div class="inner">
<div class="words">
<h1>How did Pete go?</h1>
<p>A short Google review helps other people in Wagga find him. A sentence about the job is plenty.</p>
<div class="stars">${star.repeat(5)}</div>
${review()}
<p class="proof">It opens Google. You'll need to be signed in to a Google account.</p>
</div>
${pic('pete-toolbox', 'Pete walking across a lawn with his toolbox', { pos: '50% 22%', first: true, sizes: '(max-width:860px) 100vw, 590px' })}
</div></section>
<section class="band"><div class="wrap">
<h2>${site.rating} from ${site.reviewCount} Google reviews</h2>
<div class="quotes ruled">${['dean', 'monique', 'jeannine', 'barry'].map(quote).join('')}</div>
</div></section>
<section class="band pale"><div class="wrap row"><h2>Need a plumber?</h2>${call(`Call Pete on ${site.phone}`)}</div></section>`;
  } else {
    const s = services[key];
    body = `${hero({ h1: s.h1.replace('Wagga Wagga', 'Wagga&nbsp;Wagga'), intro: s.intro, image: s.image })}
${s.gasLeakAlert ? gasAlert : ''}
<section class="band"><div class="wrap split">
<div class="stack"><h2>${s.signsTitle}</h2><ul class="lines">${s.signs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
<div class="stack"><h2>What Pete can do</h2>${s.does.map(([a, b]) => `<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}${call(`Call ${site.phone}`)}</div>
</div></section>
<section class="band pale"><div class="wrap split middle">
${pic(s.image2[0], s.image2[1], { cls: 'photo' })}
<div class="one">${quote(s.quote)}<p><a href="${to('reviews')}"><b>Read more reviews</b></a></p></div>
</div></section>
<section class="band"><div class="wrap split">
<div class="stack"><h2>Common questions</h2><div>${s.faqs.map(faq).join('')}</div><p>Pete also does ${s.also.map((k) => `<a href="${to(k)}"><b>${pages[k].nav.toLowerCase()}</b></a>`).join(', ').replace(/, (?=[^,]*$)/, ' and ')}.</p></div>
${form}
</div></section>`;
  }

  const url = `${site.url}/${page.path}`;
  const business = {
    '@context': 'https://schema.org', '@type': 'Plumber', '@id': `${site.url}/#business`, name: site.name, url: `${site.url}/`, telephone: site.tel, email: site.email,
    image: `${site.url}/img/share.jpg`, hasMap: site.mapUrl,
    address: { '@type': 'PostalAddress', addressLocality: 'Lake Albert', addressRegion: 'NSW', postalCode: '2650', addressCountry: 'AU' },
    areaServed: { '@type': 'City', name: 'Wagga Wagga' },
  };
  const data = services[key]
    ? { '@context': 'https://schema.org', '@type': 'Service', name: services[key].h1, url, areaServed: 'Wagga Wagga NSW', provider: { '@type': 'Plumber', '@id': `${site.url}/#business`, name: site.name, telephone: site.tel } }
    : business;
  const mark = `<img src="${root}img/mark.webp" alt="" width="44" height="44"><span>Peter Taylor <small>Plumbing and Gas</small></span>`;
  const bar = key === 'reviews' ? review() : call(`Call ${site.phone}`);

  return `<!doctype html>
<html lang="en-AU"${preview ? ' data-preview="1"' : ` data-ga="${site.analytics}"`}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${preview || ad ? '<meta name="robots" content="noindex, nofollow">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#0B2F52">
<link rel="preload" href="${root}fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}css/site.css?v=${v}">
<link rel="icon" href="${root}favicon.png" type="image/png">
<link rel="apple-touch-icon" href="${root}apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}/img/share.jpg">
<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<script src="${root}js/site.js?v=${v}" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
${ad ? `<div class="brand">${mark}</div>` : `<a class="brand" href="${to('home')}">${mark}</a>`}
${ad ? '' : `<nav class="nav" aria-label="Main">${links}</nav>`}
<a class="btn call" href="tel:${site.tel}">Call ${site.phone}</a>
${ad ? '' : `<details class="menu"><summary>Menu</summary><nav aria-label="Phone menu">${links}</nav></details>`}
</div></header>
<main id="main">${body}
</main>
${ad ? `<footer class="foot close"><div class="wrap">
<h2>Ready to get it fixed?</h2>
<a class="bigcall" href="tel:${site.tel}">Call Pete for a free quote <b>${site.phone}</b></a>
<p>${site.name}, Lake Albert, Wagga Wagga NSW 2650. Licence No. ${site.licence}.<br><a href="${to('home')}">Full website</a> <a href="${to('privacy')}">Privacy</a></p>
</div></footer>` : `<footer class="foot"><div class="wrap">
<div><a class="num" href="tel:${site.tel}">${site.phone}</a><a href="mailto:${site.email}">${site.email}</a></div>
<div>${site.name}<br>Lake Albert, Wagga Wagga NSW 2650<br>Licence No. ${site.licence}</div>
<ul><li><a href="${to('drains')}">Blocked drains Wagga</a></li><li><a href="${to('gas')}">Gas fitter Wagga</a></li><li><a href="${to('hotwater')}">Hot water Wagga</a></li><li><a href="${to('roof')}">Roof repairs Wagga</a></li><li><a href="${to('reviews')}">Reviews</a></li><li><a href="${to('privacy')}">Privacy and cookies</a></li></ul>
</div></footer>`}
<div class="bar">${bar}</div>
</body>
</html>
`;
}

export const simplePage = ({ root, v, title, h1, text, extraHead = '', link }) => `<!doctype html>
<html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title>${extraHead}<link rel="stylesheet" href="${root}css/site.css?v=${v}"></head>
<body><main class="band"><div class="wrap stack"><h1 style="font-size:42px;line-height:1.1;color:#0B2F52">${h1}</h1><p>${text}</p>${link}</div></main></body></html>
`;
