# Portfolio – Thiziri SAHEL

Portfolio de Thiziri SAHEL, développeuse web à Limoges. Il présente mon profil, mes compétences, mes projets et mon parcours. Le site est développé avec React, Vite et SASS.

🔗 **Site en ligne :** https://thiziri-sahel.netlify.app

## Technologies

- React
- Vite
- React Router (navigation entre les pages)
- SASS (variables, mixins, imbrication)
- JSON chargé avec `fetch`
- Google Fonts et Font Awesome (polices et icônes), icônes Devicon hébergées sur le site
- Git / GitHub, Netlify

## Fonctionnalités

- Une page d'accueil avec les sections : présentation, à propos, compétences, projets, parcours et contact
- Deux pages légales : mentions légales et politique de confidentialité
- Menu mobile
- Design responsive (mobile, tablette, ordinateur)
- Accessibilité : navigation au clavier, balises sémantiques, textes pour lecteurs d'écran

## Structure des dossiers

```
├── public/
│   ├── data/            content.json : le contenu du site
│   ├── images/          photo et images des projets
│   ├── icons/           icônes des compétences
│   ├── logos/           logo
│   └── cv/              CV en PDF
└── src/
    ├── Pages/           accueil et pages légales
    ├── components/      un dossier par composant (JSX + SCSS)
    ├── Router/          les routes du site
    ├── hooks/           useFetch : charge le fichier JSON
    └── assets/styles/   variables, mixins et styles généraux
```

Pour modifier le profil, les compétences, les projets ou le parcours, il suffit de changer `public/data/content.json`.

## Installation et lancement

Prérequis : Node.js 22.12 ou plus.

```bash
git clone https://github.com/ThiziriCHEBILI/Portfolio-OCR.git
cd Portfolio-OCR
npm install     # installe les dépendances
npm run dev     # lance le site en local
npm run build   # crée la version finale dans dist/
```

## Déploiement

Le site est hébergé sur Netlify (commande : `npm run build`, dossier publié : `dist`).

La configuration est dans `netlify.toml`. Ce fichier contient aussi une redirection de toutes les adresses vers `index.html`, pour que React Router fonctionne quand on ouvre ou recharge directement une page comme `/mentions-legales`.

## Auteure

**Thiziri SAHEL** – Développeuse web à Limoges<br>
[LinkedIn](https://www.linkedin.com/in/thizirichebili) · [GitHub](https://github.com/ThiziriCHEBILI)
