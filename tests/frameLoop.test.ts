import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import mprc from '../src/index';
import { createFakeCanvas, installWx } from './helpers/fakeCanvas';

const requireFromProject = createRequire(path.join(process.cwd(), 'package.json'));
const distEntry = requireFromProject('./dist/main.js');
const apis = [mprc, distEntry.default];

function makeFrames(): any[] {
  return [
    { width: 10, height: 20 },
    { width: 30, height: 40 },
    { width: 50, height: 60 },
    { width: 70, height: 80 }
  ];
}

function setup(api: any) {
  installWx(1);
  const fake = createFakeCanvas();
  const stage: any = new api.Stage(fake.canvas, 100, 100);
  return { fake, stage };
}

test('frame loop is disabled by default and manual update works', () => {
  for (const api of apis) {
    const { fake, stage } = setup(api);
    assert.equal(fake.raf.requestCount, 0);
    assert.equal(fake.raf.queue.length, 0);
    assert.equal(stage._rafId, null);
    assert.equal(stage._lastTime, null);
    const before = fake.ctx.calls.length;
    stage.update();
    assert.ok(fake.ctx.calls.length > before);
    assert.equal(fake.raf.requestCount, 0);
  }
});

test('start advances playing sprites in nested groups and renders, stop freezes them', () => {
  for (const api of apis) {
    const { fake, stage } = setup(api);
    const outer: any = new api.Group();
    const inner: any = new api.Group();
    const sprite: any = new api.Sprite(makeFrames(), { frameRate: 10, loop: true });
    sprite.play();
    inner.add(sprite);
    outer.add(inner);
    stage.add(outer);

    assert.equal(stage.start(), stage);
    assert.equal(fake.raf.requestCount, 1);
    assert.equal(fake.raf.queue.length, 1);

    const beforeFirst = fake.ctx.calls.length;
    assert.equal(fake.raf.flush(0), true);
    assert.equal(sprite.currentFrame, 0);
    assert.equal(sprite._elapsed, 0);
    assert.ok(fake.ctx.calls.length > beforeFirst);
    assert.equal(fake.raf.queue.length, 1);

    assert.equal(fake.raf.flush(100), true);
    assert.equal(sprite.currentFrame, 1);
    assert.equal(fake.raf.flush(200), true);
    assert.equal(sprite.currentFrame, 2);
    assert.equal(sprite.img, sprite.frames[2]);

    const activeRafId = stage._rafId;
    assert.equal(stage.stop(), stage);
    assert.equal(fake.raf.queue.length, 0);
    assert.deepEqual(fake.raf.cancelled, [activeRafId]);
    assert.equal(stage._rafId, null);
    assert.equal(stage._lastTime, null);

    const beforeManual = fake.ctx.calls.length;
    assert.equal(fake.raf.flush(300), false);
    assert.equal(sprite.currentFrame, 2);
    stage.update();
    assert.ok(fake.ctx.calls.length > beforeManual);
    assert.equal(sprite.currentFrame, 2);
  }
});

test('start is idempotent and can be restarted after stop', () => {
  for (const api of apis) {
    const { fake, stage } = setup(api);
    const sprite: any = new api.Sprite(makeFrames(), { frameRate: 10, loop: true });
    sprite.play();
    stage.add(sprite);

    stage.start();
    stage.start();
    assert.equal(fake.raf.requestCount, 1);
    assert.equal(fake.raf.queue.length, 1);
    assert.equal(fake.raf.flush(0), true);
    assert.equal(fake.raf.queue.length, 1);

    stage.stop();
    stage.stop();
    assert.equal(fake.raf.queue.length, 0);
    assert.equal(fake.raf.cancelled.length, 1);
    assert.equal(sprite.currentFrame, 0);

    stage.start();
    assert.equal(fake.raf.queue.length, 1);
    assert.equal(fake.raf.flush(1000), true);
    assert.equal(sprite.currentFrame, 0);
    assert.equal(fake.raf.flush(1100), true);
    assert.equal(sprite.currentFrame, 1);
  }
});

