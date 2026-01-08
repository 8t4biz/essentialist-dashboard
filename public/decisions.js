function getVerdict(metrics) {
  const score = metrics.growth + metrics.engagement;
  if (score >= 6) return '🔁 Double-Down';
  if (score >= 3) return '🛠 Iterate';
  return '❌ Kill';
}

fetch('/api/projects')
  .then(res => res.json())
  .then(projects => {
    const list = document.getElementById('decisionList');

    // 🧠 Variables
    let totalProjects = projects.length;
    let totalScore = 0;

    // 🧠 Objet pour compter les verdicts
    const verdictCounts = {
      '🔁 Double-Down': 0,
      '🛠 Iterate': 0,
      '❌ Kill': 0
    };

    // 🧠 Boucle sur le tableau de projets
    projects.forEach(p => {
      const score = p.metrics.growth + p.metrics.engagement;
      totalScore += score;

      const verdict = getVerdict(p.metrics);
      verdictCounts[verdict] += 1;

      // Affichage d'une ligne projet
      const li = document.createElement('li');
      li.textContent = `${p.name} → ${verdict}`;
      list.appendChild(li);
    });

    // 🧠 Calcul du score moyen
    const averageScore = (totalScore / totalProjects).toFixed(1);

    // 🧠 Affichage dans la page
    document.getElementById('total').textContent = `Nombre de projets : ${totalProjects}`;
    document.getElementById('average').textContent = `Score moyen : ${averageScore}`;
    document.getElementById('verdicts').textContent =
      `Résultats : 🔁 ${verdictCounts['🔁 Double-Down']}, 🛠 ${verdictCounts['🛠 Iterate']}, ❌ ${verdictCounts['❌ Kill']}`;
  });