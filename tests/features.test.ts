import test from 'node:test';
import assert from 'node:assert/strict';
import mprc from '../src/index';
import { parseSvgPath } from '../src/utils/svgPath';
import { Call, callNames, createFakeCanvas, installWx } from './helpers/fakeCanvas';

type Matrix = [number, number, number, number, number, number];

const IDENTITY: Matrix = [1, 0, 0, 1, 0, 0];

function multiply(a: Matrix, b: Matrix): Matrix {
  return [
    a[0] * b[0] + a[2] * b[1],
    a[1] * b[0] + a[3] * b[1],
    a[0] * b[2] + a[2] * b[3],
    a[1] * b[2] + a[3] * b[3],
    a[0] * b[4] + a[2] * b[5] + a[4],
    a[1] * b[4] + a[3] * b[5] + a[5]
  ];
}

function transformBefore(calls: Call[], name: string): Matrix {
  let mtx: Matrix = IDENTITY;
  for (const call of calls) {
    if (call[0] === name) break;
    if (call[0] === 'scale') {
      mtx = multiply(mtx, [call[1], 0, 0, call[2], 0, 0]);
    } else if (call[0] === 'transform') {
      mtx = multiply(mtx, [call[1], call[2], call[3], call[4], call[5], call[6]]);
    } else if (call[0] === 'setTransform') {
      mtx = [call[1], call[2], call[3], call[4], call[5], call[6]];
    }
  }
  return mtx;
}

function closeMatrix(actual: Matrix, expected: Matrix, epsilon = 1e-9): void {
  for (let i = 0; i < 6; i++) {
    assert.ok(Math.abs(actual[i] - expected[i]) < epsilon, `matrix[${i}] ${actual[i]} != ${expected[i]}`);
  }
}

test('fixed node renders with only its own matrix while inheriting display props', () => {
  installWx(2);
  const fake = createFakeCanvas();
  const stage: any = new mprc.Stage(fake.canvas, 200, 200);

  const parent: any = new mprc.Group();
  parent.x = 50;
  parent.y = 60;
  parent.scale = 2;
  parent.rotation = 90;
  parent.alpha = 0.5;
  parent.compositeOperation = 'multiply';
  parent.shadow = { color: '#000000', offsetX: 1, offsetY: 2, blur: 3 };

  const rect: any = new mprc.Rect(10, 10, { fillStyle: '#ff0000' });
  rect.x = 10;
  rect.y = 20;
  rect.fixed = true;
  parent.add(rect);
  stage.add(parent);
  stage.update();

  closeMatrix(transformBefore(fake.ctx.calls, 'fillRect'), [2, 0, 0, 2, 20, 40]);
  assert.ok(fake.ctx.calls.some(call => call[0] === '=globalAlpha' && Math.abs(call[1] - 0.5) < 1e-9));
  assert.ok(fake.ctx.calls.some(call => call[0] === '=globalCompositeOperation' && call[1] === 'multiply'));
  assert.ok(fake.ctx.calls.some(call => call[0] === '=shadowColor' && call[1] === '#000000'));
});

test('fixed group descendants use the fixed group matrix as base', () => {
  installWx(1);
  const fake = createFakeCanvas();
  const stage: any = new mprc.Stage(fake.canvas, 200, 200);

  const parent: any = new mprc.Group();
  parent.x = 100;
  parent.y = 50;
  parent.scale = 2;

  const fixed: any = new mprc.Group();
  fixed.x = 10;
  fixed.y = 20;
  fixed.fixed = true;

  const rect: any = new mprc.Rect(8, 8, { fillStyle: '#00ff00' });
  rect.x = 5;
  rect.y = 5;
  fixed.add(rect);
  parent.add(fixed);
  stage.add(parent);
  stage.update();

  closeMatrix(transformBefore(fake.ctx.calls, 'fillRect'), [1, 0, 0, 1, 15, 25]);
});

