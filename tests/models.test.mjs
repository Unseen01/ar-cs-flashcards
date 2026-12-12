import test from 'node:test';
import assert from 'node:assert/strict';
import { buildModelMarkup, setModelScale, setModelPaused } from '../js/models.js';

test('buildModelMarkup generates distinct procedural 3D scenes for cards 0-3', () => {
  const osi = buildModelMarkup(0);
  assert.match(osi, /Physical/);
  assert.match(osi, /Application/);
  assert.equal((osi.match(/data-osi-layer=/g) || []).length, 7);

  const star = buildModelMarkup(1);
  assert.match(star, /ROUTER/);
  assert.equal((star.match(/data-star-node=/g) || []).length, 4);

  const fw = buildModelMarkup(2);
  assert.match(fw, /FIREWALL/);
  assert.match(fw, /data-packet="allow"/);
  assert.match(fw, /data-packet="block"/);

  const cpu = buildModelMarkup(3);
  assert.match(cpu, /ALU/);
  assert.match(cpu, /Control Unit/);
  assert.match(cpu, /RAM/);

  assert.throws(() => buildModelMarkup(4), RangeError);
});

test('every model includes pauseEvents/resumeEvents on animations for HUD Play/Pause', () => {
  for (const id of [0, 1, 2, 3]) {
    const html = buildModelMarkup(id);
    assert.match(html, /pauseEvents:\s*pause-anim/);
    assert.match(html, /resumeEvents:\s*resume-anim/);
  }
});

test('setModelScale and setModelPaused update target elements cleanly', () => {
  const attrs = {};
  const emitted = [];
  const rootEl = {
    setAttribute(k, v) { attrs[k] = v; },
    dataset: {},
  };
  const animEl = { emit(evt) { emitted.push(evt); } };
  const container = {
    querySelector: (sel) => (sel === '.model-root' ? rootEl : null),
    querySelectorAll: () => [animEl],
  };

  setModelScale(container, 1.3);
  assert.equal(attrs.scale, '1.3 1.3 1.3');

  setModelPaused(container, true);
  assert.deepEqual(emitted, ['pause-anim']);
  assert.equal(rootEl.dataset.paused, 'true');

  setModelPaused(container, false);
  assert.deepEqual(emitted, ['pause-anim', 'resume-anim']);
  assert.equal(rootEl.dataset.paused, 'false');
});
