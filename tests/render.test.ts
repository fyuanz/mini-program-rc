import test from 'node:test';
import assert from 'node:assert/strict';
import mprc from '../src/index';
import Render from '../src/render/index';
import { createFakeCanvas, createFakeCtx, installWx, callsOf } from './helpers/fakeCanvas';

function makeStage(pixelRatio = 2, width = 100, height = 200) {
  installWx(pixelRatio);
  const fake = createFakeCanvas();
  const stage: any = new mprc.Stage(fake.canvas, width, height);
  fake.ctx.calls.length = 0;
  return { stage, fake, calls: fake.ctx.calls };
}

test('Render constructor and update clear the full device-pixel canvas', () => {
  const ctx = createFakeCanvas().ctx;
  const render: any = new Render(ctx.ctx, 300, 400);
  assert.deepEqual(Object.keys(render), ['ctx', 'width', 'height']);
  assert.equal(render.ctx, ctx.ctx);
  assert.equal(render.width, 300);
  assert.equal(render.height, 400);
  const fake = createFakeCanvas();
  const stage: any = new mprc.Group();
  render.update(stage);
  assert.deepEqual(ctx.calls, [['clearRect', 0, 0, 300, 400]]);
  assert.deepEqual(fake.ctx.calls, []);
});

test('Stage construction records dpr scaling and render size', () => {
  installWx(3);
  const fake = createFakeCanvas();
  const stage: any = new mprc.Stage(fake.canvas, 100, 50);
  assert.equal(fake.canvas.width, 300);
  assert.equal(fake.canvas.height, 150);
  assert.equal(stage.dpr, 3);
  assert.equal(stage.render.width, 300);
  assert.equal(stage.render.height, 150);
  assert.equal(fake.contextTypes[0], '2d');
  assert.deepEqual(fake.ctx.calls, [['scale', 3, 3]]);
});

test('basic single child render call sequence', () => {
  const { stage, calls } = makeStage();
  const rect: any = new mprc.Rect(10, 20, { fillStyle: '#f00' });
  rect.x = 5;
  rect.y = 6;
  stage.add(rect);
  stage.update();
  assert.deepEqual(calls, [
    ['clearRect', 0, 0, 200, 400],
    ['save'],
    ['transform', 1, 0, 0, 1, 0, 0],
    ['transform', 1, 0, 0, 1, 5, 6],
    ['=globalAlpha', 1],
    ['=fillStyle', '#f00'],
    ['fillRect', 0, 0, 10, 20],
    ['restore']
  ]);
});

test('invisible children are skipped by render and update', () => {
  const { stage, calls } = makeStage();
  const hidden: any = new mprc.Rect(10, 10, { fillStyle: '#000' });
  hidden.visible = false;
  const transparent: any = new mprc.Rect(10, 10, { fillStyle: '#000' });
  transparent.alpha = 0;
  const zeroScale: any = new mprc.Rect(10, 10, { fillStyle: '#000' });
  zeroScale.scaleX = 0;
  stage.add(hidden, transparent, zeroScale);
  stage.update();
  assert.deepEqual(calls, [['clearRect', 0, 0, 200, 400]]);
});

test('nested groups skip hidden, transparent and zero-scale children in render and hit', () => {
  const { stage, calls } = makeStage();
  const outer: any = new mprc.Group();
  const inner: any = new mprc.Group();
  const hidden: any = new mprc.Rect(10, 10, { fillStyle: '#111' });
  hidden.visible = false;
  const transparent: any = new mprc.Rect(10, 10, { fillStyle: '#222' });
  transparent.alpha = 0;
  const zeroScale: any = new mprc.Rect(10, 10, { fillStyle: '#333' });
  zeroScale.scaleX = 0;
  const zeroScaleY: any = new mprc.Rect(10, 10, { fillStyle: '#444' });
  zeroScaleY.scaleY = 0;
  inner.add(hidden, transparent, zeroScale, zeroScaleY);
  outer.add(inner);
  stage.add(outer);

  stage.update();
  assert.deepEqual(calls[0], ['clearRect', 0, 0, 200, 400]);
  assert.equal(callsOf(calls, 'fillRect').length, 0);
  assert.equal(callsOf(calls, '=fillStyle').length, 0);

  const hitCtx = createFakeCtx({ hitAlpha: 255 });
  assert.equal(stage._getObjectsUnderPoint(5, 5, hitCtx.ctx), null);
  assert.deepEqual(hitCtx.calls, []);
  assert.equal(stage.getObjectUnderPoint({ stageX: 5, stageY: 5 } as any), stage);
});

