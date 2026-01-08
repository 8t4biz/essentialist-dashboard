const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(express.static('public'));
app.use(express.json());

// Récupérer tous les projets
app.get('/api/projects', (req, res) => {
  const raw = fs.readFileSync(DATA_FILE);
  const projects = JSON.parse(raw);
  res.json(projects);
});

// Ajouter un nouveau projet
app.post('/api/projects', (req, res) => {
  const newProject = req.body;

  if (!newProject.name || !newProject.metrics) {
    return res.status(400).json({ error: "Nom ou metrics manquants" });
  }

  const raw = fs.readFileSync(DATA_FILE);
  const projects = JSON.parse(raw);

  projects.push(newProject);

  fs.writeFileSync(DATA_FILE, JSON.stringify(projects, null, 2));
  res.status(201).json({ success: true });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Dashboard prêt sur http://localhost:${PORT}`);
});