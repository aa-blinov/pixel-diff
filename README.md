# Pixel diff

Drop two UI screenshots and slide between them, or highlight every differing pixel in red. The whole tool is one self-contained HTML file: no build step, no dependencies, no network requests.

[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Live site](https://img.shields.io/badge/live_site-GitHub_Pages-blue)](https://aa-blinov.github.io/pixel-diff/)

---

## Quick start

Hosted version: <https://aa-blinov.github.io/pixel-diff/> — or save the single `index.html` from this repository and open it in any browser. It works offline and sends nothing anywhere.

To work on it locally there is still nothing to install:

```bash
node tests/pixel-diff.test.mjs   # run the tests (Node 20+)
python3 -m http.server           # optional: serve the folder at http://localhost:8000
```

Opening `index.html` directly from disk is enough; the optional server only helps if your browser restricts clipboard pasting on file URLs.

## What it does

- **Drop two screenshots.** Drag and drop onto either slot, click to browse, or paste an image straight from the clipboard. Slot A is the before, slot B is the after; Swap exchanges them.
- **Wipe mode.** A divider with a grab handle slides across the stacked pair. Drag it on the image or use the slider; arrows on the focused slider nudge it.
- **Highlight mode.** Pixels whose channels differ by more than the sensitivity threshold glow red over the after image, with alpha scaled by how big the difference is. An opacity slider tunes the overlay.
- **Honest numbers.** Differing pixel count and percentage update live with the threshold, alongside both image sizes and the union canvas size. Different-sized inputs are compared top-left aligned on their union, with missing area counting as different.
- **Demo in one click.** No screenshots handy? "Load demo screenshots" draws two fake checkout pages that differ in the button color and label, one chart bar, a line length, the title suffix and a notification dot, then diffs them.
- **Export the diff.** Download the highlight composite as a PNG for a bug report or review thread.
- **Light and dark themes.** Hand-set gruvbox tokens inline, persisted locally. Everything is in the one file.

## Screenshots

| Wipe comparison of the demo screenshots |
| :---: |
| ![Pixel Diff wipe mode halfway between the before and after demo screenshots](docs/screenshots/main.png) |

## Configuration

There is no config file and no settings store beyond the color mode. The knobs are the sliders:

| Option | Default | What it does |
| --- | --- | --- |
| Mode | Wipe | Wipe slides between A and B; Highlight paints differences red over B. |
| Sensitivity | 8 (slider 0 to 100, mapped to 0-255) | Per-channel difference at or below this still counts as the same pixel. |
| Highlight opacity | 85% | Strength of the red overlay in Highlight mode and in the PNG export. |
| Color mode | Dark | Light/dark, remembered in localStorage. |

## How it works

Everything lives in the root `index.html`: markup, styles and script inline, zero external references (a test asserts exactly that). The diff core is pure arithmetic over RGBA arrays between `pure:diff` markers in the script: pad both images to their union size, walk the pixels, flag any whose largest channel gap beats the threshold, and write red with magnitude-scaled alpha. The test suite slices that marked section out of the shipped file and runs it under Node, so the tested code is byte-for-byte the code the page executes. Drawing, drag handling, clipboard and clipboard-paste wiring stay outside the markers.

## Development

```bash
node tests/pixel-diff.test.mjs   # unit tests for the diff core and self-containment
```

That is the whole toolchain: no install, no build, no check script. CI runs the same Node tests on every push and pull request, and GitHub Pages serves the repository root as-is. To change behavior, edit `index.html` directly; keep pure arithmetic between the `pure:diff` markers so the tests keep covering the shipped code.

## License

[MIT](LICENSE), © Alexander Blinov.
