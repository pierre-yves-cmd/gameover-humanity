# GAME OVER: HUMANITY · V4.0

Ouvrir index.html dans un navigateur moderne. Le jeu fonctionne localement. Les liens documentaires nécessitent Internet. Le mode cartographique imaginaire est également accessible depuis fiction.html.

## Expérience originale

La partie dure 45 secondes. Les choix modifient le récit fictif. Choisir un continent puis un pays. Seul le premier événement trace un arc symbolique. Les consultations et les demandes de secours colorent les réseaux concernés. Le pays observé suit le choix initial et reste modifiable séparément. Les indices ne prédisent ni victimes ni dommages réels.

## Développement

Les scripts classiques sont chargés dans l’ordre indiqué dans index.html pour permettre une ouverture sans serveur. main.js gère les commandes. scenario.js gère les filtres et les thèmes. crisis.js et events.js pilotent les chronologies. renderer.js dessine la carte avec les effets de effects.js partagés par fiction.html. audio.js gère la synthèse sonore. references.js et ui.js construisent les fiches et le bilan.

atlas.js contient les polygones simplifiés de [Natural Earth, Admin 0 – Countries, échelle 1/50 millions](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/) du domaine public. Les points intérieurs proviennent de la plus grande composante de chaque territoire. Les frontières sont indicatives.

## Tests

Depuis la racine, lancer `python -m http.server 8000`, puis `python tests/smoke.py` dans un second terminal avec Playwright Python et Chromium installé dans /usr/bin/chromium. Le test utilise une horloge accélérée et quatre dimensions de fenêtre.

## Coopération internationale

Les règles et les sources sont regroupées dans `cooperation.js`. Les listes sont statiques et partielles. Le scénario sélectionne une voie de consultation parmi celles documentées pour le pays touché. Les cas couverts sont l’OTAN (article 4), une sélection de pays de l’OTSC (article 2, participation de l’Arménie non supposée) et le traité Japon–États-Unis (article IV, pour une crise au Japon impliquant un pays tiers). Dans les autres cas, le récit explore la médiation (article 33 de la Charte des Nations unies). Cette sélection ne permet pas de déduire qu’il n’existe aucun autre accord.

Tous les récits incluent un examen possible par le Conseil de sécurité (article 34) et une demande de protection civile européenne ouverte aux pays sinistrés du monde entier. Les couleurs signalent le périmètre représenté des accords et du mécanisme, sans engagement effectif des pays affichés. Les délais et la progression des crises sont narratifs. Les plafonds de 75, 85 et 95 % correspondent aux catégories A, B et C et ne dépendent pas de la géographie.

## Résilience · moteur arcade

`resilience.js` expose une simulation indépendante du DOM. Une graine détermine neuf chocs espacés de 5 secondes. Chaque pas dure 100 ms. Une capacité sous 30 après impact déclenche une perte secondaire de 18, sauf protection. La coordination démarre à 60 et gagne 3 par seconde (maximum 100). Réparer coûte 20 pour +25, protéger coûte 30 pour six secondes sans impact et 75 % de dégradation en moins. Entre 18 et 36 s, une aide unique coûte 45 pour +18 aux trois services les plus faibles.

Le score additionne quatre composantes arrondies sur 10 000 points. La continuité moyenne vaut 5 000, l’état final 3 000, les neuf chocs contenus 1 500 et les services actifs 500. Vérifier avec `node tests/resilience.cjs` (1 000 graines par stratégie). Les règles de jeu sont fictives et indépendantes des pays réels.

## Jouer à Résilience

Depuis index.html, lancer Résilience, sélectionner un repère de la carte ou un service puis choisir une action. Les repères sont symboliques. Le trait pointillé indique la prochaine propagation possible. Le carré blanc désigne la sélection. Le cercle orange annonce le prochain choc. Le losange indique une protection temporaire. L’aide choisit automatiquement les trois services les plus faibles. Le bouton Pause rappelle les règles. Le changement d’onglet suspend la partie arcade.

Terminer avec au moins quatre services actifs débloque le défi du jour (date UTC). Les quatre succès récompensent cette première victoire, neuf chocs contenus, six services actifs et 6 000 points. Une étoile signale un nouveau succès. Le bilan permet de retrouver exactement les mêmes chocs ou de changer de scénario. Le meilleur score global, le record quotidien et les succès sont locaux au navigateur. Si le stockage est bloqué, ils durent jusqu'au rechargement. Les modes historiques restent accessibles depuis l’accueil.

**English.** Select a map node or service. Repair restores up to 25 points. Shield blocks shocks for six seconds and slows decay. A hit leaving less than 30 triggers a second loss along the dashed link. Aid boosts the three weakest services once between 18 and 36 seconds. Finish with four services online to unlock the daily challenge. Retry repeats the same seed. Records and badges stay in your browser.

### Vérification V4

Depuis la racine, lancer `python -m http.server 8000 --bind 127.0.0.1`. Dans un autre terminal, exécuter `node tests/resilience.cjs`, `python tests/smoke.py` puis `python tests/arcade.py`. Les deux suites navigateur utilisent Playwright Python et Chromium dans /usr/bin/chromium. La seconde couvre les deux langues, quatre formats, pause, aide, relance, score, victoire reproductible et persistance. Le moteur utilise des quarts de centième pour éviter les écarts d’arrondi lors de l’intégration.
