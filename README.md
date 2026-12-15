YVES TURF 3.5 AUTO — PWA Android

CONTENU
- index.html : application PWA autonome
- manifest.json : identité installable
- sw.js : cache hors ligne de l'interface
- worker.js : proxy HTTPS Cloudflare facultatif pour les restrictions CORS PMU
- README.txt : installation et limites
- docs/ : 12 spécifications, formules retrouvées et formules manquantes
- tests/ : tests reproductibles des formules IPFR et SG

FONCTIONNALITÉS
1. Chargement du programme PMU par date via l'interface JSON publique connue :
   https://online.turfinfo.api.pmu.fr/rest/client/7/programme/DDMMYYYY
2. Chargement des partants d'une course :
   .../programme/DDMMYYYY/Rn/Cn/participants
3. Normalisation des chevaux, numéros, jockey/driver, entraîneur, musique, poids/ferrure lorsque disponibles.
4. Correction du bug de musique de 3.4 : 2a, 3p, 4h sont des classements, pas des incidents. Da/Dm/Ah/As/T/AR/RET sont traités comme incidents.
5. IPFR et proxys limités de forme, avec indication explicite des limites.
6. Affichage des 14 indicateurs : valeur calculable ou ND, sans inventer de formule manquante.
7. Cache local du dernier programme et de la dernière course, exports JSON/CSV.
8. Aucune aspiration automatique des pronostics protégés de sites tiers.

IMPORTANT
- Le flux PMU est une interface publique non officiellement documentée. Son format, son accès navigateur et sa disponibilité peuvent changer. Le programme indique les erreurs et ne fabrique pas de données.
- Si le navigateur bloque CORS, déployer worker.js sur Cloudflare Workers, puis saisir l'URL complète du Worker avec ?url= dans « URL du proxy HTTPS ». Exemple : https://yves-turf-proxy.VOTRE_COMPTE.workers.dev/?url=
- Le Worker autorise uniquement online.turfinfo.api.pmu.fr.
- Turf.bzh n'est pas intégré dans cette version et son choix est désactivé. Aucune clé ne doit être saisie ou publiée tant qu'une intégration validée n'existe pas.
- France Galop fournit un calendrier gratuit synchronisable, mais ce calendrier n'est pas une API complète des partants.
- Les données éditoriales/pronostics de sites tiers ne sont pas aspirées : respect des conditions d'utilisation, droits et limites techniques. Le score indépendant YVES TURF n'utilise pas les pronostics de marché.
- Les moteurs A–E et modules M31–M38 restent NON_SPÉCIFIÉ faute de formules historiques. L'application calcule uniquement les éléments réellement codés et marque ND le reste. Aucun score n'est présenté comme probabilité calibrée.

INSTALLATION HTTPS ANDROID
Option simple (GitHub Pages):
1. Décompresser le ZIP.
2. Créer un dépôt GitHub et téléverser index.html, manifest.json, sw.js.
3. Settings > Pages > Deploy from branch > main / root.
4. Ouvrir l'adresse https://...github.io/... dans Chrome Android.
5. Menu ⋮ > Installer l'application / Ajouter à l'écran d'accueil.

Proxy facultatif:
1. Créer un Cloudflare Worker.
2. Coller worker.js, enregistrer et déployer.
3. Définir la variable Worker `ALLOWED_ORIGINS` avec l'origine HTTPS exacte de la PWA.
4. Copier l'URL du Worker et ajouter `?url=` à la fin.
5. La coller dans les paramètres de YVES TURF et enregistrer.

TEST
Tester d'abord une date de course connue et vérifier que les réunions apparaissent. Puis sélectionner Rn/Cn et charger les partants. Si le format PMU change, l'adaptateur de normalisation devra être ajusté.

DOCUMENTATION
Voir DEPLOIEMENT_HTTPS.md, RAPPORT_AUDIT_INITIAL.md, RAPPORT_FORMULES_RETROUVEES.md, RAPPORT_FORMULES_MANQUANTES.md, RAPPORT_TESTS.md et les 12 fichiers de docs/.

# Publication GitHub Pages

Le workflow GitHub Pages existant publie cette PWA depuis `main`.
