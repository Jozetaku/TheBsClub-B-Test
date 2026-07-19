# The B's Club B Test Visual Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and publish a separate Full Dopamine visual-prototype homepage for The B's Club without changing or tracking the live website.

**Architecture:** A static, progressively enhanced homepage keeps semantic content in `index.html`, the Full Dopamine design and responsive system in `styles.css`, and optional navigation/filter/parallax behaviour in an ES module `script.js`. Node's built-in test runner enforces content, privacy, accessibility, layout contracts, and deployment policy; GitHub Actions publishes the standalone repository to GitHub Pages.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript ES modules, Node.js built-in `node:test`, GitHub Actions, GitHub Pages.

## Global Constraints

- Repository name is exactly `TheBsClub-B-Test` under GitHub account `Jozetaku`.
- Repository is public and the GitHub Pages preview carries `noindex, nofollow`.
- The live `TheBsClub` repository, `thebsclub.ch`, custom-domain settings, and DNS are not modified.
- Customer-facing copy is English.
- Store facts are exactly: Jungfraustrasse 46, 3800 Interlaken; open daily 11:00–19:00; +41 76 226 27 22; official site `thebsclub.ch`.
- Featured products are exactly Brown Sugar Milk Tea, Yummy Strawberry, and Matcha Latte.
- Do not advertise waffles, brunch, breakfast, avocado toast, or all-day comfort food.
- `Get Directions` is the primary CTA; `Explore Drinks` is secondary.
- No GA4, Google Tag Manager, ad pixel, cookie, consent UI, local storage, form, ordering, or customer-data collection.
- No framework, WebGL, canvas animation, autoplay video, scroll hijacking, cursor replacement, or device-orientation permission.
- Core content and links must work when JavaScript is unavailable.
- Required verification viewports are 390×844, 820×1180, and 1280×900.
- Respect `prefers-reduced-motion: reduce`, 44×44 CSS-pixel tap targets, safe-area insets, keyboard navigation, visible focus, and 200% zoom.

---

## File Structure

```text
TheBsClub-B-Test/
├── .github/workflows/deploy-pages.yml  # Builds and publishes the static Pages artifact
├── docs/superpowers/plans/             # This implementation plan
├── docs/superpowers/specs/             # Approved design specification
├── images/                              # Five approved, local, optimised assets
├── tests/
│   ├── interactions.test.mjs            # Pure interaction-function tests
│   ├── project-foundation.test.mjs      # Repository policy tests
│   ├── site-content.test.mjs            # Facts, privacy, semantics, and asset tests
│   └── visual-contract.test.mjs         # Responsive, colour, focus, and motion CSS tests
├── .gitignore                           # Local and generated-file exclusions
├── .nojekyll                            # Static Pages behaviour
├── README.md                            # Prototype warning and local usage
├── index.html                           # Semantic, no-JS-capable homepage
├── script.js                            # Progressive enhancement only
└── styles.css                           # Full Dopamine design system and responsive layout
```

---

### Task 1: Establish the Standalone Prototype Repository Contract

**Files:**
- Create: `.gitignore`
- Create: `.nojekyll`
- Create: `README.md`
- Create: `tests/project-foundation.test.mjs`

**Interfaces:**
- Consumes: approved spec at `docs/superpowers/specs/2026-07-20-thebsclub-b-test-design.md`
- Produces: standalone-repository policy that all later tasks inherit

- [ ] **Step 1: Write the failing foundation test**

Create `tests/project-foundation.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const rootUrl = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, rootUrl), 'utf8');

test('identifies this repository as a non-production visual prototype', () => {
  assert.ok(existsSync(new URL('README.md', rootUrl)));
  const readme = read('README.md');
  assert.match(readme, /The B's Club B Test/i);
  assert.match(readme, /visual prototype/i);
  assert.match(readme, /not the official live website/i);
  assert.match(readme, /https:\/\/thebsclub\.ch/);
  assert.match(readme, /No analytics or customer tracking/i);
});

test('keeps generated and local-only files out of git', () => {
  const gitignore = read('.gitignore');
  for (const entry of ['.superpowers/', '.worktrees/', 'node_modules/', '_site/', 'artifacts/']) {
    assert.match(gitignore, new RegExp(`^${entry.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm'));
  }
  assert.ok(existsSync(new URL('.nojekyll', rootUrl)));
});
```

- [ ] **Step 2: Run the test and verify the RED state**

Run:

```powershell
node --test tests/project-foundation.test.mjs
```

Expected: FAIL because `README.md`, `.gitignore`, and `.nojekyll` do not exist.

- [ ] **Step 3: Add the minimal repository policy files**

Create `.gitignore`:

```gitignore
.superpowers/
.worktrees/
node_modules/
_site/
artifacts/
```

Create `.nojekyll` containing one newline.

Create `README.md`:

````markdown
# The B's Club B Test

Experimental Full Dopamine visual prototype for The B's Club in Interlaken.

This is not the official live website. The official website remains [thebsclub.ch](https://thebsclub.ch).

## Prototype policy

- Visual evaluation only
- No analytics or customer tracking
- No ordering, forms, cookies, or data collection
- Published only through this repository's GitHub Pages preview
- Search engines are instructed not to index the preview

## Confirmed store details

- Jungfraustrasse 46, 3800 Interlaken
- Every day: `11:00–19:00`
- Phone: `+41 76 226 27 22`

## Local preview

From the repository root:

```powershell
python -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.