test('getConcatenatedMatrix and display props follow fixed boundaries', () => {
  const parent: any = new mprc.Group();
  parent.x = 100;
  parent.y = 30;
  parent.scale = 3;
  parent.alpha = 0.4;
  parent.compositeOperation = 'screen';
  parent.shadow = { color: '#111111', offsetX: 2, offsetY: 2, blur: 4 };

  const fixed: any = new mprc.Group();
  fixed.x = 7;
  fixed.y = 9;
  fixed.fixed = true;
  fixed.alpha = 0.5;
  parent.add(fixed);

  const child: any = new mprc.Rect(5, 5, { fillStyle: '#000000' });
  child.x = 3;
  child.y = 4;
  fixed.add(child);

  const fixedMtx = fixed.getConcatenatedMatrix();
  assert.deepEqual([fixedMtx.a, fixedMtx.b, fixedMtx.c, fixedMtx.d, fixedMtx.tx, fixedMtx.ty], [1, 0, 0, 1, 7, 9]);
  const childMtx = child.getConcatenatedMatrix();
  assert.deepEqual([childMtx.a, childMtx.b, childMtx.c, childMtx.d, childMtx.tx, childMtx.ty], [1, 0, 0, 1, 10, 13]);

  const props = child.getConcatenatedDisplayProps();
  assert.ok(Math.abs(props.alpha - 0.2) < 1e-9);
  assert.equal(props.shadow.color, '#111111');
  assert.equal(props.compositeOperation, 'screen');
  assert.deepEqual([props.matrix.a, props.matrix.b, props.matrix.c, props.matrix.d, props.matrix.tx, props.matrix.ty], [1, 0, 0, 1, 10, 13]);

  const nonFixed: any = new mprc.Rect(5, 5);
  nonFixed.x = 3;
  nonFixed.y = 4;
  parent.add(nonFixed);
  const nonFixedMtx = nonFixed.getConcatenatedMatrix();
  assert.deepEqual([nonFixedMtx.a, nonFixedMtx.b, nonFixedMtx.c, nonFixedMtx.d, nonFixedMtx.tx, nonFixedMtx.ty], [3, 0, 0, 3, 109, 42]);
});

test('hit detection uses the fixed-aware matrix matching render coordinates', () => {
  installWx(2);
  const fake = createFakeCanvas();
  const hitFake = createFakeCanvas({ hitAlpha: 255 });
  const stage: any = new mprc.Stage(fake.canvas, 200, 200);
  stage.setHitCanvas(hitFake.canvas);

  const parent: any = new mprc.Group();
  parent.x = 60;
  parent.y = 70;
  parent.scale = 2;

  const rect: any = new mprc.Rect(20, 20, { fillStyle: '#ff0000' });
  rect.x = 10;
  rect.y = 20;
  rect.fixed = true;
  parent.add(rect);
  stage.add(parent);

  stage.update();
  closeMatrix(transformBefore(fake.ctx.calls, 'fillRect'), [2, 0, 0, 2, 20, 40]);

  const target = stage.getObjectUnderPoint({ stageX: 15, stageY: 25, type: 'tap', touches: [], changedTouches: [] });
  assert.equal(target, rect);
  closeMatrix(transformBefore(hitFake.ctx.calls, 'fillRect'), [1, 0, 0, 1, -5, -5]);
});

test('fixed false keeps ancestor transform accumulation', () => {
  installWx(1);
  const fake = createFakeCanvas();
  const stage: any = new mprc.Stage(fake.canvas, 200, 200);

  const parent: any = new mprc.Group();
  parent.x = 50;
  parent.y = 60;
  parent.scale = 2;

  const rect: any = new mprc.Rect(10, 10, { fillStyle: '#000000' });
  rect.x = 10;
  rect.y = 20;
  parent.add(rect);
  stage.add(parent);
  stage.update();

  closeMatrix(transformBefore(fake.ctx.calls, 'fillRect'), [2, 0, 0, 2, 70, 100]);
});

