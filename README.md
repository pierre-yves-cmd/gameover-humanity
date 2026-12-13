# GAME OVER: HUMANITY · V3.0.1

Ouvrir index.html dans un navigateur moderne. Le jeu fonctionne localement. Les liens documentaires nécessitent Internet. Le mode cartographique imaginaire est également accessible depuis fiction.html.

La partie dure 45 secondes. Les choix modifient le récit fictif. Choisir un continent puis un pays. Les arcs symboliques relient les pays indiqués dans le journal fictif. Ils ne représentent aucune trajectoire physique. Le pays observé suit le choix initial et reste modifiable séparément. Les indices ne prédisent ni victimes ni dommages réels.

## Développement

Les scripts classiques sont chargés dans l’ordre indiqué dans index.html pour permettre une ouverture sans serveur. main.js gère les commandes. scenario.js gère les filtres et les thèmes. crisis.js et events.js pilotent les chronologies. renderer.js dessine la carte avec les effets de effects.js partagés par fiction.html. audio.js gère la synthèse sonore. references.js et ui.js construisent les fiches et le bilan.

atlas.js contient les polygones simplifiés de [Natural Earth, Admin 0 – Countries, échelle 1/50 millions](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/) du domaine public. Les points intérieurs proviennent de la plus grande composante de chaque territoire. Les frontières sont indicatives.

## Tests

Depuis la racine, lancer `python -m http.server 8000`, puis `python tests/smoke.py` dans un second terminal avec Playwright Python et Chromium installé dans /usr/bin/chromium. Le test utilise une horloge accélérée et quatre dimensions de fenêtre.
