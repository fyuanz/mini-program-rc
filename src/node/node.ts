import { ScriptEvent } from '../event/event';
import UID from '../utils/uid';
import DisplayProps from '../geom/displayProps';
import Rectangle from '../geom/rectangle';
import Matrix2D from '../geom/matrix2d';
import Graphics from '../node/graphics';

const _eventListeners: unique symbol = Symbol('eventListeners');
const _captureEventListeners: unique symbol = Symbol('captureEventListeners');

interface EventListeners {
  [x: string]: Array<{ listener: (event: ScriptEvent) => void; once?: boolean }>;
}

interface EventOptions {
  capture: boolean;
  once?: boolean;
}

export interface Shadow {
  color: string;
  offsetX: number;
  offsetY: number;
  blur: number;
}

export interface RenderableNode extends Node {
  render(ctx: CanvasContext): void;
}

function prependFixedAncestors(node: Node, mtx: Matrix2D): Matrix2D {
  let o: Node | null = node;
  while ((o = o.parent)) {
    mtx.prependMatrix(o.getMatrix(o._props.matrix));
    if (o.fixed) break;
  }
  return mtx;
}

export default class Node {
  parent: Node | null;
  [_eventListeners]: EventListeners;
  [_captureEventListeners]: EventListeners;
  id: number;
  children?: Node[];
  removeChildAt?(index: number): void;
  destroy?(): void;

  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotation: number;
  skewX: number;
  skewY: number;
  regX: number;
  regY: number;
  alpha: number;
  visible: boolean;

  shadow: Shadow | null;
  mask: Graphics | null;

  _props: DisplayProps;
  _rectangle: Rectangle;
  _bounds: Rectangle | null;

  compositeOperation: string | null;

  hitBox: Array<number> | null;
  ignoreHit: boolean;
  fixed: boolean;
  filter: string | null;

  ___instanceof?: string;

  constructor() {
    this[_eventListeners] = {};
    this[_captureEventListeners] = {};
    this.parent = null;
    this.id = UID.get();

    this.x = 0;
    this.y = 0;

    this.scale = 1;
    this.scaleX = 1;
    this.scaleY = 1;
    this.rotation = 0;
    this.skewX = 0;
    this.skewY = 0;
    this.regX = 0;
    this.regY = 0;
    this.alpha = 1;
    this.visible = true;

    this.shadow = null;
    this.mask = null;

    this._props = new DisplayProps();
    this._rectangle = new Rectangle();
    this._bounds = null;

    this.compositeOperation = null;

    this.hitBox = null;
    this.ignoreHit = false;
    this.fixed = false;
    this.filter = null;
  }

  get stage(): Node | null {
    let o: Node = this;
    while (o.parent) {
      o = o.parent;
    }
    if (o.___instanceof === 'Stage') return o;
    return null;
  }

  get scale(): number {
    return this.scaleX;
  }

  set scale(scale: number) {
    this.scaleX = this.scaleY = scale;
  }

  isVisible(): boolean {
    return this.visible && this.alpha > 0 && this.scaleX !== 0 && this.scaleY !== 0;
  }

  clip(graphics: Graphics): void {
    this.mask = graphics;
  }

  unclip(): void {
    this.mask = null;
  }

  setTransform(
    x: number,
    y: number,
    scaleX: number,
    scaleY: number,
    rotation: number,
    skewX: number,
    skewY: number,
    regX: number,
    regY: number
  ): this {
    this.x = x || 0;
    this.y = y || 0;
    this.scaleX = scaleX == null ? 1 : scaleX;
    this.scaleY = scaleY == null ? 1 : scaleY;
    this.rotation = rotation || 0;
    this.skewX = skewX || 0;
    this.skewY = skewY || 0;
    this.regX = regX || 0;
    this.regY = regY || 0;
    return this;
  }

  getMatrix(matrix?: Matrix2D): Matrix2D {
    let o: Node = this;
    let mtx = matrix || new Matrix2D();
    return (
      mtx.identity() &&
      mtx.appendTransform(
        o.x,
        o.y,
        o.scaleX,
        o.scaleY,
        o.rotation,
        o.skewX,
        o.skewY,
        o.regX,
        o.regY
      )
    );
  }

  getConcatenatedMatrix(matrix?: Matrix2D): Matrix2D {
    let mtx = this.getMatrix(matrix);
    if (this.fixed) return mtx;
    return prependFixedAncestors(this, mtx);
  }

  getConcatenatedDisplayProps(props?: DisplayProps): DisplayProps {
    props = props ? props.identity() : new DisplayProps();
    let o: Node | null = this;
    let mtx = o.getMatrix(props.matrix);
    do {
      props.prepend(o.visible, o.alpha, o.shadow, o.compositeOperation);
    } while ((o = o.parent));
    if (!this.fixed) {
      prependFixedAncestors(this, mtx);
    }
    return props;
  }

  getBounds(): Rectangle | null {
    if (this._bounds) {
      return this._rectangle.copy(this._bounds);
    }
    return null;
  }