test('parseSvgPath handles absolute and relative commands with implicit repeats', () => {
  assert.deepEqual(parseSvgPath('M0 0 10 10 20 20'), [
    ['moveTo', [0, 0]],
    ['lineTo', [10, 10]],
    ['lineTo', [20, 20]]
  ]);
  assert.deepEqual(parseSvgPath('m10 10 l5 5 5 0 h-3 v4'), [
    ['moveTo', [10, 10]],
    ['lineTo', [15, 15]],
    ['lineTo', [20, 15]],
    ['lineTo', [17, 15]],
    ['lineTo', [17, 19]]
  ]);
  assert.deepEqual(parseSvgPath('M1 2 H5 8 V10 12 Z'), [
    ['moveTo', [1, 2]],
    ['lineTo', [5, 2]],
    ['lineTo', [8, 2]],
    ['lineTo', [8, 10]],
    ['lineTo', [8, 12]],
    ['closePath', []]
  ]);
  assert.deepEqual(parseSvgPath('M0 0C10 10 20 10 30 0S40 -10 50 0'), [
    ['moveTo', [0, 0]],
    ['bezierCurveTo', [10, 10, 20, 10, 30, 0]],
    ['bezierCurveTo', [40, -10, 40, -10, 50, 0]]
  ]);
  assert.deepEqual(parseSvgPath('M0 0 Q10 10 20 0 T40 0'), [
    ['moveTo', [0, 0]],
    ['quadraticCurveTo', [10, 10, 20, 0]],
    ['quadraticCurveTo', [30, -10, 40, 0]]
  ]);
  assert.deepEqual(parseSvgPath('M0 0q10 10 20 0t20 0'), [
    ['moveTo', [0, 0]],
    ['quadraticCurveTo', [10, 10, 20, 0]],
    ['quadraticCurveTo', [30, -10, 40, 0]]
  ]);
  assert.deepEqual(parseSvgPath('M0 0S10 10 20 0T40 0'), [
    ['moveTo', [0, 0]],
    ['bezierCurveTo', [0, 0, 10, 10, 20, 0]],
    ['quadraticCurveTo', [20, 0, 40, 0]]
  ]);
  assert.deepEqual(parseSvgPath('M.5-1.5L1e1 2'), [
    ['moveTo', [0.5, -1.5]],
    ['lineTo', [10, 2]]
  ]);
});

test('parseSvgPath converts arc endpoint parameters to ctx.arc', () => {
  const sweep = parseSvgPath('M0 0 A5 5 0 0 1 10 0');
  assert.deepEqual(sweep, [['moveTo', [0, 0]], ['arc', [5, 0, 5, Math.PI, 2 * Math.PI, false]]]);

  const counter = parseSvgPath('M0 0 A5 5 0 0 0 10 0');
  assert.deepEqual(counter, [['moveTo', [0, 0]], ['arc', [5, 0, 5, Math.PI, 0, true]]]);

  const large = parseSvgPath('M0 0 A10 10 0 1 1 10 0')[1];
  assert.equal(large[0], 'arc');
  closeMatrix(
    [large[1][0], large[1][1], large[1][2], large[1][3], large[1][4], 0],
    [5, -8.660254037844386, 10, (2 * Math.PI) / 3, (7 * Math.PI) / 3, 0]
  );
  assert.equal(large[1][5], false);

  const scaled = parseSvgPath('M0 0 A2 2 0 0 1 10 0');
  assert.deepEqual(scaled[1], ['arc', [5, 0, 5, Math.PI, 2 * Math.PI, false]]);

  const rotated = parseSvgPath('M0 0 A5 5 45 0 1 10 0');
  assert.equal(rotated[1][0], 'arc');
  assert.equal(rotated[1][1].length, 6);

  assert.deepEqual(parseSvgPath('M0 0 A0 5 0 0 1 10 0'), [
    ['moveTo', [0, 0]],
    ['lineTo', [10, 0]]
  ]);
  assert.deepEqual(parseSvgPath('M0 0 A5 5 0 0 1 0 0'), [['moveTo', [0, 0]]]);
  assert.deepEqual(parseSvgPath('M0 0 a5 5 0 0 1 10 0 5 5 0 0 1 0 10'), [
    ['moveTo', [0, 0]],
    ['arc', [5, 0, 5, Math.PI, 2 * Math.PI, false]],
    ['arc', [10, 5, 5, -Math.PI / 2, Math.PI / 2, false]]
  ]);
});

test('parseSvgPath returns parsed prefix for empty or invalid input', () => {
  assert.deepEqual(parseSvgPath(''), []);
  assert.deepEqual(parseSvgPath('   ,  '), []);
  assert.deepEqual(parseSvgPath('M0 0 L'), [['moveTo', [0, 0]]]);
  assert.deepEqual(parseSvgPath('M0 0 ?? L5 5'), [['moveTo', [0, 0]]]);
  assert.deepEqual(parseSvgPath(undefined as any), []);
});

