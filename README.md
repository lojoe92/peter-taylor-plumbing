# Peter Taylor Plumbing website

Plain HTML and CSS built by a small Node script, plus one PHP file for the enquiry form.

```
npm test          # build and check everything
npm run build     # build the real site into public/
npm run preview   # build the preview into preview/
```

Every push to `main` updates the preview on GitHub Pages. The preview is hidden from Google and its form sends nothing.

## Putting it live on Cloudways
1. Add a **Custom PHP** application on the server, with PHP 8.4 and the **Hybrid Stack** (the site needs .htaccess).
2. In **Deployment via Git**, connect this repository, branch `main`, deployment path `public_html`.
3. In **Application Settings**, set the webroot to `public_html/public`.
4. Copy `private/config.example.php` to `private_html/config.php` on the server and fill it in.
5. Test the form on the Cloudways address. That address is kept out of Google.
6. Back up WordPress, move the domain to the new application, and install the SSL certificate.
7. Submit `https://petertaylorplumbing.com/sitemap.xml` in Search Console.

Editing with Claude Code: see [CLAUDE.md](CLAUDE.md).