test('dt is capped at 100ms, first frame dt is 0, and non-positive dt still renders', () => {
  for (const api of apis) {
    const { fake, stage } = setup(api);
    const sprite: any = new api.Sprite(makeFrames(), { frameRate: 10, loop: true });
    sprite.play();
    stage.add(sprite);
    stage.start();

    const beforeFirst = fake.ctx.calls.length;
    assert.equal(fake.raf.flush(1000), true);
    assert.equal(sprite.currentFrame, 0);
    assert.equal(sprite._elapsed, 0);
    assert.ok(fake.ctx.calls.length > beforeFirst);

    assert.equal(fake.raf.flush(100000), true);
    assert.equal(sprite.currentFrame, 1);
    assert.equal(sprite._elapsed, 0);

    const beforeZero = fake.ctx.calls.length;
    assert.equal(fake.raf.flush(100000), true);
    assert.equal(sprite.currentFrame, 1);
    assert.equal(sprite._elapsed, 0);
    assert.ok(fake.ctx.calls.length > beforeZero);

    const beforeNegative = fake.ctx.calls.length;
    assert.equal(fake.raf.flush(99900), true);
    assert.equal(sprite.currentFrame, 1);
    assert.equal(sprite._elapsed, 0);
    assert.ok(fake.ctx.calls.length > beforeNegative);

    assert.equal(fake.raf.flush(100000), true);
    assert.equal(sprite.currentFrame, 2);
  }
});

test('non-playing sprites are not advanced', () => {
  for (const api of apis) {
    const { fake, stage } = setup(api);
    const active: any = new api.Sprite(makeFrames(), { frameRate: 10, loop: true });
    active.play();
    const paused: any = new api.Sprite(makeFrames(), { frameRate: 10, loop: true });
    paused.gotoAndStop(2);
    const idle: any = new api.Sprite(makeFrames(), { frameRate: 10, loop: true });
    stage.add(active);
    stage.add(paused);
    stage.add(idle);

    stage.start();
    fake.raf.flush(0);
    fake.raf.flush(100);
    fake.raf.flush(200);
    assert.equal(active.currentFrame, 2);
    assert.equal(paused.currentFrame, 2);
    assert.equal(paused.playing, false);
    assert.equal(paused.img, paused.frames[2]);
    assert.equal(idle.currentFrame, 0);
    assert.equal(idle._elapsed, 0);
  }
});

test('custom node with playing flag but no update method does not break the frame loop', () => {
  for (const api of apis) {
    const { fake, stage } = setup(api);
    const outer: any = new api.Group();
    const custom: any = new api.Group();
    custom.playing = true;
    const rect: any = new api.Rect(10, 10, { fillStyle: '#ff0000' });
    custom.add(rect);
    outer.add(custom);
    const sprite: any = new api.Sprite(makeFrames(), { frameRate: 10, loop: true });
    sprite.play();
    stage.add(outer);
    stage.add(sprite);

    assert.equal(typeof custom.update, 'undefined');
    stage.start();
    assert.equal(fake.raf.flush(0), true);
    assert.equal(fake.raf.flush(100), true);
    assert.equal(fake.raf.flush(200), true);
    assert.equal(sprite.currentFrame, 2);
    assert.equal(custom.playing, true);
    assert.ok(fake.ctx.calls.some((call: any) => call[0] === 'fillRect'));
    stage.stop();
  }
});

test('frame loop stays scheduled and recoverable after update throws', () => {
  for (const api of apis) {
    const { fake, stage } = setup(api);
    let fail = true;
    const originalUpdate = stage.update;
    stage.update = function () {
      if (fail) {
        fail = false;
        throw new Error('update boom');
      }
      return originalUpdate.call(this);
    };
    stage.start();
    const firstId = stage._rafId;
    assert.throws(() => fake.raf.flush(0), /update boom/);
    assert.notEqual(stage._rafId, null);
    assert.notEqual(stage._rafId, firstId);
    assert.equal(fake.raf.queue.length, 1);
    assert.equal(fake.raf.queue[0].id, stage._rafId);

    const before = fake.ctx.calls.length;
    assert.equal(fake.raf.flush(100), true);
    assert.ok(fake.ctx.calls.length > before);
    assert.equal(stage._rafId, fake.raf.queue[0].id);

    const activeId = stage._rafId;
    assert.equal(stage.stop(), stage);
    assert.equal(fake.raf.queue.length, 0);
    assert.ok(fake.raf.cancelled.indexOf(activeId) >= 0);
    assert.equal(stage._rafId, null);

    assert.equal(stage.start(), stage);
    assert.equal(fake.raf.queue.length, 1);
    assert.equal(fake.raf.flush(200), true);
    assert.equal(stage.stop(), stage);
    assert.equal(fake.raf.queue.length, 0);
  }
});

