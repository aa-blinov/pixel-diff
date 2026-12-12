# Source layout exception

The product is a single self-contained `index.html` at the repository root: HTML, CSS and JS inline, no build step, no external requests. That is the task constraint, and it outranks the usual `src/` layout.

This folder exists because the house standard requires a tracked `src/` directory. It intentionally holds no application code. The application is `/index.html`; the tests in `/tests/` extract and exercise the pure diff core from that same file. Do not move logic here without dropping the single-file constraint deliberately, in the open, with the constraint rewritten in `PRODUCT.md`.
