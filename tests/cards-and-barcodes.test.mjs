import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS_DATA, getCardById } from '../js/cards-data.js';
import { BARCODE_3X3_MATRICES, renderBarcodeSvg } from '../js/barcode-svg.js';

test('CARDS_DATA defines all 4 CS/IT cards with 3 facts and valid quiz', () => {
  assert.equal(CARDS_DATA.length, 4);
  assert.deepEqual(CARDS_DATA.map((c) => c.id), [0, 1, 2, 3]);
  for (const card of CARDS_DATA) {
    assert.equal(card.facts.length, 3);
    assert.equal(card.quiz.options.length, 3);
    assert.ok(card.quiz.answerIndex >= 0 && card.quiz.answerIndex < 3);
    assert.ok(card.quiz.explanation.length > 10);
  }
});

test('getCardById resolves valid numeric/string IDs and returns null for invalid IDs', () => {
  assert.equal(getCardById(0)?.title, 'OSI 7-Layer Model');
  assert.equal(getCardById('2')?.title, 'Firewall & Packet Filtering');
  assert.equal(getCardById(99), null);
  assert.equal(getCardById(-1), null);
  assert.equal(getCardById('abc'), null);
});

test('BARCODE_3X3_MATRICES has 4 distinct valid 5x5 matrices with solid black border', () => {
  const seen = new Set();
  for (const id of [0, 1, 2, 3]) {
    const grid = BARCODE_3X3_MATRICES[id];
    assert.equal(grid.length, 5);
    for (let r = 0; r < 5; r++) {
      assert.equal(grid[r].length, 5);
      for (let c = 0; c < 5; c++) {
        if (r === 0 || r === 4 || c === 0 || c === 4) {
          assert.equal(grid[r][c], 1, `border cell (${r},${c}) of marker ${id} must be black`);
        }
      }
    }
    seen.add(JSON.stringify(grid));
  }
  assert.equal(seen.size, 4);
});

test('renderBarcodeSvg outputs SVG with viewBox and rejects invalid values', () => {
  const svg = renderBarcodeSvg(1, 240);
  assert.match(svg, /^<svg[^>]+viewBox="0 0 7 7"/);
  assert.match(svg, /width="240"/);
  assert.throws(() => renderBarcodeSvg(99), RangeError);
});
