---
name: game-ui-ux
description: GAME OVER HUMANITY — Auditer ou concevoir accueil, interface de partie, bilan, interactions clavier et tactiles, adaptation responsive et accessibilité.
---

# HUD, parcours mobile et accessibilité FR/EN

## Examiner les parcours
Suivre index.html, base.css puis monitor.css dans cet ordre. Inspecter le style calculé des règles data-phase, les media queries et les sélecteurs nth-child avant de déplacer un champ. Pour chaque écran, identifier la commande principale, son focus initial et la destination du focus après activation.

## Mesurer sous pression
Tester 1366×850, 390×844, 820×1180 et 844×390 dans les deux langues. Capturer avant lancement puis à 8, 25, 38 et 45 s avec un pays au nom long. À 25 s, le contexte de coopération peut repousser les jauges. Mesurer getBoundingClientRect après stabilisation, sans clic Playwright préalable qui ferait défiler la page. Contrôler les quatre bords dans le viewport visuel et vérifier le centre des boutons par elementFromPoint. Au bilan, mesurer la visibilité de la relance avant tout défilement.

## Arbitrer et valider
En cas de conflit, garder temps, menace, état et commandes utiles visibles. Déplacer le détail documentaire dans une lecture secondaire. Préférer une disposition différente à des caractères minuscules. Viser 44 px pour les commandes tactiles principales. Vérifier zoom 200 %, Tab, Entrée, Espace, Échap et retour de focus du dialogue. Contrôler le nom accessible de chaque champ, notamment la recherche et le sélecteur d’observation. Écouter les annonces simultanées si un lecteur d’écran est disponible.
Livrer une matrice écran × langue × phase, avec élément masqué, dépassement en pixels et action compromise. Distinguer vérification DOM et essai assistif réel.
