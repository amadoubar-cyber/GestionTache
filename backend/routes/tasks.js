const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const {
  getTasksByUserId,
  createTask,
  updateTask,
  deleteTask
} = require('../utils/database');

const router = express.Router();

// Toutes les routes nécessitent une authentification
router.use(authenticateToken);

// Récupérer toutes les tâches de l'utilisateur
router.get('/', (req, res) => {
  try {
    const tasks = getTasksByUserId(req.user.userId);
    res.json({
      message: 'Tâches récupérées avec succès',
      tasks
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des tâches:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Créer une nouvelle tâche
router.post('/', (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ message: 'Le texte de la tâche est requis' });
    }

    const newTask = createTask({
      text: text.trim(),
      completed: false,
      userId: req.user.userId
    });

    res.status(201).json({
      message: 'Tâche créée avec succès',
      task: newTask
    });
  } catch (error) {
    console.error('Erreur lors de la création de la tâche:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Mettre à jour une tâche
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { text, completed } = req.body;
    const userId = req.user.userId;

    // Vérifier que au moins un champ est fourni
    if (text === undefined && completed === undefined) {
      return res.status(400).json({ message: 'Au moins un champ à mettre à jour est requis' });
    }

    // Vérifier que le texte n'est pas vide si fourni
    if (text !== undefined && text.trim().length === 0) {
      return res.status(400).json({ message: 'Le texte de la tâche ne peut pas être vide' });
    }

    const updates = {};
    if (text !== undefined) updates.text = text.trim();
    if (completed !== undefined) updates.completed = completed;

    const updatedTask = updateTask(id, userId, updates);

    if (!updatedTask) {
      return res.status(404).json({ message: 'Tâche non trouvée' });
    }

    res.json({
      message: 'Tâche mise à jour avec succès',
      task: updatedTask
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour de la tâche:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Supprimer une tâche
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const deleted = deleteTask(id, userId);

    if (!deleted) {
      return res.status(404).json({ message: 'Tâche non trouvée' });
    }

    res.json({
      message: 'Tâche supprimée avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la suppression de la tâche:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
