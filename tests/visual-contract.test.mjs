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

test('makes every standalone link a 44 pixel target', () => {
  for (const selector of ['.skip-link', '.brand', '.visit-copy p > a', 'footer a']) {
    const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+');
    const rule = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`))?.[1] ?? '';
    assert.match(rule, /min-width:\s*44px/);
    assert.match(rule, /min-height:\s*44px/);
    assert.match(rule, /display:\s*(?:inline-)?flex/);
    assert.match(rule, /align-items:\s*center/);
  }
});

test('keeps a Directions action visible at the required tablet width', () => {
  const tablet = css.match(/@media\s*\(max-width:\s*960px\)\s*\{([\s\S]*?)\}\s*@media\s*\(max-width:\s*760px\)/)?.[1] ?? '';
  const mobile = css.match(/@media\s*\(max-width:\s*760px\)\s*\{([\s\S]*?)\}\s*@media\s*\(prefers-reduced-motion:/)?.[1] ?? '';
  assert.doesNotMatch(tablet, /\.header-directions\s*\{[^}]*display:\s*none/);
  assert.match(mobile, /\.header-directions\s*\{[^}]*display:\s*none/);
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

test('provides touch feedback and neutralises it for reduced motion', () => {
  assert.match(css, /@media\s*\(hover:\s*none\)[\s\S]*:active\s*\{[^}]*transform:\s*translateY\(1px\)/);
  const reduced = css.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*)\}\s*$/)?.[1] ?? '';
  assert.match(reduced, /:active\s*\{[^}]*transform:\s*none/);
});
