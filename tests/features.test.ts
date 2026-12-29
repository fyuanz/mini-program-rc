import test from 'node:test';
import assert from 'node:assert/strict';
import mprc from '../src/index';
import { Call, createFakeCanvas, installWx } from './helpers/fakeCanvas';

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
