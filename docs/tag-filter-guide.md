# Tag Filter Guide

The `scripts/idea-capture.js` helper now supports `--tags` so I can focus on a single domain without wading through all ideas. The CLI assumes a comma-separated list with the field names shown in the JSON file.

## Example

```
node scripts/idea-capture.js --tags=web3
```

This prints only entries tagged with `web3`. If I want multiple facets, I can supply them both:

```
node scripts/idea-capture.js --tags=ai,bot
```

Entries are shown with a short summary and the next action so I can decide whether to build a quick script or stash the idea for later.
