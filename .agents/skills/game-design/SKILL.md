---
name: game-design
description: GAME OVER HUMANITY — Concevoir ou évaluer les décisions, le game feel, les cascades, la difficulté et la rejouabilité des 45 secondes.
---

# Boucle de jeu, sensations et équilibrage

## Cartographier la décision
Lire main.js, crisis.js, events.js et cooperation.js. Distinguer récit original, séquence imaginaire de 15 s et prototypes proposés. Identifier les actions réellement disponibles. En V3.1, civilState(t) dépend du temps seul. Ne pas attribuer aux consultations un effet mécanique sans trace dans le calcul.

Sur une frise, relever signal, délai de compréhension, options, coût d’opportunité, conséquence visible et récupération possible. Rejouer le même instant avec attente, réaction immédiate et prévention. Exemple à prototyper à 24 s, comparer une aide collective à une réserve gardée pour la menace de 25 s. Si les trois trajectoires coïncident, classer le choix comme narratif.

## Régler les sensations
Séparer accusé de réception au prochain rendu, effet simulé et confirmation de stabilisation. Sur action refusée, afficher le motif sans dépenser de ressource. Tester deux entrées rapprochées pendant une alerte et le retour au calme. Éviter qu’un effet bloque l’action suivante.

## Valider l’équilibre
Si un moteur reproductible existe, comparer sur les mêmes scénarios inaction, priorité au plus faible, anticipation et répétition d’une seule action. Mesurer médiane, déciles, instant de première perte et taux de récupération. Modifier un seul coût ou délai à la fois, puis vérifier sur des scénarios réservés. Chercher un contre-exemple à chaque stratégie dominante.
Fournir deux situations où la meilleure option change et une erreur récupérable. En test humain, demander après la partie quelle décision changer et pourquoi. Distinguer compréhension observée et plaisir supposé.
