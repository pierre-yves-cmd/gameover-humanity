---
name: game-audio
description: GAME OVER HUMANITY — Concevoir, mixer et vérifier les sons de jeu, les alertes, le silence et le cycle de vie Web Audio.
---

# Synthèse Web Audio et retours sonores

## Partir du signal
Tracer sound, cue et stopAudio dans audio.js, EventManager.tick dans events.js, les gains dans renderer.js et les commandes de main.js et state.js. Pour chaque son documenter événement, priorité, enveloppe, durée, doublure visuelle et règle d’interruption. Distinguer une menace d’une confirmation par rythme et contour mélodique, y compris sur un haut-parleur pauvre en graves.

## Mixer
Démarrer ou reprendre AudioContext après un geste. Utiliser son horloge pour l’enveloppe et le temps de simulation pour décider du déclenchement. Quand plusieurs jalons sont franchis sur une image lente, retenir l’alerte utile sans jouer en rafale les sons périmés. Séparer ambiance et signaux avant le gain maître. Lisser les coupures, annuler les automations concurrentes et libérer chaque voix terminée.

## Vérifier
Tester démarrage muet, bascule pendant une enveloppe, onglet masqué, reprise, perte du signal à 43 s et plusieurs relances. Contrôler que la reprise ne réactive pas un son coupé et que le nombre de voix revient au repos. Simuler un refus de reprise et vérifier la continuité visuelle.
Si possible, rendre le mélange maximal dans OfflineAudioContext, mesurer crête absolue et durée du résidu après extinction. Une crête atteignant 1 appelle une revue du gain. Compléter par écoute casque et téléphone à niveau modéré. Distinguer mesures, écoute et lisibilité sans son dans le compte rendu.
