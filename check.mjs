// Quick safety checks. Run with: npm test
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { pages, landings, site } from './src/content.mjs';

const out = process.argv[2] || 'public';
let bad = 0;
const fail = (p, m) => { bad++; console.error(`FAIL ${p}: ${m}`); };
const titles = new Set();
for (const page of [...Object.values(pages), ...Object.values(landings)]) {
  const file = `${page.path}index.html`, html = readFileSync(join(out, file), 'utf8');
  if ((html.match(/<h1[ >]/g) || []).length !== 1) fail(file, 'needs exactly one h1');
  if (page.title.length > 60) fail(file, `title is ${page.title.length} characters, keep it to 60`);
  if (page.description.length < 70 || page.description.length > 160) fail(file, `description is ${page.description.length} characters, keep it between 70 and 160`);
  if (titles.has(page.title)) fail(file, 'title is used twice');
  titles.add(page.title);
  for (const t of html.match(/href="tel:[^"]*"/g)) if (!['tel:+61408229135', 'tel:1800427532', 'tel:000'].some((x) => t === `href="${x}"`)) fail(file, `unexpected phone link ${t}`);
  if (!html.includes(site.reviewUrl) && ['', 'reviews/'].includes(page.path)) fail(file, 'review link is missing');
  if (Object.values(landings).includes(page) && !html.includes('noindex')) fail(file, 'ad pages must be hidden from search');
  if (/undefined|\[PETE|—/.test(html)) fail(file, 'placeholder, undefined value or long dash left in the page');
  for (const m of html.matchAll(/<img(?![^>]*\salt=)[^>]*>/g)) fail(file, `image without alt text: ${m[0].slice(0, 80)}`);
  for (const [, u] of html.matchAll(/(?:href|src|action)="([^"#]+)"/g)) {
    if (/^(https?:|tel:|mailto:)/.test(u) || (out === 'preview' && u.endsWith('send.php'))) continue;
    let t = normalize(join(out, dirname(file), u.split('?')[0]));
    if (existsSync(t) && statSync(t).isDirectory()) t = join(t, 'index.html');
    if (!existsSync(t)) fail(file, `broken link ${u}`);
  }
}
console.log(bad ? `${bad} problem(s)` : `All checks passed for ${out}/`);
process.exit(bad ? 1 : 0);
