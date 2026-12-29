import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import mprc from '../src/index';
import { createFakeCanvas, createFakeCtx } from './helpers/fakeCanvas';

const requireFromProject = createRequire(path.join(process.cwd(), 'package.json'));
const distEntry = requireFromProject('./dist/main.js');
const apis = [mprc, distEntry.default];

function withWx(wxValue: any, fn: () => void): void {
  const had = Object.prototype.hasOwnProperty.call(globalThis, 'wx');
  const saved = (globalThis as any).wx;
  delete (globalThis as any).wx;
  if (wxValue !== undefined) {
    (globalThis as any).wx = wxValue;
  }
  try {
    fn();
  } finally {
    if (had) {
      (globalThis as any).wx = saved;
    } else {
      delete (globalThis as any).wx;
    }
  }
}

function createOffscreenContext(hitAlpha: number | (() => number) = 255) {
  const ctx = createFakeCtx({ hitAlpha });
  const contextTypes: string[] = [];
  const canvas: any = {
    width: 0,
    height: 0,
    getContext(type: string) {
      contextTypes.push(type);
      return type === '2d' ? ctx.ctx : null;
    }
  };
  return { canvas, ctx, contextTypes };
}

function createOffscreenWx(hitAlpha: number | (() => number) = 255) {
  const calls: any[] = [];
  const created: any[] = [];
  const offscreen = createOffscreenContext(hitAlpha);
  const wx: any = {
    getSystemInfoSync() {
      calls.push(['getSystemInfoSync']);
      return { pixelRatio: 2 };
    },
    createOffscreenCanvas(options: any) {
      calls.push(['createOffscreenCanvas', options]);
      offscreen.canvas.width = options.width;
      offscreen.canvas.height = options.height;
      created.push(offscreen.canvas);
      return offscreen.canvas;
    }
  };
  return { wx, calls, created, offscreen };
}

test('Stage automatically creates a CSS-sized offscreen hit canvas and hits through its getImageData', () => {
  for (const api of apis) {
    const mock = createOffscreenWx(255);
    withWx(mock.wx, () => {
      const main = createFakeCanvas();
      const stage: any = new api.Stage(main.canvas, 100, 50);
      assert.equal(main.canvas.width, 200);
      assert.equal(main.canvas.height, 100);
      assert.deepEqual(mock.calls.filter(call => call[0] === 'createOffscreenCanvas'), [
        ['createOffscreenCanvas', { type: '2d', width: 100, height: 50 }]
      ]);
      assert.equal(mock.created.length, 1);
      assert.equal(mock.offscreen.canvas.width, 100);
      assert.equal(mock.offscreen.canvas.height, 50);
      assert.deepEqual(mock.offscreen.contextTypes, ['2d']);
      assert.equal(stage.hitCtx, mock.offscreen.ctx.ctx);
      assert.deepEqual(mock.offscreen.ctx.calls, []);

      const rect: any = new api.Rect(10, 10, { fillStyle: '#000' });
      const taps: any[] = [];
      rect.on('tap', (ev: any) => taps.push(ev));
      stage.add(rect);
      assert.equal(stage.getObjectUnderPoint({ stageX: 5, stageY: 6 } as any), rect);
      assert.ok(mock.offscreen.ctx.calls.some((call: any[]) => call[0] === 'getImageData'));
      assert.ok(!main.ctx.calls.some((call: any[]) => call[0] === 'getImageData'));

      stage.touchStartHandler({ type: 'touchstart', touches: [{ x: 5, y: 6 }] });
      stage.touchEndHandler({ type: 'touchend', changedTouches: [{ x: 5, y: 6 }] });
      assert.equal(taps.length, 1);
      assert.equal(taps[0].target, rect);
      assert.equal(stage.touchObject, null);
    });
  }
});

