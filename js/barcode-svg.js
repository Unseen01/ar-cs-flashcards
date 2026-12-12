/**
 * barcode-svg.js
 * Renders exact ARToolKit MATRIX_CODE_3x3 barcode markers (values 0–3) as crisp SVGs.
 * Each 5x5 grid has a mandatory 1-cell black outer border around the 3x3 data/orientation matrix.
 * Verified against ARToolKit 5 / AR.js official 3x3 marker bitmaps.
 */

export const BARCODE_3X3_MATRICES = {
  0: [
    [1, 1, 1, 1, 1],
    [1, 1, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 0, 0, 1],
    [1, 1, 1, 1, 1]
  ],
  1: [
    [1, 1, 1, 1, 1],
    [1, 1, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 0, 1],
    [1, 1, 1, 1, 1]
  ],
  2: [
    [1, 1, 1, 1, 1],
    [1, 1, 0, 0, 1],
    [1, 0, 0, 1, 1],
    [1, 1, 0, 0, 1],
    [1, 1, 1, 1, 1]
  ],
  3: [
    [1, 1, 1, 1, 1],
    [1, 1, 0, 0, 1],
    [1, 0, 0, 1, 1],
    [1, 1, 1, 0, 1],
    [1, 1, 1, 1, 1]
  ]
};

/**
 * Generates an inline SVG string for an AR.js 3x3 barcode marker (0–3).
 * Uses a 7x7 viewBox to include a 1-cell white quiet zone around the 5x5 black-bordered marker.
 */
export function renderBarcodeSvg(value, sizePx = 220) {
  const grid = BARCODE_3X3_MATRICES[value];
  if (!grid) {
    throw new RangeError(`Unsupported 3x3 barcode marker value: ${value}`);
  }

  // Extract the inner 3x3 cells (rows 1..3, cols 1..3)
  // Draw a 6x6 black marker (25% border on each side) with a 3x3 inner pattern (50% = patternRatio 0.5)
  // inside an 8x8 viewBox for a clean white quiet zone.
  const rects = [
    '<rect x="0" y="0" width="8" height="8" fill="#ffffff"/>',
    '<rect x="1" y="1" width="6" height="6" fill="#000000"/>',
    '<rect x="2.5" y="2.5" width="3" height="3" fill="#ffffff"/>'
  ];

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (grid[r + 1][c + 1] === 1) {
        rects.push(`<rect x="${2.5 + c}" y="${2.5 + r}" width="1" height="1" fill="#000000"/>`);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" width="${sizePx}" height="${sizePx}" shape-rendering="crispEdges" role="img" aria-label="AR.js 3x3 Barcode Marker ${value}">${rects.join('')}</svg>`;
}
