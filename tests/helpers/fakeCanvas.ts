export type Call = any[];

export interface FakeCtxOptions {
  hitAlpha?: number | (() => number);
}

export interface FakeCtx {
  ctx: any;
  calls: Call[];
  state: () => Record<string, any>;
}

export interface FakeRafEntry {
  id: number;
  callback: (timestamp?: number) => void;
}

export interface FakeRaf {
  queue: FakeRafEntry[];
  cancelled: number[];
  requestCount: number;
  flush(timestamp?: number): boolean;
}

export interface FakeCanvas {
  canvas: any;
  ctx: FakeCtx;
  images: any[];
  contextTypes: string[];
  raf: FakeRaf;
}

function normalize(value: any): any {
  if (value === undefined) return { $undefined: true };
  if (typeof value === 'number') {
    if (Number.isNaN(value)) return { $number: 'NaN' };
    if (!Number.isFinite(value)) return { $number: String(value) };
    return value;
  }
  if (value && typeof value === 'object') {
    if (value.__kind === 'gradient') {
      return {
        __kind: 'gradient',
        id: value.id,
        method: value.method,
        args: value.args.map(normalize),
        stops: value.stops.map(normalize)
      };
    }
    if (Array.isArray(value)) return value.map(normalize);
    if (Object.prototype.toString.call(value) === '[object Arguments]') {
      return Array.from(value).map(normalize);
    }
    const out: Record<string, any> = {};
    for (const key of Object.keys(value)) out[key] = normalize(value[key]);
    return out;
  }
  return value;
}

export function createFakeCtx(options: FakeCtxOptions = {}): FakeCtx {
  const calls: Call[] = [];
  const state: Record<string, any> = {
    fillStyle: '#000000',
    strokeStyle: '#000000',
    lineWidth: 1,
    lineCap: 'butt',
    lineDashOffset: 0,
    lineJoin: 'miter',
    miterLimit: 10,
    font: '10px sans-serif',
    textAlign: 'start',
    textBaseline: 'alphabetic',
    globalAlpha: 1,
    globalCompositeOperation: 'source-over',
    shadowColor: 'rgba(0, 0, 0, 0)',
    shadowOffsetX: 0,
    shadowOffsetY: 0,
    shadowBlur: 0,
    filter: 'none'
  };
  const stack: Array<Record<string, any>> = [];
  const methods: Record<string, any> = {};
  let gradientId = 0;

  const record = (name: string, args: any[]) => {
    calls.push([name, ...args.map(normalize)]);
  };

  const resolveAlpha = () => {
    const hit = options.hitAlpha;
    if (typeof hit === 'function') return hit();
    return hit === undefined ? 0 : hit;
  };

  const makeGradient = (method: string, args: any[]) => {
    gradientId += 1;
    const token: any = {
      __kind: 'gradient',
      id: gradientId,
      method,
      args: args.map(normalize),
      stops: [],
      addColorStop(offset: number, color: string) {
        token.stops.push([normalize(offset), normalize(color)]);
        record('gradient.addColorStop', [token.id, offset, color]);
      }
    };
    return token;
  };

  methods.save = () => {
    stack.push({ ...state });
    record('save', []);
  };
  methods.restore = () => {
    const saved = stack.pop();
    if (saved) {
      for (const key of Object.keys(state)) delete state[key];
      Object.assign(state, saved);
    }
    record('restore', []);
  };
  methods.measureText = (text: string) => {
    record('measureText', [text]);
    return { width: text.length * 10 };
  };
  methods.getImageData = (x: number, y: number, w: number, h: number) => {
    record('getImageData', [x, y, w, h]);
    return { data: [0, 0, 0, resolveAlpha()] };
  };
  methods.createLinearGradient = (...args: any[]) => {
    record('createLinearGradient', args);
    return makeGradient('createLinearGradient', args);
  };
  methods.createRadialGradient = (...args: any[]) => {
    record('createRadialGradient', args);
    return makeGradient('createRadialGradient', args);
  };

  const proxy: any = new Proxy(
    {},
    {
      get(_target, prop) {
        if (typeof prop === 'symbol') return undefined;
        if (prop === 'then') return undefined;
        if (prop in methods) return methods[prop];
        if (prop in state) return state[prop];
        const fn = (...args: any[]) => {
          record(prop, args);
          return undefined;
        };
        methods[prop] = fn;
        return fn;
      },
      set(_target, prop, value) {
        if (typeof prop === 'symbol') return true;
        state[prop] = value;
        record('=' + prop, [value]);
        return true;
      }
    }
  );

  return {
    ctx: proxy,
    calls,
    state: () => ({ ...state })
  };
}

export function createFakeCanvas(options: FakeCtxOptions = {}): FakeCanvas {
  const ctx = createFakeCtx(options);
  const images: any[] = [];
  const contextTypes: string[] = [];
  const raf: FakeRaf = {
    queue: [],
    cancelled: [],
    requestCount: 0,
    flush(timestamp?: number) {
      const entry = raf.queue.shift();
      if (!entry) return false;
      entry.callback(timestamp);
      return true;
    }
  };
  const canvas: any = {
    width: 0,
    height: 0,
    getContext(type: string) {
      contextTypes.push(type);
      return ctx.ctx;
    },
    createImage() {
      const image: any = {
        width: 30,
        height: 20,
        src: '',
        onload: null,
        onerror: null
      };
      images.push(image);
      return image;
    },
    requestAnimationFrame(callback: (timestamp?: number) => void) {
      raf.requestCount += 1;
      const id = raf.requestCount;
      raf.queue.push({ id, callback });
      return id;
    },
    cancelAnimationFrame(id: number) {
      raf.cancelled.push(id);
      const index = raf.queue.findIndex(entry => entry.id === id);
      if (index >= 0) raf.queue.splice(index, 1);
    }
  };
  return { canvas, ctx, images, contextTypes, raf };
}

export function installWx(pixelRatio = 2) {
  const calls: Call[] = [];
  (globalThis as any).wx = {
    getSystemInfoSync() {
      calls.push(['getSystemInfoSync']);
      return { pixelRatio };
    }
  };
  return calls;
}

export function callsOf(calls: Call[], name: string) {
  return calls.filter(call => call[0] === name);
}

export function callNames(calls: Call[]) {
  return calls.map(call => call[0]);
}

export function formatJson(value: any) {
  return JSON.stringify(value, null, 2) + '\n';
}
