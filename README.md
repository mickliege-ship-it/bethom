# BeThom - Site vitrine de Thomas, graphiste freelance

Intégration en HTML5 et CSS3 de la maquette Figma du site vitrine de Thomas, graphiste freelance (identité visuelle, UI, illustration).

- **Site en ligne** : *(lien ajouté après la mise en ligne)*
- **Maquette** : Figma, versions ordinateur et mobile

## Aperçu du contenu

Une seule page, avec un menu fixe et des ancres vers chaque section :

| Section | Ancre |
|---|---|
| Présentation de Thomas + bouton « Télécharger mon CV » (PDF) | `#accueil` |
| Articles récents | `#articles` |
| Travaux en vedette | `#portfolio` |
| Me contacter (formulaire) | `#contact` |

## Technologies

- **HTML5** (balises sémantiques : `header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3** (variables CSS, Flexbox, Grid, media queries)
- **JavaScript** (uniquement pour ouvrir et fermer le menu sur mobile)
- Aucun framework, aucune dépendance à installer

## Police utilisée

**Heebo** (graisses 400, 500 et 700), chargée depuis **Google Fonts** dans le `<head>` de `index.html`, avec cette adresse :

`https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700&display=swap`

Police de secours si Heebo ne se charge pas : Arial, puis sans-serif.

## Installation

Le site est statique : il n'y a rien à compiler ni à installer.

1. **Récupérer le projet**
   - avec Git : `git clone https://github.com/mickliege-ship-it/bethom.git`
   - ou sur GitHub : bouton **Code** → **Download ZIP**, puis extraire le dossier
2. **Ouvrir le site** : double-cliquer sur `index.html` pour l'ouvrir dans un navigateur.
   Dans VS Code, l'extension **Live Preview** permet aussi de l'afficher avec rechargement automatique.
3. **Mettre en ligne** : envoyer tout le contenu du dossier (en gardant la même organisation) dans le dossier public de l'hébergement (souvent `www` ou `public_html`), par FTP ou avec le gestionnaire de fichiers de l'hébergeur.

## Organisation du projet

```
bethom/
├── index.html          → la page unique du site
├── README.md           → ce fichier
├── css/
│   └── style.css       → toute la mise en forme (ordinateur, tablette, mobile)
├── js/
│   └── script.js       → menu mobile (bouton ☰)
├── images/             → photos et visuels en WebP, icônes en SVG, favicon
└── documents/
    └── cv-thomas.pdf   → CV téléchargeable
```

## Responsive

Trois affichages, définis à la fin de `css/style.css` :

| Écran | Largeur | Adaptation |
|---|---|---|
| Ordinateur | plus de 900 px | mise en page de la maquette desktop |
| Tablette | de 601 à 900 px | marges et tailles de texte resserrées |
| Mobile | 600 px et moins | une seule colonne, menu ☰, photo au-dessus du texte |

## Qualité

- **Validation W3C** : HTML et CSS sans erreur
- **Accessibilité** : `lang="fr"`, un seul `h1`, textes `alt` descriptifs, labels sur tous les champs, lien « Aller au contenu », contraste vérifié (bouton CV en `#D63C3C` au lieu de `#FF6464` pour atteindre le ratio 4,5:1)
- **Performance** : images en WebP (la photo de Thomas passe de 246 ko à 15 ko), icônes en SVG, chargement différé (`loading="lazy"`) des images des travaux
- **Lighthouse (mobile)** : Performance 95, Accessibilité 100, Bonnes pratiques 100, SEO 100

## Palette de couleurs

| Couleur | Code | Utilisation |
|---|---|---|
| Bleu nuit | `#21243D` | titres et textes |
| Corail | `#D63C3C` | bouton « Télécharger mon CV » |
| Bleu très clair | `#EDF7FA` | fond de la section Articles |
| Bleu foncé | `#142850` | badges des années |
| Blanc | `#FFFFFF` | fonds |

## Auteur

Intégration réalisée par **Mickaël** (Illusif Agency) dans le cadre de la formation « Product Builder, No Code et IA ».
Le CV de Thomas est fictif et sert uniquement à la démonstration.