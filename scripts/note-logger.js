const fs = require('fs');
const path = require('path');

const ideasPath = path.join(__dirname, '..', 'notes', 'sample-ideas.json');
const journalPath = path.join(__dirname, '..', 'docs', 'journal.md');

function loadIdeas() {
  const raw = fs.readFileSync(ideasPath, 'utf8');
  return JSON.parse(raw);
}

function formatJournalEntry(entry) {
  const tags = entry.tags.join(', ');
  return `- ${entry.title} (tags: ${tags})\n  - Next action: ${entry.next_action}`;
}

function appendToJournal(ideaList) {
  const timestamp = new Date().toISOString();
  const header = `\n## ${timestamp} session\n`;
  const body = ideaList.map(formatJournalEntry).join('\n');
  fs.appendFileSync(journalPath, `${header}${body}\n`);
}

if (require.main === module) {
  const ideas = loadIdeas();
  appendToJournal(ideas.slice(0, 2));
}

module.exports = {
  loadIdeas,
  formatJournalEntry,
  appendToJournal,
};
