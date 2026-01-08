const form = document.getElementById('projectForm');
const list = document.getElementById('projectList');

function getVerdict(metrics) {
  const score = metrics.growth + metrics.engagement;
  if (score >= 6) return '🔁 Double-Down';
  if (score >= 3) return '🛠 Iterate';
  return '❌ Kill';
}

function refreshProjects() {
  fetch('/api/projects')
    .then(res => res.json())
    .then(projects => {
      list.innerHTML = '';
      projects.forEach(p => {
        const li = document.createElement('li');
        li.textContent = `${p.name} (${p.metrics.growth}/${p.metrics.engagement}) → ${getVerdict(p.metrics)}`;
        list.appendChild(li);
      });
    });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const project = {
    name: document.getElementById('name').value,
    metrics: {
      growth: parseInt(document.getElementById('growth').value),
      engagement: parseInt(document.getElementById('engagement').value),
    }
  };

  fetch('/api/projects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(project)
  }).then(() => {
    form.reset();
    refreshProjects();
  });
});

refreshProjects();