# CLI Workflow

When I work on EchoTrail Studio I run the helpers manually from the repo root. The small CLI scripts are:

- `node scripts/idea-capture.js --tags=bot` to focus only on entries that match the current mood or domain.
- `node scripts/note-logger.js` to append a short summary of the latest thoughts to `docs/journal.md`.
- `node scripts/nightly-snapshot.js` to write a timestamped tag tally into `docs/nightly-snapshot.md`.
- `node scripts/idea-sync.js` to run a dry synchronization run and see what payload would be pushed to a remote note.

I keep these commands in my day planner so the CI-free flow stays consistent. Each helper accepts no dependencies beyond the standard Node runtime, so opening the repo and running them locally feels the same whether I'm on my laptop or on a borrowed workstation.