test('Graphics.svgPath chains and appends plain command arrays', () => {
  const g: any = new mprc.Graphics();
  assert.equal(g.beginPath().svgPath('M0 0 L10 0 10 10 Z').closePath(), g);
  assert.deepEqual(
    g.cmds.map(cmd => [cmd[0], Array.from(cmd[1] || [])]),
    [
      ['beginPath', []],
      ['moveTo', [0, 0]],
      ['lineTo', [10, 0]],
      ['lineTo', [10, 10]],
      ['closePath', []],
      ['closePath', []]
    ]
  );
  const parsed = parseSvgPath('M0 0 L10 0 L10 10 Z');
  for (const cmd of parsed) {
    assert.ok(Array.isArray(cmd[1]));
    assert.equal(Object.prototype.toString.call(cmd[1]), '[object Array]');
  }
  assert.deepEqual(g.cmds.slice(1, 1 + parsed.length), parsed);
});

test('Path shape renders parsed commands and guarded option styles', () => {
  installWx(1);
  const fake = createFakeCanvas();
  const stage: any = new mprc.Stage(fake.canvas, 100, 100);
  const path: any = new mprc.Path('M0 0 L10 0 L10 10 Z', {
    fillStyle: '#ff0000',
    strokeStyle: '#000000',
    lineWidth: 2
  });
  stage.add(path);
  stage.update();

  assert.deepEqual(callNames(fake.ctx.calls), [
    'scale',
    'clearRect',
    'save',
    'transform',
    'transform',
    '=globalAlpha',
    'moveTo',
    'lineTo',
    'lineTo',
    'closePath',
    '=fillStyle',
    'fill',
    '=strokeStyle',
    '=lineWidth',
    'stroke',
    'restore'
  ]);
  for (const call of fake.ctx.calls) {
    assert.ok(!call.slice(1).includes(undefined));
  }

  const fake2 = createFakeCanvas();
  const stage2: any = new mprc.Stage(fake2.canvas, 100, 100);
  const bare: any = new mprc.Path('M0 0 L5 5');
  stage2.add(bare);
  stage2.update();
  assert.deepEqual(callNames(fake2.ctx.calls), [
    'scale',
    'clearRect',
    'save',
    'transform',
    'transform',
    '=globalAlpha',
    'moveTo',
    'lineTo',
    'restore'
  ]);
});

test('filter defaults to null and writes to ctx.filter only when set', () => {
  installWx(1);
  const fake = createFakeCanvas();
  const stage: any = new mprc.Stage(fake.canvas, 100, 100);
  const rect: any = new mprc.Rect(10, 10, { fillStyle: '#ff0000' });
  assert.equal(rect.filter, null);
  stage.add(rect);
  stage.update();
  assert.equal(fake.ctx.calls.filter(call => call[0] === '=filter').length, 0);
  assert.equal(fake.ctx.state().filter, 'none');

  rect.filter = '';
  fake.ctx.calls.length = 0;
  stage.update();
  assert.equal(fake.ctx.calls.filter(call => call[0] === '=filter').length, 0);
});

test('filter coexists with shadow and is restored by save and restore', () => {
  installWx(1);
  const fake = createFakeCanvas();
  const stage: any = new mprc.Stage(fake.canvas, 100, 100);
  const group: any = new mprc.Group();
  group.filter = 'blur(4px) grayscale(100%)';
  group.shadow = { color: '#000000', offsetX: 1, offsetY: 2, blur: 3 };
  const rect: any = new mprc.Rect(10, 10, { fillStyle: '#00ff00' });
  group.add(rect);
  const sibling: any = new mprc.Rect(5, 5, { fillStyle: '#0000ff' });
  stage.add(group);
  stage.add(sibling);
  stage.update();

  const names = callNames(fake.ctx.calls);
  const shadowIndex = names.indexOf('=shadowColor');
  const filterIndex = names.indexOf('=filter');
  const fillIndex = names.indexOf('fillRect');
  assert.ok(shadowIndex >= 0);
  assert.ok(filterIndex > shadowIndex);
  assert.ok(fillIndex > filterIndex);
  assert.equal(fake.ctx.calls[filterIndex][1], 'blur(4px) grayscale(100%)');
  assert.equal(fake.ctx.state().filter, 'none');
  assert.equal(fake.ctx.calls.filter(call => call[0] === '=filter').length, 1);
});

test('ArrowPath.path property does not conflict with Graphics.svgPath', () => {
  const arrow: any = new mprc.ArrowPath([
    { x: 0, y: 0 },
    { x: 1, y: 1 }
  ]);
  assert.ok(Array.isArray(arrow.path));
  assert.equal(typeof arrow.svgPath, 'function');
  assert.equal(typeof mprc.Graphics.prototype.path, 'undefined');
});
