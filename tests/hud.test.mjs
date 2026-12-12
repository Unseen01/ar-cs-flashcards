import test from 'node:test';
import assert from 'node:assert/strict';
import { SCALE_MIN, SCALE_MAX, clampScale, createHudState, reduceHudAction } from '../js/hud.js';

test('clampScale enforces [0.5, 1.8] bounds and rounds float drift', () => {
  assert.equal(clampScale(0.1), SCALE_MIN);
  assert.equal(clampScale(3.5), SCALE_MAX);
  assert.equal(clampScale(1.0 + 0.15 + 0.15), 1.3);
});

test('switching cards resets quiz answer while preserving scale and pause state', () => {
  let state = createHudState();
  state = reduceHudAction(state, { type: 'SELECT_CARD', cardId: 0 });
  state = reduceHudAction(state, { type: 'TOGGLE_PAUSE' });
  state = reduceHudAction(state, { type: 'SCALE_DELTA', delta: 0.15 });
  state = reduceHudAction(state, { type: 'ANSWER_QUIZ', optionIndex: 1 });
  assert.equal(state.selectedOption, 1);

  state = reduceHudAction(state, { type: 'SELECT_CARD', cardId: 2 });
  assert.equal(state.activeCardId, 2);
  assert.equal(state.selectedOption, null);
  assert.equal(state.isPaused, true);
  assert.equal(state.scale, 1.15);
});

test('MARKER_LOST ignores inactive markers and clears only active marker', () => {
  let state = createHudState();
  state = reduceHudAction(state, { type: 'SELECT_CARD', cardId: 1 });
  state = reduceHudAction(state, { type: 'MARKER_LOST', cardId: 0 });
  assert.equal(state.activeCardId, 1);

  state = reduceHudAction(state, { type: 'MARKER_LOST', cardId: 1 });
  assert.equal(state.activeCardId, null);
});
