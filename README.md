# Planting Grid / 식재 그리드

A small, standalone calculator for laying out plants at regular intervals in a rectangular bed. It previews the position of each plant and exports a CSV staking list. No server, account, dependencies, or network requests are needed.

## Use

Open `index.html` in a modern browser. Enter the width, height, center-to-center spacing in each direction, and minimum edge clearance in centimeters. Click **배치 계산** (Calculate), then **좌표 CSV 저장** (Download coordinates).

The grid is centered independently along each axis. The CSV contains `row,column,x_cm,y_cm`, with one-based row/column numbers. Coordinates are measured from the top-left corner of the bed, with x growing to the right and y growing down. The default 240 × 120 cm bed, 30 cm spacing, and 15 cm minimum clearance fits 32 plants.

The tool supports up to 2,500 positions per calculation. It does not choose species or spacing, or account for irregular beds, obstacles, or staggered rows. Use it to draft a layout and check spacing on site.

## Test

Run `node --test grid.test.cjs` (Node.js 18 or later). The tests exercise the same calculation code used by the browser, without installing anything.

## License

MIT. See [LICENSE](LICENSE).
