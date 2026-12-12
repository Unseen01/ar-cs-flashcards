import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

test('index.html links to AR, Preview, and Printable Cards', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /href="ar\.html"/);
  assert.match(html, /href="preview\.html"/);
  assert.match(html, /href="cards\.html"/);
});

test('ar.html pins A-Frame 1.3.0 + AR.js 3.4.5 and defines 3x3 barcode markers 0-3', () => {
  const html = fs.readFileSync(path.join(root, 'ar.html'), 'utf8');
  assert.match(html, /aframe@1\.3\.0\/dist\/aframe\.min\.js/);
  assert.match(html, /AR\.js@3\.4\.5\/aframe\/build\/aframe-ar\.js/);
  assert.match(html, /detectionMode:\s*mono_and_matrix/);
  assert.match(html, /matrixCodeType:\s*3x3/);
  for (const id of [0, 1, 2, 3]) {
    assert.match(html, new RegExp(`type="barcode"[^>]*value="${id}"`));
  }
});

test('preview.html pins A-Frame 1.3.0, supports ?card= fallback, and wires HUD + models', () => {
  const html = fs.readFileSync(path.join(root, 'preview.html'), 'utf8');
  assert.match(html, /aframe@1\.3\.0\/dist\/aframe\.min\.js/);
  assert.match(html, /js\/models\.js/);
  assert.match(html, /js\/hud\.js/);
  assert.match(html, /URLSearchParams/);
});

test('cards.html renders printable 2x2 grid using barcode-svg.js and print button', () => {
  const html = fs.readFileSync(path.join(root, 'cards.html'), 'utf8');
  assert.match(html, /js\/barcode-svg\.js/);
  assert.match(html, /js\/cards-data\.js/);
  assert.match(html, /window\.print\(\)/);
});

test('README.md exists and covers GitHub Pages deployment and Viva Q&A', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  assert.match(readme, /GitHub Pages/i);
  assert.match(readme, /Viva/i);
});
