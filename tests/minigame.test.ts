import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import mprc from '../src/index';
import { createFakeCanvas, createFakeCtx } from './helpers/fakeCanvas';

const requireFromProject = createRequire(path.join(process.cwd(), 'package.json'));
const distEntry = requireFromProject('./dist/main.js');
const apis = [mprc, distEntry.default];
const globalKeys = ['wx', 'window', 'Image', 'requestAnimationFrame', 'cancelAnimationFrame'];

interface MinigameGlobals {
  wx?: any;
  requestAnimationFrame?: (callback: (timestamp?: number) => void) => number;
  cancelAnimationFrame?: (requestID: number) => void;
}

function withMinigameGlobals(mock: MinigameGlobals, fn: () => void): void {
  const saved: Record<string, any> = {};
  const had: Record<string, boolean> = {};
  for (const key of globalKeys) {
    had[key] = Object.prototype.hasOwnProperty.call(globalThis, key);
    saved[key] = (globalThis as any)[key];
    delete (globalThis as any)[key];
  }
  if (mock.wx !== undefined) {
    (globalThis as any).wx = mock.wx;
  }
  if (mock.requestAnimationFrame !== undefined) {
    (globalThis as any).requestAnimationFrame = mock.requestAnimationFrame;
  }
  if (mock.cancelAnimationFrame !== undefined) {
    (globalThis as any).cancelAnimationFrame = mock.cancelAnimationFrame;
  }
  try {
    fn();
  } finally {
    for (const key of globalKeys) {
      if (had[key]) {
        (globalThis as any)[key] = saved[key];
      } else {
        delete (globalThis as any)[key];
      }
    }
  }
}

function createMinigameEnv(pixelRatio = 2, windowWidth = 375, windowHeight = 667) {
  const main = createFakeCanvas();
  delete main.canvas.requestAnimationFrame;
  delete main.canvas.cancelAnimationFrame;
  const offscreenCtx = createFakeCtx({ hitAlpha: 255 });
  const offscreenCanvas: any = {
    width: 0,
    height: 0,
    getContext(type: string) {
      return type === '2d' ? offscreenCtx.ctx : null;
    }
  };
  const listeners: Record<string, Array<(evt: any) => void>> = {};
  const register = (type: string) => (handler: (evt: any) => void) => {
    if (!listeners[type]) listeners[type] = [];
    listeners[type].push(handler);
  };
  const wx: any = {
    getSystemInfoSync() {
      return { pixelRatio, windowWidth, windowHeight };
    },
    createCanvas() {
      return main.canvas;
    },
    createOffscreenCanvas(options: any) {
      offscreenCanvas.width = options.width;
      offscreenCanvas.height = options.height;
      return offscreenCanvas;
    },
    onTouchStart: register('touchstart'),
    onTouchMove: register('touchmove'),
    onTouchEnd: register('touchend')
  };
  const emit = (type: string, evt: any) => {
    for (const handler of listeners[type] || []) {
      handler(evt);
    }
  };
  return { wx, main, offscreenCanvas, offscreenCtx, listeners, emit };
}

function createGlobalRaf() {
  const raf = {
    queue: [] as Array<{ id: number; callback: (timestamp?: number) => void }>,
    cancelled: [] as number[],
    requestCount: 0,
    flush(timestamp: number): boolean {
      const entry = raf.queue.shift();
      if (!entry) return false;
      entry.callback(timestamp);
      return true;
    }
  };
  const request = (callback: (timestamp?: number) => void): number => {
    raf.requestCount += 1;
    const id = raf.requestCount;
    raf.queue.push({ id, callback });
    return id;
  };
  const cancel = (id: number): void => {
    raf.cancelled.push(id);
    const index = raf.queue.findIndex(entry => entry.id === id);
    if (index >= 0) raf.queue.splice(index, 1);
  };
  return { raf, request, cancel, flush: raf.flush };
}

function makeFrames(): any[] {
  return [
    { width: 10, height: 20 },
    { width: 30, height: 40 },
    { width: 50, height: 60 },
    { width: 70, height: 80 }
  ];
}

