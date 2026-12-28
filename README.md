# L'humain numérique

Un atlas des communautés d'internautes. Le site est construit par GitHub Pages à partir de ces fichiers : <https://ouaisfieu.github.io/socioweb/>

## Corriger un texte

Tous les textes sont en Markdown. Ouvrez le fichier sur GitHub, cliquez sur le crayon, modifiez, enregistrez : le site se met à jour en une ou deux minutes.

| Dossier | Contenu |
|---|---|
| `_fiches/` | les fiches de l'atlas |
| `_recits/` | les récits |
| `_comprendre/` | les pages thématiques |
| `aide.md`, `en-ligne.md`, `methode.md`… | les autres pages |
| `_data/familles.yml` | les familles de l'atlas |
| `_data/menu.yml` | le menu |

## Ajouter une fiche

Copiez une fiche existante, changez le nom du fichier (il devient l'adresse de la page), puis l'en-tête :

- `famille` : `soin`, `savoir`, `creer`, `jouer`, `retrouver`, `vivre`, `mobiliser` ou `sortir`
- `sensible: true` affiche l'encart d'aide
- `voisins` : les noms de fichiers des pages liées
- `reperes` : les chiffres, avec leur source et une confiance `etabli`, `probable` ou `conteste`

## Voir le site chez soi

```
gem install github-pages
jekyll serve
```

Les polices, dans `assets/fonts/`, sont sous licence SIL OFL.