test('setHitCanvas overrides the automatic offscreen hit context', () => {
  for (const api of apis) {
    const mock = createOffscreenWx(255);
    withWx(mock.wx, () => {
      const main = createFakeCanvas();
      const stage: any = new api.Stage(main.canvas, 80, 60);
      assert.equal(stage.hitCtx, mock.offscreen.ctx.ctx);
      const hit = createFakeCanvas({ hitAlpha: 255 });
      stage.setHitCanvas(hit.canvas);
      assert.equal(stage.hitCtx, hit.ctx.ctx);
      assert.equal(hit.canvas.width, 80);
      assert.equal(hit.canvas.height, 60);
      const rect: any = new api.Rect(10, 10, { fillStyle: '#000' });
      stage.add(rect);
      assert.equal(stage.getObjectUnderPoint({ stageX: 5, stageY: 5 } as any), rect);
      assert.ok(hit.ctx.calls.some((call: any[]) => call[0] === 'getImageData'));
      assert.deepEqual(mock.offscreen.ctx.calls, []);
    });
  }
});

test('missing, null, throwing or unusable createOffscreenCanvas leaves hitCtx null and allows setHitCanvas fallback', () => {
  const variants: Array<{ name: string; create?: any }> = [
    { name: 'missing' },
    { name: 'null', create: () => null },
    { name: 'throws', create: () => { throw new Error('offscreen unavailable'); } },
    { name: 'primitive', create: () => 42 },
    { name: 'no getContext', create: () => ({ width: 10, height: 10 }) },
    { name: 'null context', create: () => ({ width: 10, height: 10, getContext: () => null }) },
    { name: 'primitive context', create: () => ({ width: 10, height: 10, getContext: () => '2d' }) }
  ];
  for (const api of apis) {
    for (const variant of variants) {
      const wx: any = { getSystemInfoSync: () => ({ pixelRatio: 2 }) };
      if (variant.create !== undefined) {
        wx.createOffscreenCanvas = variant.create;
      }
      withWx(wx, () => {
        const main = createFakeCanvas();
        const stage: any = new api.Stage(main.canvas, 60, 40);
        assert.equal(stage.hitCtx, null, variant.name);
        const hit = createFakeCanvas({ hitAlpha: 255 });
        stage.setHitCanvas(hit.canvas);
        assert.equal(stage.hitCtx, hit.ctx.ctx, variant.name);
        const rect: any = new api.Rect(10, 10, { fillStyle: '#000' });
        stage.add(rect);
        assert.equal(stage.getObjectUnderPoint({ stageX: 5, stageY: 5 } as any), rect, variant.name);
        assert.ok(hit.ctx.calls.some((call: any[]) => call[0] === 'getImageData'));
      });
    }
  }
});

test('src and dist offscreen hit smoke behavior matches', () => {
  const run = (api: any) => {
    let result: any;
    const mock = createOffscreenWx(255);
    withWx(mock.wx, () => {
      const main = createFakeCanvas();
      const stage: any = new api.Stage(main.canvas, 120, 80);
      const autoHitCtx = stage.hitCtx === mock.offscreen.ctx.ctx;
      const rect: any = new api.Rect(20, 20, { fillStyle: '#000' });
      const events: any[] = [];
      rect.on('tap', (ev: any) => events.push(ev.type));
      stage.add(rect);
      stage.touchStartHandler({ type: 'touchstart', touches: [{ x: 5, y: 5 }] });
      stage.touchEndHandler({ type: 'touchend', changedTouches: [{ x: 5, y: 5 }] });
      const autoImageData = mock.offscreen.ctx.calls.filter((call: any[]) => call[0] === 'getImageData').length;
      const hit = createFakeCanvas({ hitAlpha: 255 });
      stage.setHitCanvas(hit.canvas);
      result = {
        autoHitCtx,
        options: mock.calls.find(call => call[0] === 'createOffscreenCanvas')[1],
        autoImageData,
        events,
        overridden: stage.hitCtx === hit.ctx.ctx
      };
    });
    return result;
  };
  const src = run(mprc);
  const dist = run(distEntry.default);
  assert.deepEqual(src, dist);
  assert.equal(src.autoHitCtx, true);
  assert.deepEqual(src.options, { type: '2d', width: 120, height: 80 });
  assert.ok(src.autoImageData > 0);
  assert.deepEqual(src.events, ['tap']);
  assert.equal(src.overridden, true);
});