function runMinigameSmoke(api: any) {
  let result: any;
  const env = createMinigameEnv(3, 320, 480);
  const rafMock = createGlobalRaf();
  withMinigameGlobals(
    { wx: env.wx, requestAnimationFrame: rafMock.request, cancelAnimationFrame: rafMock.cancel },
    () => {
      const canvas = env.wx.createCanvas();
      const info = env.wx.getSystemInfoSync();
      const stage: any = new api.Stage(canvas, info.windowWidth, info.windowHeight);
      const sprite: any = new api.Sprite(makeFrames(), { frameRate: 20, loop: true });
      sprite.play();
      stage.add(sprite);
      const rect: any = new api.Rect(10, 10, { fillStyle: '#000' });
      rect.hitBox = [0, 0, 100, 100];
      const events: any[] = [];
      rect.on('drag', (ev: any) => events.push({ type: 'drag', dx: ev.dx, dy: ev.dy }));
      rect.on('tap', (ev: any) => events.push({ type: 'tap', stageX: ev.stageX, stageY: ev.stageY }));
      stage.add(rect);
      env.wx.onTouchStart((evt: any) => stage.touchStartHandler(evt));
      env.wx.onTouchMove((evt: any) => stage.touchMoveHandler(evt));
      env.wx.onTouchEnd((evt: any) => stage.touchEndHandler(evt));

      assert.equal(stage.start(), stage);
      assert.equal(rafMock.flush(0), true);
      assert.equal(rafMock.flush(50), true);
      assert.equal(rafMock.flush(100), true);

      const startEvt: any = { type: 'touchstart', touches: [{ clientX: 15.6, clientY: 20.4, identifier: 0 }] };
      env.emit('touchstart', startEvt);
      const moveEvt: any = { type: 'touchmove', touches: [{ clientX: 21.2, clientY: 26.8, identifier: 0 }] };
      env.emit('touchmove', moveEvt);
      const endEvt: any = { type: 'touchend', changedTouches: [{ clientX: 21.2, clientY: 26.8, identifier: 0 }] };
      env.emit('touchend', endEvt);

      const activeId = stage._rafId;
      assert.equal(stage.stop(), stage);
      result = {
        dpr: stage.dpr,
        canvasWidth: canvas.width,
        canvasHeight: canvas.height,
        scaleCall: env.main.ctx.calls[0],
        hitWidth: env.offscreenCanvas.width,
        hitHeight: env.offscreenCanvas.height,
        autoHitCtx: stage.hitCtx === env.offscreenCtx.ctx,
        frame: sprite.currentFrame,
        startStageX: startEvt.stageX,
        startStageY: startEvt.stageY,
        moveStageX: moveEvt.stageX,
        moveStageY: moveEvt.stageY,
        endStageX: endEvt.stageX,
        endStageY: endEvt.stageY,
        events,
        renderCalls: env.main.ctx.calls.length,
        cancelled: rafMock.raf.cancelled[rafMock.raf.cancelled.length - 1] === activeId,
        pending: rafMock.raf.queue.length
      };
    }
  );
  return result;
}

