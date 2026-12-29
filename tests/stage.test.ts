import test from 'node:test';
import assert from 'node:assert/strict';
import mprc from '../src/index';
import Event from '../src/event/event';
import { createFakeCanvas, installWx } from './helpers/fakeCanvas';

function setup(hitAlpha: number | (() => number) = 255) {
  installWx(2);
  const main = createFakeCanvas();
  const stage: any = new mprc.Stage(main.canvas, 100, 200);
  const hit = createFakeCanvas({ hitAlpha });
  stage.setHitCanvas(hit.canvas);
  hit.ctx.calls.length = 0;
  return { stage, main, hit };
}

test('setHitCanvas uses CSS pixels and does not scale', () => {
  installWx(2);
  const main = createFakeCanvas();
  const stage: any = new mprc.Stage(main.canvas, 100, 200);
  assert.equal(main.canvas.width, 200);
  assert.equal(main.canvas.height, 400);
  const hit = createFakeCanvas();
  stage.setHitCanvas(hit.canvas);
  assert.equal(hit.canvas.width, 100);
  assert.equal(hit.canvas.height, 200);
  assert.deepEqual(hit.contextTypes, ['2d']);
  assert.equal(stage.hitCtx, hit.ctx.ctx);
  assert.deepEqual(hit.ctx.calls, []);
  assert.equal(stage.getObjectUnderPoint({ stageX: 1, stageY: 2 } as any), stage);
});

test('getTextWidth sets font and returns measured width', () => {
  const { stage, main } = setup();
  assert.equal(stage.getTextWidth('hello', '20px Arial'), 50);
  assert.equal(main.ctx.state().font, '20px Arial');
  assert.equal(stage.getTextWidth('', '20px Arial'), 0);
  assert.deepEqual(main.ctx.calls.slice(-4), [
    ['=font', '20px Arial'],
    ['measureText', 'hello'],
    ['=font', '20px Arial'],
    ['measureText', '']
  ]);
});

test('Stage.loadImage resolves and rejects through canvas images', async () => {
  const { stage, main } = setup();
  const pending = stage.loadImage('a.png');
  assert.equal(main.images.length, 1);
  const image = main.images[0];
  assert.equal(image.src, 'a.png');
  assert.equal(typeof image.onload, 'function');
  assert.equal(typeof image.onerror, 'function');
  image.onload();
  assert.equal(await pending, image);

  const failing = stage.loadImage('b.png');
  assert.equal(main.images.length, 2);
  const bad = main.images[1];
  const error = new Error('load failed');
  bad.onerror(error);
  await assert.rejects(failing, err => err === error);
});

test('standalone loadImage resolves and rejects through given canvas', async () => {
  const fake = createFakeCanvas();
  const pending = mprc.loadImage('x.png', fake.canvas);
  assert.equal(fake.images.length, 1);
  assert.equal(fake.images[0].src, 'x.png');
  fake.images[0].onload();
  assert.equal(await pending, fake.images[0]);

  const failing = mprc.loadImage('y.png', fake.canvas);
  const err = { code: 1 };
  fake.images[1].onerror(err);
  await assert.rejects(failing, e => e === err);
});

test('touchStartHandler records coordinates, finds object and dispatches', () => {
  const { stage, hit } = setup(255);
  const rect: any = new mprc.Rect(10, 10, { fillStyle: '#000' });
  const events: any[] = [];
  rect.on('touchstart', function (this: any, ev: any) {
    events.push({ ev, self: this });
  });
  stage.add(rect);
  const evt: any = { type: 'touchstart', touches: [{ x: 10.4, y: 20.6 }] };
  assert.equal(stage.touchStartHandler(evt), undefined);
  assert.equal(evt.stageX, 10);
  assert.equal(evt.stageY, 21);
  assert.equal(stage.touchObject, rect);
  assert.equal(stage._mouseDownX, 10);
  assert.equal(stage._mouseDownY, 21);
  assert.equal(stage.preStageX, 10);
  assert.equal(stage.preStageY, 21);
  assert.equal(events.length, 1);
  assert.equal(events[0].self, rect);
  const dispatched = events[0].ev;
  assert.ok(dispatched instanceof Event);
  assert.equal(dispatched.type, 'touchstart');
  assert.equal(dispatched.stageX, 10);
  assert.equal(dispatched.stageY, 21);
  assert.equal(dispatched.originalEvent, evt);
  assert.equal(dispatched.target, rect);
  assert.equal(dispatched.bubbles, true);
  assert.ok(hit.ctx.calls.some((c: any[]) => c[0] === 'getImageData'));
});

test('touchStartHandler on empty area targets stage', () => {
  const { stage } = setup(0);
  const rect: any = new mprc.Rect(10, 10, { fillStyle: '#000' });
  const hits: string[] = [];
  rect.on('touchstart', () => hits.push('rect'));
  stage.on('touchstart', function (this: any, ev: any) {
    hits.push('stage:' + (this === stage));
    assert.equal(ev.target, stage);
  });
  stage.add(rect);
  const evt: any = { type: 'touchstart', touches: [{ x: 1, y: 2 }] };
  stage.touchStartHandler(evt);
  assert.equal(stage.touchObject, stage);
  assert.deepEqual(hits, ['stage:true']);
});

