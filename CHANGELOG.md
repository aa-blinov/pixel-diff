# Changelog

All notable changes to Pixel Diff. Versions are ordered newest first.

## [Unreleased]

## 0.1.0 (2026-12-12)

### Added

- Single-file screenshot comparison: two drop zones fed by drag and drop, file picker or clipboard paste, with swap and clear.
- Wipe mode with a draggable divider and synced slider, and highlight mode painting differing pixels red at magnitude-scaled alpha over the after image.
- Sensitivity threshold, highlight opacity, live differing-pixel count and percentage, and per-image dimensions on a union canvas for differently sized inputs.
- Built-in demo screenshots drawn on canvas (a fake checkout page differing in button, chart, line length, title and notification dot) so the tool demos itself with empty hands.
- PNG export of the highlight composite. Everything (HTML, CSS, JS, favicon) lives in the one `index.html` with no build step and no external requests, in light and dark gruvbox-token themes.
- Unit tests that extract the pure diff core from the shipped file and verify it under Node, plus a self-containment check. House-standard repository layout from day one, with GitHub Pages serving the repository root as-is.
