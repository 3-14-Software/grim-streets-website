# Grim Streets — site vitrine

Page de présentation et de téléchargement de **Grim Streets**, hack'n'slash urbain en 3D
isométrique de 3.14 Software. Le code du jeu vit dans un autre dépôt, privé.

Site statique, sans framework ni étape de construction :

```bash
python3 -m http.server 8098   # puis http://localhost:8098
```

- `index.html`, `style.css`, `main.js` : la page, sa feuille de style, la galerie et le baladeur.
- `assets/` : captures d'écran, boîte, logo, titres dans la police du jeu, musique.
- `no-quarter/` : la page de *Grim Streets: No Quarter*, qui reprend `style.css` et `assets/`. Ses boutons
  visent une version précise ; sa *release* se crée avec `--latest=false`, sinon ceux de la page
  principale (`releases/latest`) cassent.
- `.github/workflows/pages.yml` : publication sur GitHub Pages à chaque push sur `main`.

Les archives du jeu sont publiées en *releases* de ce dépôt. Tant qu'aucune n'existe, le
`<body>` porte la classe `prerelease` et les boutons de téléchargement sont éteints : la retirer
les allume.

Images et musique viennent du dépôt du jeu, par ses outils (`tools/site_titles.gd`,
`tools/bigbox_art.py`, `tools/blender/bigbox.py`). Police Comic Neue : SIL OFL
(`assets/fonts/ComicNeue-OFL.txt`).
