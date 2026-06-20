# Handoff : Portfolio « Kdesantiago » — exploration wireframe (thème Kitsune / Spice & Wolf × Dark Souls)

## Overview
Page d'accueil de portfolio personnel pour **Kdesantiago** (Dr. en mathématiques appliquées · IA · Architecte / Tech Lead). 
Ambiance : **chaleureuse façon *Spice & Wolf*** (parchemin, ambre, rose poudré) avec une **profondeur atmosphérique *Dark Souls / Hollow Knight***, et une signature « jeu vidéo » qui vit dans **l'interaction et la narration** (carte‑de‑projets, charriot de marchand, animaux pixel qui se baladent, persona kitsune en easter‑egg) — jamais dans la décoration.

Le fichier contient **5 directions explorées** dans des onglets en haut. La direction poussée est la **01 — « Le Grimoire du Marchand »** ; les 4 autres (02 Feu de Camp, 03 Carte du Monde, 04 Codex Pro, 05 Le Niveau) sont des esquisses lo‑fi conservées comme alternatives.

## About the Design Files
Les fichiers de ce bundle sont des **références de design réalisées en HTML** — un prototype montrant l'intention visuelle et le comportement, **pas du code de production à copier tel quel**. 
Le but est de **recréer ce design dans l'environnement cible** (Next.js/React, Astro, Vue, SvelteKit… — au choix puisqu'il s'agit d'une GitHub Page, **Astro** ou **Next static export** sont d'excellents candidats) en suivant ses conventions, puis de brancher le vrai contenu.

> ⚠️ Format spécial : `Portfolio Wireframes.dc.html` est un **« Design Component »**. Il a besoin de `support.js` (fourni) pour s'exécuter. C'est un runtime maison de prototypage — **ne le portez pas en production**. Servez‑vous‑en uniquement comme **référence visuelle/comportementale**. Le pattern (template + classe logique) se retranscrit directement en composant React/Vue (state = `useState`, `renderVals` = valeurs dérivées, handlers = callbacks).

## Fidelity
**Mi‑fidélité.** La direction 01 est assez aboutie (couleurs, typo, interactions réelles) mais reste estampillée « wireframe » (placeholders gris pour les textes/visuels de projets, libellés `// monospace`). 
- Reprenez **fidèlement** la mise en page, les couleurs, la typo et les interactions de la 01.
- Remplacez les **placeholders** (barres grises, encarts « screenshot ») par le vrai contenu.
- Les onglets de directions (02→05) et le bandeau « WIREFRAMES DE PORTFOLIO · 5 DIRECTIONS » sont des **outils d'exploration** : à retirer en production (garder la 01).

---

## Écran : Hero
- **Layout** : grille 2 colonnes (`1fr` texte / `250px` portrait), centrée verticalement. Fond = double dégradé radial (voile rose poudré bas‑gauche + halo ambre/parchemin haut‑droite). `overflow:hidden`.
- **Colonne texte** :
  - Suréchelle mono : `CARNET DE BORD · EST. 2026` — 11px, letter‑spacing .2em, `#b07c2f`.
  - Titre `Kdesantiago` — police **Kalam** 700, 66px.
  - Sous‑titre rôle — 11px monospace, `#9a8f7c`.
  - Note manuscrite (post‑it) — **Caveat** 19px, `#6f5226`, fond `#fbf2dc`, bordure dashed `#d4a13c`, rotation ‑1.4°. Texte : « De la recherche jusqu'à la mise en production. »
- **Colonne portrait (easter‑egg, caché par défaut)** : voir *Interactions*. Affiche le **corps entier de la kitsune** (240×330, `background:contain bottom`) sur un halo ambre + ombre au sol ; **aucun cadre sombre**.
- **Ligne du loup** (sous la grille) : trait horizontal `#cbb892` 2px ; le **renard‑marchand pixel** marche dessus (sprite animé), **cliquable**.

## Écran : sections de la direction 01 (de haut en bas)
Carte parchemin `#f4efe4`, bordure `#2b2622` 2px, radius 6px, ombre portée.
1. **Hero** (ci‑dessus).
2. **Le Voyageur** — bio : lettrine « D » (Kalam 64px) + 3 barres placeholder.
3. **L'Inventaire** — compétences en 3 groupes (LANGAGES / IA‑DATA / INFRA‑PROD), chips arrondies (bordure pleine, Kalam 12px). Le groupe IA/DATA est en **rose poudré** (`#c79296` bordure, `#f4e7e3` fond, `#8f5057` texte) pour la variété.
4. **La Route des Marchandises** (= projets) — **carte/route** en parchemin avec route en pointillés (SVG), **8 pins** « Projet N », un **charriot de marchand** qui se déplace, une **fiche pop‑up** au‑dessus du pin. En‑dessous, grille 2 colonnes de **8 cartes projet** (encart screenshot rayé + titre Kalam + 2 barres + boutons démo/repo). **3 animaux pixel** (canard, lapin, hérisson) se promènent autour des cartes.
5. **La Route parcourue / Le Registre** — timeline (parcours) + grille de contributions GitHub (cellules 7 col) + « 1.2k commits · 8 langages ».
6. **Footer contact** — fond sombre `#221d18`, « Reprenons la route ensemble », liens github · linkedin · email, bouton « Télécharger le CV » (contour ambre `#e3b873`).

