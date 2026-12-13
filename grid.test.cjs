const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {test} = require("node:test");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const source = html.match(/<script id="calculator-core">([\s\S]*?)<\/script>/)[1];
const {calculateGrid, gridCsv} = vm.runInNewContext(source + "\n({calculateGrid, gridCsv})");
const base = {width:240,height:120,spacingX:30,spacingY:30,margin:15};

test("default dimensions: 32 plants, correct row/column order and edges", () => {
  const g = calculateGrid(base);
  assert.equal(g.points.length, 32);
  assert.equal(g.columns, 8);
  assert.equal(g.rows, 4);
  assert.equal(JSON.stringify(g.points[0]), '{"row":1,"col":1,"x":15,"y":15}');
  assert.equal(JSON.stringify(g.points.at(-1)), '{"row":4,"col":8,"x":225,"y":105}');
});

test("asymmetric intervals keep leftover space symmetric", () => {
  const g = calculateGrid({width:100,height:83,spacingX:30,spacingY:12,margin:6});
  assert.equal(g.xMargin,20);
  assert.equal(g.yMargin,11.5);
  assert.equal(g.points.at(-1).y,71.5);
  assert.equal(g.points[1].x-g.points[0].x,30);
});

test("one plant fits when an axis equals twice the margin", () => {
  const g = calculateGrid({width:30,height:30,spacingX:100,spacingY:100,margin:15});
  assert.equal(g.points.length,1);
  assert.equal(g.points[0].x,15);
});

test("clearance exceeding half an axis returns zero plants", () => {
  const g = calculateGrid({...base,height:29.9});
  assert.equal(g.points.length,0);
});

test("decimal centimeters keep exact endpoints", () => {
  const g = calculateGrid({width:1.3,height:2,spacingX:0.3,spacingY:2,margin:0.2});
  assert.equal(g.points.length,4);
  assert.equal(g.points[0].x,0.2);
  assert.equal(g.points.at(-1).x,1.1);
});

test("invalid input and excessive grids are rejected", () => {
  for (const input of [{spacingX:0},{width:""},{height:NaN},{margin:-1},{margin:0.05},{spacingY:10001},{spacingX:0.1,spacingY:0.1}]) {
    assert.throws(() => calculateGrid({...base,...input}), {name:"RangeError"});
  }
});

test("CSV exports numeric coordinates with a stable schema", () => {
  assert.equal(gridCsv(calculateGrid({width:30,height:30,spacingX:100,spacingY:100,margin:15}).points), "row,column,x_cm,y_cm\r\n1,1,15,15\r\n");
});
