const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

router.post('/chat', async (req, res) => {
  try {
    const { message, userData } = req.body;
    const response = await aiService.getAICoachingResponse(message, userData);
    res.json({ response });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
