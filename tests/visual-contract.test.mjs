import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const cssUrl = new URL('../styles.css', import.meta.url);
const css = existsSync(cssUrl) ? readFileSync(cssUrl, 'utf8') : '';

test('defines the approved Full Dopamine palette', () => {
  for (const token of ['ink', 'cream', 'yellow', 'coral', 'pink', 'mint', 'purple']) {
    assert.match(css, new RegExp(`--${token}:\\s*#[0-9a-f]{6}`, 'i'));
  }
});

test('uses the approved colour chapters', () => {
  assert.match(css, /\.hero\s*\{[^}]*linear-gradient\(/);
  assert.match(css, /\.drinks\s*\{[^}]*background:\s*var\(--mint\)/);
  assert.match(css, /\.story\s*\{[^}]*background:\s*var\(--purple\)/);
  assert.match(css, /\.visit\s*\{[^}]*background:\s*var\(--yellow\)/);
});

test('provides keyboard focus and minimum target sizes', () => {
  assert.match(css, /:focus-visible\s*\{[^}]*outline:/);
  assert.match(css, /\.button[^{]*\{[^}]*min-height:\s*44px/);
  assert.match(css, /\.category-rail button\s*\{[^}]*min-height:\s*44px/);
});

test('keeps the emphasized hero headline legible across the warm gradient', () => {
  assert.match(css, /\.hero h1 em\s*\{[^}]*color:\s*var\(--ink\)/);
  assert.match(css, /\.hero h1 em\s*\{[^}]*text-shadow:\s*[^;]*var\(--white\)/);
});

test('makes every primary navigation link a 44 pixel target', () => {
  const nav = css.match(/#primary-nav a\s*\{([^}]*)\}/)?.[1] ?? '';
  assert.match(nav, /min-width:\s*44px/);
  assert.match(nav, /min-height:\s*44px/);
  assert.match(nav, /padding:\s*[^;]*\b(?:10|11|12|13|14|15|16)px/);
  assert.match(nav, /justify-content:\s*center/);
});

test('adds mobile safe-area spacing without horizontal overflow', () => {
  assert.match(css, /body\s*\{[^}]*overflow-x:\s*hidden/);
  assert.match(css, /@media\s*\(max-width:\s*760px\)/);
  assert.match(css, /@media\s*\(max-width:\s*760px\)[\s\S]*\.mobile-directions\s*\{[^}]*env\(safe-area-inset-bottom\)/);
  assert.match(css, /padding-bottom:\s*calc\([^)]*env\(safe-area-inset-bottom\)/);
});

test('keeps mobile navigation usable without JavaScript', () => {
  const mobile = css.match(/@media\s*\(max-width:\s*760px\)\s*\{([\s\S]*?)\}\s*@media\s*\(prefers-reduced-motion:/)?.[1] ?? '';
  assert.match(mobile, /#primary-nav\s*\{[^}]*display:\s*flex/);
  assert.match(mobile, /\.js \.menu-toggle\s*\{[^}]*display:\s*inline-grid/);
  assert.match(mobile, /\.js #primary-nav\s*\{[^}]*display:\s*none/);
  assert.match(mobile, /\.js #primary-nav\.is-open\s*\{[^}]*display:\s*grid/);
});

test('turns off non-essential motion when requested', () => {
  const reduced = css.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*)\}\s*$/)?.[1] ?? '';
  assert.match(reduced, /scroll-behavior:\s*auto/);
  assert.match(reduced, /animation-duration:\s*0\.01ms/);
  assert.match(reduced, /transition-duration:\s*0\.01ms/);
  assert.match(reduced, /transform:\s*none/);
});
