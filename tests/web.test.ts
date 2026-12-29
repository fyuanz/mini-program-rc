import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import mprc from '../src/index';
import { createFakeCtx } from './helpers/fakeCanvas';

const requireFromProject = createRequire(path.join(process.cwd(), 'package.json'));
const distEntry = requireFromProject('./dist/main.js');
const apis = [mprc, distEntry.default];
const globalKeys = ['wx', 'window', 'Image', 'requestAnimationFrame', 'cancelAnimationFrame'];

function withWebGlobals(setup: (globals: any) => void, fn: () => void | Promise<void>): Promise<void> {
  const saved: Record<string, any> = {};
  const had: Record<string, boolean> = {};
  for (const key of globalKeys) {
    had[key] = Object.prototype.hasOwnProperty.call(globalThis, key);
    saved[key] = (globalThis as any)[key];
    delete (globalThis as any)[key];
  }
  setup(globalThis as any);
  return Promise.resolve()
    .then(fn)
    .finally(() => {
      for (const key of globalKeys) {
        if (had[key]) {
          (globalThis as any)[key] = saved[key];
        } else {
          delete (globalThis as any)[key];
        }
      }
    });
}

function createWebCanvas(hitAlpha = 255, rect: { left: number; top: number } = { left: 0, top: 0 }) {
  const ctx = createFakeCtx({ hitAlpha });
  const contextTypes: string[] = [];
  const canvas: any = {
    width: 0,
    height: 0,
    getContext(type: string) {
      contextTypes.push(type);
      return ctx.ctx;
    },
    getBoundingClientRect() {
      return rect;
    }
  };
  return { canvas, ctx, contextTypes };
}

function createImageCtor(images: any[]) {
  return function MockImage() {
    const image: any = {
      width: 30,
      height: 20,
      src: '',
      onload: null,
      onerror: null
    };
    images.push(image);
    return image;
  };
}