test('wx touch events convert clientX/clientY without DOM rect and hit, drag and tap on minigame canvas', () => {
  for (const api of apis) {
    const env = createMinigameEnv();
    withMinigameGlobals({ wx: env.wx }, () => {
      const canvas = env.wx.createCanvas();
      assert.equal(typeof canvas.getBoundingClientRect, 'undefined');
      assert.equal(typeof canvas.setHitCanvas, 'undefined');
      const info = env.wx.getSystemInfoSync();
      const stage: any = new api.Stage(canvas, info.windowWidth, info.windowHeight);
      assert.equal(stage.hitCtx, env.offscreenCtx.ctx);
      assert.equal(canvas.width, info.windowWidth * info.pixelRatio);
      assert.equal(canvas.height, info.windowHeight * info.pixelRatio);
      assert.equal(env.offscreenCanvas.width, info.windowWidth);
      assert.equal(env.offscreenCanvas.height, info.windowHeight);

      const rect: any = new api.Rect(10, 10, { fillStyle: '#000' });
      rect.hitBox = [0, 0, 100, 100];
      const events: any[] = [];
      rect.on('touchstart', (ev: any) => events.push({ type: 'touchstart', stageX: ev.stageX, stageY: ev.stageY }));
      rect.on('drag', (ev: any) => events.push({ type: 'drag', dx: ev.dx, dy: ev.dy }));
      rect.on('touchmove', (ev: any) => events.push({ type: 'touchmove', stageX: ev.stageX, stageY: ev.stageY }));
      rect.on('touchend', (ev: any) => events.push({ type: 'touchend', stageX: ev.stageX, stageY: ev.stageY }));
      rect.on('tap', (ev: any) => events.push({ type: 'tap', stageX: ev.stageX, stageY: ev.stageY, target: ev.target }));
      stage.add(rect);
      env.wx.onTouchStart((evt: any) => stage.touchStartHandler(evt));
      env.wx.onTouchMove((evt: any) => stage.touchMoveHandler(evt));
      env.wx.onTouchEnd((evt: any) => stage.touchEndHandler(evt));

      const startEvt: any = { type: 'touchstart', touches: [{ clientX: 15.6, clientY: 20.4, identifier: 0 }] };
      env.emit('touchstart', startEvt);
      assert.equal(startEvt.stageX, 16);
      assert.equal(startEvt.stageY, 20);
      assert.equal(stage.touchObject, rect);

      const moveEvt: any = { type: 'touchmove', touches: [{ clientX: 21.2, clientY: 26.8, identifier: 0 }] };
      env.emit('touchmove', moveEvt);
      assert.equal(moveEvt.stageX, 21);
      assert.equal(moveEvt.stageY, 27);
      assert.equal(stage.preStageX, 21);
      assert.equal(stage.preStageY, 27);

      const endEvt: any = { type: 'touchend', changedTouches: [{ clientX: 21.2, clientY: 26.8, identifier: 0 }] };
      env.emit('touchend', endEvt);
      assert.equal(endEvt.stageX, 21);
      assert.equal(endEvt.stageY, 27);
      assert.equal(stage.touchObject, null);
      assert.equal(stage.preStageX, null);
      assert.equal(stage.preStageY, null);
      assert.deepEqual(events, [
        { type: 'touchstart', stageX: 16, stageY: 20 },
        { type: 'drag', dx: 5, dy: 7 },
        { type: 'touchmove', stageX: 21, stageY: 27 },
        { type: 'touchend', stageX: 21, stageY: 27 },
        { type: 'tap', stageX: 21, stageY: 27, target: rect }
      ]);
    });
  }
});

test('minigame Stage built from wx.createCanvas and wx.getSystemInfoSync starts with global rAF', () => {
  for (const api of apis) {
    const result = runMinigameSmoke(api);
    assert.equal(result.dpr, 3);
    assert.equal(result.canvasWidth, 960);
    assert.equal(result.canvasHeight, 1440);
    assert.deepEqual(result.scaleCall, ['scale', 3, 3]);
    assert.equal(result.hitWidth, 320);
    assert.equal(result.hitHeight, 480);
    assert.equal(result.autoHitCtx, true);
    assert.equal(result.frame, 2);
    assert.equal(result.startStageX, 16);
    assert.equal(result.startStageY, 20);
    assert.equal(result.moveStageX, 21);
    assert.equal(result.moveStageY, 27);
    assert.equal(result.endStageX, 21);
    assert.equal(result.endStageY, 27);
    assert.deepEqual(result.events, [
      { type: 'drag', dx: 5, dy: 7 },
      { type: 'tap', stageX: 21, stageY: 27 }
    ]);
    assert.ok(result.renderCalls > 0);
    assert.equal(result.cancelled, true);
    assert.equal(result.pending, 0);
  }
});

test('src and dist minigame smoke behavior matches', () => {
  assert.deepEqual(runMinigameSmoke(mprc), runMinigameSmoke(distEntry.default));
});