test('nested group alpha multiplies only own alpha', () => {
  const { stage, calls } = makeStage();
  const group: any = new mprc.Group();
  group.alpha = 0.5;
  const rect: any = new mprc.Rect(10, 10, { fillStyle: '#0f0' });
  rect.alpha = 0.5;
  group.add(rect);
  stage.add(group);
  stage.update();
  assert.deepEqual(calls, [
    ['clearRect', 0, 0, 200, 400],
    ['save'],
    ['transform', 1, 0, 0, 1, 0, 0],
    ['transform', 1, 0, 0, 1, 0, 0],
    ['=globalAlpha', 0.5],
    ['save'],
    ['transform', 1, 0, 0, 1, 0, 0],
    ['=globalAlpha', 0.25],
    ['=fillStyle', '#0f0'],
    ['fillRect', 0, 0, 10, 10],
    ['restore'],
    ['restore']
  ]);
});

test('render order follows children order and snapshot', () => {
  const { stage, calls } = makeStage();
  const first: any = new mprc.Rect(1, 1, { fillStyle: '#111' });
  const second: any = new mprc.Rect(2, 2, { fillStyle: '#222' });
  stage.add(first, second);
  stage.update();
  const fills = callsOf(calls, '=fillStyle').map(c => c[1]);
  const rects = callsOf(calls, 'fillRect').map(c => [c[3], c[4]]);
  assert.deepEqual(fills, ['#111', '#222']);
  assert.deepEqual(rects, [[1, 1], [2, 2]]);
});

test('shadow, compositeOperation and globalAlpha assignment', () => {
  const { stage, calls } = makeStage();
  const rect: any = new mprc.Rect(4, 5, { fillStyle: '#abc' });
  rect.alpha = 0.25;
  rect.compositeOperation = 'lighter';
  rect.shadow = { color: '#123', offsetX: 1, offsetY: 2, blur: 3 };
  stage.add(rect);
  stage.update();
  assert.deepEqual(calls, [
    ['clearRect', 0, 0, 200, 400],
    ['save'],
    ['transform', 1, 0, 0, 1, 0, 0],
    ['transform', 1, 0, 0, 1, 0, 0],
    ['=globalAlpha', 0.25],
    ['=globalCompositeOperation', 'lighter'],
    ['=shadowColor', '#123'],
    ['=shadowOffsetX', 1],
    ['=shadowOffsetY', 2],
    ['=shadowBlur', 3],
    ['=fillStyle', '#abc'],
    ['fillRect', 0, 0, 4, 5],
    ['restore']
  ]);
});

test('compositeOperation and shadow inherit through ctx state only when set on ancestor', () => {
  const { stage, calls } = makeStage();
  const group: any = new mprc.Group();
  group.compositeOperation = 'multiply';
  group.shadow = { color: '#999', offsetX: 0, offsetY: 0, blur: 0 };
  const rect: any = new mprc.Rect(2, 2, { fillStyle: '#fff' });
  group.add(rect);
  stage.add(group);
  stage.update();
  assert.deepEqual(
    calls.map(c => c[0]),
    ['clearRect', 'save', 'transform', 'transform', '=globalAlpha', '=globalCompositeOperation', '=shadowColor', '=shadowOffsetX', '=shadowOffsetY', '=shadowBlur', 'save', 'transform', '=globalAlpha', '=fillStyle', 'fillRect', 'restore', 'restore']
  );
  assert.equal(callsOf(calls, '=globalCompositeOperation').length, 1);
  assert.equal(callsOf(calls, '=shadowColor').length, 1);
});

test('mask rendering sequence and inverse transform', () => {
  const { stage, calls } = makeStage();
  const rect: any = new mprc.Rect(10, 10, { fillStyle: '#fff' });
  rect.x = 3;
  rect.y = 4;
  const mask: any = new mprc.Graphics();
  mask.x = 2;
  mask.y = 5;
  mask.beginPath().arc(0, 0, 5, 0, Math.PI * 2);
  rect.clip(mask);
  stage.add(rect);
  stage.update();
  assert.deepEqual(calls, [
    ['clearRect', 0, 0, 200, 400],
    ['save'],
    ['transform', 1, 0, 0, 1, 0, 0],
    ['transform', 1, 0, 0, 1, 2, 5],
    ['beginPath'],
    ['beginPath'],
    ['arc', 0, 0, 5, 0, Math.PI * 2],
    ['clip'],
    ['transform', 1, -0, -0, 1, -2, -5],
    ['transform', 1, 0, 0, 1, 3, 4],
    ['=globalAlpha', 1],
    ['=fillStyle', '#fff'],
    ['fillRect', 0, 0, 10, 10],
    ['restore']
  ]);
});

