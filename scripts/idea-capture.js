const fs = require('fs');
const path = require('path');

const ideasPath = path.join(__dirname, '..', 'notes', 'sample-ideas.json');

/**
 * Loads the JSON dump of captured ideas.
 */
function loadIdeas() {
  const raw = fs.readFileSync(ideasPath, 'utf8');
  return JSON.parse(raw);
}

/**
 * Returns a human-friendly summary for logging or a CLI preview.
 */
function summarizeIdea(idea) {
  return `${idea.title} [${idea.tags.join(', ')}] - trigger: ${idea.trigger}`;
}

if (require.main === module) {
const args = process.argv.slice(2);
// Allow filtering by comma-separated tags so the CLI can narrow down ideas.
const requestedTags = args
  .filter((arg) => arg.startsWith('--tags='))
  .flatMap((arg) => arg.replace('--tags=', '').split(',').map((tag) => tag.trim()))
  .filter(Boolean);

const ideas = loadIdeas().filter((idea) => {
  if (!requestedTags.length) {
    return true;
  }
  return requestedTags.every((tag) => idea.tags.includes(tag));
});

ideas.forEach((idea, index) => {
  console.log(`${index + 1}. ${summarizeIdea(idea)}`);
  console.log(`   Next action: ${idea.next_action}`);
});
}

module.exports = {
  loadIdeas,
  summarizeIdea,
};
