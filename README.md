# IA administrative 2.0 — Formation niveau 2

Site statique de la formation de niveau 2 « IA administrative » destinée aux assistantes et assistants de direction, secrétaires et personnels administratifs et comptables ayant suivi le niveau 1.

## Auteurs

Formation créée par **Fehmi Klabi**, EF2D Technologie, et **Cédric Deanaz**, EF2D EPS — Institut régional de formation Europe du Sud-Est (IRF ZESE), AEFE.

Contenu élaboré avec l'outil d'IA Claude (Anthropic).

## Contenu

- 9 ateliers (8 + 1 grand défi, dont un parcours au choix le jour 2), un seul niveau par atelier et une archive unique par atelier (123 pièces sources, plus le dossier de contexte et les gabarits : PDF natifs et scannés, Word, Excel, CSV, courriels imprimés en PDF, photo) ;
- un établissement fictif unique : le Lycée français international Marie-Curie de Valmont (EGD de l'AEFE) — voir `ressources/contexte-etablissement-LFI-Marie-Curie.pdf` ;
- une carte surprise publiée sur chaque page d'atelier ; un logiciel de démonstration (`ateliers/02-computer-use/dossier/logiciel/reservequip.html`) ; une présentation du pseudonymiseur hors ligne, avec le logiciel intégré et téléchargeable (`pseudonymiseur/`) ;
- une banque de prompts (`ressources/banque-de-prompts.pdf` et `.md`) et un passeport de compétences.

## Ce qui n'est pas dans ce dépôt

Les fiches formateur (déroulé, corrigé, réponses attendues, questions de restitution), le guide formateur et le classeur de secours de l'atelier 06 sont dans l'**espace formateur chiffré** (`formateur/`, AES-256-GCM, mot de passe communiqué aux formateurs).

## Ateliers

- `01-radar-contrats` — Radar contrats (15 pièces)
- `02-computer-use` — L'IA prend mon ordinateur en main (5 pièces)
- `03-passation` — Passation du savoir-faire du service (9 pièces)
- `04-assistant-metier` — Je confie une procédure du service à un assistant IA (17 pièces)
- `05-automatisation` — Mon agent travaille sans moi (6 pièces)
- `06-pilotage-excel` — Je fais construire ma fenêtre de pilotage dans Excel (9 pièces)
- `07-application` — Je crée mon logiciel administratif (guichet des demandes) (16 pièces)
- `08-grand-defi` — Grand défi · Horizon 2030 (28 pièces)
- `09-conseil-etablissement` — Je prépare le conseil d'établissement (18 pièces)

## Design

Thème éditorial commun (`assets/style.css`, `assets/site.js`) inspiré de la formation Cybersécurité ; visuels « IA et administratif » générés pour la formation (`assets/img/`).

## Déploiement

GitHub Pages (workflow `.github/workflows/static.yml`). Aucune compilation. Pour un usage local, ouvrir `index.html`.

## Important

Le site n'accède à aucun service. Les connecteurs, Computer Use et les tâches programmées se configurent dans un espace de démonstration (comptes fictifs). Toutes les personnes, entreprises et données sont inventées.