function createGlobalRaf() {
  const raf = {
    queue: [] as Array<{ id: number; callback: (timestamp: number) => void }>,
    cancelled: [] as number[],
    requestCount: 0,
    flush(timestamp: number): boolean {
      const entry = raf.queue.shift();
      if (!entry) return false;
      entry.callback(timestamp);
      return true;
    }
  };
  const request = (callback: (timestamp: number) => void): number => {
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

test('Web construction scales by devicePixelRatio and falls back to 1 without window', async () => {
  for (const api of apis) {
    await withWebGlobals(
      globals => {
        globals.window = { devicePixelRatio: 3 };
      },
      () => {
        const web = createWebCanvas();
        const stage: any = new api.Stage(web.canvas, 100, 50);
        assert.equal(web.canvas.width, 300);
        assert.equal(web.canvas.height, 150);
        assert.equal(stage.dpr, 3);
        assert.deepEqual(web.ctx.calls[0], ['scale', 3, 3]);
        assert.equal(stage.render.width, 300);
        assert.equal(stage.render.height, 150);
      }
    );

    await withWebGlobals(
      globals => {
        globals.wx = { getSystemInfoSync: () => ({ pixelRatio: 2 }) };
        globals.window = { devicePixelRatio: 3 };
      },
      () => {
        const web = createWebCanvas();
        const stage: any = new api.Stage(web.canvas, 100, 50);
        assert.equal(stage.dpr, 2);
        assert.equal(web.canvas.width, 200);
        assert.deepEqual(web.ctx.calls[0], ['scale', 2, 2]);
      }
    );

    await withWebGlobals(() => {}, () => {
      const web = createWebCanvas();
      const stage: any = new api.Stage(web.canvas, 100, 50);
      assert.equal(stage.dpr, 1);
      assert.equal(web.canvas.width, 100);
      assert.equal(web.canvas.height, 50);
      assert.deepEqual(web.ctx.calls[0], ['scale', 1, 1]);
    });
  }
});

test('Stage.loadImage and mprc.loadImage use global Image and handle resolve and reject', async () => {
  const images: any[] = [];
  await withWebGlobals(
    globals => {
      globals.window = { devicePixelRatio: 1 };
      globals.Image = createImageCtor(images);
    },
    async () => {
      for (const api of apis) {
        const web = createWebCanvas();
        const stage: any = new api.Stage(web.canvas, 100, 100);
        const first = stage.loadImage('a.png');
        const imageA = images[images.length - 1];
        assert.equal(imageA.src, 'a.png');
        imageA.onload();
        assert.equal(await first, imageA);

        const second = stage.loadImage('b.png');
        const imageB = images[images.length - 1];
        const error = new Error('web load failed');
        imageB.onerror(error);
        await assert.rejects(second, err => err === error);

        const third = api.loadImage('c.png', web.canvas);
        const imageC = images[images.length - 1];
        assert.equal(imageC.src, 'c.png');
        imageC.onload();
        assert.equal(await third, imageC);

        const fourth = api.loadImage('d.png', web.canvas);
        const imageD = images[images.length - 1];
        const loadError = { code: 404 };
        imageD.onerror(loadError);
        await assert.rejects(fourth, err => err === loadError);
      }
    }
  );

  await withWebGlobals(
    globals => {
      globals.window = { devicePixelRatio: 1 };
    },
    async () => {
      for (const api of apis) {
        const web = createWebCanvas();
        const stage: any = new api.Stage(web.canvas, 100, 100);
        await assert.rejects(() => stage.loadImage('missing.png'), /createImage/);
        await assert.rejects(() => api.loadImage('missing.png', web.canvas), /createImage/);
      }
    }
  );
});

test('Web start and stop use global rAF, drive sprites and rendering, default disabled', async () => {
  const rafMock = createGlobalRaf();
  await withWebGlobals(
    globals => {
      globals.window = { devicePixelRatio: 1 };
      globals.requestAnimationFrame = rafMock.request;
      globals.cancelAnimationFrame = rafMock.cancel;
    },
    () => {
      for (const api of apis) {
        const baseRequestCount = rafMock.raf.requestCount;
        const web = createWebCanvas();
        const stage: any = new api.Stage(web.canvas, 100, 100);
        assert.equal(stage._rafId, null);
        assert.equal(stage._lastTime, null);
        assert.equal(rafMock.raf.requestCount, baseRequestCount);
        const sprite: any = new api.Sprite(makeFrames(), { frameRate: 10, loop: true });
        sprite.play();
        stage.add(sprite);

        assert.equal(stage.start(), stage);
        assert.equal(rafMock.raf.queue.length, 1);
        const beforeFirst = web.ctx.calls.length;
        assert.equal(rafMock.flush(0), true);
        assert.equal(sprite.currentFrame, 0);
        assert.ok(web.ctx.calls.length > beforeFirst);
        assert.equal(rafMock.flush(100), true);
        assert.equal(sprite.currentFrame, 1);
        assert.equal(rafMock.flush(200), true);
        assert.equal(sprite.currentFrame, 2);

        const activeId = stage._rafId;
        assert.equal(stage.stop(), stage);
        assert.equal(rafMock.raf.cancelled[rafMock.raf.cancelled.length - 1], activeId);
        assert.equal(rafMock.raf.queue.length, 0);
        assert.equal(stage._rafId, null);
        assert.equal(stage._lastTime, null);
        assert.equal(rafMock.flush(300), false);
        assert.equal(sprite.currentFrame, 2);
      }
    }
  );

  await withWebGlobals(
    globals => {
      globals.window = { devicePixelRatio: 1 };
    },
    () => {
      for (const api of apis) {
        const web = createWebCanvas();
        const stage: any = new api.Stage(web.canvas, 100, 100);
        assert.throws(
          () => stage.start(),
          /Stage\.start requires container\.requestAnimationFrame and container\.cancelAnimationFrame/
        );
        assert.equal(stage._rafId, null);
      }
    }
  );
});

test('DOM TouchEvent coordinates convert via getBoundingClientRect and wx coordinates stay unchanged', async () => {
  await withWebGlobals(
    globals => {
      globals.window = { devicePixelRatio: 1 };
    },
    () => {
      for (const api of apis) {
        const rect = { left: 20, top: 30 };
        const web = createWebCanvas(255, rect);
        const hit = createWebCanvas(255, rect);
        const stage: any = new api.Stage(web.canvas, 100, 100);
        stage.setHitCanvas(hit.canvas);
        const target: any = new api.Rect(10, 10, { fillStyle: '#000' });
        const events: any[] = [];
        target.on('tap', (ev: any) => events.push(ev));
        target.on('drag', (ev: any) => events.push(ev));
        stage.add(target);

        const evtStart: any = { type: 'touchstart', touches: [{ clientX: 35.6, clientY: 45.4 }] };
        stage.touchStartHandler(evtStart);
        assert.equal(evtStart.stageX, 16);
        assert.equal(evtStart.stageY, 15);
        assert.equal(stage.touchObject, target);

        const evtMove: any = { type: 'touchmove', touches: [{ clientX: 40.2, clientY: 50.8 }] };
        stage.touchMoveHandler(evtMove);
        assert.equal(evtMove.stageX, 20);
        assert.equal(evtMove.stageY, 21);

        const evtEnd: any = { type: 'touchend', changedTouches: [{ clientX: 40.2, clientY: 50.8 }] };
        stage.touchEndHandler(evtEnd);
        assert.equal(evtEnd.stageX, 20);
        assert.equal(evtEnd.stageY, 21);
        assert.equal(stage.touchObject, null);
        const drags = events.filter(item => item.type === 'drag');
        const taps = events.filter(item => item.type === 'tap');
        assert.equal(drags.length, 1);
        assert.equal(drags[0].dx, 4);
        assert.equal(drags[0].dy, 6);
        assert.equal(taps.length, 1);
        assert.equal(taps[0].target, target);

        const wxWeb = createWebCanvas(255);
        delete wxWeb.canvas.getBoundingClientRect;
        const wxStage: any = new api.Stage(wxWeb.canvas, 100, 100);
        wxStage.setHitCanvas(createWebCanvas(255).canvas);
        const wxTarget: any = new api.Rect(10, 10, { fillStyle: '#000' });
        const wxTaps: any[] = [];
        wxTarget.on('tap', (ev: any) => wxTaps.push(ev));
        wxStage.add(wxTarget);
        const wxStart: any = { type: 'touchstart', touches: [{ x: 10.4, y: 20.6 }] };
        wxStage.touchStartHandler(wxStart);
        assert.equal(wxStart.stageX, 10);
        assert.equal(wxStart.stageY, 21);
        assert.equal(wxStage.touchObject, wxTarget);
        const wxEnd: any = { type: 'touchend', changedTouches: [{ x: 12.6, y: 19.2 }] };
        wxStage.touchEndHandler(wxEnd);
        assert.equal(wxEnd.stageX, 13);
        assert.equal(wxEnd.stageY, 19);
        assert.equal(wxTaps.length, 1);
        assert.equal(wxTaps[0].target, wxTarget);
      }
    }
  );
});

test('src and dist Web smoke behavior matches', async () => {
  const run = async (api: any) => {
    const images: any[] = [];
    const rafMock = createGlobalRaf();
    let result: any;
    await withWebGlobals(
      globals => {
        globals.window = { devicePixelRatio: 2 };
        globals.Image = createImageCtor(images);
        globals.requestAnimationFrame = rafMock.request;
        globals.cancelAnimationFrame = rafMock.cancel;
      },
      async () => {
        const web = createWebCanvas(255, { left: 10, top: 20 });
        const stage: any = new api.Stage(web.canvas, 80, 60);
        const hit = createWebCanvas(255, { left: 10, top: 20 });
        stage.setHitCanvas(hit.canvas);
        const loaded = stage.loadImage('smoke.png');
        images[0].onload();
        const image = await loaded;
        const sprite: any = new api.Sprite(makeFrames(), { frameRate: 20, loop: true });
        sprite.play();
        stage.add(sprite);
        const target: any = new api.Rect(10, 10, { fillStyle: '#000' });
        let tapCount = 0;
        target.on('tap', () => {
          tapCount += 1;
        });
        stage.add(target);
        stage.start();
        rafMock.flush(0);
        rafMock.flush(50);
        rafMock.flush(100);
        stage.touchStartHandler({ type: 'touchstart', touches: [{ clientX: 25, clientY: 35 }] });
        stage.touchEndHandler({ type: 'touchend', changedTouches: [{ clientX: 25, clientY: 35 }] });
        const activeId = stage._rafId;
        stage.stop();
        result = {
          dpr: stage.dpr,
          canvasWidth: web.canvas.width,
          canvasHeight: web.canvas.height,
          imageSrc: image.src,
          frame: sprite.currentFrame,
          tapCount,
          renderCalls: web.ctx.calls.length,
          cancelled: rafMock.raf.cancelled[rafMock.raf.cancelled.length - 1] === activeId,
          pending: rafMock.raf.queue.length
        };
      }
    );
    return result;
  };
  const src = await run(mprc);
  const dist = await run(distEntry.default);
  assert.deepEqual(src, dist);
  assert.equal(src.dpr, 2);
  assert.equal(src.canvasWidth, 160);
  assert.equal(src.canvasHeight, 120);
  assert.equal(src.imageSrc, 'smoke.png');
  assert.equal(src.frame, 2);
  assert.equal(src.tapCount, 1);
  assert.equal(src.cancelled, true);
  assert.equal(src.pending, 0);
  assert.ok(src.renderCalls > 0);
});
