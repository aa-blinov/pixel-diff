# Architecture

Pixel Diff is one HTML file, and the architecture is mostly the discipline of keeping it that way while still testing the algorithm. There are two layers inside the single script: a pure diff core that knows nothing about the DOM, and a shell that knows nothing about pixel arithmetic beyond calling it.

## The pure core

Between the `pure:diff:start` and `pure:diff:end` markers live three functions over RGBA byte arrays: `compareSize` (union dimensions), `diffData` (the comparison itself), and `diffPercent`. `diffData` walks both buffers, takes the largest absolute channel difference per pixel (alpha included), and flags the pixel when that maximum beats the threshold. Flagged pixels are written red with alpha scaled by magnitude, so a subtle shift tints pink under the export opacity while a hard change lands solid red. Identical pixels stay fully transparent, which is what makes the overlay honest: red means different, nothing else is painted.

The markers are a contract with the test suite. `tests/pixel-diff.test.mjs` reads `index.html`, slices the marked section out verbatim, evaluates it in a Node vm sandbox, and runs the assertions against those exact functions. There is no second copy of the algorithm to drift, and no build step to keep in sync.

## The shell

Everything else in the script is browser plumbing that feeds the core. Loaded images are drawn onto union-sized canvases (top-left aligned, transparent padding where an image is smaller), read back with `getImageData`, and handed to `diffData`. The wipe mode stacks the two canvases and clips the top one with an `inset()` percentage that a pointer drag, the handle and the range slider all drive from one state variable. Highlight mode swaps the top canvas for the diff result at the opacity slider's value. The demo button draws two synthetic screenshots with ordinary canvas 2D calls and feeds them through the same load path as real files, so the demo exercises production code instead of a mock.

Inputs arrive by file picker, drag and drop, or clipboard paste, all funneling into one `loadImage` that stores the decoded image and its natural size. Downloads compose the after image and the diff overlay on an offscreen canvas and export PNG. Nothing fetches, uploads or persists pixel data.

## Stack: one file, no kit

The sibling projects build on Svelte and `@monos/ui`; this one cannot, because the task constraint is a single self-contained HTML file with no build step. The gruvbox token values are therefore copied into CSS variables by hand (documented in `DESIGN.md` as the one deliberate deviation), and the controls are hand-rolled to the same visual language. GitHub Pages serves the repository root directly from the `main` branch, which is also why there is no Pages build workflow in this repository: the file is the deployment.
