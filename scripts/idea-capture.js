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
  const ideas = loadIdeas();
  ideas.forEach((idea, index) => {
    console.log(`${index + 1}. ${summarizeIdea(idea)}`);
    console.log(`   Next action: ${idea.next_action}`);
  });
}

module.exports = {
  loadIdeas,
  summarizeIdea,
};
