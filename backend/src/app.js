const express = require('express');
const cors = require('cors');

const checklistRoutes = require('./routes/checklistRoutes');
const taskRoutes = require('./routes/taskRoutes');
const reminderRoutes = require('./routes/reminderRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/checklist', checklistRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/reminders', reminderRoutes);

app.use((error, req, res, next) => {
  res.status(500).json({ error: error.message || 'Unexpected server error' });
});

module.exports = app;
