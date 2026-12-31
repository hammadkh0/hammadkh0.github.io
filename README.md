# Hammad Khalid's portfolio

This site has a home page, a contact page and case studies for Bkörkortsteori, Cargo World Connect, Retail OS Almeera and Legalize PK. It uses HTML, CSS and JavaScript with no build step.

## Site files

- `index.html` and `contact.html`: home and contact.
- `work/`: the four case studies.
- `css/style.css`: shared styles, grouped by section and page.
- `js/case-study.js`: chapter tabs and keyboard navigation. Without JavaScript, all chapters remain visible.
- `js/contact-form.js`: Web3Forms submission and feedback. Without JavaScript, the browser submits the form directly.
- `js/cursor.js`: dot-and-ring mouse cursor. Touch, text fields, reduced motion and forced colors keep the native cursor.
- `img/`: favicon and the 1200×630 social preview image.
- `robots.txt` and `sitemap.xml`: crawl instructions and the published page URLs.
- `llms.txt`: a plain-text guide linking the résumé, skills, and case studies. Keep it in sync with the public pages when those change.
- `.nojekyll`: serves the site as plain static files on GitHub Pages.

`assets/` and `design-samples/` are local-only. Keep research, résumé source files, design references, and temporary Python tools there. No Python or other tooling is required for deployment.

## Preview locally

Run `python -m http.server 8000 --bind 127.0.0.1` in the repository root and open `http://127.0.0.1:8000`.

## Publish on GitHub Pages

The canonical URL and social previews target [hammadkh0.github.io](https://hammadkh0.github.io/). To publish at that address, use the `hammadkh0/hammadkh0.github.io` repository and select **Settings → Pages → Deploy from a branch → `main` → `/ (root)`**. Keep the site files in the layout above.

The current remote is `hammadkh0/portfolio`. If you publish from that repository instead, its default URL is `https://hammadkh0.github.io/portfolio/`. Before making that the permanent address, update the canonical, `og:url`, `og:image`, homepage structured data and sitemap URLs. Crawlers look for `robots.txt` at the host root, not under `/portfolio/`.

When adding a page, give it a unique title and description, a canonical URL, and an entry in `sitemap.xml`. After deploying to the root site, verify the `https://hammadkh0.github.io/` URL-prefix property in Google Search Console and submit `https://hammadkh0.github.io/sitemap.xml`.

## Contact

The home and case-study footers link to email, GitHub and LinkedIn. When updating these links or the footer copy, edit `index.html` and the four case-study pages in `work/` together. The footers are plain HTML.

The Web3Forms form lives in `contact.html`. Intercept form submissions during automated tests so they do not send email.