test('touchMoveHandler emits drag then touchmove and handles multi-touch', () => {
  const { stage } = setup(255);
  const rect: any = new mprc.Rect(10, 10, { fillStyle: '#000' });
  const log: any[] = [];
  rect.on('drag', function (this: any, ev: any) {
    log.push({ type: 'drag', self: this, ev });
  });
  rect.on('touchmove', function (this: any, ev: any) {
    log.push({ type: 'touchmove', self: this, ev });
  });
  stage.add(rect);
  stage.touchStartHandler({ type: 'touchstart', touches: [{ x: 10, y: 21 }] });
  log.length = 0;

  const evt: any = { type: 'touchmove', touches: [{ x: 15.6, y: 25.2 }] };
  stage.touchMoveHandler(evt);
  assert.equal(evt.stageX, 16);
  assert.equal(evt.stageY, 25);
  assert.equal(stage.preStageX, 16);
  assert.equal(stage.preStageY, 25);
  assert.deepEqual(log.map(item => item.type), ['drag', 'touchmove']);
  assert.equal(log[0].self, rect);
  assert.equal(log[0].ev.type, 'drag');
  assert.equal(log[0].ev.dx, 6);
  assert.equal(log[0].ev.dy, 4);
  assert.equal(log[0].ev.stageX, 16);
  assert.equal(log[0].ev.stageY, 25);
  assert.equal(log[0].ev.originalEvent, evt);
  assert.equal(log[0].ev.target, rect);
  assert.equal(log[1].ev.type, 'touchmove');
  assert.equal(log[1].ev.stageX, 16);
  assert.equal(log[1].ev.stageY, 25);
  assert.equal(log[1].ev.originalEvent, evt);
  assert.equal(log[1].self, rect);

  log.length = 0;
  const multi: any = { type: 'touchmove', touches: [{ x: 20, y: 30 }, { x: 1, y: 1 }] };
  stage.touchMoveHandler(multi);
  assert.deepEqual(log.map(item => item.type), ['touchmove']);
  assert.equal(stage.preStageX, 16);
  assert.equal(stage.preStageY, 25);
  assert.equal(multi.stageX, 20);
  assert.equal(multi.stageY, 30);
});

test('touchMoveHandler without touchObject skips drag and dispatch', () => {
  const { stage } = setup(255);
  const evt: any = { type: 'touchmove', touches: [{ x: 5, y: 6 }] };
  assert.equal(stage.touchMoveHandler(evt), undefined);
  assert.equal(evt.stageX, 5);
  assert.equal(evt.stageY, 6);
  assert.equal(stage.touchObject, null);
});

test('touchEndHandler dispatches touchend and tap within threshold', () => {
  const { stage } = setup(255);
  const rect: any = new mprc.Rect(50, 50, { fillStyle: '#000' });
  const log: any[] = [];
  rect.on('touchend', function (this: any, ev: any) {
    log.push({ type: 'rect-touchend', self: this, ev });
  });
  rect.on('tap', function (this: any, ev: any) {
    log.push({ type: 'rect-tap', self: this, ev });
  });
  stage.on('touchend', (ev: any) => log.push({ type: 'stage-touchend', target: ev.target }));
  stage.on('tap', (ev: any) => log.push({ type: 'stage-tap', target: ev.target }));
  stage.add(rect);
  stage.touchStartHandler({ type: 'touchstart', touches: [{ x: 10, y: 21 }] });
  log.length = 0;
  const evt: any = { type: 'touchend', changedTouches: [{ x: 12.6, y: 19.2 }] };
  stage.touchEndHandler(evt);
  assert.equal(evt.stageX, 13);
  assert.equal(evt.stageY, 19);
  assert.equal(stage._mouseUpX, 13);
  assert.equal(stage._mouseUpY, 19);
  assert.equal(stage.touchObject, null);
  assert.equal(stage.preStageX, null);
  assert.equal(stage.preStageY, null);
  assert.deepEqual(log.map(item => item.type), ['rect-touchend', 'stage-touchend', 'rect-tap', 'stage-tap']);
  assert.equal(log[0].self, rect);
  assert.equal(log[0].ev.type, 'touchend');
  assert.equal(log[0].ev.target, rect);
  assert.equal(log[0].ev.stageX, 13);
  assert.equal(log[0].ev.originalEvent, evt);
  assert.equal(log[2].self, rect);
  assert.equal(log[2].ev.type, 'tap');
  assert.equal(log[2].ev.target, rect);
  assert.equal(log[2].ev.stageX, 13);
  assert.equal(log[2].ev.stageY, 19);
  assert.equal(log[2].ev.originalEvent, evt);
  assert.equal(log[3].target, rect);
});

