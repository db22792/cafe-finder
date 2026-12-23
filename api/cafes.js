// Cafe Finder serverless proxy — queries OpenStreetMap Overpass server-side
// so browser CORS/network blocking of overpass-api.de cannot break the app.
// Inputs are strictly validated; no user-supplied query text reaches Overpass.
"use strict";

const MIRRORS = [
  "https://lz4.overpass-api.de/api/interpreter",
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
];
const ALLOWED_RADIUS = new Set([1000, 2000, 5000, 10000]);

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

async function queryMirror(url, q, signal) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": "CafeFinder/1.0 (Daksh Bisht portfolio project)",
    },
    body: "data=" + encodeURIComponent(q),
    signal,
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = await res.json();
  if (!data || !Array.isArray(data.elements)) throw new Error("bad data");
  return data.elements;
}

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const ip = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
  if (rateLimited(ip)) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(429).json({ error: "Too many requests, try again in a minute" });
  }
  const lat = Number(req.query.lat);
  const lon = Number(req.query.lon);
  const radius = Number(req.query.radius);
  if (
    !Number.isFinite(lat) || lat < -90 || lat > 90 ||
    !Number.isFinite(lon) || lon < -180 || lon > 180 ||
    !ALLOWED_RADIUS.has(radius)
  ) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(400).json({ error: "Invalid lat, lon or radius (radius must be 1000, 2000, 5000 or 10000)" });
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
