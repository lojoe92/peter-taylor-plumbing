# Peter Taylor Plumbing website

A small, fast, plain website for a plumber in Wagga Wagga. Its only jobs are to get people to **call 0408 229 135** or **leave a Google review**.

## How it works
- `src/content.mjs` holds every fact, page title, description and service text. Most edits happen here.
- `src/templates.mjs` turns that into pages. `src/css/site.css` is the only stylesheet.
- `static/` is copied as is: `send.php` (the form), `.htaccess` (redirects, caching), icons.
- `npm run build` writes the finished site to `public/`. **Commit `public/` too**, because Cloudways serves it directly.
- `npm test` builds both versions and runs the checks. Always run it before committing. There are no packages to install.

## Common changes
- **New Google reviews:** update `rating` and `reviewCount` in `src/content.mjs`. Quotes must be exact words from real reviews.
- **Reviews not to use:** the owner asked that some reviews never be quoted. Only use the quotes already in `src/content.mjs`, and ask before adding another.
- **New photo:** save WebP files 480 and 800 pixels wide in `src/img` as `name-480.webp` and `name-800.webp`, then add the 800 version's height to `ratio` in `src/templates.mjs`.
- **New service page:** add it to `pages` and `services` in `src/content.mjs`, then to the menu, footer and `also` lists.
- **Google Ads pages:** `landings` in `src/content.mjs`, served under `/quote/`. They have no menu, are hidden from search and stay out of the sitemap. Don't block them in robots.txt, or Google Ads can't check them.

## Rules
- Never invent facts, prices, reviews, response times or emergency hours. Ask first.
- Phone links are always `tel:+61408229135`. Red is only for calls. Gold is only for reviews and the gas leak notice.
- One H1 per page. Titles up to 60 characters. Descriptions 70 to 160.
- No long dashes in the copy. Short, plain Australian English. Call him Pete.
- Keep first load under 300 KB. No frameworks, sliders, page builders or tracking beyond the Analytics already there.
- No star rating markup: Google doesn't allow businesses to mark up reviews of themselves for stars.
- Never commit keys. The real settings are in `private_html/config.php` on the server.
- The privacy page must stay true. If the form, email service, tracking or how long enquiries are kept changes, update it and its date.
- Don't make near identical suburb pages.

## The form
`send.php` saves a copy in `private_html/enquiries`, then emails through Brevo. If `n8n_url` is set it also posts to n8n with an `X-Form-Secret` header, for WhatsApp later. If nothing gets delivered, the visitor is told to call.