---

## Interactions & Behavior

### 1. Loup pixel (hero) — marche + easter‑egg
- **Marche** : déplacement piloté par état le long de la ligne. Cible aléatoire `x ∈ [2,86]%`, vitesse **lente** (`durée = max(2.6s, distance × 0.13s/%)`), **avec pauses** (timer 1.5 s ; rejoue seulement si `now ≥ arrivée + 1200ms` et 40 % de chance de rester). Le sprite ne joue son cycle de marche **que pendant le déplacement** ; à l'arrêt il revient à la **frame 0** (pose debout).
- **Orientation** : `transform: scaleX(±1)` selon le sens.
- **Clic** : à chaque clic une **bulle** (Caveat, fond `#faf6ec`, pointe en losange) apparaît au‑dessus du loup avec une phrase, reste **~1,8 s** puis disparaît ; un nouveau clic **remplace** le message (timer remis à zéro). Phrases : `['Hé, ça chatouille !','Encore un clic ?','*remue la queue*','Tu cherches quelque chose ?','Patience, voyageur…','Grrr… amical.']`.
- **Compteur** : au **5ᵉ clic** le portrait kitsune **apparaît** (anim `appear`, fade + scale) avec « Te voilà, Kdesantiago ! » ; au **6ᵉ clic** il **disparaît** (compteur remis à 0) avec « À bientôt, voyageur. ».

### 2. Portrait kitsune (hero)
- **Caché** tant que `portraitOn === false`.
- **Survol** : l'**expression change** en cyclant Sourire → Neutre → Boudeuse → Surprise (le **corps reste identique**, seule la tête change — voir *Assets / Compositing*). Pas de libellé, pas de « Survole‑moi ».

### 3. Carte des projets
- **Charriot** : se positionne sur le projet courant (transition `left/top` 0.85 s). Au repos il avance tout seul de projet en projet (timer 2.6 s) ; **survoler un pin** y envoie le charriot ; **cliquer le charriot ou un pin** ouvre la **fiche de quête** (bulle pop‑up ancrée au‑dessus du pin, pointe vers le bas, croix ✕ pour fermer).
- **Animaux** (canard, lapin, hérisson) : errance 2D à **micro‑pas** lents (`±4.5%` x, `±4%` y, pauses), cycle de marche uniquement en mouvement (sinon frame 0), `scaleX` selon le sens. `pointer-events:none`. z‑index sous les éléments interactifs.

### 4. Onglets directions (exploration — à retirer en prod)
Cliquer 01→05 change la direction affichée (`state.active`).

---

