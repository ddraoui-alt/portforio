# 🚀 Portfolio Web - Douae Draoui

Un portfolio web moderne et responsive construite avec **Astro**, **TypeScript**, et **CSS moderne**. Design minimaliste professionnel avec support du mode sombre.

🌐 **[Voir le portfolio en direct](https://portfolio-douae-draoui.vercel.app)** - Déployé sur Vercel

## 📋 Caractéristiques

- ✨ **Design Minimaliste Professionnel** - Interface épurée et moderne
- 📱 **Responsive** - Optimal sur téléphones, tablettes et bureaux
- 🌙 **Mode Sombre** - Support complet du thème clair/sombre
- ♿ **Accessible** - Respect des normes WCAG
- ⚡ **Haute Performance** - Optimisé pour les déploiements statiques
- 🎯 **SEO Friendly** - Métadonnées optimisées
- 📦 **Facile à Mettre à Jour** - Configuration centralisée

## 🛠️ Tech Stack

- **Framework**: [Astro](https://astro.build) v4+
- **Language**: TypeScript
- **Styling**: CSS Custom Properties
- **Deployment**: Vercel
- **Package Manager**: npm

## 📁 Structure du Projet

```
/src
├── components/        # Composants réutilisables Astro
│   ├── Hero.astro
│   ├── Section.astro
│   ├── ProjectCard.astro
│   └── TimelineCard.astro
├── layouts/          # Layouts Astro
│   └── MainLayout.astro
├── pages/            # Pages du site (routes)
│   ├── index.astro   # Accueil
│   ├── projects.astro # Projets
│   └── contact.astro  # Contact
├── data/             # Données statiques
│   └── portfolio.ts   # Configuration du portfolio
├── styles/           # Styles globaux
│   └── globals.css    # Variables CSS et styles de base
└── public/           # Ressources statiques

astro.config.mjs     # Configuration Astro
vercel.json          # Configuration Vercel
package.json         # Dépendances et scripts
```

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 18+
- npm ou yarn

### Installation

```bash
# Cloner le dépôt
git clone https://github.com/ddraoui-alt/portforio.git
cd portforio

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Le site sera accessible sur http://localhost:4321

## 🎨 Mise à Jour du Contenu

Tout le contenu du portfolio est centralisé dans `src/data/portfolio.ts`. Modifiez ce fichier pour:

- **Informations personnelles** - Nom, titre, bio, réseaux sociaux
- **Éducation** - Écoles, diplômes, années
- **Expérience** - Entreprises, postes, réalisations
- **Projets** - Titres, descriptions, technologies, liens
- **Compétences** - Catégories et skills

### Exemple de modification:

```typescript
export const portfolio = {
  personal: {
    name: "Votre Nom",
    title: "Votre Titre",
    email: "votre@email.com",
    // ... autres infos
  },
  // ...
};
```

## 🔨 Scripts Disponibles

```bash
# Développement
npm run dev          # Démarrer le serveur dev (localhost:4321)

# Production
npm run build        # Compiler pour la production
npm run preview      # Prévisualiser la build locale

# Utilitaires
npm run astro ...    # Exécuter des commandes Astro CLI
```

## 📝 Personnalisation

### Modification des Couleurs

Les couleurs sont définies comme variables CSS dans `src/styles/globals.css`:

```css
:root {
  --primary: #1a73e8;           // Couleur primaire
  --secondary: #34a853;         // Couleur secondaire
  --accent: #fbbc04;            // Couleur d'accent
  /* ... autres variables ... */
}
```

### Modification des Typographies

```css
:root {
  --font-size-base: 1rem;
  --line-height-normal: 1.5;
  /* ... */
}
```

## 🌐 Déploiement sur Vercel

### ✨ Déploiement Actif

**✅ Site actuellement en direct:** [https://portfolio-douae-draoui.vercel.app](https://portfolio-douae-draoui.vercel.app)

### Méthode 1: Déploiement Automatique (Recommandé)

1. Créez un compte sur [Vercel.com](https://vercel.com)
2. Connectez votre dépôt GitHub
3. Vercel construit et déploie automatiquement à chaque push

### Méthode 2: Déploiement CLI

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
vercel
```

### Méthode 3: Build Local puis Déploiement

```bash
# Construire le site
npm run build

# Le dossier 'dist' contient votre site prêt à déployer
# Téléchargez-le sur Vercel
```

## ✅ Checklist de Déploiement

- [x] Mettre à jour `src/data/portfolio.ts` avec vos infos
- [x] Tester localement: `npm run dev`
- [x] Vérifier le build: `npm run build`
- [x] Pousser sur GitHub
- [x] Connecter à Vercel
- [x] Vérifier le site déployé: **[portfolio-douae-draoui.vercel.app](https://portfolio-douae-draoui.vercel.app)**
- [ ] Ajouter l'URL au profil LinkedIn

## 📱 Intégration Formspree (Contact)

Pour activer le formulaire de contact:

1. Créez un compte sur [Formspree.io](https://formspree.io)
2. Créez un nouveau formulaire
3. Remplacez `xyzzzzzz` dans `src/pages/contact.astro` par votre ID Formspree

```html
<!-- Dans src/pages/contact.astro -->
<form action="https://formspree.io/f/votre_id_ici" method="POST">
```

## 🎯 Bonnes Pratiques

- ✅ Validez avec les validateurs W3C
- ✅ Testez la performance avec Lighthouse
- ✅ Vérifiez le SEO avec les outils Google
- ✅ Testez l'accessibilité (A11y)
- ✅ Faites des commits clairs et descriptifs

## 🤝 Contribution et Support

Pour des questions ou problèmes:
- 📧 Email: [d.draoui@esisa.ac.ma](mailto:d.draoui@esisa.ac.ma)
- 🐙 GitHub: [@ddraoui-alt](https://github.com/ddraoui-alt)
- 💼 LinkedIn: [Voir le profil](https://www.linkedin.com/in/douae-draoui/)

## 📚 Ressources Utiles

- [Documentation Astro](https://docs.astro.build)
- [Guide Astro Deploy](https://docs.astro.build/en/guides/deploy/)
- [Vercel Documentation](https://vercel.com/docs)
- [Web Accessibility (WCAG)](https://www.w3.org/WAI/standards-guidelines/wcag/)

## 📄 Licence

Ce projet est open source. Libre d'utilisation pour usage personnel.

---

**Dernière mise à jour:** Mars 2026 ✨ Déploiement Vercel actif
**Créé avec ❤️ par Douae Draoui**
