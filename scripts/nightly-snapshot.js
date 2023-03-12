const fs = require('fs');
const path = require('path');

const ideasPath = path.join(__dirname, '..', 'notes', 'sample-ideas.json');
const snapshotPath = path.join(__dirname, '..', 'docs', 'nightly-snapshot.md');

function loadIdeas() {
  const raw = fs.readFileSync(ideasPath, 'utf8');
  return JSON.parse(raw);
}

function tallyTags(ideas) {
  return ideas.reduce((acc, idea) => {
    idea.tags.forEach((tag) => {
      acc[tag] = (acc[tag] || 0) + 1;
    });
    return acc;
  }, {});
}

function writeSnapshot(ideas) {
  const now = new Date().toISOString();
  const tagCounts = tallyTags(ideas);
  const lines = [`## Nightly snapshot ${now}`];
  lines.push('- Total ideas: ' + ideas.length);
  lines.push('- Tag counts:');
  Object.entries(tagCounts).forEach(([tag, count]) => {
    lines.push(`  - ${tag}: ${count}`);
  });
  lines.push('');
  fs.appendFileSync(snapshotPath, lines.join('\n') + '\n');
}

if (require.main === module) {
  const ideas = loadIdeas();
  writeSnapshot(ideas);
}

module.exports = {
  loadIdeas,
  tallyTags,
  writeSnapshot,
};
