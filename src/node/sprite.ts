import Bitmap from './bitmap';

export interface SpriteOptions {
  frameRate?: number;
  loop?: boolean;
}

export default class Sprite extends Bitmap {
  frames: WeappImage[];
  frameRate: number;
  loop: boolean;
  currentFrame: number;
  playing: boolean;
  _elapsed: number;

  constructor(frames: WeappImage[], options?: SpriteOptions) {
    if (frames.length === 0) {
      throw new Error('Sprite requires at least one frame');
    }
    options = options || {};
    const frameRate = options.frameRate === undefined ? 12 : options.frameRate;
    if (!(frameRate > 0) || !isFinite(frameRate)) {
      throw new Error('Sprite frameRate must be positive');
    }
    const loop = options.loop === undefined ? true : options.loop;
    super(frames[0]);
    this.frames = frames;
    this.frameRate = frameRate;
    this.loop = loop;
    this.currentFrame = 0;
    this.playing = false;
    this._elapsed = 0;
  }

  play(): void {
    this.playing = true;
  }

  pause(): void {
    this.playing = false;
  }

  stop(): void {
    this.playing = false;
    this.currentFrame = 0;
    this._elapsed = 0;
    this._applyFrame();
  }

  gotoAndStop(index: number): void {
    if (
      typeof index !== 'number' ||
      !isFinite(index) ||
      Math.floor(index) !== index ||
      index < 0 ||
      index >= this.frames.length
    ) {
      throw new Error('Sprite frame index out of range');
    }
    this.playing = false;
    this.currentFrame = index;
    this._elapsed = 0;
    this._applyFrame();
  }

  update(dt: number): void {
    if (!this.playing || !(dt > 0)) return;
    const total = this._elapsed + dt;
    const frameDuration = 1000 / this.frameRate;
    const steps = Math.floor(total / frameDuration);
    const elapsed = total - steps * frameDuration;
    const lastFrame = this.frames.length - 1;
    const previousFrame = this.currentFrame;
    if (this.loop) {
      this._elapsed = elapsed;
      this.currentFrame = (this.currentFrame + steps) % this.frames.length;
    } else if (steps >= this.frames.length - this.currentFrame) {
      this.currentFrame = lastFrame;
      this._elapsed = 0;
      this.playing = false;
    } else {
      this._elapsed = elapsed;
      this.currentFrame += steps;
    }
    if (this.currentFrame !== previousFrame) {
      this._applyFrame();
    }
  }

  private _applyFrame(): void {
    const frame = this.frames[this.currentFrame];
    this.img = frame;
    if (this.rect) {
      this.rect[0] = 0;
      this.rect[1] = 0;
      this.rect[2] = frame.width;
      this.rect[3] = frame.height;
    } else {
      this.rect = [0, 0, frame.width, frame.height];
    }
    this.width = frame.width;
    this.height = frame.height;
  }
}
