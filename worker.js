// Proxy CORS PMU. Configurer ALLOWED_ORIGINS dans les variables du Worker
// (liste séparée par des virgules), par exemple https://exemple.github.io.
const ALLOWED_HOSTS = new Set(["online.turfinfo.api.pmu.fr"]);
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 30;
const counters = new Map();

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigins = String(env?.ALLOWED_ORIGINS || "").split(",").map(v => v.trim()).filter(Boolean);
    const corsHeaders = cors(origin, allowedOrigins);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (request.method !== "GET") {
      return new Response("Méthode non autorisée", { status: 405, headers: corsHeaders });
    }
    if (origin && !allowedOrigins.includes(origin)) {
      return new Response("Origine non autorisée", { status: 403, headers: corsHeaders });
    }
    const ip = request.cf?.connectingIp || "unknown";
    const now = Date.now();
    const previous = counters.get(ip);
    if (!previous || now - previous.startedAt >= WINDOW_MS) counters.set(ip, { startedAt: now, count: 1 });
    else if (++previous.count > MAX_REQUESTS) return new Response("Limite de débit atteinte", { status: 429, headers: corsHeaders });

    const u = new URL(request.url);
    const target = u.searchParams.get("url");
    if (!target) return new Response("YVES TURF proxy actif", { status: 200, headers: corsHeaders });
    let dest;
    try { dest = new URL(target); } catch { return new Response("URL invalide", { status: 400, headers: corsHeaders }); }
    if (dest.protocol !== "https:" || !ALLOWED_HOSTS.has(dest.hostname) || dest.username || dest.password) {
      return new Response("Hôte non autorisé", { status: 403, headers: corsHeaders });
    }
    try {
      const upstream = await fetch(dest.toString(), { headers: { "Accept": "application/json", "User-Agent": "YVES-TURF-PWA/3.5" } });
      const headers = new Headers(upstream.headers);
      for (const [key, value] of Object.entries(corsHeaders)) headers.set(key, value);
      headers.set("Cache-Control", "public, max-age=60");
      return new Response(upstream.body, { status: upstream.status, headers });
    } catch (error) {
      return new Response("Erreur source: " + String(error?.message || error), { status: 502, headers: corsHeaders });
    }
  }
};

function cors(origin, allowedOrigins) {
  const headers = {
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
    "Content-Type": "application/json; charset=utf-8"
  };
  if (origin && allowedOrigins.includes(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}
