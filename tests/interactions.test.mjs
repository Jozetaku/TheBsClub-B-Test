import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getMediaPreferences,
  getTilt,
  menuLabelFor,
  motionAllowed,
  normaliseCategory,
  shouldRestoreMenuFocus,
} from '../script.js';

test('normalises only supported drink categories', () => {
  for (const value of ['all', 'bubble-tea', 'fruit', 'matcha']) {
    assert.equal(normaliseCategory(value), value);
  }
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

test('uses a static visible fallback when media queries are unavailable', () => {
  assert.deepEqual(getMediaPreferences(undefined), {
    reducedMotion: true,
    finePointer: false,
  });
});

test('keeps the menu label synchronized with the expanded state', () => {
  assert.equal(menuLabelFor(false), 'Open primary navigation');
  assert.equal(menuLabelFor(true), 'Close primary navigation');
});

test('returns focus to the toggle only when Escape closes an open menu', () => {
  assert.equal(shouldRestoreMenuFocus('Escape', true), true);
  assert.equal(shouldRestoreMenuFocus('Escape', false), false);
  assert.equal(shouldRestoreMenuFocus('Enter', true), false);
});
