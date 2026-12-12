# AGENTS.md — agent context for `pixel-diff`

Pixel Diff Overlay is a single-file screenshot comparison tool: drop two UI screenshots (or paste them), slide a wipe between them or highlight differing pixels in red, tune sensitivity and opacity, read the differing-pixel stats, and download the diff PNG. The entire product is one self-contained `index.html` with no build step and no external requests.

## Run / build / test

```bash
node tests/pixel-diff.test.mjs   # unit tests, extracted from index.html itself
python3 -m http.server           # optional local server for clipboard paste testing
python ../golden-repo/scripts/housecheck.py --strict .   # house standard check
```

There is deliberately no `npm install`, no `npm run dev` and no build: opening `index.html` from disk is the whole workflow. On this machine the sibling `golden-repo` directory is empty and the standard lives in `../_ref/golden-repo`, so the local checker command is `python ../_ref/golden-repo/scripts/housecheck.py --strict .`.

## Where things live

| Path | What it is |
| --- | --- |
| `index.html` | The product. Markup, styles and script inline; the diff core sits between `pure:diff:start` and `pure:diff:end` markers inside the script. |
| `tests/pixel-diff.test.mjs` | Plain-Node tests that slice the pure section out of `index.html` and run it, plus self-containment assertions. |
| `src/README.md` | Why `src/` holds no code (the single-file constraint), for readers who go looking. |
| `docs/` | Architecture notes and screenshots. |

## Commands

- `node tests/pixel-diff.test.mjs` runs the unit tests with plain Node 20+.
- `python3 -m http.server` serves the folder locally when clipboard behavior needs a secure context.
- There is no check or build script; CI does exactly the test command above.

## Traps

- **One file is the constraint, not a suggestion.** No external scripts, styles, fonts or images, and no build step. The only permitted reference is the data-URI favicon; a test asserts this by scanning the file. Adding a CDN link breaks the product's reason to exist.
- **Pure code stays between the markers.** Anything the tests need must live between `/* pure:diff:start */` and `/* pure:diff:end */` and stay free of DOM APIs, or slicing it out breaks. Demo drawing and DOM wiring belong outside.
- **The tested code is the shipped code.** Tests extract the section from `index.html` at runtime; there is no parallel copy in `src/` to drift. If you find yourself duplicating a function for the tests, you are doing it wrong.
- **Union alignment is top-left, always.** Different-sized images are padded to the max width/height and compared from the origin. Do not "improve" this with centering or alignment search without rewriting the contract in `PRODUCT.md` and the hint text on the page.
- **Alpha counts as a channel.** The diff takes the max over R, G, B and A differences. Dropping alpha makes transparent-versus-opaque regions invisible, which is exactly the kind of difference screenshot reviews care about.
- **Clipboard paste needs a secure context in some browsers.** File URLs may refuse `navigator.clipboard`; the demo button and file inputs exist so the tool never depends on paste succeeding.
- **No `@monos/ui` here, on purpose.** The kit needs a build. Its tokens are copied by hand into the CSS variables; keep the visual language, skip the dependency, and say so in `DESIGN.md` if that ever changes.

## Style / safety rails

- **Comments explain *why*, never *what*.**
- **No emojis**, in any file. The house style bans them and the checker fails the build.
- **Images never leave the page.** No uploads, no fetches with pixel data, no telemetry. Object URLs are revoked or simply dropped with the image element.
- **Keep the pure section pure.** No `document`, no `window`, no canvas calls between the markers; the Node slice test will fail loudly if it happens.
