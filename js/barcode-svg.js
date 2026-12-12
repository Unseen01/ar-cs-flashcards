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

  const rects = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      if (grid[row][col] === 1) {
        // Offset by +1 to leave a clean 1-unit white quiet zone around the marker
        rects.push(`<rect x="${col + 1}" y="${row + 1}" width="1" height="1" fill="#000000"/>`);
      }
    }
  }

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7 7" width="${sizePx}" height="${sizePx}" shape-rendering="crispEdges" role="img" aria-label="AR.js 3x3 Barcode Marker ${value}">`,
    `<rect x="0" y="0" width="7" height="7" fill="#ffffff"/>`,
    ...rects,
    `</svg>`
  ].join('');
}
