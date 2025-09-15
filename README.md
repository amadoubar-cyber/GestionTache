# Gestionnaire de Tâches - Fullstack

Une application complète de gestion de tâches avec authentification, développée avec React (frontend) et Node.js/Express (backend).

## 🚀 Fonctionnalités

### Frontend (React)
- ✅ **Ajout et suppression de tâches** - Interface intuitive pour créer et supprimer des tâches
- ✅ **Marquer comme terminé/non terminé** - Toggle facile avec indicateur visuel
- ✅ **Édition des tâches** - Modification en place avec raccourcis clavier
- ✅ **Authentification complète** - Inscription, connexion, réinitialisation de mot de passe
- ✅ **Routes protégées** - Accès sécurisé aux fonctionnalités
- ✅ **Navigation** - Routing avec React Router (Accueil, À propos)
- ✅ **Statistiques** - Compteurs et barre de progression
- ✅ **Interface responsive** - Design adaptatif avec Tailwind CSS
- ✅ **Optimisations** - React.memo, useCallback, useMemo pour les performances

### Backend (Node.js/Express)
- ✅ **API REST complète** - Endpoints pour toutes les opérations
- ✅ **Authentification JWT** - Tokens sécurisés avec expiration
- ✅ **Hachage des mots de passe** - Sécurité avec bcrypt
- ✅ **Base de données JSON** - Stockage persistant des données
- ✅ **Validation des données** - Contrôles côté serveur
- ✅ **Gestion des erreurs** - Réponses d'erreur structurées

## 🛠️ Technologies utilisées

### Frontend
- **React 18** - Framework UI moderne
- **React Router 6** - Navigation côté client
- **Tailwind CSS** - Framework CSS utilitaire
- **Vite** - Outil de build rapide
- **Jest** - Framework de tests
- **React Testing Library** - Tests de composants
- **Context API** - Gestion d'état globale

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **JWT** - Authentification par tokens
- **bcryptjs** - Hachage des mots de passe
- **CORS** - Gestion des requêtes cross-origin
- **dotenv** - Variables d'environnement

## 📦 Installation

1. **Cloner le repository**
   ```bash
   git clone <votre-repo-url>
   cd gestionnaire-taches
   ```

2. **Installer toutes les dépendances (frontend + backend)**
   ```bash
   npm run install:all
   ```

3. **Démarrer l'application complète**
   ```bash
   npm run dev
   ```

4. **Ou démarrer séparément**
   ```bash
   # Backend seulement
   npm run backend:dev
   
   # Frontend seulement  
   npm run frontend:dev
   ```

5. **Accéder à l'application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - Health Check: http://localhost:5000/api/health

## 🧪 Tests

L'application inclut des tests unitaires et d'intégration :

```bash
# Lancer tous les tests
npm test

# Lancer les tests en mode watch
npm run test:watch
```

### Couverture des tests

- ✅ **AddTask** - Tests d'ajout de tâches
- ✅ **TaskItem** - Tests d'édition et toggle
- ✅ **TaskContext** - Tests de gestion d'état et localStorage

## 🚀 Déploiement

### Vercel (Recommandé)

1. **Installer Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Déployer**
   ```bash
   vercel
   ```

### Netlify

1. **Build de production**
   ```bash
   npm run build
   ```

2. **Déployer le dossier `dist`** sur Netlify

### GitHub Pages

1. **Installer gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Ajouter le script dans package.json**
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Déployer**
   ```bash
   npm run deploy
   ```

## 📁 Structure du projet

```
src/
├── components/          # Composants réutilisables
│   ├── AddTask.jsx     # Formulaire d'ajout
│   ├── TaskItem.jsx    # Élément de tâche
│   ├── TaskList.jsx    # Liste des tâches
│   ├── TaskStats.jsx   # Statistiques
│   └── Layout.jsx      # Layout principal
├── context/            # Gestion d'état
│   └── TaskContext.jsx # Context des tâches
├── pages/              # Pages de l'application
│   ├── Home.jsx        # Page d'accueil
│   └── About.jsx       # Page à propos
├── test/               # Configuration des tests
│   └── setup.js        # Setup Jest
└── main.jsx            # Point d'entrée
```

## ⚡ Optimisations implémentées

### Performance
- **React.memo** - Évite les re-rendus inutiles des composants
- **useCallback** - Mémorise les fonctions pour éviter les re-créations
- **useMemo** - Mémorise les calculs coûteux (tri, pourcentages)
- **Context API** - Gestion d'état optimisée avec reducer

### UX/UI
- **Design responsive** - Adaptatif mobile/desktop
- **Animations fluides** - Transitions CSS
- **Accessibilité** - ARIA labels et navigation clavier
- **Feedback visuel** - États de chargement et confirmations

## 🎯 User Stories implémentées

- [x] En tant qu'utilisateur, je peux ajouter une nouvelle tâche
- [x] En tant qu'utilisateur, je peux supprimer une tâche
- [x] En tant qu'utilisateur, je peux marquer une tâche comme terminée
- [x] En tant qu'utilisateur, je peux modifier le texte d'une tâche
- [x] En tant qu'utilisateur, mes tâches sont sauvegardées automatiquement
- [x] En tant qu'utilisateur, je peux naviguer entre les pages
- [x] En tant qu'utilisateur, je vois des statistiques sur mes tâches

## 🔧 Scripts disponibles

```bash
npm run dev      # Serveur de développement
npm run build    # Build de production
npm run preview  # Prévisualisation du build
npm run lint     # Linting ESLint
npm test         # Tests Jest
```

## 📱 Captures d'écran

### Page d'accueil
- Interface moderne avec formulaire d'ajout
- Liste des tâches avec actions (éditer, supprimer)
- Statistiques en temps réel

### Page à propos
- Présentation des fonctionnalités
- Technologies utilisées
- Optimisations implémentées

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -m 'Ajouter nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

Développé dans le cadre du projet final du module React.

---

**Lien de déploiement :** [Votre lien de déploiement ici]
**Repository GitHub :** [Votre lien GitHub ici]