## State Management (à retranscrire en composant)
- `active` : direction affichée (`'d1'`…`'d5'`).
- **Loup** : `wolfX, wolfFace, wolfDur, wolfArrival` (marche) ; `wolfClicks, portraitOn, wolfMsg` (easter‑egg).
- **Portrait** : `heroExpr` (0‑3, index d'expression au survol).
- **Carte projets** : `current` (projet courant/charriot), `hovering`, `selected` (fiche ouverte).
- **Animaux** : `critters[]` = `{x, y, face, dur, arrival}` mis à jour par un timer (errance).
- Timers à nettoyer au démontage (`setInterval`/`setTimeout`).

---

## Design Tokens

### Couleurs
| Rôle | Hex |
|---|---|
| Encre / texte foncé | `#2b2622` |
| Parchemin (carte) | `#f4efe4` |
| Parchemin alt / sections | `#efe7d4`, `#ece1c8` |
| Ambre (accent principal) | `#b07c2f` / `#b88a4e` / `#e3b873` |
| Rose poudré (accent secondaire) | `#c79296` (bordure) · `#f4e7e3` (fond) · `#8f5057` (texte) · `#b06a72` (titres) |
| Post‑it | fond `#fbf2dc`, bordure `#d4a13c` |
| Footer sombre | `#221d18` |
| Placeholders (barres/cellules) | `#ddd2ba`, `#d8c9a6`, `#cbb892` |
| Trait route / pins amber | `#cbb892` / `#b88a4e` |
| Pin rose | `#bd8086` |

### Typographie (Google Fonts)
- **Kalam** (700) — titres, noms, libellés manuscrits.
- **Caveat** (600) — notes, bulles, légendes d'esquisse.
- **Spline Sans** (400/500/600) — texte courant / UI.
- `ui-monospace` — suréchelles, libellés `// …`, micro‑labels.

### Divers
- Radius cartes : 6px ; chips : 20px ; boutons : 4‑5px.
- Bordures principales : 1.5–2px `#2b2622` / `#e0d5bd`.
- Ombres : `0 14px 40px rgba(40,30,15,.18)` (cartes), plus douces pour notes/bulles.

---

## Assets (tout est personnalisable — voir plus bas)
Tous les PNG sont **détourés à fond transparent** (remplissage depuis les bords, pour préserver les blancs internes comme les touffes d'oreilles).

| Fichier | Rôle | Dimensions | Format animation |
|---|---|---|---|
| `assets/wolf-walk.png` | Renard‑marchand qui marche (hero) | bande 1024×280 | **4 frames** côte‑à‑côte (256×280 chacune), affichées 48×52, `steps(4)` |
| `assets/anim-duck.png` | Caneton baladeur | bande 4 frames | 4 frames, `steps(4)`, affiché ~40px de large |
| `assets/anim-rabbit.png` | Lapin baladeur | bande 4 frames | idem (oriente à droite) |
| `assets/anim-hedgehog.png` | Hérisson baladeur | bande 4 frames | idem |
| `assets/persona-full-{smile,neutral,sad,surprise}.png` | Portrait corps entier, 1 par expression, **même taille** | ~342×478 | image fixe, swap au survol |
| `assets/source/persona-body.png` | Corps seul (détouré, sans fragment) | 342×420 | source pour recomposer |
| `assets/source/persona-{smile,neutral,sad,surprise}.png` | Têtes/bustes détourés (4 expressions) | ~218×246 | source pour recomposer |

> Note : les onglets 02‑05 utilisent uniquement des formes CSS (pas d'asset image).

---

## 🔧 Comment TOUT personnaliser

### Remplacer un sprite d'animal qui marche
1. Fournir une **bande horizontale de N frames** (toutes de même taille), fond transparent, **orientée vers la droite**, sujet **calé en bas** (les pattes touchent le bas de chaque case).
2. Mettre à jour, dans le composant : la largeur d'affichage, `background-size` (= largeur_frame_affichée × N), et le keyframe de marche (`background-position-x` de 0 à `-(N × largeur_frame_affichée)`), avec `steps(N)`.
3. La pose « à l'arrêt » est la **frame 0** : dessinez‑la debout/neutre.

### Changer le persona (corps + expressions)
Le portrait est **un corps + une tête superposée** recomposés hors‑ligne en 4 images finales (`persona-full-*`). Pour régénérer après avoir changé un visage ou le corps :
1. Détourer le **corps** (`source/persona-body.png`) et chaque **tête** (`source/persona-*.png`) sur fond transparent.
2. **Effacer la tête d'origine du corps** (rectangle centré sur la tête, du haut jusqu'à la ligne du cou) — c'est ce qui évite la *superposition*/couture.
3. Détecter la largeur de tête « oreille‑à‑oreille » et la **ligne de cou** du corps (sur une bande centrale, pour ignorer les queues qui sont larges en haut).
4. Coller chaque tête mise à l'échelle (largeur ≈ largeur de tête du corps), **centrée**, le collier/menton aligné sur la ligne de cou.
5. Exporter les 4 images **à dimensions identiques** ⇒ aucun saut entre expressions.
   (Le script de compositing utilisé est décrit étape par étape ci‑dessus ; reproductible avec un `<canvas>` ou ImageMagick/Python PIL.)

### Changer les expressions au survol
Liste d'images dans `heroExpr` (ordre Sourire/Neutre/Boudeuse/Surprise). Ajoutez‑en autant que de `persona-full-*` fournis.

### Couleurs / typo
Centralisez les tokens ci‑dessus en variables (CSS custom properties ou thème). Le prototype les écrit en dur (inline) — à factoriser en production.

### Contenu projets
Remplacez les 8 cartes placeholder + les 8 pins par vos vrais projets (titre, description, stack, lien démo, lien repo, screenshot). Le `data` peut piloter à la fois les pins de la carte et les cartes détaillées.

---

## Files
- `Portfolio Wireframes.dc.html` — le design (template + logique). **Référence**, à recréer dans votre stack.
- `support.js` — runtime nécessaire pour **ouvrir/voir** le prototype localement (ne pas porter en prod).
- `assets/…` — sprites & portraits détourés.
- `assets/source/…` — sources du persona pour recomposer.

### Ouvrir le prototype localement
Servez le dossier via un petit serveur statique (ex. `npx serve .`) puis ouvrez `Portfolio Wireframes.dc.html` (les chemins d'assets sont relatifs à la racine du dossier — déplacez les PNG à la racine **ou** ajustez les chemins `assets/` dans le HTML si besoin).
