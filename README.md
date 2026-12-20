# Hammad Khalid's portfolio

This site has a home page, a contact page and case studies for Bkörkortsteori, Cargo World Connect, Retail OS Almeera and Legalize PK. It uses HTML, CSS and JavaScript with no build step.

## Site files

- `index.html` and `contact.html`: home and contact.
- `work/`: the four case studies.
- `css/style.css`: shared styles, grouped by section and page.
- `js/case-study.js`: chapter tabs and keyboard navigation. Without JavaScript, all chapters remain visible.
- `js/contact-form.js`: Web3Forms submission and feedback. Without JavaScript, the browser submits the form directly.
- `js/cursor.js`: dot-and-ring mouse cursor. Touch, text fields, reduced motion and forced colors keep the native cursor.
- `img/`: favicon and social preview image.
- `.nojekyll`: serves the site as plain static files on GitHub Pages.

`assets/` and `design-samples/` are local-only. Keep research, résumé source files, design references, and temporary Python tools there. No Python or other tooling is required for deployment.

## Preview locally

Run `python -m http.server 8000 --bind 127.0.0.1` in the repository root and open `http://127.0.0.1:8000`.

## Publish on GitHub Pages

The canonical URL and social previews target [hammadkh0.github.io](https://hammadkh0.github.io/). To publish at that address, use the `hammadkh0/hammadkh0.github.io` repository and select **Settings → Pages → Deploy from a branch → `main` → `/ (root)`**. Keep the site files in the layout above.

The current remote is `hammadkh0/portfolio`. If you enable Pages on that repository instead, its default URL is `https://hammadkh0.github.io/portfolio/`. The navigation and local assets work under that prefix; update the canonical, `og:url`, and `og:image` URLs in the HTML if you make it the permanent address.

## Contact

The home and case-study footers link to email, GitHub and LinkedIn. Edit the footer in `index.html`, then run `python tools/sync_footer.py` to update the static copies in `work/`. Use `python tools/sync_footer.py --check` to verify they match. The published pages don't need Python or JavaScript to display the footer.

The Web3Forms form lives in `contact.html`. Intercept form submissions during automated tests so they do not send email.
