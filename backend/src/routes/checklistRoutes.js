const express = require('express');
const { generateChecklist } = require('../services/aiChecklistService');

const router = express.Router();

router.post('/generate', async (req, res, next) => {
  try {
    const { tripType, destination, durationDays } = req.body;
    const checklist = await generateChecklist({ tripType, destination, durationDays });
    return res.json({ checklist });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
