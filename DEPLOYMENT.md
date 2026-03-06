# 🚀 Guide de Déploiement sur Vercel

## ✅ Étapes de Déploiement

### 1. Créer un compte Vercel (si ce n'est pas déjà fait)

- Visitez [vercel.com](https://vercel.com)
- Cliquez sur "Sign Up"
- Connectez-vous avec votre compte GitHub

### 2. Importer le Projet

1. Sur le dashboard Vercel, cliquez sur **"Add New..."** → **"Project"**
2. Sélectionnez **"Import Git Repository"**
3. Cherchez et sélectionnez le dépôt `portforio`
4. Cliquez sur **"Import"**

### 3. Configuration du Projet

Vercel détectera automatiquement:
- **Framework**: Astro ✓
- **Build Command**: `npm run build` ✓
- **Output Directory**: `dist` ✓

Laissez les configurations par défaut et cliquez sur **"Deploy"**

### 4. Attendre le Déploiement

Vercel va:
1. Cloner le dépôt
2. Installer les dépendances (`npm install`)
3. Compiler le projet (`npm run build`)
4. Publier sur le CDN global

Cela prend généralement **2-5 minutes**.

### 5. Configurer le Domaine Personnalisé (Optionnel)

Si vous avez un domaine personnalisé:

1. Allez dans **Project Settings** → **Domains**
2. Cliquez sur **"Add Domain"**
3. Entrez votre domaine (ex: `douae-portfolio.com`)
4. Suivez les instructions pour configurer les DNS

### 6. Déploiement Automatique

À partir de maintenant, chaque fois que vous:
- Ferez un `git push` vers la branche `main`
- Vercel construira et déploiera automatiquement

## 🔗 URL de Déploiement

Une fois déployé, Vercel génère une URL comme:
```
https://portforio.vercel.app
```

Ou si vous configurez un domaine personnalisé:
```
https://douae-portfolio.com
```

## 📝 Mise à Jour du Portfolio

### Pour modifier le contenu:

1. Modifiez `src/data/portfolio.ts`
2. Faites un commit et push:

```bash
git add src/data/portfolio.ts
git commit -m "Update portfolio content"
git push origin main
```

3. Vercel redéploiera automatiquement (2-5 min)

### Pour modifier le design:

1. Modifiez les styles dans `src/styles/globals.css`
2. Testez localement: `npm run dev`
3. Commit et push
4. Vercel redéploiera

## 🧪 Tester Localement Avant de Déployer

```bash
# Démarrer le serveur de développement
npm run dev

# Consulter: http://localhost:4321
```

## 📊 Vérifier les Déploiements

Dans le dashboard Vercel:
1. Cliquez sur votre projet `portforio`
2. Allez dans l'onglet **"Deployments"**
3. Voyez l'historique de tous les déploiements

## 🆘 Troubleshooting

### Le build échoue sur Vercel mais fonctionne localement

**Solution**: Vérifiez que `dist/` est dans `.gitignore`:
```
dist/
node_modules/
.env.local
```

### L'URL change à chaque déploiement

**Solution**: Configurez un domaine personnalisé ou un alias stable.

### Les variables d'environnement ne sont pas chargées

**Solution**: Configurez les variables dans Vercel:
1. Project Settings → Environment Variables
2. Ajoutez vos variables

### Les formulaires ne fonctionnent pas

**Solution**: Intégrez Formspree:
1. Créez un compte sur [formspree.io](https://formspree.io)
2. Créez un nouveau formulaire
3. Remplacez l'ID dans `src/pages/contact.astro`

## 📱 Partager le Portfolio

Une fois déployé:

### Sur LinkedIn:
1. Allez sur votre profil LinkedIn
2. Éditez la section "Website" ou "URL"
3. Ajoutez l'URL du portfolio (ex: `https://portforio.vercel.app`)
4. Enregistrez

### En général:
- Partage l'URL dans tous vos profils
- Ajoute au CV/lettre de motivation
- Inclut dans les signatures email

## 🎉 Félicitations!

Votre portfolio est maintenant en ligne et accessible au monde entier! 🌍

---

**Support**: Pour des questions, consultez la [documentation Vercel](https://vercel.com/docs) ou la [documentation Astro](https://docs.astro.build)
