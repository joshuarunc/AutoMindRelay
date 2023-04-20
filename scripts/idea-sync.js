const path = require('path');
const fs = require('fs');

const ideasPath = path.join(__dirname, '..', 'notes', 'sample-ideas.json');

function loadIdeas() {
  const raw = fs.readFileSync(ideasPath, 'utf8');
  return JSON.parse(raw);
}

function prepareSyncPayload(ideas) {
  return ideas.map((idea) => ({
    title: idea.title,
    summary: idea.goal,
    tags: idea.tags,
    next: idea.next_action,
  }));
}

function dryRun() {
  const payload = prepareSyncPayload(loadIdeas());
  console.log('Prepared payload for remote sync:');
  payload.forEach((entry) => {
    console.log(`- ${entry.title} (${entry.tags.join(', ')})`);
  });
}

module.exports = {
  loadIdeas,
  prepareSyncPayload,
  dryRun,
};

if (require.main === module) {
  dryRun();
}
