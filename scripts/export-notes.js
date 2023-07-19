const fs = require('fs');
const path = require('path');

const ideasPath = path.join(__dirname, '..', 'notes', 'sample-ideas.json');
const dumpPath = path.join(__dirname, '..', 'notes', 'exported-captures.json');

function loadIdeas() {
  const raw = fs.readFileSync(ideasPath, 'utf8');
  return JSON.parse(raw);
}

function exportSummary(ideas) {
  return ideas.map((idea) => ({
    title: idea.title,
    shortGoal: idea.goal.split('.')[0],
    tags: idea.tags,
    nextAction: idea.next_action,
  }));
}

function run() {
  const summary = exportSummary(loadIdeas());
  fs.writeFileSync(dumpPath, JSON.stringify(summary, null, 2));
  console.log(`Wrote ${summary.length} entries to ${dumpPath}`);
}

if (require.main === module) {
  run();
}

module.exports = { exportSummary };
