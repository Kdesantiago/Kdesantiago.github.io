# Kdesantiago — Le Grimoire du Marchand

Portfolio personnel — **site statique**, prêt pour **GitHub Pages**.
Aucun build, aucune dépendance : ce sont des fichiers HTML/CSS/JS que le navigateur
ouvre directement. Tu pousses, ça marche.

> Réalisé à partir de la **Direction 01** du handoff de design (thème *Spice & Wolf × Dark Souls*).
> Le prototype d'origine et ses notes sont conservés dans [`docs/DESIGN-HANDOFF.md`](docs/DESIGN-HANDOFF.md).

---

## ✨ Ce que contient la page
Un seul long parchemin qui se déroule :
- **Hero** — nom, rôle, note manuscrite. Le **renard-marchand** marche sur la ligne (clique-le 5 fois… 🦊).
- **Le Voyageur** — bio.
- **L'Inventaire** — compétences.
- **La Route des Marchandises** — carte animée (charriot + pins), cartes projet, animaux pixel.
- **La Route parcourue / Le Registre** — parcours + grille de contributions.
- **Contact** — liens + bouton CV.

---

## 🚀 Mettre en ligne sur GitHub Pages (pas à pas)

1. **Crée un dépôt** sur GitHub.
   - Pour une adresse `https://<ton-pseudo>.github.io` → nomme le dépôt **exactement** `<ton-pseudo>.github.io`.
   - Pour une adresse `https://<ton-pseudo>.github.io/portfolio` → nomme-le comme tu veux (ex. `portfolio`).
   *(Les chemins du site sont relatifs : les deux cas fonctionnent sans rien changer.)*

2. **Envoie les fichiers.** Dans ce dossier, en terminal :
   ```bash
   git init
   git add .
   git commit -m "Portfolio — Le Grimoire du Marchand"
   git branch -M main
   git remote add origin https://github.com/<ton-pseudo>/<nom-du-depot>.git
   git push -u origin main
   ```
   *(Tu peux aussi glisser-déposer les fichiers via le bouton « Add file → Upload files » sur GitHub.)*

3. **Active Pages.** Sur GitHub : **Settings → Pages → Build and deployment**
   → *Source* = **Deploy from a branch** → *Branch* = **`main`** / **`/ (root)`** → **Save**.

4. **Attends ~1 minute**, puis ouvre l'URL affichée par GitHub. C'est en ligne. 🎉

---

## 🔍 Prévisualiser en local (avant de publier)
Ouvre un terminal dans ce dossier :
```bash
python3 -m http.server 8000
# puis va sur http://localhost:8000
```
> Ouvre via un serveur local (commande ci-dessus), **pas** en double-cliquant le fichier :
> certains navigateurs bloquent les images/animations sur `file://`.

---

## 🎨 Tout personnaliser — un seul fichier
Ouvre [`assets/js/app.js`](assets/js/app.js) : tout en haut, l'objet **`CONFIG`** pilote toute la page.

| Champ | Ce qu'il change |
|---|---|
| `name`, `role`, `overline`, `tagline` | Le hero (nom, sous-titre, note manuscrite) |
| `links.github / linkedin / email / cv` | Les liens du footer + le bouton CV |
| `bio` | Le texte « Le Voyageur » |
| `skills.langages / ia / infra` | Les puces de « L'Inventaire » |
| `projects[]` | **Pilote à la fois** les pins de la carte **et** les cartes projet |
| `journey[]` | La timeline « La Route parcourue » |
| `stats` | Les chiffres du « Registre » |

**Un projet** = `{ title, blurb, stack: [...], demo, repo, shot }`.
- `demo` / `repo` : mets tes URLs (laisse `"#"` pour désactiver le bouton).
- `shot` : chemin d'une capture (ex. `"assets/img/atlas.png"`) ; vide = motif rayé par défaut.
- 4 à 8 projets conseillés (les pins se répartissent automatiquement sur la route).

**Ton CV** : dépose `cv.pdf` dans `assets/` (le bouton pointe déjà sur `assets/cv.pdf`).

**Couleurs & typo** : tous les tokens sont en variables CSS en haut de
[`assets/css/styles.css`](assets/css/styles.css) (`--amber`, `--paper`, `--rose-*`…).

---

## 🗂️ Structure
```
index.html              ← la page
assets/
  css/styles.css        ← styles + design tokens
  js/app.js             ← CONFIG (ton contenu) + interactions
  img/                  ← sprites, portraits, favicon (+ ton cv.pdf / captures)
.nojekyll               ← indispensable pour GitHub Pages (ne pas supprimer)
docs/DESIGN-HANDOFF.md  ← le handoff de design d'origine (référence)
```

---

## ♿ Détails de finition
- **Accessibilité** : navigation clavier, focus visibles, `aria-label`, lien d'évitement, fermeture de la fiche à `Échap`.
- **`prefers-reduced-motion`** : les animations se figent proprement pour qui préfère moins de mouvement.
- **Responsive** : du grand écran au mobile (le parchemin passe en une colonne).

*Bonne route, voyageur.* 🐺
