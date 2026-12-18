---
name: game-qa
description: GAME OVER HUMANITY — Écrire ou exécuter des tests automatisés du jeu, reproduire un bug et qualifier les parcours FR/EN, le temps et la carte.
---

# Tests Playwright et régressions de simulation

## Établir la référence
Depuis la racine, lire tests/smoke.py et README.md. Vérifier Playwright Python et /usr/bin/chromium. Servir le dépôt avec `python -m http.server 8000 --bind 127.0.0.1`, lancer `python tests/smoke.py` dans un autre terminal et relever son code de sortie. Si le port est occupé, identifier le contenu servi avant tout test. Arrêter uniquement le processus démarré pour cet essai.

## Isoler une régression
Installer page.clock avant goto. Capturer pageerror et console.error. Reproduire avec origine, destination, observation, langue, viewport et temps explicites. Utiliser fast_forward pour un saut et run_for pour les transitions intermédiaires. Attendre une condition observable. Pour une frontière à 7 s, tester aussi juste avant et après en tenant compte du rendu limité à environ 30 Hz.

## Oracles
- Comparer Chine → Allemagne avec observation Monaco en anglais puis Inde → Espagne en français après reset. Contrôler l’absence d’anciens incidents, les six métriques et la traduction du bilan.
- Vérifier une seule trajectoire initiale sur la carte réelle et les ancres par isPointInPath en mode evenodd. Sur fiction.html vérifier séparément les sept impacts à 15 s et le retour à zéro.
- Transformer les mesures de dimensions imprimées en assertions sur les commandes essentielles lors d’un test UX. Une sortie console seule ne valide aucune visibilité.
- Pour chaque correctif, établir si possible un échec avant et une réussite après sans affaiblir les assertions existantes.

Rapporter commande, navigateur, nombre de parcours, écarts attendus/observés et contrôles non exécutés. Un essai HTTP ne certifie pas file://.