## Tests

```powershell
node --test
```
````

- [ ] **Step 4: Run the foundation test and verify GREEN**

Run:

```powershell
node --test tests/project-foundation.test.mjs
```

Expected: 2 tests passed, 0 failed.

- [ ] **Step 5: Commit the foundation**

```powershell
git add .gitignore .nojekyll README.md tests/project-foundation.test.mjs
git commit -m "chore: establish B Test prototype policy"
```

---

### Task 2: Build the Semantic Brand-First Homepage and Approved Asset Set

**Files:**
- Create: `index.html`
- Create: `images/logo-sm.png`
- Create: `images/brown-sugar-milk-tea.jpg`
- Create: `images/yummy-strawberry-campaign.webp`
- Create: `images/matcha-latte.jpg`
- Create: `images/hero-alps-cafe.jpg`
- Create: `tests/site-content.test.mjs`

**Interfaces:**
- Consumes: confirmed store facts and product list from the approved spec
- Produces: stable IDs `top`, `drinks`, `story`, and `visit`; `.drink-card[data-category]`; `[data-category-button]`; `.menu-toggle`; `#primary-nav`; `.reveal`; `.parallax-layer`; `#mobile-directions` for Tasks 3 and 4

- [ ] **Step 1: Write the failing content and privacy tests**

Create `tests/site-content.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';

const htmlUrl = new URL('../index.html', import.meta.url);
const html = existsSync(htmlUrl) ? readFileSync(htmlUrl, 'utf8') : '';

test('publishes only confirmed store facts', () => {
  assert.match(html, /Jungfraustrasse 46, 3800 Interlaken/);
  assert.match(html, /11:00–19:00/);
  assert.match(html, /tel:\+41762262722/);
  assert.match(html, /\+41 76 226 27 22/);
  assert.match(html, /https:\/\/thebsclub\.ch/);
  assert.doesNotMatch(html, /08:00|18:00|774 20 27|www\.thebsclub\.ch/);
});

test('keeps the preview private-by-policy and tracker-free', () => {
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
  assert.doesNotMatch(html, /googletagmanager|google-analytics|gtag\(|fbq\(|dataLayer|analytics|tracking/i);
  assert.doesNotMatch(html, /localStorage|sessionStorage|document\.cookie/);
});

test('uses the approved CTA hierarchy', () => {
  const heroActions = html.match(/<div class="hero-actions">([\s\S]*?)<\/div>/)?.[1] ?? '';
  assert.match(heroActions, /^\s*<a class="button button-primary"[^>]*>Get Directions/);
  assert.match(heroActions, /<a class="button button-secondary" href="#drinks">Explore Drinks/);
  assert.match(html, /id="mobile-directions"[^>]*>Directions/);
});

test('features exactly the three approved drinks and no unavailable food', () => {
  for (const product of ['Brown Sugar Milk Tea', 'Yummy Strawberry', 'Matcha Latte']) {
    assert.match(html, new RegExp(`<h3>${product}<\\/h3>`));
  }
  assert.equal((html.match(/class="drink-card\b/g) ?? []).length, 3);
  assert.doesNotMatch(html, /waffle|brunch|breakfast|avocado toast|all-day comfort food/i);
});

test('uses semantic landmarks, one h1, and labelled navigation', () => {
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  for (const landmark of ['<header', '<nav', '<main', '<footer']) assert.match(html, new RegExp(landmark));
  assert.match(html, /<nav[^>]*aria-label="Primary navigation"/);
  assert.match(html, /<button class="menu-toggle"[^>]*aria-expanded="false"[^>]*aria-controls="primary-nav"/);
});

test('ships only local, dimensioned, reasonably sized images', () => {
  const assets = [
    ['logo-sm.png', 120_000],
    ['brown-sugar-milk-tea.jpg', 250_000],
    ['yummy-strawberry-campaign.webp', 150_000],
    ['matcha-latte.jpg', 250_000],
    ['hero-alps-cafe.jpg', 450_000],
  ];
  for (const [name, limit] of assets) {
    const url = new URL(`../images/${name}`, import.meta.url);
    assert.ok(existsSync(url), `${name} should exist`);
    assert.ok(statSync(url).size < limit, `${name} should remain below ${limit} bytes`);
  }
  const contentImages = html.match(/<img\b[^>]*>/g) ?? [];
  assert.ok(contentImages.length >= 5);
  for (const image of contentImages) {
    assert.match(image, /\bwidth="\d+"/);
    assert.match(image, /\bheight="\d+"/);
    assert.match(image, /\balt="[^"]*"/);
    assert.doesNotMatch(image, /https?:\/\//);
  }
});
```

