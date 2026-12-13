# JoOb

Le site de JoOb, la marque de Pape Moussa Diop : ingénieur en systèmes d'information et données, fondateur de [Péncum Wolof](https://pencumwolof.com).

En ligne : https://joob1812.github.io/joob-lab/

## Modifier le contenu

Tous les textes (projets, services, compétences, parcours, contact) sont dans `src/data.ts`. Le design est dans `src/styles.css`, la page dans `src/App.tsx`.

## Lancer en local

```bash
npm install
npm run dev
```

## Publier

Chaque push sur `main` construit le site et le publie sur la branche `gh-pages` (GitHub Actions, `.github/workflows/deploy.yml`).

Les fichiers de l'ancien site (CV, lettre, logo Samou Creation) sont rangés dans `archives/ancien-site/` et ne sont plus publiés.
