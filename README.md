# YVES TURF 3.5 AUTO

PWA statique en français pour charger les programmes et partants PMU, calculer des indicateurs explicables de forme et exporter les données en JSON/CSV.

## Déploiement

Le site est déployé automatiquement sur GitHub Pages à chaque push sur `main` via `.github/workflows/pages.yml`.

Le fichier `worker.js` est un proxy Cloudflare Workers facultatif pour les navigateurs qui bloquent les requêtes CORS vers le flux PMU. Il n'est pas exécuté par GitHub Pages.

## Limites connues

- L'interface PMU utilisée n'est pas une API officiellement documentée et son format peut évoluer.
- La clé Turf.bzh est conservée pour une future intégration, mais n'est pas encore utilisée par cette version.
- Les indicateurs affichés sont des proxys dérivés de la musique brute ; ils ne constituent pas des probabilités calibrées.
- Les données distantes sont échappées avant affichage ; aucune clé privée ne doit être commitée dans ce dépôt.
