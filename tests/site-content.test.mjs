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
