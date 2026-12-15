# Rapport de tests — étape fondation

Date : 2026-12-15

## Tests passés

- `node tests/formulas.test.js` : PASS — IPFR et SG sur cas nominaux, bornes et entrées invalides.
- `node --check /tmp/yves-turf-inline-check.js` : PASS — JavaScript embarqué de `index.html`.
- `node --check worker.js` : PASS.
- `node --check sw.js` : PASS.
- `python3 -m json.tool manifest.json` : PASS.
- Présence des 12 spécifications : PASS.

## Tests non encore réalisés

- parcours navigateur PMU réel ;
- installation Android et contrôle manifest/service worker sur appareil ;
- test de restauration après fermeture complète ;
- test réseau hors ligne avec cache réellement installé ;
- test Cloudflare en production et rate limiting distribué ;
- validation fonctionnelle des moteurs A–E et modules M31–M38 : impossible tant que leurs formules restent NON_SPÉCIFIÉ.
