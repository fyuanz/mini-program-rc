import Group from './group';
import Node from './node';
import Sprite from './sprite';
import Render from '../render/index';
import { ScriptEvent } from '../event/event';
import Event from '../event/event';
import { createCanvasImage, createOffscreenHitContext, getDevicePixelRatio, getTouchPosition, resolveFrameLoop } from '../utils/env';

const cancelSources: Array<{ stage: object; cancel: (id: number) => void }> = [];

interface StageTouchEvent {
  type: string;
  stageX: number;
  stageY: number;
  touches: TouchPoint[];
  changedTouches: TouchPoint[];
}

function updatePlayingSprites(node: Node, dt: number): void {
  if (node instanceof Sprite && node.playing) {
    node.update(dt);
  }
  const children = node.children;
  if (children) {
    for (let i = 0; i < children.length; i++) {
      updatePlayingSprites(children[i], dt);
    }
  }
}

class Stage extends Group {
  container: WeappCanvas;
  width: number;
  height: number;
  dpr: number;
  ctx: CanvasContext;
  render: Render;
  hitCtx: CanvasContext | null;
  touchObject: Node | null;
  ___instanceof: string;
  _mouseDownX!: number;
  _mouseDownY!: number;
  _mouseUpX!: number;
  _mouseUpY!: number;
  preStageX!: number | null;
  preStageY!: number | null;
  _rafId: number | null;
  _lastTime: number | null;

  constructor(container: WeappCanvas, width: number, height: number) {
    super();
    this.container = container;
    this.width = width;
    this.height = height;
    const ctx = container.getContext('2d');
    const dpr = getDevicePixelRatio();
    container.width = width * dpr;
    container.height = height * dpr;
    ctx.scale(dpr, dpr);
    this.dpr = dpr;
    this.ctx = ctx;
    this.render = new Render(ctx, container.width, container.height);

    this.hitCtx = null;

    this.touchObject = null;
    this.___instanceof = 'Stage';
    this._rafId = null;
    this._lastTime = null;
    this.hitCtx = createOffscreenHitContext(width, height);
  }

  update(): void {
    this.render.update(this);
  }

  setHitCanvas(hitCanvas: WeappCanvas): void {
    const hitCtx = hitCanvas.getContext('2d');
    hitCanvas.width = this.width;
    hitCanvas.height = this.height;
    this.hitCtx = hitCtx;
  }

  getTextWidth(text: string, font: string): number {
    this.ctx.font = font;
    return this.ctx.measureText(text).width;
  }

  loadImage(url: string): Promise<WeappImage> {
    const canvas = this.container;
    return new Promise<WeappImage>((resolve, reject) => {
      const image = createCanvasImage(canvas);
      image.onload = function () {
        resolve(image);
      };
      image.onerror = function (error: unknown) {
        reject(error);
      };
      image.src = url;
    });
  }

  touchStartHandler(evt: StageTouchEvent): void {
    const p1 = getTouchPosition(evt.touches[0], this.container);
    evt.stageX = Math.round(p1.x);
    evt.stageY = Math.round(p1.y);
    let obj = this.getObjectUnderPoint(evt);
    this.touchObject = obj;
    this._mouseDownX = evt.stageX;
    this._mouseDownY = evt.stageY;
    this.preStageX = evt.stageX;
    this.preStageY = evt.stageY;
    this.__dispatchEvent(obj, evt);
  }

  touchMoveHandler(evt: StageTouchEvent): void {
    const p1 = getTouchPosition(evt.touches[0], this.container);
    const touchesLength = evt.touches.length;
    evt.stageX = Math.round(p1.x);
    evt.stageY = Math.round(p1.y);

    let mockEvt = new Event();
    mockEvt.stageX = evt.stageX;
    mockEvt.stageY = evt.stageY;
    mockEvt.originalEvent = evt;

    if (this.touchObject && touchesLength === 1) {
      mockEvt.type = 'drag';
      mockEvt.dx = mockEvt.stageX - this.preStageX!;
      mockEvt.dy = mockEvt.stageY - this.preStageY!;
      this.preStageX = mockEvt.stageX;
      this.preStageY = mockEvt.stageY;
      this.touchObject.dispatchEvent(mockEvt);
    }

    this.__dispatchEvent(this.touchObject, evt);
  }

