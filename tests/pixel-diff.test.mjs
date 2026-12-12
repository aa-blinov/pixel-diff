// Tests for the pure diff core that ships inside index.html.
// The single-file constraint means there is no module to import, so the
// test slices the marked pure section out of the shipped file itself and
// evaluates it. What passes here is byte-for-byte what the page runs.
// Run with plain Node: node tests/pixel-diff.test.mjs

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`ok - ${name}`);
}

function loadPure() {
  const start = html.indexOf('/* pure:diff:start */');
  const end = html.indexOf('/* pure:diff:end */');
  assert.ok(start !== -1 && end > start, 'pure markers present');
  const code = html.slice(start, end);
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return sandbox;
}

const pure = loadPure();

check('the file is genuinely self-contained', () => {
  assert.equal((html.match(/<script[\s>]/g) || []).length, 1, 'exactly one script block');
  assert.doesNotMatch(html, /<script[^>]+src=/i);
  const links = html.match(/<link[^>]*>/gi) || [];
  assert.ok(links.every((tag) => /rel="icon"[^>]*href="data:/i.test(tag)), 'only an inline data-uri favicon link');
  assert.doesNotMatch(html, /(?:src|href)="(?!data:|#)[^"]+"/i, 'no external src or href references');
});

check('identical images diff to zero', () => {
  const data = new Uint8ClampedArray([10, 20, 30, 255, 200, 210, 220, 255]);
  const result = pure.diffData(data, data.slice(), 2, 1, 8);
  assert.equal(result.diffCount, 0);
  assert.equal(result.total, 2);
  assert.ok(result.out.every((v) => v === 0));
});

check('one changed pixel is flagged red with strength-scaled alpha', () => {
  const a = new Uint8ClampedArray([0, 0, 0, 255, 100, 100, 100, 255]);
  const b = new Uint8ClampedArray([0, 0, 0, 255, 100, 100, 160, 255]);
  const result = pure.diffData(a, b, 2, 1, 8);
  assert.equal(result.diffCount, 1);
  assert.equal(result.out[4], 255);
  assert.equal(result.out[5], 59);
  assert.equal(result.out[6], 48);
  assert.ok(result.out[7] > 110, `alpha ${result.out[7]} scales with magnitude`);
  assert.equal(result.out[3], 0, 'identical pixel stays transparent');
});

check('sensitivity threshold ignores smaller changes', () => {
  const a = new Uint8ClampedArray([100, 100, 100, 255]);
  const b = new Uint8ClampedArray([104, 100, 100, 255]);
  assert.equal(pure.diffData(a, b, 1, 1, 8).diffCount, 0);
  assert.equal(pure.diffData(a, b, 1, 1, 2).diffCount, 1);
});

check('alpha channel differences count too', () => {
  const a = new Uint8ClampedArray([10, 20, 30, 0]);
  const b = new Uint8ClampedArray([10, 20, 30, 255]);
  assert.equal(pure.diffData(a, b, 1, 1, 8).diffCount, 1);
});

check('threshold is clamped into byte range', () => {
  const a = new Uint8ClampedArray([0, 0, 0, 255]);
  const b = new Uint8ClampedArray([255, 255, 255, 255]);
  assert.equal(pure.diffData(a, b, 1, 1, 9999).diffCount, 0);
  assert.equal(pure.diffData(a, b, 1, 1, -5).diffCount, 1);
});

check('union size covers both images', () => {
  const union = pure.compareSize(900, 560, 800, 600);
  assert.equal(union.width, 900);
  assert.equal(union.height, 600);
  const same = pure.compareSize(10, 10, 10, 10);
  assert.equal(same.width, 10);
  assert.equal(same.height, 10);
});

check('percent formatting is stable', () => {
  assert.equal(pure.diffPercent(0, 100), 0);
  assert.equal(pure.diffPercent(1, 4), 25);
  assert.equal(pure.diffPercent(1, 3), 33.33);
  assert.equal(pure.diffPercent(5, 0), 0);
});

console.log(`\nAll ${passed} checks passed.`);