test('group children with parent transforms', () => {
  const { stage, calls } = makeStage();
  const group: any = new mprc.Group();
  group.x = 10;
  group.y = 20;
  group.scaleX = 2;
  group.scaleY = 2;
  const rect: any = new mprc.Rect(3, 4, { fillStyle: '#333' });
  rect.x = 1;
  group.add(rect);
  stage.add(group);
  stage.update();
  assert.deepEqual(calls, [
    ['clearRect', 0, 0, 200, 400],
    ['save'],
    ['transform', 1, 0, 0, 1, 0, 0],
    ['transform', 2, 0, 0, 2, 10, 20],
    ['=globalAlpha', 1],
    ['save'],
    ['transform', 1, 0, 0, 1, 1, 0],
    ['=globalAlpha', 1],
    ['=fillStyle', '#333'],
    ['fillRect', 0, 0, 3, 4],
    ['restore'],
    ['restore']
  ]);
});

test('nested alpha with clean powers produces exact ctx values', () => {
  const { stage, calls } = makeStage();
  const group: any = new mprc.Group();
  group.alpha = 0.5;
  const rect: any = new mprc.Rect(1, 1, { fillStyle: '#000' });
  rect.alpha = 0.5;
  group.add(rect);
  stage.add(group);
  stage.update();
  assert.deepEqual(
    callsOf(calls, '=globalAlpha').map(c => c[1]),
    [0.5, 0.25]
  );
});

test('Render.render called directly on a leaf applies matrix twice', () => {
  const fake = createFakeCanvas();
  const render: any = new Render(fake.ctx.ctx, 50, 50);
  const rect: any = new mprc.Rect(2, 3, { fillStyle: '#444' });
  rect.x = 7;
  render.render(fake.ctx.ctx, rect);
  assert.deepEqual(fake.ctx.calls, [
    ['transform', 1, 0, 0, 1, 7, 0],
    ['transform', 1, 0, 0, 1, 7, 0],
    ['=globalAlpha', 1],
    ['=fillStyle', '#444'],
    ['fillRect', 0, 0, 2, 3]
  ]);
});

test('_applyShadow returns undefined and sets four properties', () => {
  const fake = createFakeCanvas();
  const render: any = new Render(fake.ctx.ctx, 1, 1);
  assert.equal(render._applyShadow(fake.ctx.ctx, { color: 'red', offsetX: 1, offsetY: 2, blur: 3 }), undefined);
  assert.deepEqual(fake.ctx.calls, [
    ['=shadowColor', 'red'],
    ['=shadowOffsetX', 1],
    ['=shadowOffsetY', 2],
    ['=shadowBlur', 3]
  ]);
});

test('Render.clear invokes clearRect with given dimensions', () => {
  const fake = createFakeCanvas();
  const render: any = new Render(fake.ctx.ctx, 1, 1);
  assert.equal(render.clear(fake.ctx.ctx, 12, 34), undefined);
  assert.deepEqual(fake.ctx.calls, [['clearRect', 0, 0, 12, 34]]);
});

test('Stage update delegates to Render.update', () => {
  const { stage, calls } = makeStage(1, 10, 10);
  let updateCount = 0;
  const original = stage.render.update;
  stage.render.update = function (s: any) {
    updateCount += 1;
    return original.call(this, s);
  };
  stage.update();
  assert.equal(updateCount, 1);
  assert.deepEqual(calls, [['clearRect', 0, 0, 10, 10]]);
});

test('render does not call getConcatenatedDisplayProps', () => {
  const { stage, calls } = makeStage();
  const group: any = new mprc.Group();
  group.x = 4;
  group.y = 5;
  const mask: any = new mprc.Graphics();
  mask.x = 2;
  mask.y = 3;
  mask.fillStyle('#000').fillRect(0, 0, 5, 5);
  group.mask = mask;
  const fixed: any = new mprc.Rect(6, 8, { fillStyle: '#123' });
  fixed.x = 2;
  fixed.y = 3;
  fixed.fixed = true;
  const normal: any = new mprc.Rect(3, 4, { fillStyle: '#456' });
  normal.x = 1;
  group.add(fixed, normal);
  stage.add(group);
  const proto = Object.getPrototypeOf(mprc.Group.prototype) as any;
  const original = proto.getConcatenatedDisplayProps;
  let callsToDisplayProps = 0;
  proto.getConcatenatedDisplayProps = function (this: any, ...args: any[]) {
    callsToDisplayProps += 1;
    return original.apply(this, args);
  };
  try {
    stage.update();
  } finally {
    proto.getConcatenatedDisplayProps = original;
  }
  assert.equal(callsToDisplayProps, 0);
  assert.equal(callsOf(calls, 'fillRect').length, 3);
});
