// Cloudflare Worker minimaliste : proxy CORS restreint au flux PMU public.
// Déployer comme Worker HTTPS. L'application appelle:
// https://VOTRE-WORKER.workers.dev/?url=https%3A%2F%2Fonline.turfinfo.api.pmu.fr%2F...
const ALLOWED = new Set(["online.turfinfo.api.pmu.fr"]);
export default {
 async fetch(request) {
  const u = new URL(request.url);
  const target = u.searchParams.get("url");
  if (!target) return new Response("YVES TURF proxy actif", {headers: cors()});
  let dest;
  try { dest = new URL(target); } catch { return new Response("URL invalide", {status:400,headers:cors()}); }
  if (dest.protocol !== "https:" || !ALLOWED.has(dest.hostname)) return new Response("Hôte non autorisé", {status:403,headers:cors()});
  if (request.method === "OPTIONS") return new Response(null,{headers:cors()});
  try {
   const upstream = await fetch(dest.toString(), {headers:{"Accept":"application/json","User-Agent":"YVES-TURF-PWA/3.5"}});
   const headers = new Headers(upstream.headers);
   for (const [k,v] of Object.entries(cors())) headers.set(k,v);
   headers.set("Cache-Control","public, max-age=60");
   return new Response(upstream.body,{status:upstream.status,headers});
  } catch(e) { return new Response("Erreur source: "+e.message,{status:502,headers:cors()}); }
 }
};
function cors(){return {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Content-Type":"application/json; charset=utf-8"};}
