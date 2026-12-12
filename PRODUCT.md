# Product

<!-- impeccable:product-schema 1 -->

## Platform

Web, as one file. The product is a single self-contained `index.html` that runs from disk or from GitHub Pages with no build step, no server and no network requests. A modern browser is the only requirement.

## Users

Developers and designers comparing UI screenshots: before/after a change, a bug report against a reference build, or two candidates in a review. They have the images on disk or on the clipboard already and want the difference pointed at, not a project created.

## Product Purpose

Pixel Diff answers "what changed between these two screenshots" in seconds: drop both images, slide a wipe to feel the boundary, or switch to highlight mode and read the exact pixels that differ, with a count and percentage to quote. Success is a diff a reviewer trusts enough to act on, produced without installing anything or uploading screenshots to a third party.

## Positioning

Screenshot diffing usually lives inside heavyweight visual-regression suites or web uploads. Pixel Diff is the opposite end: one file you can save, email, host anywhere or open offline, where the images never leave the machine. The constraint is the pitch. Everything else (wipe, red highlight, numbers) is there to make the one comparison fast and legible.

## Operating Context

The user drops screenshot A and B (files, picker or clipboard paste), loads the demo if they have nothing at hand, slides the wipe or flips to highlight, tunes sensitivity until compression noise stops shouting, reads the differing-pixel count, and downloads the red-overlay PNG into the ticket. Images are processed locally in canvas memory and discarded on reload.

## Capabilities and Constraints

Confirmed capabilities:

- Two image slots (A before, B after) fed by drag and drop, file picker or clipboard paste; swap and clear.
- Wipe mode: A clipped over B behind a draggable divider, driven by pointer drag or slider.
- Highlight mode: differing pixels painted red over B with magnitude-scaled alpha and an opacity slider.
- Sensitivity threshold on the maximum per-channel difference (including alpha), with live differing-pixel count and percentage.
- Different-sized inputs compared on their union canvas, top-left aligned.
- Built-in demo screenshots drawn on canvas (a fake checkout page differing in button, chart, text and a notification dot).
- PNG export of the highlight composite; light/dark color modes persisted locally.

Constraints that future work must preserve:

- One file. HTML, CSS and JS inline in `index.html`; no external scripts, styles, fonts or images, and no build step. The test suite enforces self-containment.
- Images never leave the page: no uploads, no tracking, no network calls with pixel data.
- The diff core stays pure and marker-delimited inside the file, so Node tests exercise the shipped algorithm verbatim.
- A pixel counts as different only above the threshold; identical pixels stay fully transparent in highlight mode.

Explicitly not built, and not to be assumed: alignment or warping of differently sized or shifted screenshots beyond top-left union, perceptual or antialiasing-aware metrics beyond the channel threshold, multi-image projects or saved comparisons, server-side review comments, and any framework or bundler.

## Brand Commitments

The name Pixel Diff in the top bar (`pixel-diff`) with the descriptor "Pixel-Diff Overlay (Single-HTML File)". The voice is plain and technical: controls say "Load demo screenshots" and "Download diff PNG". The red highlight (`#FF3B30` family expressed as rgb(255, 59, 48)) and the gruvbox dark chrome are the recognizable look; changing the highlight hue changes what users search for in exported PNGs.

## Evidence on Hand

Real and verifiable in this repository: the single-file app (`index.html`), the test suite that extracts and runs its pure core (`tests/pixel-diff.test.mjs`, 8 checks), the screenshot in `docs/screenshots/main.png`, and the deployed site at <https://aa-blinov.github.io/pixel-diff/> served from the repository root.

Not on hand, and not to be invented: benchmark claims about diff speed on huge images, user counts, or claims of alignment support that does not exist. There is no telemetry in the product.

## Product Principles

1. **One file is the feature.** If a change needs a second file, a dependency or a build step, it belongs to a different product.
2. **Images stay home.** Comparison happens in local canvas memory; privacy is a wiring fact, not a policy promise.
3. **Show the count, not just the color.** A percentage without the threshold and sizes is marketing; the stats line always carries all three.
4. **Demo before upload.** A first-time visitor with empty hands still sees a real diff within one click.
5. **Threshold is a first-class control.** Screenshots lie at byte level (compression, antialiasing); sensitivity is how the user tells the truth they mean.

## Accessibility & Inclusion

Drop zones are focusable buttons with labels and keyboard activation, sliders are native range inputs (arrow keys move the wipe and threshold), mode is a labeled toggle group with pressed state, and stats are announced politely as they change. Known limits, stated honestly: the stage itself has an aria-label but no textual pixel-by-pixel equivalent beyond the count and percentage, the wipe handle is operable via the slider rather than directly by keyboard focus, and red-on-image highlighting can be hard to see for some color-vision deficiencies, mitigated by the numeric stats and the downloadable PNG.