- [ ] **Step 2: Run the content test and verify the RED state**

Run:

```powershell
node --test tests/site-content.test.mjs
```

Expected: 6 tests fail because `index.html` and the five approved assets are absent.

- [ ] **Step 3: Copy the approved assets from the current store repository**

Run from `TheBsClub-B-Test`:

```powershell
New-Item -ItemType Directory -Force images | Out-Null
$source = 'C:\Users\v-bes\Documents\Ai System\TheBsClub\.worktrees\walk-in-campaign\images'
Copy-Item -LiteralPath "$source\logo-sm.png","$source\brown-sugar-milk-tea.jpg","$source\yummy-strawberry-campaign.webp","$source\matcha-latte.jpg","$source\hero-alps-cafe.jpg" -Destination images -Force
```

Expected asset dimensions and upper size bounds:

```text
logo-sm.png                       300×447     <120 KB
brown-sugar-milk-tea.jpg         784×1168    <250 KB
yummy-strawberry-campaign.webp   900×1296    <150 KB
matcha-latte.jpg                 784×1168    <250 KB
hero-alps-cafe.jpg               1168×784    <450 KB
```

- [ ] **Step 4: Create the complete semantic homepage**

Create `index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="A colourful visual prototype for The B's Club in Interlaken.">
  <title>The B's Club B Test — Full Dopamine Visual Prototype</title>
  <link rel="stylesheet" href="styles.css">
  <script type="module" src="script.js"></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <a class="brand" href="#top" aria-label="The B's Club B Test home">
      <img src="images/logo-sm.png" alt="" width="300" height="447">
      <span><strong>The B's Club</strong><small>Interlaken · B Test</small></span>
    </a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
      <span aria-hidden="true">Menu</span><span class="sr-only">Open primary navigation</span>
    </button>
    <nav id="primary-nav" aria-label="Primary navigation">
      <a href="#drinks">Drinks</a><a href="#story">Our Story</a><a href="#visit">Visit</a>
    </nav>
    <a class="button header-directions" href="https://maps.google.com/?q=Jungfraustrasse+46,+3800+Interlaken" target="_blank" rel="noopener">Get Directions <span aria-hidden="true">↗</span></a>
  </header>

  <main id="main">
    <section class="hero" id="top">
      <div class="hero-copy reveal">
        <p class="eyebrow">The colourful stop in Interlaken</p>
        <h1>Sip the <em>good mood.</em></h1>
        <p class="hero-lead">Bubble tea, matcha and coffee made for bright little moments in the heart of town.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="https://maps.google.com/?q=Jungfraustrasse+46,+3800+Interlaken" target="_blank" rel="noopener">Get Directions <span aria-hidden="true">↗</span></a>
          <a class="button button-secondary" href="#drinks">Explore Drinks</a>
        </div>
      </div>
      <div class="hero-stage" aria-label="Featured Brown Sugar Milk Tea">
        <span class="hero-orb" aria-hidden="true"></span>
        <figure class="hero-card parallax-layer">
          <img src="images/brown-sugar-milk-tea.jpg" alt="Brown Sugar Milk Tea with tapioca pearls" width="784" height="1168">
          <figcaption>Brown Sugar Milk Tea</figcaption>
        </figure>
      </div>
    </section>

    <aside class="trust-strip" aria-label="Store highlights">
      <span>Loved by locals &amp; travellers</span><span>Open daily 11:00–19:00</span><span>Interlaken</span>
    </aside>

    <section class="drinks" id="drinks">
      <div class="section-heading reveal"><p class="eyebrow">01 · Popular drinks</p><h2>Pick your colour.<br>Find your favourite.</h2></div>
      <div class="category-rail" aria-label="Filter drinks">
        <button type="button" data-category-button="all" aria-pressed="true">All</button>
        <button type="button" data-category-button="bubble-tea" aria-pressed="false">Bubble Tea</button>
        <button type="button" data-category-button="fruit" aria-pressed="false">Fruit</button>
        <button type="button" data-category-button="matcha" aria-pressed="false">Matcha</button>
      </div>
      <div class="drink-grid">
        <article class="drink-card reveal" data-category="bubble-tea">
          <img src="images/brown-sugar-milk-tea.jpg" alt="Iced Brown Sugar Milk Tea" width="784" height="1168" loading="lazy" decoding="async">
          <div><p>Bubble tea</p><h3>Brown Sugar Milk Tea</h3></div>
        </article>
        <article class="drink-card reveal" data-category="fruit">
          <img src="images/yummy-strawberry-campaign.webp" alt="Iced Yummy Strawberry drink" width="900" height="1296" loading="lazy" decoding="async">
          <div><p>Fruit drink</p><h3>Yummy Strawberry</h3></div>
        </article>
        <article class="drink-card reveal" data-category="matcha">
          <img src="images/matcha-latte.jpg" alt="Iced Matcha Latte" width="784" height="1168" loading="lazy" decoding="async">
          <div><p>Matcha</p><h3>Matcha Latte</h3></div>
        </article>
      </div>
    </section>

    <section class="story" id="story">
      <img src="images/hero-alps-cafe.jpg" alt="A bright café pause in Interlaken" width="1168" height="784" loading="lazy" decoding="async">
      <div class="story-copy reveal"><p class="eyebrow">02 · The feeling</p><h2>Your bright pause between adventures.</h2><p>A friendly stop for travellers, families, young locals and anyone who wants a colourful break.</p></div>
    </section>

    <section class="visit" id="visit">
      <div class="visit-copy reveal">
        <p class="eyebrow">03 · Come say hi</p><h2>Right in the heart of Interlaken.</h2>
        <address>Jungfraustrasse 46, 3800 Interlaken</address>
        <p>Open daily · 11:00–19:00</p>
        <p><a href="tel:+41762262722">+41 76 226 27 22</a></p>
        <a class="button button-primary" href="https://maps.google.com/?q=Jungfraustrasse+46,+3800+Interlaken" target="_blank" rel="noopener">Get Directions <span aria-hidden="true">↗</span></a>
      </div>
      <a class="map-card" href="https://maps.google.com/?q=Jungfraustrasse+46,+3800+Interlaken" target="_blank" rel="noopener" aria-label="Open directions to Jungfraustrasse 46 in Google Maps"><span>Jungfraustrasse 46<br>Interlaken</span><strong>Open map ↗</strong></a>
    </section>
  </main>

  <footer><p>Experimental B Test visual prototype · Not the official live website</p><a href="https://thebsclub.ch">Visit thebsclub.ch</a></footer>
  <a class="mobile-directions" id="mobile-directions" href="https://maps.google.com/?q=Jungfraustrasse+46,+3800+Interlaken" target="_blank" rel="noopener">Directions <span aria-hidden="true">↗</span></a>
</body>
</html>
```