  setBounds(x: number | null, y: number, width: number, height: number): void {
    if (x === null) {
      this._bounds = x;
      return;
    }
    this._bounds = (this._bounds || new Rectangle()).setValues(x, y, width, height);
  }

  getTransformedBounds(): Rectangle | null {
    return this._getBounds();
  }

  _getBounds(matrix?: Matrix2D, ignoreTransform?: boolean): Rectangle | null {
    return this._transformBounds(this.getBounds(), matrix, ignoreTransform);
  }

  _transformBounds(
    bounds: Rectangle | null,
    matrix?: Matrix2D,
    ignoreTransform?: boolean
  ): Rectangle | null {
    if (!bounds) {
      return bounds;
    }
    let x = bounds.x,
      y = bounds.y,
      width = bounds.width,
      height = bounds.height,
      mtx = new Matrix2D();
    mtx = ignoreTransform ? mtx.identity() : this.getMatrix(mtx);

    if (x || y) {
      mtx.appendTransform(0, 0, 1, 1, 0, 0, 0, -x, -y);
    }
    if (matrix) {
      mtx.prependMatrix(matrix);
    }

    let x_a = width * mtx.a,
      x_b = width * mtx.b;
    let y_c = height * mtx.c,
      y_d = height * mtx.d;
    let tx = mtx.tx,
      ty = mtx.ty;

    let minX = tx,
      maxX = tx,
      minY = ty,
      maxY = ty;

    if ((x = x_a + tx) < minX) {
      minX = x;
    } else if (x > maxX) {
      maxX = x;
    }
    if ((x = x_a + y_c + tx) < minX) {
      minX = x;
    } else if (x > maxX) {
      maxX = x;
    }
    if ((x = y_c + tx) < minX) {
      minX = x;
    } else if (x > maxX) {
      maxX = x;
    }

    if ((y = x_b + ty) < minY) {
      minY = y;
    } else if (y > maxY) {
      maxY = y;
    }
    if ((y = x_b + y_d + ty) < minY) {
      minY = y;
    } else if (y > maxY) {
      maxY = y;
    }
    if ((y = y_d + ty) < minY) {
      minY = y;
    } else if (y > maxY) {
      maxY = y;
    }

    return bounds.setValues(minX, minY, maxX - minX, maxY - minY);
  }

  on(type: string, listener: (event: ScriptEvent) => void, options?: EventOptions | boolean): void {
    this.addEventListener(type, listener, options);
  }

  off(type: string, listener: (event: ScriptEvent) => void, options?: EventOptions | boolean): void {
    this.removeEventListener(type, listener, options);
  }

  addEventListener(
    type: string,
    listener: (event: ScriptEvent) => void,
    options?: EventOptions | boolean
  ): this {
    if (typeof options === 'boolean') options = { capture: options };
    const { capture, once } = options || {};
    const eventListeners = capture ? _captureEventListeners : _eventListeners;
    this[eventListeners][type] = this[eventListeners][type] || [];
    this[eventListeners][type].push({ listener, once });
    return this;
  }

  removeEventListener(
    type: string,
    listener: (event: ScriptEvent) => void,
    options?: EventOptions | boolean
  ): this {
    if (typeof options === 'boolean') options = { capture: options };
    const { capture } = options || {};
    const eventListeners = capture ? _captureEventListeners : _eventListeners;

    if (this[eventListeners][type]) {
      const listeners = this[eventListeners][type];
      for (let i = 0; i < listeners.length; i++) {
        const { listener: _listener } = listeners[i];
        if (listener === _listener) {
          this[eventListeners][type].splice(i, 1);
          break;
        }
      }
    }
    return this;
  }

  dispatchEvent(event: ScriptEvent): void {
    event.target = this;
    const type = event.type;
    const elements: Node[] = [this];
    let parent = this.parent;
    while (event.bubbles && parent) {
      elements.push(parent);
      parent = parent.parent;
    }

    for (let i = elements.length - 1; i >= 0; i--) {
      const element = elements[i];
      const listeners = element[_captureEventListeners] && element[_captureEventListeners][type];
      if (listeners && listeners.length) {
        const snapshot = listeners.slice(0);
        for (let j = 0; j < snapshot.length; j++) {
          const entry = snapshot[j];
          entry.listener.call(element, event);
          if (entry.once) {
            const index = listeners.indexOf(entry);
            if (index >= 0) {
              listeners.splice(index, 1);
            }
          }
        }
      }
      if (!event.bubbles && event.cancelBubble) break;
    }

    if (!event.cancelBubble) {
      for (let i = 0; i < elements.length; i++) {
        const element = elements[i];
        const listeners = element[_eventListeners] && element[_eventListeners][type];
        if (listeners && listeners.length) {
          const snapshot = listeners.slice(0);
          for (let j = 0; j < snapshot.length; j++) {
            const entry = snapshot[j];
            entry.listener.call(element, event);
            if (entry.once) {
              const index = listeners.indexOf(entry);
              if (index >= 0) {
                listeners.splice(index, 1);
              }
            }
          }
        }
        if (!event.bubbles || event.cancelBubble) break;
      }
    }
  }
}
