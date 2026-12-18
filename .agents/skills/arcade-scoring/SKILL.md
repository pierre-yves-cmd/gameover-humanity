---
name: arcade-scoring
description: GAME OVER HUMANITY — Définir et auditer le high score, les multiplicateurs, les classements locaux et la progression de maîtrise.
---

# Score arcade, records et défis équitables

## Construire le barème
Suivre category → total dans main.js, advance dans renderer.js et summary dans ui.js. Préserver la distinction entre indice fictif de dégradation et performance. Récompenser la continuité civile. Écarter les primes liées aux dommages ou à l’identité d’un pays.

Pour chaque terme, spécifier unité, borne, événement déclencheur et condition de répétition. Pour une moyenne temporelle, intégrer sur les pas de simulation jusqu’à 45 s, puis diviser par la durée. Arrondir une seule fois en fin de calcul. Exemple de contrôle avec une continuité de 100 % pendant 15 s puis 40 % pendant 30 s, la moyenne vaut 60 %.

## Éprouver le score
Comparer sur une même graine deux journaux qui diffèrent d’une action. Expliquer le delta terme par terme. Pour les combos, attribuer un identifiant unique à chaque menace admissible avant les actions. Tester le franchissement répété d’un seuil, l’attente volontaire, le double clic, la pause et la dernière milliseconde. Définir explicitement le cas sans menace admissible pour éviter une division par zéro.

## Valider les records
Séparer mode, version des règles, difficulté et identifiant de défi. Ne pas mélanger des maxima différents. Vérifier égalité, record inférieur, stockage corrompu ou interdit et changement de langue. Une relance à entrées horodatées identiques doit reproduire les points à plusieurs cadences. Fournir une feuille de calcul manuelle du cas limite et son résultat moteur. Signaler toute prime obtenue en provoquant soi-même une dégradation.