- [ ] **Step 5: Run the content tests and verify GREEN**

Run:

```powershell
node --test tests/site-content.test.mjs
```

Expected: 6 tests passed, 0 failed.

- [ ] **Step 6: Commit semantic content and assets**

```powershell
git add index.html images tests/site-content.test.mjs
git commit -m "feat: add truthful B Test homepage content"
```

---

### Task 3: Implement the Full Dopamine Visual System and Responsive Layout

**Files:**
- Create: `styles.css`
- Create: `tests/visual-contract.test.mjs`

**Interfaces:**
- Consumes: class names and IDs produced by Task 2
- Produces: CSS tokens `--ink`, `--cream`, `--yellow`, `--coral`, `--pink`, `--mint`, `--purple`; `.is-visible`; `.is-filtered`; responsive mobile CTA and reduced-motion end state for Task 4

- [ ] **Step 1: Write failing visual-contract tests**

Create `tests/visual-contract.test.mjs`:

```js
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
```

- [ ] **Step 2: Run the visual tests and verify RED**

Run:

```powershell
node --test tests/visual-contract.test.mjs
```

Expected: 6 tests fail because `styles.css` does not exist.

- [ ] **Step 3: Create the complete responsive Full Dopamine stylesheet**

Create `styles.css` with these exact sections and rules:

```css
:root {
  --ink: #211426; --cream: #fff8ed; --yellow: #ffe56b; --coral: #ff9362;
  --pink: #ff61a7; --mint: #25d8b4; --purple: #6a3aef; --white: #ffffff;
  --line: 2px solid var(--ink); --radius: 24px; --shadow: 0 22px 50px rgba(33,20,38,.2);
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; overflow-x: hidden; background: var(--cream); color: var(--ink); font-family: Inter, Arial, sans-serif; }
img { display: block; max-width: 100%; }
a { color: inherit; }
button, a { -webkit-tap-highlight-color: transparent; }
:focus-visible { outline: 4px solid var(--white); outline-offset: 4px; box-shadow: 0 0 0 7px var(--ink); }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
.skip-link { position: fixed; z-index: 100; left: 12px; top: 12px; padding: 10px 14px; background: var(--ink); color: var(--white); transform: translateY(-160%); }
.skip-link:focus { transform: none; }
.button { min-height: 44px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 11px 16px; border: var(--line); border-radius: 999px; font-size: 12px; font-weight: 900; text-decoration: none; text-transform: uppercase; letter-spacing: .05em; }
.button-primary { background: var(--ink); color: var(--white); }
.button-secondary { background: transparent; color: var(--ink); }
.eyebrow { margin: 0; font-size: 11px; font-weight: 900; letter-spacing: .16em; text-transform: uppercase; }

.site-header { position: sticky; z-index: 50; top: 0; min-height: 72px; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 28px; padding: 10px clamp(18px,4vw,58px); border-bottom: var(--line); background: var(--yellow); }
.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; }
.brand img { width: 42px; height: 42px; object-fit: contain; }
.brand span { display: grid; }
.brand strong { font-size: 16px; }
.brand small { font-size: 9px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
#primary-nav { display: flex; justify-content: center; gap: 28px; }
#primary-nav a { min-height: 44px; display: inline-flex; align-items: center; font-size: 12px; font-weight: 900; text-decoration: none; text-transform: uppercase; }
.menu-toggle { display: none; min-width: 44px; min-height: 44px; border: var(--line); border-radius: 50%; background: transparent; font-weight: 900; }

.hero { min-height: 700px; display: grid; grid-template-columns: minmax(0,.9fr) minmax(420px,1.1fr); align-items: center; gap: 48px; padding: clamp(52px,7vw,100px) clamp(20px,6vw,90px); background: linear-gradient(140deg,var(--yellow) 0%,var(--coral) 48%,var(--pink) 100%); }
.hero-copy { position: relative; z-index: 3; }
.hero h1 { max-width: 700px; margin: 22px 0 20px; font-size: clamp(64px,8vw,122px); line-height: .82; letter-spacing: -.075em; }
.hero h1 em { display: block; color: var(--white); font-style: normal; text-shadow: .05em .05em 0 var(--purple); }
.hero-lead { max-width: 520px; font-size: 18px; line-height: 1.6; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.hero-stage { position: relative; min-height: 540px; }
.hero-orb { position: absolute; width: min(33vw,430px); height: min(33vw,430px); right: -8%; top: 4%; border-radius: 50%; background: var(--purple); }
.hero-card { position: absolute; right: 7%; bottom: 0; width: min(70%,430px); margin: 0; overflow: hidden; border: 10px solid var(--white); border-radius: 110px 30px 110px 30px; background: var(--cream); box-shadow: var(--shadow); transform: rotate(5deg); }
.hero-card img { width: 100%; aspect-ratio: 3/4; object-fit: cover; }
.hero-card figcaption { padding: 14px 18px; font-size: 12px; font-weight: 900; text-transform: uppercase; }

.trust-strip { display: flex; justify-content: space-between; gap: 24px; padding: 17px clamp(20px,5vw,72px); background: var(--ink); color: var(--white); font-size: 11px; font-weight: 900; letter-spacing: .09em; text-transform: uppercase; }
.drinks { padding: clamp(70px,9vw,130px) clamp(20px,6vw,90px); background: var(--mint); }
.section-heading { display: flex; justify-content: space-between; align-items: end; gap: 30px; }
.section-heading h2, .story h2, .visit h2 { margin: 18px 0 0; font-size: clamp(52px,6vw,92px); line-height: .88; letter-spacing: -.065em; }
.category-rail { display: flex; gap: 9px; margin: 34px 0 24px; overflow-x: auto; scrollbar-width: none; }
.category-rail::-webkit-scrollbar { display: none; }
.category-rail button { min-width: max-content; min-height: 44px; padding: 10px 15px; border: var(--line); border-radius: 999px; background: var(--cream); color: var(--ink); font-weight: 900; text-transform: uppercase; }
.category-rail button[aria-pressed="true"] { background: var(--ink); color: var(--white); }
.drink-grid { display: grid; grid-template-columns: 1.18fr .91fr .91fr; gap: 18px; }
.drink-card { overflow: hidden; border: var(--line); border-radius: var(--radius); background: var(--cream); box-shadow: 8px 9px 0 var(--ink); transition: transform .25s ease, opacity .2s ease; }
.drink-card:hover { transform: translateY(-6px) rotate(-1deg); }
.drink-card:nth-child(2):hover { transform: translateY(-6px) rotate(1deg); }
.drink-card img { width: 100%; height: 390px; object-fit: cover; }
.drink-card:first-child img { height: 450px; }
.drink-card > div { padding: 18px; }
.drink-card p { margin: 0 0 7px; font-size: 10px; font-weight: 900; letter-spacing: .12em; text-transform: uppercase; }
.drink-card h3 { margin: 0; font-size: clamp(22px,2.3vw,36px); line-height: .95; }
.drink-card.is-filtered { display: none; }

.story { min-height: 620px; display: grid; grid-template-columns: 1fr 1fr; background: var(--purple); color: var(--white); }
.story > img { width: 100%; height: 100%; min-height: 620px; object-fit: cover; }
.story-copy { display: flex; flex-direction: column; justify-content: center; padding: clamp(50px,8vw,110px); }
.story-copy p:last-child { max-width: 540px; font-size: 18px; line-height: 1.65; }
.visit { min-height: 520px; display: grid; grid-template-columns: 1.08fr .92fr; gap: 30px; padding: clamp(60px,8vw,110px) clamp(20px,6vw,90px); background: var(--yellow); }
.visit-copy address, .visit-copy > p { margin: 13px 0; font-size: 17px; font-style: normal; }
.visit-copy .button { margin-top: 20px; }
.map-card { display: flex; flex-direction: column; justify-content: space-between; min-height: 330px; padding: 28px; border: var(--line); border-radius: 36px; background: repeating-linear-gradient(45deg,var(--coral),var(--coral) 22px,#ffb786 22px,#ffb786 44px); box-shadow: 10px 11px 0 var(--ink); font-size: clamp(25px,4vw,55px); font-weight: 900; line-height: .92; text-decoration: none; }
.map-card strong { align-self: flex-end; padding: 10px 13px; border-radius: 999px; background: var(--ink); color: var(--white); font-size: 11px; text-transform: uppercase; }
footer { display: flex; justify-content: space-between; gap: 20px; padding: 24px clamp(20px,5vw,70px); background: var(--ink); color: var(--white); font-size: 12px; }
footer a { font-weight: 900; }
.mobile-directions { display: none; }
.reveal { opacity: 1; transform: none; }
.js .reveal { opacity: 0; transform: translateY(28px); transition: opacity .55s ease, transform .55s ease; }
.js .reveal.is-visible { opacity: 1; transform: none; }

@media (max-width: 960px) {
  .site-header { grid-template-columns: auto auto 1fr; }
  #primary-nav { justify-content: end; }
  .header-directions { display: none; }
  .hero { min-height: auto; grid-template-columns: 1fr; }
  .hero-stage { min-height: 560px; }
  .hero-orb { width: 400px; height: 400px; }
  .drink-grid { grid-template-columns: 1fr 1fr; }
  .drink-card:first-child { grid-column: 1/-1; }
  .story { grid-template-columns: 1fr; }
  .story > img { min-height: 430px; }
}

@media (max-width: 760px) {
  body { padding-bottom: calc(76px + env(safe-area-inset-bottom)); }
  .site-header { grid-template-columns: 1fr auto; padding: 8px 14px; }
  #primary-nav { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 8px; }
  .js .menu-toggle { display: inline-grid; place-items: center; justify-self: end; }
  .js #primary-nav { position: absolute; left: 12px; right: 12px; top: calc(100% + 8px); display: none; padding: 10px; border: var(--line); border-radius: 20px; background: var(--cream); box-shadow: var(--shadow); }
  .js #primary-nav.is-open { display: grid; }
  #primary-nav a { padding: 6px 10px; }
  .hero { padding: 54px 18px 34px; }
  .hero h1 { font-size: clamp(58px,18vw,82px); }
  .hero-lead { font-size: 16px; }
  .hero-stage { min-height: 430px; }
  .hero-card { width: 76%; right: 7%; border-width: 7px; }
  .hero-orb { width: 310px; height: 310px; right: -20%; }
  .trust-strip { overflow-x: auto; }
  .trust-strip span { min-width: max-content; }
  .drinks { padding-inline: 16px; }
  .drink-grid { grid-template-columns: 1fr; }
  .drink-card:first-child { grid-column: auto; }
  .drink-card img, .drink-card:first-child img { height: 390px; }
  .story > img { min-height: 340px; }
  .story-copy { padding: 58px 20px; }
  .visit { grid-template-columns: 1fr; padding-inline: 18px; }
  .map-card { min-height: 260px; }
  footer { flex-direction: column; padding-bottom: 32px; }
  .mobile-directions { position: fixed; z-index: 60; left: 12px; right: 12px; bottom: calc(10px + env(safe-area-inset-bottom)); min-height: 52px; display: flex; align-items: center; justify-content: center; gap: 8px; border: var(--line); border-radius: 999px; background: var(--ink); color: var(--white); font-size: 12px; font-weight: 900; text-decoration: none; text-transform: uppercase; box-shadow: 0 10px 30px rgba(33,20,38,.3); }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
  .js .reveal, .parallax-layer, .drink-card:hover, .drink-card:nth-child(2):hover { opacity: 1; transform: none !important; }
}
```

