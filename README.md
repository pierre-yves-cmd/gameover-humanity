# GAME OVER: HUMANITY · V3.1

Ouvrir index.html dans un navigateur moderne. Le jeu fonctionne localement. Les liens documentaires nécessitent Internet. Le mode cartographique imaginaire est également accessible depuis fiction.html.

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
