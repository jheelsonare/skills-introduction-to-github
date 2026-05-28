const express = require('express');
const { demoTasks } = require('../data/demoData');

const router = express.Router();
let tasks = [...demoTasks];

router.get('/', (req, res) => {
  res.json({ tasks });
});

router.post('/', (req, res) => {
  const { title, category = 'Shopping' } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'title is required' });
  }

  const task = {
    id: String(Date.now()),
    title,
    category,
    completed: false
  };

  tasks.push(task);
  return res.status(201).json({ task });
});

router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return res.status(404).json({ error: 'task not found' });
  }

  const { title, category, completed } = req.body;

  if (typeof title === 'string') task.title = title;
  if (typeof category === 'string') task.category = category;
  if (typeof completed === 'boolean') task.completed = completed;

  return res.json({ task });
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const before = tasks.length;
  tasks = tasks.filter((item) => item.id !== id);

  if (before === tasks.length) {
    return res.status(404).json({ error: 'task not found' });
  }

  return res.status(204).send();
});

module.exports = router;
