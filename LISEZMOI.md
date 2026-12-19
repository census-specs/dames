# Dames Néon — pack PWA

## Contenu
```
index.html            le jeu (un seul fichier)
manifest.webmanifest  nom, icônes, plein écran
sw.js                 service worker (hors connexion)
icons/                icônes de l'application
musique/              menu.mp3 et jeu.mp3 à déposer ici
.nojekyll             évite le traitement Jekyll de GitHub Pages
```

## Mettre en ligne (GitHub Pages)
1. Crée un dépôt GitHub et envoie tout le contenu de ce dossier à la racine du dépôt.
2. Settings > Pages > Source : *Deploy from a branch*, branche `main`, dossier `/ (root)`.
3. Après une minute, le jeu est sur `https://TON-COMPTE.github.io/NOM-DU-DEPOT/`.
4. Ouvre ce lien sur le téléphone puis installe : Android (Chrome) bouton *Installer* dans Paramètres du jeu ou menu du navigateur ; iPhone (Safari) Partager > *Sur l'écran d'accueil*.

## Musiques
- Dépose `menu.mp3` et `jeu.mp3` dans le dossier `musique/` (noms exacts, minuscules).
- Chaque joueur peut ensuite les garder sur son téléphone : Paramètres > *Musiques sur l'appareil* > *Télécharger sur l'appareil*.
- Le même écran permet d'importer ses propres fichiers.

## Mettre à jour
- Remplace `index.html` dans le dépôt : la nouvelle version arrive au lancement suivant, avec connexion.
- Si tu changes les icônes ou le manifeste, augmente `VERSION` dans `sw.js`.
