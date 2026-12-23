# Cafe Finder ☕

Find your next favourite cafe — real cafes near any area, sorted by distance, with one-tap directions.

**Live:** https://cafe-finder-public.vercel.app/
**Built by:** Daksh Bisht (Kharghar) · [Portfolio](https://daksh-bisht-portfolio.vercel.app/)

## What it does

- **Instant real list (v2)** — 85 real named cafes within 18 km of Kharghar (Kharghar, Belapur, Nerul, Seawoods, Kamothe, Panvel side and beyond, as OpenStreetMap lists them) are embedded in `cafes-data.js`, fetched from OpenStreetMap on **23 Dec 2026**. The cafe list renders instantly from this saved list with **zero network dependency**, labelled with its saved date.
- **Live refresh in background** — a same-origin Vercel serverless proxy (`api/cafes.js`) races several Overpass mirrors server-side to refresh the list live; the browser also falls back to direct mirrors raced in parallel. If every live service fails, the saved real list stays on screen — a working list is never replaced by an error. No fake ratings, prices or made-up places.
- **Search any area** — area name search via Nominatim geocoding, or **Use my location** (browser geolocation, only when you tap it).
- **Radius selector** — 1 km / 2 km / 5 km / 10 km, results sorted by distance with distance shown. Distances recompute instantly from any searched area or your location.
- **Map toggle** — OpenStreetMap or Google Maps view centred on your search, plus **Google Maps directions** for every cafe.
- **Filters** — search within results, plus quick chips: Favourites, Wi-Fi, Outdoor seating, Takeaway (only from real OSM tags).
- **Cafe details** — address, opening hours, phone, website and cuisine, shown only when OpenStreetMap actually lists them.
- **Favourites** — saved in your browser's localStorage, on your device only. No account, nothing uploaded.
- **4 languages** — English, Hindi, Hinglish, Marathi, with your choice saved.
- **Installable** — PWA manifest + Add to Home Screen hint. (No APK; it is a web app.)
- **Doodle Notebook design** — warm paper, ink borders, highlighter yellow, phone-first, reduced-motion respected.

## Honest limits

- OpenStreetMap coverage varies by area: some cafes, hours or addresses may be missing or outdated. The embedded list is a real snapshot from 23 Dec 2026, so a cafe that opened/closed after that date shows only after a successful live refresh. The app says so instead of inventing data.
- Opening hours are shown exactly as listed on OpenStreetMap; the app does not claim "open now".
- Favourites and language live only in this browser on this device — they do not sync.
- Location is used only in your browser to centre the search; it is never stored or sent anywhere except as coordinates in the OpenStreetMap cafe query.

## Security

- All OpenStreetMap text is untrusted and rendered with `textContent` (XSS-safe), website links are validated to http/https, and phone links are sanitised.
- Input length limits and validation, search debouncing/rate-limiting, and a Content-Security-Policy meta tag.
- No secrets, no API keys, no personal data collection. Best-practice app-level protection — not a "100% hacker-proof" claim.

## Tech

Vanilla HTML/CSS/JavaScript: `index.html` + embedded dataset `cafes-data.js` (+ `manifest.json`, `icon.svg`, `vercel.json` no-cache headers for the page/data so browsers always get the newest version), plus one Vercel serverless function `api/cafes.js` (strict lat/lon/radius validation, mirror racing, CDN cache headers, best-effort rate limit). No framework, no build step.
Data: © OpenStreetMap contributors (ODbL) via Overpass API and Nominatim.

## Run locally

Serve the folder (the `/api/cafes` proxy needs Vercel or `vercel dev`; without it the page falls back to direct Overpass mirrors):

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```
