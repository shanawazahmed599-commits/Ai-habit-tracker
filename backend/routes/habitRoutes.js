const express = require('express');
const router = express.Router();
const habitController = require('../controllers/habitController');

// For now, no auth middleware - using a mock userId in controllers
router.get('/', habitController.getAllHabits);
router.post('/', habitController.createHabit);
router.put('/:id', habitController.updateHabit);
router.delete('/:id', habitController.deleteHabit);
router.post('/:id/toggle', habitController.toggleHabitCompletion);

module.exports = router;
