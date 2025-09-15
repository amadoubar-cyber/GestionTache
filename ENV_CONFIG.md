# Configuration des Variables d'Environnement

## Frontend (.env)
Créez un fichier `.env` à la racine du projet frontend :
```env
VITE_API_URL=http://localhost:5000/api
```

## Backend (.env)
Créez un fichier `.env` dans le dossier `backend/` :
```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

## Variables disponibles

### Frontend
- `VITE_API_URL` - URL de base de l'API backend (défaut: http://localhost:5000/api)

### Backend
- `PORT` - Port du serveur backend (défaut: 5000)
- `JWT_SECRET` - Clé secrète pour signer les tokens JWT
- `NODE_ENV` - Environnement (development/production)