  touchEndHandler(evt: StageTouchEvent): void {
    const p1 = getTouchPosition(evt.changedTouches[0], this.container);

    evt.stageX = Math.round(p1.x);
    evt.stageY = Math.round(p1.y);

    let obj = this.getObjectUnderPoint(evt);
    this._mouseUpX = evt.stageX;
    this._mouseUpY = evt.stageY;

    this.__dispatchEvent(this.touchObject, evt);

    this.touchObject = null;
    this.preStageX = null;
    this.preStageY = null;

    if (
      obj &&
      Math.abs(this._mouseDownX - this._mouseUpX) < 10 &&
      Math.abs(this._mouseDownY - this._mouseUpY) < 10
    ) {
      let mockEvt = new Event();
      mockEvt.stageX = evt.stageX;
      mockEvt.stageY = evt.stageY;
      mockEvt.originalEvent = evt;
      mockEvt.type = 'tap';
      obj.dispatchEvent(mockEvt);
    }
  }

  getObjectUnderPoint(evt: StageTouchEvent | ScriptEvent): Node {
    const x = evt.stageX;
    const y = evt.stageY;
    return this._getObjectsUnderPoint(x, y, this.hitCtx) || this;
  }

  private __dispatchEvent(obj: Node | null, evt: StageTouchEvent): void {
    if (!obj) return;
    let mockEvt = new Event();
    mockEvt.stageX = evt.stageX;
    mockEvt.stageY = evt.stageY;
    mockEvt.originalEvent = evt;
    mockEvt.type = evt.type;
    obj.dispatchEvent(mockEvt);
  }

  start(): this {
    if (this._rafId !== null) return this;
    const loopSource = resolveFrameLoop(this.container);
    if (!loopSource) {
      throw new Error(
        'Stage.start requires container.requestAnimationFrame and container.cancelAnimationFrame (or global requestAnimationFrame and cancelAnimationFrame)'
      );
    }
    for (let i = cancelSources.length - 1; i >= 0; i--) {
      if (cancelSources[i].stage === this) cancelSources.splice(i, 1);
    }
    cancelSources.push({ stage: this, cancel: loopSource.cancel });
    this._lastTime = null;
    const loop = (timestamp?: number): void => {
      const currentId = this._rafId;
      try {
        const now = typeof timestamp === 'number' ? timestamp : Date.now();
        let dt = 0;
        if (this._lastTime !== null) {
          dt = now - this._lastTime;
          if (dt > 100) dt = 100;
        }
        this._lastTime = now;
        if (dt > 0) {
          updatePlayingSprites(this, dt);
        }
        this.update();
      } finally {
        if (this._rafId === currentId) {
          this._rafId = loopSource.request(loop);
        }
      }
    };
    this._rafId = loopSource.request(loop);
    return this;
  }

  stop(): this {
    if (this._rafId !== null) {
      const id = this._rafId;
      let cancel: ((requestID: number) => void) | null = null;
      let index = -1;
      for (let i = cancelSources.length - 1; i >= 0; i--) {
        if (cancelSources[i].stage === this) {
          cancel = cancelSources[i].cancel;
          index = i;
          break;
        }
      }
      if (cancel) {
        cancel(id);
        cancelSources.splice(index, 1);
      } else {
        const loopSource = resolveFrameLoop(this.container);
        if (loopSource) loopSource.cancel(id);
      }
      this._rafId = null;
      this._lastTime = null;
    }
    return this;
  }

  destroy(): void {
    this.stop();
    this.hitCtx = null;
    super.destroy();
  }
}

export default Stage;