- [ ] **Step 4: Run visual and full tests**

Run:

```powershell
node --test tests/visual-contract.test.mjs
node --test
```

Expected: 6 visual tests pass; all repository tests pass.

- [ ] **Step 5: Commit the responsive visual system**

```powershell
git add styles.css tests/visual-contract.test.mjs
git commit -m "feat: add Full Dopamine responsive design"
```

---

### Task 4: Add Progressive Navigation, Filtering, Reveals, and Pointer Depth

**Files:**
- Create: `script.js`
- Create: `tests/interactions.test.mjs`
- Modify: `index.html:10-11`

**Interfaces:**
- Consumes: `[data-category-button]`, `.drink-card[data-category]`, `.menu-toggle`, `#primary-nav`, `.reveal`, `.parallax-layer`, and CSS states from Tasks 2–3
- Produces: `normaliseCategory(value: string): string`, `getTilt(point, rect, maxDegrees?): { rotateX: number, rotateY: number }`, and `motionAllowed(reducedMotion: boolean): boolean`

- [ ] **Step 1: Write failing pure-function tests**

Create `tests/interactions.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { getTilt, motionAllowed, normaliseCategory } from '../script.js';

test('normalises only supported drink categories', () => {
  for (const value of ['all', 'bubble-tea', 'fruit', 'matcha']) assert.equal(normaliseCategory(value), value);
  assert.equal(normaliseCategory('coffee'), 'all');
  assert.equal(normaliseCategory(''), 'all');
});

test('maps pointer position to restrained card tilt', () => {
  const rect = { left: 100, top: 50, width: 200, height: 100 };
  assert.deepEqual(getTilt({ clientX: 200, clientY: 100 }, rect), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(getTilt({ clientX: 300, clientY: 50 }, rect), { rotateX: 4, rotateY: 4 });
  assert.deepEqual(getTilt({ clientX: 100, clientY: 150 }, rect), { rotateX: -4, rotateY: -4 });
});

test('disables decorative motion when reduced motion is requested', () => {
  assert.equal(motionAllowed(false), true);
  assert.equal(motionAllowed(true), false);
});
```

