# Nightly Snapshots

When the evening winds down, I run `scripts/nightly-snapshot.js` to capture tag counts for the ideas that got logged that day. It leaves a lean trace that helps me spot whether I am leaning more into AI, trading, or tooling.

The script writes a headline with the current timestamp, how many ideas were reviewed, and the per-tag distribution. Keeping the file append-only lets me scroll back and see whether the balance of my side project is shifting.
