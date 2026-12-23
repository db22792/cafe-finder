# Cafe Finder 🍵

Find your next favourite cafe — real cafes near any area, sorted your way, with one-tap directions.

**Live:** https://cafe-finder-public.vercel.app/
**Built by:** Daksh Bisht (Kharghar) · [Portfolio](https://daksh-bisht-portfolio.vercel.app/)

## What it does (v4.1 · Cafe Finder OS — perfect OS polish)

- **Tablet OS interface (v4)** — the whole site is a fun tablet operating system in the browser: light pastel mint→cream wallpaper (decorative cafe photo softly blended full-bleed + floating pastel blobs), a minimal glass **status bar** (name + date left, live clock + signal/battery right — language and theme live only in Settings), a spacious **home screen** with elegant widgets (live clock with seconds, Cafe of the day, stats), a search pill, slim marquee and one row of 7 app icons sitting fully above a floating glass **dock** with running-indicator dots and hover magnification. **Boot splash** on load (tap to skip), **Spotlight search** (search pill or Ctrl/Cmd+K — cafes + apps), and a **Control Centre** from the status-bar right side (dark mode, Surprise, Map, Favourites). Windows are constrained between the status bar and dock so nothing hides under the dock, even on short laptop screens; minimise animates toward the dock icon. Apps open as rounded **windows** with traffic-light close/minimise/maximise buttons — drag them by the title bar on tablet/desktop, stack several at once, minimise to the dock, maximise to fill the screen, Esc closes the focused window. On phones windows become full-screen sheets. The **Cafes app opens by default** so real cafe cards are visible immediately.
- **Apps** — Cafes (search, quick areas, radius, sort, filters, grid/list, cards, detail sheet), Map (street-level OpenStreetMap/Google toggle + Top 5 nearest), Favourites (saved list + copy), Surprise (slot-machine cafe picker), Areas (big area tiles), Recently Viewed, and Settings (4 languages, theme, install hint, honest data note). Animations are transform/opacity-only vanilla CSS/JS (window open/close/minimise, icon bounce, dock magnification, card scroll-reveal + desktop tilt, heart burst, skeleton shimmer) and fully respect `prefers-reduced-motion`. No CDN libraries.
- **Mint Fresh theme** — soft mint + cream, coral accents, rounded bubbly cards, and a **dark-mode toggle** (mint-dark, choice saved). v4.1 does a one-time migration to the light cream Mint Fresh look (ignoring any pre-v4 saved dark choice); after that, dark mode starts only if you explicitly switch to it in Settings or Control Centre, and that choice is saved. The matcha/croissant/interior photos are decorative cafe vibes only (labelled as such, packed as WebP data URIs in `assets/photo-*.js` so the full project including images lives in this repo) — never presented as a specific cafe; cafe card headers stay colour/icon patterns.
- **Instant real list** — 85 real named cafes within 18 km of Kharghar (Kharghar, Belapur, Nerul, Seawoods, Kamothe, Panvel side and beyond, as OpenStreetMap lists them) are embedded in `cafes-data.js`, fetched from OpenStreetMap on **23 Dec 2026**. The list renders instantly from this saved list with **zero network dependency**, labelled with its saved date.
- **Live refresh in background** — same-origin serverless proxies (`api/cafes.js`, `api/geocode.js`) talk to Overpass/Nominatim server-side. If every live service fails, the saved real list stays on screen — a working list is never replaced by an error. No fake ratings, prices or made-up places.
- **Search any area** — area search via the geocode proxy, **quick area chips** (Kharghar, Belapur, Nerul, Seawoods, Kamothe, Panvel — instant from the saved list), or **Use my location** (browser geolocation, only when you tap it).
- **Radius + sort + view** — 1/2/5/10 km radius; sort Nearest / Name A–Z / Open-now first; grid or list view (choices saved). Distances and approx walk times (~5 km/h, labelled approx) recompute instantly from any centre.
- **More filters** — Favourites, Open now, Wi-Fi, Outdoor seating, Takeaway, Wheelchair accessible, Has phone (multi-select, only from real OSM tags), plus text filter with cafe-name suggestions.
- **Surprise me + Cafe of the day** — random pick from your current list, and a deterministic daily pick from the saved real list.
- **Stats bar** — cafes shown, nearest distance, favourites count. **Copy favourites list** with directions links.
- **Map toggle** — OpenStreetMap (street-level framing around your search centre, widening gently with radius) or Google Maps view, plus per-cafe **walking and driving Google Maps directions**.
- **Cafe details** — address, opening hours, phone, website and cuisine, shown only when OpenStreetMap actually lists them; copy address, call, share. **Recently viewed** and **favourites** stay on this device only.
- **4 languages** — English, Hindi, Hinglish, Marathi (all UI strings), choice saved.
- **Installable** — PWA manifest + Add to Home Screen hint. (No APK; it is a web app.)

## Honest limits

- OpenStreetMap coverage varies by area: some cafes, hours or addresses may be missing or outdated. The embedded list is a real snapshot from 23 Dec 2026, so a cafe that opened/closed after that date shows only after a successful live refresh. The app says so instead of inventing data.
- **Open now** is worked out only from simple listed opening-hours formats (e.g. `24/7`, `Mo-Su 09:00-21:00`). Missing or unclear hours are labelled "Hours not listed" — never guessed.
- Walk times are rough estimates from straight-line distance, not real routes.
- Favourites, recently viewed, language, theme and view live only in this browser on this device — they do not sync.
- Location is used only in your browser to centre the search; coordinates go to the same-origin cafe proxy for the OpenStreetMap query and are not stored.

## Security

- **Same-origin data APIs only** — the browser never calls Overpass/Nominatim directly (`connect-src 'self'`). Both proxies validate strictly (lat/lon ranges, radius whitelist, area-name length/charset), check method and origin, rate-limit, cache, return generic errors with no stack traces, and send no wildcard CORS.
- **Security headers** on every route (`vercel.json`): tight Content-Security-Policy, `nosniff`, `Referrer-Policy`, `Permissions-Policy` (geolocation same-origin only, camera/mic/payment off), frame-ancestors protection. HTML/data stay `no-cache` so browsers always get the newest version.
- All OpenStreetMap text is untrusted and rendered with `textContent` (XSS-safe, no `innerHTML` with data); website links are validated to http/https and phone links sanitised.
- No secrets, no API keys, no personal data collection. Best-practice app-level protection — not a "100% hacker-proof" claim.
- **BLA evaluation (23 Dec 2026):** Daksh asked about [BLA](https://github.com/qybaihe/bla) (`bla-agents` 3.10.20, MIT, ~3.7 MB unpacked, no install scripts) for anti-reverse-engineering hardening. It was inspected and dry-run in a sandbox on a throwaway copy: at its default "bankrupt" intensity it would process `index.html` + `cafes-data.js` into a hardened mirror with decoy/poison content. **Not applied to the shipped site**, because this is a public portfolio project whose source is deliberately showcased on GitHub, it contains no secrets or valuable business logic to hide, browser JS is visible by design, and decoy content plus obfuscation would bloat the page and hurt the code Daksh shows to people. BLA's own guidance says to use it when valuable logic must ship to user devices and to keep secrets on a server — which is exactly the proxy + validation approach used here instead.

## Tech

Vanilla HTML/CSS/JavaScript: `index.html` (tablet OS shell + window manager) + embedded dataset `cafes-data.js` + decorative WebP photos packed in `assets/photo-*.js` (self-hosted data URIs, so the CSP stays tight and the repo is complete as text) (+ `manifest.json`, `icon.svg`, `vercel.json` security/no-cache headers), plus two Vercel serverless functions `api/cafes.js` and `api/geocode.js`. No framework, no build step.
Data: © OpenStreetMap contributors (ODbL) via Overpass API and Nominatim.

## Run locally

Serve the folder (the `/api/*` proxies need Vercel or `vercel dev`; without them the embedded saved list, quick areas, filters and maps still work):

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```
