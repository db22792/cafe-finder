# BrewOS ☕🌇

**Find your next favourite cafe** — renamed from **Cafe Finder** to **BrewOS** in v6 (23 Dec 2026), same live URL and repo. — real cafes near any area, sorted your way, with one-tap directions.

**Live:** https://cafe-finder-public.vercel.app/
**Built by:** Daksh Bisht (Kharghar) · [Portfolio](https://daksh-bisht-portfolio.vercel.app/)

## What it does (v6.2 · BrewOS — Sunset Gradient)

- **v6.2 max security + alignment (23 Dec 2026)** — shipped JS is now an obfuscated core bundle (`app.min.js` 49,564 B / gzip 18,335: mangled identifiers, base64 string-array encoding, console stripped, no source maps, copyright header) + minified `i18n.min.js` (30,945 B / gzip 8,241); readable `app.js` stays in this repo only. BLA stealth was re-tested on core logic only: 307,230 B / gzip 58,664 (4.6x core gzip) — over budget, not shipped (evidence in `bla.config.json`). CSP `script-src 'self'` only (inline theme script moved to `theme-init.js`), HSTS, frame-ancestors none, COOP/CORP same-origin, map frame-src allowlist, API payload-size caps (413). Alignment: one spacing-token scale across home/windows/dock/cards/toolbar/filters/settings. Honest limit: this makes cloning/reverse-engineering much harder, it is **not** clone-proof or hacker-proof.
- **v6.1 tiny polish (23 Dec 2026)** — count/status line wraps fully (no ellipsis clip), card walk text wraps with heart-safe padding so "~2 min walk approx" is fully visible, Filters panel Quick areas and Search radius are tidy stacked labelled rows with internal panel scroll. Everything else identical to v6.
- **v6 BrewOS (23 Dec 2026)** — cool new name + proper logo (sunset-gradient rounded-square SVG, white cup + sun arc; favicon, PWA 192/512 PNG icons, boot splash, status bar, Settings about, home/dock Cafes icon). **Home first**: no window auto-opens — clean sunset home (clock, 7 icons with a 22-cafe badge on Cafes, floating dock). Cafes app has ONE slim toolbar (search + Filters); sort/grid-list/quick-areas/radius/chips all live inside the Filters panel; Cafe of the day moved to Surprise; compact 3-col cards (2-col tablet, 1-col phone). Responsive breakpoints for phone 360px (4-col icons, full-screen sheet windows above dock), tablet 768/1024 (centred windows, 2-col cards) and laptop 1366x577/1440x900, dock-safe window gaps, wrapped radius chips.
- **Security + BLA (v6)** — full security test pass: API method/origin/validation/rate-limit, CSP + security headers, XSS payloads in filter/search, no secrets in shipped files, dependency-free vanilla JS (59/59 tests incl. functional jsdom on the shipped minified bundle, network-failure 22 cards). BLA (https://github.com/qybaihe/bla, bla-agents 3.10.20) is integrated via `bla.config.json` + `scripts/harden.sh` and was run on the shipped JS: stealth output worked functionally but measured **347,033 bytes vs 74,102 source (4.7x; gzip 3.2x)** with embedded decoy trigger-payload text — not sane to ship for a public portfolio site with no secrets, where readable source is the showcase. Shipped alternative: terser-minified `app.min.js` (66,379 bytes) served by index.html, readable `app.js` kept in repo, strict CSP/headers + same-origin validated APIs. BLA is **not** claimed as applied to the live bundle; re-run `BLA=1 scripts/harden.sh` to evaluate again.


- **Tablet OS interface (v5 Sunset Gradient)** — Daksh picked theme A Sunset Gradient from previews after rejecting v4/v4.1 as congested with a boring theme (v4.1 also still rendered dark on his device). Full-bleed generated sunset cafe-terrace wallpaper (orange-pink-purple, decorative only), white frosted-glass dock/windows, and a hard-decluttered **airy home**: minimal status bar (name + date left, clock + icons right; language/theme only in Settings), big clock + date + tagline top-left, ONE row of 7 app icons with big gaps, floating dock — no home widgets, marquee or search pill. Cafe of the day + stats moved into a slim strip at the top of the Cafes window. **Cafes window decluttered**: slim strip, ONE sticky toolbar row (area search + locate, sort, grid/list, Filters button), filter panel (text filter, quick areas, radius, filter chips) **collapsed by default**, cafe cards visible immediately with sunset-gradient headers. Boot splash, Spotlight (dock search icon or Ctrl/Cmd+K), Control Centre (no language), running dots, dock magnification, minimise-to-dock. Theme storage uses a new v5 key: first v5 load always shows Sunset (all pre-v5 saved dark/light ignored); Settings/Control Centre toggle switches to a sunset-night variant and only then is the choice saved.
- **Apps** — Cafes (search, quick areas, radius, sort, filters, grid/list, cards, detail sheet), Map (street-level OpenStreetMap/Google toggle + Top 5 nearest), Favourites (saved list + copy), Surprise (slot-machine cafe picker), Areas (big area tiles), Recently Viewed, and Settings (4 languages, theme, install hint, honest data note). Animations are transform/opacity-only vanilla CSS/JS (window open/close/minimise, icon bounce, dock magnification, card scroll-reveal + desktop tilt, heart burst, skeleton shimmer) and fully respect `prefers-reduced-motion`. No CDN libraries.
- **Sunset Gradient theme** — orange-pink-purple sunset wallpaper, white glass surfaces, sunset-gradient buttons/card headers; sunset-night dark variant via Settings/Control Centre. Decorative photos (sunset wallpaper, matcha/croissant/interior) are cafe vibes only, packed as WebP data URIs in `assets/photo-*.js` so the full project including images lives in this repo — never presented as a specific cafe; cafe card headers stay gradient/icon patterns.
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
