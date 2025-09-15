# Backend - Gestionnaire de Tâches

API REST pour l'application de gestion de tâches avec authentification JWT.

## 🚀 Démarrage rapide

### Prérequis
- Node.js (version 14 ou plus récente)
- npm

### Installation

1. **Installer les dépendances**
   ```bash
   npm install
   ```

2. **Démarrer le serveur de développement**
   ```bash
   npm run dev
   ```

3. **Démarrer le serveur de production**
   ```bash
   npm start
   ```

Le serveur sera accessible sur `http://localhost:5000`

## 📡 Endpoints API

### Authentification

#### POST `/api/auth/signup`
Inscription d'un nouvel utilisateur
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### POST `/api/auth/login`
Connexion utilisateur
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### POST `/api/auth/forgot-password`
Réinitialisation de mot de passe
```json
{
  "email": "john@example.com"
}
```

#### GET `/api/auth/verify`
Vérification du token JWT (nécessite Authorization header)

### Tâches

Toutes les routes de tâches nécessitent une authentification.

#### GET `/api/tasks`
Récupérer toutes les tâches de l'utilisateur connecté

#### POST `/api/tasks`
Créer une nouvelle tâche
```json
{
  "text": "Ma nouvelle tâche"
}
```

#### PUT `/api/tasks/:id`
Mettre à jour une tâche
```json
{
  "text": "Tâche modifiée",
  "completed": true
}
```

#### DELETE `/api/tasks/:id`
Supprimer une tâche

## 🔧 Configuration

### Variables d'environnement
Créez un fichier `.env` dans le dossier backend :
```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

### Base de données
Le backend utilise des fichiers JSON pour stocker les données :
- `database/users.json` - Utilisateurs
- `database/tasks.json` - Tâches

## 🛠️ Technologies utilisées

- **Express.js** - Framework web Node.js
- **bcryptjs** - Hachage des mots de passe
- **jsonwebtoken** - Authentification JWT
- **cors** - Gestion des CORS
- **dotenv** - Variables d'environnement

## 📁 Structure du projet

```
backend/
├── server.js              # Point d'entrée
├── config.js              # Configuration
├── package.json           # Dépendances
├── routes/
│   ├── auth.js           # Routes d'authentification
│   └── tasks.js          # Routes des tâches
├── middleware/
│   └── auth.js           # Middleware d'authentification
├── utils/
│   └── database.js       # Fonctions de base de données
└── database/
    ├── users.json        # Données utilisateurs
    └── tasks.json        # Données tâches
```

## 🔐 Sécurité

- Mots de passe hachés avec bcrypt
- Authentification JWT avec expiration
- Validation des données d'entrée
- Protection des routes sensibles

## 🚀 Déploiement

### Variables d'environnement de production
```env
NODE_ENV=production
PORT=5000
JWT_SECRET=your_super_secure_secret_key
```

### Build et démarrage
```bash
npm install --production
npm start
```
