# Beyond the Firewall

A responsive, static cybersecurity and technology knowledge hub built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Download and extract the project.
2. Open `index.html` in a modern browser.
3. No build tools, package manager, database or backend are required.

For a local development server, use VS Code Live Server or run `python -m http.server 8000` from this folder, then visit `http://localhost:8000`.

## Publish free with GitHub Pages
1. Create a GitHub repository named `beyond-the-firewall`.
2. Upload the contents of this folder (keep the folder structure).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the site.

## Project structure
- `index.html` — homepage and navigation
- `styles.css` — responsive visual design
- `assets/beyond-firewall-logo.svg` — custom shield-and-lock brand logo
- `script.js` — article search, category filters and interactive scenario
- `articles/` — standalone technical article pages and shared article styling

## Before publishing
- Replace the placeholder contact address in `index.html`.
- Review and expand article content; add your own diagrams, lab notes and citations.
- Add a privacy notice if you later add analytics, forms or third-party tracking.
- Keep all examples synthetic. Never publish employer data, real user identifiers, IP addresses, internal screenshots, credentials or confidential incident details.

This is a static starter site. Search filters the articles included in `script.js`; it does not search the full text inside each article.