test('tap requires movement strictly under 10 and an object under end point', () => {
  const { stage } = setup(255);
  const rect: any = new mprc.Rect(40, 40, { fillStyle: '#000' });
  const taps: any[] = [];
  rect.on('tap', (ev: any) => taps.push(ev));
  stage.add(rect);
  stage.touchStartHandler({ type: 'touchstart', touches: [{ x: 10, y: 21 }] });
  stage.touchEndHandler({ type: 'touchend', changedTouches: [{ x: 20, y: 21 }] });
  assert.equal(taps.length, 0);
  assert.equal(stage.touchObject, null);

  stage.touchStartHandler({ type: 'touchstart', touches: [{ x: 10, y: 21 }] });
  stage.touchEndHandler({ type: 'touchend', changedTouches: [{ x: 19, y: 21 }] });
  assert.equal(taps.length, 1);
  assert.equal(taps[0].type, 'tap');
  assert.equal(taps[0].target, rect);

  const empty = setup(0);
  const other: any = new mprc.Rect(40, 40, { fillStyle: '#000' });
  const emptyTaps: any[] = [];
  other.on('tap', (ev: any) => emptyTaps.push(ev));
  empty.stage.add(other);
  empty.stage.touchStartHandler({ type: 'touchstart', touches: [{ x: 10, y: 21 }] });
  empty.stage.touchEndHandler({ type: 'touchend', changedTouches: [{ x: 10, y: 21 }] });
  assert.equal(emptyTaps.length, 0);
  assert.equal(empty.stage.touchObject, null);
});

test('touchEndHandler without prior touchStart does not throw or tap', () => {
  const { stage } = setup(0);
  stage.touchEndHandler({ type: 'touchend', changedTouches: [{ x: 5, y: 6 }] });
  assert.equal(stage._mouseUpX, 5);
  assert.equal(stage._mouseUpY, 6);
  assert.equal(stage.touchObject, null);
});

test('hit testing with null hit context is safe and still supports hitBox', () => {
  installWx(2);
  const main = createFakeCanvas();
  const stage: any = new mprc.Stage(main.canvas, 100, 100);
  assert.equal(stage.hitCtx, null);
  const plain: any = new mprc.Rect(10, 10, { fillStyle: '#000' });
  const boxed: any = new mprc.Rect(10, 10, { fillStyle: '#111' });
  boxed.x = 20;
  boxed.y = 20;
  boxed.hitBox = [0, 0, 10, 10];
  stage.add(plain, boxed);
  assert.doesNotThrow(() => stage.getObjectUnderPoint({ stageX: 5, stageY: 5 } as any));
  assert.equal(stage.getObjectUnderPoint({ stageX: 5, stageY: 5 } as any), stage);
  assert.equal(stage.getObjectUnderPoint({ stageX: 25, stageY: 25 } as any), boxed);
  const maskedGroup: any = new mprc.Group();
  const mask: any = new mprc.Graphics();
  mask.fillStyle('#000').fillRect(0, 0, 50, 50);
  maskedGroup.mask = mask;
  assert.equal(maskedGroup._getObjectsUnderPoint(1, 1, null), null);
});

test('after setHitCanvas hit testing uses the hit context and scaling stays CSS px', () => {
  const { stage, hit } = setup(255);
  const rect: any = new mprc.Rect(10, 10, { fillStyle: '#abc' });
  stage.add(rect);
  assert.equal(stage.getObjectUnderPoint({ stageX: 5, stageY: 6 } as any), rect);
  assert.ok(hit.ctx.calls.some((c: any[]) => c[0] === 'getImageData'));
  assert.equal(hit.ctx.state().globalAlpha, 1);
});

test('loadImage binds load and error handlers before assigning src', async () => {
  installWx(2);
  const fake = createFakeCanvas();
  const order: any[] = [];
  const images: any[] = [];
  fake.canvas.createImage = () => {
    const image: any = { width: 1, height: 2, onload: null, onerror: null };
    let source = '';
    Object.defineProperty(image, 'src', {
      get() {
        return source;
      },
      set(value: string) {
        source = value;
        order.push([typeof image.onload, typeof image.onerror]);
      },
      enumerable: true,
      configurable: true
    });
    images.push(image);
    return image;
  };
  const stage: any = new mprc.Stage(fake.canvas, 100, 100);
  const stagePromise = stage.loadImage('stage-order.png');
  assert.equal(images.length, 1);
  assert.deepEqual(order, [['function', 'function']]);
  assert.equal(images[0].src, 'stage-order.png');
  images[0].onload();
  assert.equal(await stagePromise, images[0]);

  order.length = 0;
  const utilPromise = mprc.loadImage('util-order.png', fake.canvas);
  assert.equal(images.length, 2);
  assert.deepEqual(order, [['function', 'function']]);
  assert.equal(images[1].src, 'util-order.png');
  const error = new Error('order failed');
  images[1].onerror(error);
  await assert.rejects(utilPromise, err => err === error);
});
