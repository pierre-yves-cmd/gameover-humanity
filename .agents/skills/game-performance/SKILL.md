---
name: game-performance
description: GAME OVER HUMANITY — Diagnostiquer les saccades, la latence, la mémoire et le coût de rendu web du jeu JavaScript et Canvas.
---

# Profilage JavaScript, DOM et Canvas 2D

## Mesurer avant optimisation
Relever navigateur, matériel, viewport, DPR et mode de mouvement. Séparer accueil froid, préparation de carte, partie réelle de 45 s, bilan et repos de fiction.html. Répéter trois fois le même scénario après échauffement. Utiliser une horloge réelle pour profiler. Mesurer intervalles entre dessins effectifs et durée CPU par étape, médiane et p95, tâches longues au-delà de 50 ms et délai entrée → prochain rendu.

## Chercher le coût dominant
Dans renderer.js, draw ignore les intervalles inférieurs à 30 ms. À 60 Hz, deux rafraîchissements entre dessins sont donc attendus. Distinguer callbacks requestAnimationFrame, dessins et pas de simulation. Dans une trace, séparer construction Path2D, lecture getImageData initiale, composition des calques et écritures DOM. Compter les remplacements de nœuds de renderSystems et les allocations de EventManager.tick avant de proposer une mise en cache.

## Vérifier le gain
Modifier un facteur à la fois si une optimisation est demandée. Pour un cache, énumérer les invalidations, dont langue, dimensions et nouvelle partie. Estimer les octets RGBA par largeur physique × hauteur physique × 4 par surface. Doubler le DPR sur les deux axes quadruple ce coût. Contrôler les ancres et les coordonnées après transformation.
Comparer les mêmes captures et résultats simulés à 30, 60 et 120 Hz lorsque disponibles. Après relances, comparer mémoire retenue, écouteurs et boucles actives à état identique. Rapporter valeurs avant/après et dispersion. Si le gain est inférieur à la variabilité, conclure que le bénéfice reste indéterminé.
