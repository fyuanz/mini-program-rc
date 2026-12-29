import test from 'node:test';
import assert from 'node:assert/strict';
import mprc from '../src/index';
import { createFakeCtx } from './helpers/fakeCanvas';

function makeFrames(): any[] {
  return [
    { width: 10, height: 20 },
    { width: 30, height: 40 },
    { width: 50, height: 60 }
  ];
}

test('Sprite constructor defaults, options and validation', () => {
  const frames = makeFrames();
  const sprite: any = new mprc.Sprite(frames);
  assert.equal(sprite.frames, frames);
  assert.equal(sprite.frameRate, 12);
  assert.equal(sprite.loop, true);
  assert.equal(sprite.currentFrame, 0);
  assert.equal(sprite.playing, false);
  assert.equal(sprite._elapsed, 0);
  assert.equal(sprite.img, frames[0]);
  assert.deepEqual(sprite.rect, [0, 0, 10, 20]);
  assert.equal(sprite.width, 10);
  assert.equal(sprite.height, 20);
  assert.equal(sprite.render, mprc.Bitmap.prototype.render);
  assert.equal(Object.getPrototypeOf(mprc.Sprite.prototype), mprc.Bitmap.prototype);

  const custom: any = new mprc.Sprite(frames, { frameRate: 20, loop: false });
  assert.equal(custom.frameRate, 20);
  assert.equal(custom.loop, false);

  assert.throws(() => new mprc.Sprite([]), /Sprite requires at least one frame/);
  assert.throws(() => new mprc.Sprite(frames, { frameRate: 0 }), /Sprite frameRate must be positive/);
  assert.throws(() => new mprc.Sprite(frames, { frameRate: -2 }), /Sprite frameRate must be positive/);
  assert.throws(() => new mprc.Sprite(frames, { frameRate: NaN }), /Sprite frameRate must be positive/);
  assert.throws(() => new mprc.Sprite(frames, { frameRate: Infinity }), /Sprite frameRate must be positive/);
});

test('Sprite play pause stop and gotoAndStop', () => {
  const frames = makeFrames();
  const sprite: any = new mprc.Sprite(frames, { frameRate: 10 });
  sprite.play();
  assert.equal(sprite.playing, true);
  sprite.update(100);
  assert.equal(sprite.currentFrame, 1);
  sprite.pause();
  assert.equal(sprite.playing, false);
  sprite.update(100);
  assert.equal(sprite.currentFrame, 1);

  sprite.stop();
  assert.equal(sprite.playing, false);
  assert.equal(sprite.currentFrame, 0);
  assert.equal(sprite._elapsed, 0);
  assert.equal(sprite.img, frames[0]);
  assert.deepEqual(sprite.rect, [0, 0, 10, 20]);

  sprite.gotoAndStop(2);
  assert.equal(sprite.playing, false);
  assert.equal(sprite.currentFrame, 2);
  assert.equal(sprite._elapsed, 0);
  assert.equal(sprite.img, frames[2]);
  assert.deepEqual(sprite.rect, [0, 0, 50, 60]);
  assert.equal(sprite.width, 50);
  assert.equal(sprite.height, 60);

  for (const index of [-1, 3, 1.5, NaN, Infinity]) {
    assert.throws(() => sprite.gotoAndStop(index), /Sprite frame index out of range/);
  }
});

test('Sprite update advances by frameRate and crosses multiple frames', () => {
  const frames = makeFrames();
  const sprite: any = new mprc.Sprite(frames, { frameRate: 10, loop: true });
  sprite.play();
  sprite.update(50);
  assert.equal(sprite.currentFrame, 0);
  assert.equal(sprite._elapsed, 50);
  sprite.update(50);
  assert.equal(sprite.currentFrame, 1);
  assert.equal(sprite._elapsed, 0);
  sprite.update(350);
  assert.equal(sprite.currentFrame, 1);
  assert.equal(sprite._elapsed, 50);
  assert.equal(sprite.img, frames[1]);
  assert.deepEqual(sprite.rect, [0, 0, 30, 40]);
  sprite.update(150);
  assert.equal(sprite.currentFrame, 0);
  assert.equal(sprite._elapsed, 0);
  assert.equal(sprite.playing, true);
});

test('Sprite loop true wraps to first frame', () => {
  const frames = makeFrames();
  const sprite: any = new mprc.Sprite(frames, { frameRate: 10, loop: true });
  sprite.play();
  sprite.update(300);
  assert.equal(sprite.currentFrame, 0);
  assert.equal(sprite._elapsed, 0);
  assert.equal(sprite.playing, true);
  assert.equal(sprite.img, frames[0]);
  assert.deepEqual(sprite.rect, [0, 0, 10, 20]);
});

test('Sprite loop false stops at last frame and pauses', () => {
  const frames = makeFrames();
  const sprite: any = new mprc.Sprite(frames, { frameRate: 10, loop: false });
  sprite.play();
  sprite.update(300);
  assert.equal(sprite.currentFrame, 2);
  assert.equal(sprite.playing, false);
  assert.equal(sprite._elapsed, 0);
  assert.equal(sprite.img, frames[2]);
  assert.deepEqual(sprite.rect, [0, 0, 50, 60]);
  assert.equal(sprite.width, 50);
  assert.equal(sprite.height, 60);
  sprite.update(100);
  assert.equal(sprite.currentFrame, 2);
  assert.equal(sprite._elapsed, 0);
});

test('Sprite does not advance when paused or dt is not positive', () => {
  const frames = makeFrames();
  const sprite: any = new mprc.Sprite(frames, { frameRate: 10 });
  sprite.update(100);
  assert.equal(sprite.currentFrame, 0);
  assert.equal(sprite._elapsed, 0);

  sprite.play();
  sprite.update(0);
  sprite.update(-100);
  sprite.update(NaN);
  assert.equal(sprite.currentFrame, 0);
  assert.equal(sprite._elapsed, 0);

  sprite.update(50);
  assert.equal(sprite._elapsed, 50);
  sprite.update(-100);
  assert.equal(sprite._elapsed, 50);
  sprite.pause();
  sprite.update(500);
  assert.equal(sprite.currentFrame, 0);
  assert.equal(sprite._elapsed, 50);
});

test('Sprite render draws the current frame', () => {
  const frames = makeFrames();
  const sprite: any = new mprc.Sprite(frames, { frameRate: 10, loop: false });
  const fake = createFakeCtx();
  sprite.render(fake.ctx);
  assert.deepEqual(fake.calls, [['drawImage', frames[0], 0, 0, 10, 20, 0, 0, 10, 20]]);

  sprite.gotoAndStop(1);
  fake.calls.length = 0;
  sprite.render(fake.ctx);
  assert.deepEqual(fake.calls, [['drawImage', frames[1], 0, 0, 30, 40, 0, 0, 30, 40]]);

  sprite.play();
  sprite.update(100);
  fake.calls.length = 0;
  sprite.render(fake.ctx);
  assert.deepEqual(fake.calls, [['drawImage', frames[2], 0, 0, 50, 60, 0, 0, 50, 60]]);
});
