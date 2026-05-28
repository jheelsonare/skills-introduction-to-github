const express = require('express');
const { defaultReminders } = require('../data/demoData');

const router = express.Router();
let reminders = [...defaultReminders];

router.get('/', (req, res) => {
  res.json({ reminders });
});

router.post('/', (req, res) => {
  const { title, trigger } = req.body;

  if (!title || !trigger) {
    return res.status(400).json({ error: 'title and trigger are required' });
  }

  const reminder = {
    id: String(Date.now()),
    title,
    trigger
  };

  reminders.push(reminder);
  return res.status(201).json({ reminder, provider: 'firebase-ready' });
});

module.exports = router;
