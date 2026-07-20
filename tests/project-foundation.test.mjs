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
