---
name: Pixel Diff
description: Visual system for Pixel Diff, a single-file screenshot comparison tool using hand-set gruvbox tokens inline (no external kit, by constraint).
colors:
  canvas: "#282828"
  surface: "#3c3836"
  surface-2: "#504945"
  ink: "#ebdbb2"
  ink-soft: "#b1a491"
  line: "#504945"
  accent: "#83a598"
  warning: "#fe8019"
  danger: "#fb4934"
typography:
  body:
    fontFamily: "ui-monospace, \"Medeo Mono\", SFMono-Regular, Menlo, monospace"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  title:
    fontFamily: "ui-monospace, \"Medeo Mono\", SFMono-Regular, Menlo, monospace"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
rounded:
  md: "8px"
spacing:
  sm: "8px"
  md: "16px"
---

# Design system: Pixel Diff

## Overview

**Creative North Star: "Glass over glass"**

Pixel Diff looks like its sibling workbenches (gruvbox dark by default, warm paper light mode, monospace everywhere, hairline borders) but it is deliberately not built from `@monos/ui` components: the product constraint is one self-contained file with no build step, and component libraries need one. So the kit's values are reproduced as CSS variables copied by hand, same hexes, same roles, and that is the whole deviation. The stage is two screenshots stacked like glass; the wipe divider is the one interactive flourish, and the red highlight is the only saturated color the tool itself ever paints.

Key characteristics:

- Everything inline in `index.html`: styles, markup and script. The only external-looking reference allowed is a data-URI favicon.
- Gruvbox tokens hand-set on `:root`, with a light-mode swap under `html[data-theme="light"]`.
- Panels are `bg-surface` equivalents with 8px radius and 1px borders on the canvas ground.
- Flat chrome, no shadows. The wipe handle dot is the single raised-looking element, and it is part of the tool, not the chrome.

## Colors

The frontmatter shows the dark set; the light set swaps to the warm paper ramp (canvas `#fbf1c7`, surface `#ebdbb2`, ink `#3c3836`, line `#d5c4a1`).

### Semantic tokens

- **Canvas** (`#282828`): the page ground.
- **Surface** (`#3c3836`): panels. **Surface-2** (`#504945`): the stage field behind empty space.
- **Ink scale** (`#ebdbb2`, `#b1a491`, `#928374`): text, soft text, faint meta text.
- **Line** (`#504945`): every border, including the dashed drop-zone outline.
- **Warning** (`#fe8019`): the wipe divider and handle, and the range-input accent. It marks "the boundary you drag".
- **Danger** (`#fb4934`): the diff highlight itself, rgb(255, 59, 48) at magnitude-scaled alpha. Red means different here and nowhere else.

### Named rules

**The one-file rule.** If a style, script or asset cannot live inline, it does not ship. Token values may be copied from the kit; kit code may not be imported.

**The red rule.** The diff red appears only on pixels that differ. Chrome never borrows it for decoration, and the danger toast is its one shared exception.

## Typography

**Display Font:** ui-monospace stack (system monospace; no webfont, by constraint)
**Body Font:** ui-monospace, "Medeo Mono", SFMono-Regular, Menlo, monospace

Hierarchy, real values:

- **Wordmark:** 17px bold — `pixel-diff` plus a faint descriptor.
- **Panel heading:** 12px bold uppercase, tracked — Drop two screenshots, Overlay.
- **Body and controls:** 13-15px; slider labels 12px soft ink with tabular outputs.
- **Stats:** 12px tabular, differing count in danger red bold, because that number is the answer the page exists for.

## Layout

Single column, max 1100px: input panel (two drop zones with a Swap button between them, demo button under), then the overlay panel (stage, controls grid, stats line, actions). Drop zones sit side by side on wide screens and stack under 720px. The stage keeps the union aspect of the compared images and scales to panel width; canvases are pixel-aligned layers, never letterboxed. Controls are two columns (wipe/sensitivity, opacity grows the grid row in highlight mode) collapsing to one on narrow screens.

## Elevation & Depth

Flat. No shadows on panels or buttons. Depth in the stage is literal stacking: B at the bottom, A clipped above it in wipe mode, the diff canvas above B in highlight mode, and the wipe handle above everything. The handle's painted ring is the only shadow-like mark and belongs to the tool.

## Shapes

One radius: 8px on panels, drop zones and buttons. The wipe handle is a 26px circle on a 2px line. Segmented mode buttons square off inside their bordered group. Nothing is pill-shaped except the handle dot.

## Components

### Buttons

Hand-rolled to mirror the kit: primary is ink-filled with canvas text (Download diff PNG), default is surface with line border (Swap, Load demo, Reset). Pressed segmented states invert to ink. Disabled download/reset wait until a comparison exists.

### Drop zones

Dashed 2px borders on the canvas ground, hover and drag-over states in soft ink, thumbnail plus dimensions once loaded. They are real buttons (click opens the picker, Enter/Space too) because keyboard users must reach the same flow as drag-and-drop.

### Stage and handle

The stage is a relative stack of three canvases plus the handle. In wipe mode the top canvas is clipped with `inset()` from the right; the handle tracks the same percentage as the slider and both stay in sync whether driven by pointer, slider or keyboard. In highlight mode the top canvas hides and the diff canvas takes its place at the opacity slider's value.

### Stats line

A wrapping flex row of tabular facts (sizes, differing pixels in red, percentage, threshold). It is also the polite live region, so screen readers hear the numbers change as sensitivity moves.

## Do's and Don'ts

### Do:

- **Do** keep every asset inline; if a style needs a file, it is the wrong style for this product.
- **Do** keep red meaning "different", in the overlay, the count and the export, and nowhere else.
- **Do** keep the two canvases pixel-aligned and unscaled internally; display scaling is CSS only.

### Don't:

- **Don't** import the kit, a framework or a webfont to make the chrome nicer; the copy-pasted tokens are the whole concession.
- **Don't** smooth, align or warp the images; top-left union alignment is the contract, stated on the page.
- **Don't** add shadows or gradients to panels; the screenshots inside the stage carry all the visual richness allowed.
- **Don't** autoplay anything or request the clipboard without a user gesture; paste and drag are gestures, permissions are not.
