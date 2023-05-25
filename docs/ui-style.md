# UI Styling Notes

The preview HTML sits under `ui/` and uses a simple dark theme that mimics how I keep other night-time dashboards. The CSS keeps the layout minimal:

- A neutral background with glow borders to keep the cards readable when the screen is dim
- A grid stack so the idea cards can flow vertically without extra wrappers
- A lightweight input that matches the buttonless feel of the CLI helpers

Future tweaks include extracting the filter input into a smaller component, layering in some tag chips for live feedback, and dumping the inline sample data for an actual API call once the sync helper matures.
