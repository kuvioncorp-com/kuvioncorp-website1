# Kuvioncorp website

A responsive static marketing website for Kuvioncorp, built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — page content and SEO metadata
- `styles.css` — responsive dark/purple visual design
- `script.js` — mobile navigation, reveal animations and email-based enquiry form
- `assets/favicon.svg` — site icon
- `CNAME` — custom domain (`kuvioncorp.com`)

## Before publishing
1. Confirm that Kuvioncorp owns and controls `kuvioncorp.com`.
2. Replace `hello@kuvioncorp.com` in `script.js` with the real monitored enquiries inbox (or connect a form backend).
3. Replace illustrative case-study scenarios with verified client stories and approved metrics. Do not publish unverified client logos, testimonials, or results.
4. Add the company's actual legal name, address, phone, privacy notice, and social links as appropriate.

## Preview locally
Open `index.html` in a browser. For a local development server, run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Deploy using Cloudflare Pages (recommended for a commercial company website)
1. Create a GitHub repository, e.g. `kuvioncorp-website`, under `venkat198809`.
2. Upload all files and folders in this project to the repository root and commit to `main`.
3. In Cloudflare, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
4. Authorize GitHub and select `kuvioncorp-website`.
5. Framework preset: **None**. Build command: leave blank. Build output directory: `/` (or `.` if the UI requires a value).
6. Deploy. Cloudflare will provide a `*.pages.dev` preview URL.
7. In the Pages project, open **Custom domains** and add `kuvioncorp.com` and optionally `www.kuvioncorp.com`.
8. Follow the DNS instructions Cloudflare displays. Do not delete existing MX/email records. If the domain uses email, preserve its MX, SPF, DKIM and DMARC records.
9. Wait for DNS and TLS activation, then test both `https://kuvioncorp.com` and `https://www.kuvioncorp.com`.

## GitHub Pages alternative
GitHub Pages can publish static HTML/CSS/JS from a repository, but GitHub's policy says Pages is not intended or allowed as free hosting for sites primarily directed at facilitating commercial transactions or commercial SaaS. For a commercial recruitment company, use Cloudflare Pages for the live production site and GitHub for source control.

## Contact form note
The current form uses a `mailto:` link and does not submit data to a server. It opens the visitor's configured email app. For reliable online lead capture, connect a form service or a backend and publish its privacy disclosure before launch.
## Cloudfare deployment testing.
