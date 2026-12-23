// BrewOS cafe proxy — queries OpenStreetMap Overpass server-side so the
// browser only ever talks same-origin. Strict validation, rate limiting,
// security headers, generic errors, no secrets, no wildcard CORS.
"use strict";

const MIRRORS = [
  "https://lz4.overpass-api.de/api/interpreter",
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
];
const ALLOWED_RADIUS = new Set([1000, 2000, 5000, 10000]);
const NUM_RE = /^-?\d{1,3}(\.\d{1,10})?$/;

// Best-effort per-instance rate limit (serverless instances are stateless,
// so this is a courtesy guard, not a hard guarantee).
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 60000);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 500) hits.clear();
  return arr.length > 30;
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
  if (!origin) return true; // non-browser / same-origin GET without Origin
  try {
    return new URL(origin).host === req.headers.host;
  } catch (e) {
    return false;
  }
}

async function queryMirror(url, q, signal) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": "BrewOS/6.2 (Daksh Bisht portfolio project)",
    },
    body: "data=" + encodeURIComponent(q),
    signal,
  });
  if (!res.ok) throw new Error("upstream");
  const data = await res.json();
  if (!data || !Array.isArray(data.elements)) throw new Error("upstream");
  return data.elements.slice(0, 120);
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
  const latRaw = req.query.lat, lonRaw = req.query.lon, radiusRaw = req.query.radius;
  if (
    typeof latRaw !== "string" || typeof lonRaw !== "string" || typeof radiusRaw !== "string" ||
    !NUM_RE.test(latRaw) || !NUM_RE.test(lonRaw) || !/^\d{4,5}$/.test(radiusRaw)
  ) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(400).json({ error: "Invalid lat, lon or radius" });
  }
  const lat = Number(latRaw), lon = Number(lonRaw), radius = Number(radiusRaw);
  if (
    !Number.isFinite(lat) || lat < -90 || lat > 90 ||
    !Number.isFinite(lon) || lon < -180 || lon > 180 ||
    !ALLOWED_RADIUS.has(radius)
  ) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(400).json({ error: "Invalid lat, lon or radius" });
  }
  // Fixed query shape; only validated numbers are interpolated.
  const q =
    '[out:json][timeout:20];(node["amenity"="cafe"](around:' + radius + "," + lat + "," + lon +
    ');way["amenity"="cafe"](around:' + radius + "," + lat + "," + lon + "););out center tags 80;";

  const controllers = MIRRORS.map(() => new AbortController());
  const timers = controllers.map((c) => setTimeout(() => c.abort(), 12000));
  try {
    const elements = await Promise.any(
      MIRRORS.map((url, i) => queryMirror(url, q, controllers[i].signal))
    );
    controllers.forEach((c) => c.abort());
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).json({ count: elements.length, elements });
  } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(502).json({ error: "Map data service did not answer" });
  } finally {
    timers.forEach(clearTimeout);
  }
};
