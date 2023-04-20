# Idea Sync Plan

This stub is the beginning of a sync helper that would mirror the `notes/` JSON into a private remote note or doc. The script currently loads the local sample ideas, shapes the payload with `title`, `summary`, `tags`, and `next` fields, and prints what would be pushed.

In a later sprint I will wire this up to a remote API or a CLI that writes to a synced markdown file, but for now the dry run is enough to keep the mental model intact.
