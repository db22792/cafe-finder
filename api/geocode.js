// BrewOS geocode proxy — area-name search via Nominatim, server-side,
// so the browser only ever talks same-origin. Strict input validation,
// rate limiting, caching, generic errors, no wildcard CORS, no secrets.
"use strict";

// Letters (any script), digits, space and a few place-name punctuation marks.
const Q_RE = /^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} ,.'\-()]{1,79}$/u;

const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 60000);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 500) hits.clear();
  return arr.length > 20;
}

function securityHeaders(res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
  // Deliberately NO Access-Control-Allow-Origin: same-origin only.
}

function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch (e) {
    return false;
  }
}

module.exports = async (req, res) => {
  securityHeaders(res);
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.setHeader("Cache-Control", "no-store");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!sameOrigin(req)) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(403).json({ error: "Forbidden" });
  }
  if (String(req.url || "").length > 512 || Number(req.headers["content-length"] || 0) > 0) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(413).json({ error: "Request too large" });
  }
  const ip = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim().slice(0, 64);
  if (rateLimited(ip)) {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Retry-After", "60");
    return res.status(429).json({ error: "Too many requests, try again in a minute" });
  }
  const raw = req.query.q;
  if (typeof raw !== "string") {
    res.setHeader("Cache-Control", "no-store");
    return res.status(400).json({ error: "Invalid area name" });
  }
  const q = raw.trim().replace(/\s+/g, " ");
  if (q.length < 2 || q.length > 80 || !Q_RE.test(q)) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(400).json({ error: "Invalid area name" });
  }
  const url =
    "https://nominatim.openstreetmap.org/search?format=json&limit=1&addressdetails=0&q=" +
    encodeURIComponent(q);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const upstream = await fetch(url, {
      headers: {
        "Accept": "application/json",
        "User-Agent": "BrewOS/6.2 (Daksh Bisht portfolio project)",
      },
      signal: ctrl.signal,
    });
    if (!upstream.ok) throw new Error("upstream");
    const data = await upstream.json();
    if (!Array.isArray(data) || !data.length) {
      res.setHeader("Cache-Control", "public, s-maxage=3600");
      return res.status(404).json({ error: "Area not found" });
    }
    const lat = Number(data[0].lat), lon = Number(data[0].lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
      throw new Error("upstream");
    }
    const label = String(data[0].display_name || q).slice(0, 120);
    res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
    return res.status(200).json({ label, lat, lon });
  } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(502).json({ error: "Area search service did not answer" });
  } finally {
    clearTimeout(timer);
  }
};