- [ ] **Step 2: Run interaction tests and verify RED**

Run:

```powershell
node --test tests/interactions.test.mjs
```

Expected: FAIL because `script.js` and its exported functions do not exist.

- [ ] **Step 3: Implement pure helpers and progressive enhancement**

Create `script.js`:

```js
const categories = new Set(['all', 'bubble-tea', 'fruit', 'matcha']);

export const normaliseCategory = (value) => categories.has(value) ? value : 'all';
export const motionAllowed = (reducedMotion) => !reducedMotion;
export const getTilt = ({ clientX, clientY }, rect, maxDegrees = 4) => {
  const x = Math.max(-1, Math.min(1, (clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
  const y = Math.max(-1, Math.min(1, (clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));
  return {
    rotateX: Number((-y * maxDegrees).toFixed(2)),
    rotateY: Number((x * maxDegrees).toFixed(2)),
  };
};

const initialise = () => {
  document.documentElement.classList.add('js');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');

  const closeMenu = () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    nav?.classList.remove('is-open');
  };

  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('is-open', open);
  });
  nav?.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });

  const categoryButtons = [...document.querySelectorAll('[data-category-button]')];
  const cards = [...document.querySelectorAll('.drink-card[data-category]')];
  for (const button of categoryButtons) {
    button.addEventListener('click', () => {
      const selected = normaliseCategory(button.dataset.categoryButton);
      for (const candidate of categoryButtons) candidate.setAttribute('aria-pressed', String(candidate === button));
      for (const card of cards) {
        const hidden = selected !== 'all' && card.dataset.category !== selected;
        card.classList.toggle('is-filtered', hidden);
        card.toggleAttribute('hidden', hidden);
      }
    });
  }

  const reveals = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window && motionAllowed(reducedMotion.matches)) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.15 });
    for (const element of reveals) observer.observe(element);
  } else {
    for (const element of reveals) element.classList.add('is-visible');
  }

  const parallax = document.querySelector('.parallax-layer');
  const stage = document.querySelector('.hero-stage');
  if (stage && parallax && motionAllowed(reducedMotion.matches) && window.matchMedia('(pointer: fine)').matches) {
    stage.addEventListener('pointermove', (event) => {
      const { rotateX, rotateY } = getTilt(event, stage.getBoundingClientRect());
      parallax.style.transform = `rotate(5deg) perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    stage.addEventListener('pointerleave', () => { parallax.style.transform = 'rotate(5deg)'; });
  }
};

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialise, { once: true });
  else initialise();
}
```

Keep the existing module tag. Do not add an inline `js` class setter: the module adds the class only after it can initialise, preserving the visible no-JavaScript fallback.

```html
<script type="module" src="script.js"></script>
```

- [ ] **Step 4: Run interaction and full tests**

Run:

```powershell
node --test tests/interactions.test.mjs
node --test
```

Expected: 3 interaction tests pass; all repository tests pass.

- [ ] **Step 5: Commit progressive interactions**

```powershell
git add index.html script.js tests/interactions.test.mjs
git commit -m "feat: add lightweight prototype interactions"
```

---

### Task 5: Add Pages Deployment, Perform Browser QA, and Publish the Preview

**Files:**
- Create: `.github/workflows/deploy-pages.yml`
- Modify: `README.md`
- Modify: `tests/project-foundation.test.mjs`

**Interfaces:**
- Consumes: complete static site from Tasks 1–4
- Produces: public GitHub Pages preview at `https://jozetaku.github.io/TheBsClub-B-Test/`

- [ ] **Step 1: Add failing deployment-policy assertions**

Append to `tests/project-foundation.test.mjs`:

