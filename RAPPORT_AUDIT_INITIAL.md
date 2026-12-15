# Rapport d'audit initial — YVES TURF 3.5 AUTO

## Base auditée

Archive `YVES_TURF_3.5_AUTO_PWA.zip`, SHA-256 `f9e0ab75c9ebcc0d788c9716cf3ce7fafec2dc7959f9ff7e6d59b52e67250e5a`.

## Architecture

PWA statique autonome : HTML, CSS et JavaScript inline dans `index.html`, `manifest.json`, `sw.js` et `worker.js`. Aucun test automatisé, aucune base historique, aucun module mathématique séparé.

## Fonctionnalités observées

Collecte du programme PMU, sélection réunion/course, chargement des partants, normalisation de quelques champs, IPFR et proxys IPC/IFD/IR, export JSON/CSV, cache local partiel, service worker et Worker CORS facultatif.

## Défauts corrigés dans la copie de travail

- affichages PMU échappés avant insertion HTML ;
- erreurs de paramètres localStorage tolérées ;
- validation de date ;
- option Turf.bzh non fonctionnelle désactivée plutôt que présentée comme active ;
- restauration de la dernière course mise en place ;
- cache PWA versionné et fallback hors ligne explicite ;
- manifeste enrichi avec langue et direction.

Ces corrections ont été appliquées uniquement à la copie de travail, jamais à la sauvegarde originale.