test('frame loop stays scheduled and stoppable after sprite update throws', () => {
  for (const api of apis) {
    const { fake, stage } = setup(api);
    const sprite: any = new api.Sprite(makeFrames(), { frameRate: 10, loop: true });
    sprite.play();
    let fail = true;
    const originalUpdate = sprite.update.bind(sprite);
    sprite.update = function (dt: number) {
      if (fail) {
        fail = false;
        throw new Error('sprite boom');
      }
      return originalUpdate(dt);
    };
    stage.add(sprite);
    stage.start();
    assert.equal(fake.raf.flush(0), true);
    const firstId = stage._rafId;
    assert.throws(() => fake.raf.flush(100), /sprite boom/);
    assert.notEqual(stage._rafId, null);
    assert.notEqual(stage._rafId, firstId);
    assert.equal(fake.raf.queue.length, 1);
    assert.equal(fake.raf.queue[0].id, stage._rafId);

    assert.equal(fake.raf.flush(200), true);
    assert.equal(sprite.currentFrame, 1);
    const activeId = stage._rafId;
    assert.equal(stage.stop(), stage);
    assert.equal(fake.raf.queue.length, 0);
    assert.ok(fake.raf.cancelled.indexOf(activeId) >= 0);
    assert.equal(stage._rafId, null);
  }
});

test('Stage.destroy stops frame loop, clears hitCtx and detaches children', () => {
  for (const api of apis) {
    const { fake, stage } = setup(api);
    const hit = createFakeCanvas();
    stage.setHitCanvas(hit.canvas);
    const group: any = new api.Group();
    const rect: any = new api.Rect(5, 5, { fillStyle: '#000' });
    group.add(rect);
    stage.add(group);
    stage.start();
    const id = stage._rafId;
    assert.equal(stage.hitCtx, hit.ctx.ctx);

    assert.equal(stage.destroy(), undefined);
    assert.equal(stage._rafId, null);
    assert.equal(stage._lastTime, null);
    assert.equal(stage.hitCtx, null);
    assert.equal(fake.raf.queue.length, 0);
    assert.deepEqual(fake.raf.cancelled, [id]);
    assert.deepEqual(stage.children, []);
    assert.equal(group.parent, null);
    assert.equal(rect.parent, group);
    assert.equal(fake.raf.flush(100), false);
  }
});

test('start throws a clear error when host lacks rAF methods', () => {
  for (const api of apis) {
    installWx(1);
    const noRaf = createFakeCanvas().canvas;
    delete noRaf.requestAnimationFrame;
    const stage1: any = new api.Stage(noRaf, 100, 100);
    assert.throws(
      () => stage1.start(),
      /Stage\.start requires container\.requestAnimationFrame and container\.cancelAnimationFrame/
    );
    assert.equal(stage1._rafId, null);

    const noCancel = createFakeCanvas().canvas;
    delete noCancel.cancelAnimationFrame;
    const stage2: any = new api.Stage(noCancel, 100, 100);
    assert.throws(
      () => stage2.start(),
      /Stage\.start requires container\.requestAnimationFrame and container\.cancelAnimationFrame/
    );
    assert.equal(stage2._rafId, null);
    stage2.stop();
  }
});

test('src and dist frame loop smoke behavior matches', () => {
  const run = (api: any) => {
    const { fake, stage } = setup(api);
    const sprite: any = new api.Sprite(makeFrames(), { frameRate: 20, loop: true });
    sprite.play();
    stage.add(sprite);
    stage.start();
    fake.raf.flush(0);
    fake.raf.flush(50);
    fake.raf.flush(100);
    const result = {
      frame: sprite.currentFrame,
      renderCalls: fake.ctx.calls.length,
      queue: fake.raf.queue.length
    };
    stage.stop();
    return result;
  };
  const src = run(mprc);
  assert.deepEqual(src, run(distEntry.default));
  assert.equal(src.frame, 2);
  assert.equal(src.queue, 1);
  assert.ok(src.renderCalls > 0);
});