```js
test('deploys only this static prototype to GitHub Pages', () => {
  const workflow = read('.github/workflows/deploy-pages.yml');
  assert.match(workflow, /branches:\s*\["main"\]/);
  assert.match(workflow, /pages:\s*write/);
  assert.match(workflow, /id-token:\s*write/);
  assert.match(workflow, /actions\/configure-pages@v6/);
  assert.match(workflow, /enablement:\s*true/);
  assert.match(workflow, /cp index\.html styles\.css script\.js \.nojekyll _site\//);
  assert.match(workflow, /cp -R images _site\/images/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
  assert.doesNotMatch(workflow, /thebsclub\.ch|CNAME|analytics|tracking/i);
});
```

- [ ] **Step 2: Run the foundation test and verify RED**

Run:

```powershell
node --test tests/project-foundation.test.mjs
```

Expected: deployment-policy test fails because the workflow does not exist.

- [ ] **Step 3: Add the Pages workflow**

Create `.github/workflows/deploy-pages.yml`:

```yaml
name: Deploy B Test to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v6
      - name: Configure Pages
        uses: actions/configure-pages@v6
        with:
          enablement: true
      - name: Prepare site
        run: |
          mkdir _site
          cp index.html styles.css script.js .nojekyll _site/
          cp -R images _site/images
      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v4
        with:
          path: _site
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 4: Document the final preview URL without implying it is live yet**

Append to `README.md`:

```markdown
## GitHub Pages preview

After the Pages deployment succeeds, the visual prototype is available at:

`https://jozetaku.github.io/TheBsClub-B-Test/`

This preview is intentionally separate from `thebsclub.ch` and carries `noindex, nofollow`.
```

- [ ] **Step 5: Run all automated verification**

Run:

```powershell
node --test
git diff --check
git status --short
```

Expected: all tests pass, `git diff --check` reports no output, and status lists only Task 5 files before commit.

- [ ] **Step 6: Run responsive browser verification**

Start the local site:

```powershell
python -m http.server 8765
```

Using browser automation, test `http://127.0.0.1:8765/` at 390×844, 820×1180, and 1280×900. Capture full-page and hero/drinks/visit screenshots for each viewport under an ignored `artifacts/layout-checks/` directory.

At each viewport assert:

```text
document.documentElement.scrollWidth - document.documentElement.clientWidth <= 1
document.querySelectorAll('h1').length === 1
all three .drink-card elements are visible when All is pressed
hero text and .hero-card bounding rectangles do not intersect
Get Directions is visible without opening the menu
```

Also verify:

```text
390×844: mobile bottom CTA respects safe area and does not cover footer content
820×1180: two-column drink layout remains aligned
1280×900: three-card drink composition and hero depth remain intact
keyboard: skip link, menu, filters, CTAs, official-site link are reachable with visible focus
reduced motion: reveals are visible and parallax transform remains static
JavaScript disabled: navigation links, all content, and every destination link remain usable
```

Expected: no console errors, no horizontal overflow, no clipped copy, and all checklist items pass.

- [ ] **Step 7: Commit deployment and documentation**

```powershell
git add .github/workflows/deploy-pages.yml README.md tests/project-foundation.test.mjs
git commit -m "ci: publish B Test preview to Pages"
```

- [ ] **Step 8: Create the public GitHub repository and push**

First confirm `gh auth status -h github.com` reports account `Jozetaku`. Then run:

```powershell
gh repo create Jozetaku/TheBsClub-B-Test --public --source . --remote origin --push --description "Full Dopamine visual prototype for The B's Club Interlaken"
```

Expected: repository URL `https://github.com/Jozetaku/TheBsClub-B-Test` and a successful push of `main`.

- [ ] **Step 9: Wait for Pages and verify the public preview**

Run:

```powershell
$runId = gh run list --repo Jozetaku/TheBsClub-B-Test --workflow 'Deploy B Test to GitHub Pages' --limit 1 --json databaseId --jq '.[0].databaseId'
gh run watch $runId --repo Jozetaku/TheBsClub-B-Test --exit-status
```

Then request the preview with a cache-busting query:

```powershell
$response = Invoke-WebRequest -UseBasicParsing 'https://jozetaku.github.io/TheBsClub-B-Test/?verify=1'
$response.StatusCode
$response.Content -match 'Sip the'
$response.Content -match 'noindex, nofollow'
$response.Content -match 'googletagmanager|google-analytics|gtag\(|fbq\('
```

Expected:

```text
200
True
True
False
```

- [ ] **Step 10: Final repository audit**

Run:

```powershell
node --test
git status --short --branch
gh repo view Jozetaku/TheBsClub-B-Test --json name,visibility,url
gh api repos/Jozetaku/TheBsClub-B-Test/pages --jq .html_url
```

Expected: all tests pass, the worktree is clean on `main`, repository visibility is `PUBLIC`, and the Pages API returns `https://jozetaku.github.io/TheBsClub-B-Test/` rather than `thebsclub.ch`.
