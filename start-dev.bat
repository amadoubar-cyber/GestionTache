@echo off
echo 🚀 Démarrage de l'application complète...
echo.

echo 📡 Démarrage du backend...
start "Backend" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak > nul

echo 🎨 Démarrage du frontend...
start "Frontend" cmd /k "npm run dev"

echo.
echo ✅ Les deux serveurs sont en cours de démarrage !
echo 📡 Backend: http://localhost:5000
echo 🎨 Frontend: http://localhost:5173
echo.
pause
