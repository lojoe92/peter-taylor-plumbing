// Builds the whole site into public/. No packages needed, just Node 20 or newer.
//   npm run build      the real site
//   npm run preview    the same site for GitHub Pages: hidden from Google, form switched off
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname } from 'node:path';
import { pages, landings, site } from './src/content.mjs';
import { render, simplePage } from './src/templates.mjs';

const preview = process.argv.includes('--preview');
const out = preview ? 'preview' : 'public';
const v = createHash('sha1').update(readFileSync('src/css/site.css')).update(readFileSync('src/js/site.js')).digest('hex').slice(0, 8);
const write = (file, text) => { mkdirSync(dirname(`${out}/${file}`), { recursive: true }); writeFileSync(`${out}/${file}`, text); };
const rootFor = (path) => '../'.repeat(path.split('/').length - 1);

rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const dir of ['css', 'js', 'img', 'fonts']) cpSync(`src/${dir}`, `${out}/${dir}`, { recursive: true });
cpSync('static', out, { recursive: true, filter: (f) => !(preview && /(\.php|\.htaccess)$/.test(f)) });

for (const [key, page] of Object.entries({ ...pages, ...landings })) write(`${page.path}index.html`, render(key, { root: rootFor(page.path), v, preview }));

const r = site.reviewUrl.replace(/&/g, '&amp;');
write('review/index.html', simplePage({ root: '../', v, title: 'Leave a review', h1: 'Opening Google reviews', text: 'If nothing happens, use the button.', extraHead: `<meta http-equiv="refresh" content="0; url=${r}">`, link: `<a class="btn review" href="${r}">Leave a Google review</a>` }));
// The not found page can appear at any address, so its links start from the top of the site.
write('404.html', simplePage({ root: preview ? './' : '/', v, title: 'Page not found', h1: "That page isn't here", text: 'It may have moved. Pete is still easy to reach.', link: `<a class="btn call" href="tel:${site.tel}">Call ${site.phone}</a><p><a href="${preview ? './' : '/'}">Go to the home page</a></p>` }));

if (preview) {
  write('robots.txt', 'User-agent: *\nDisallow: /\n');
  write('.nojekyll', '');
} else {
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(pages).map((p) => `<url><loc>${site.url}/${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
}
console.log(`Built ${Object.keys(pages).length} pages and ${Object.keys(landings).length} ad pages into ${out}/`);
