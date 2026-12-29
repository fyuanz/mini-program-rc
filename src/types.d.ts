interface SystemInfo {
  pixelRatio: number;
}

declare const wx: {
  getSystemInfoSync(): SystemInfo;
  createOffscreenCanvas?(options: { type: string; width?: number; height?: number }): {
    width: number;
    height: number;
    getContext(type: string): CanvasContext;
  } | null;
};

interface CanvasGradient {
  addColorStop(offset: number, color: string): void;
}

interface WeappImage {
  src: string;
  width: number;
  height: number;
  onload?: (() => void) | null;
  onerror?: ((error: unknown) => void) | null;
}

interface ImageDataLike {
  data: ArrayLike<number>;
}

interface CanvasContext {
  [key: string]: unknown;
  globalAlpha: number;
  globalCompositeOperation: string;
  fillStyle: string | CanvasGradient | null;
  strokeStyle: string | CanvasGradient | null;
  lineWidth: number;
  lineCap: string;
  lineJoin: string;
  lineDashOffset: number;
  miterLimit: number;
  shadowColor: string;
  shadowOffsetX: number;
  shadowOffsetY: number;
  shadowBlur: number;
  filter: string;
  font: string;
  textAlign: string;
  textBaseline: string;
  save(): void;
  restore(): void;
  clearRect(x: number, y: number, width: number, height: number): void;
  transform(a: number, b: number, c: number, d: number, tx: number, ty: number): void;
  setTransform(a: number, b: number, c: number, d: number, tx: number, ty: number): void;
  scale(x: number, y: number): void;
  beginPath(): void;
  closePath(): void;
  clip(): void;
  fill(): void;
  stroke(): void;
  moveTo(x: number, y: number): void;
  lineTo(x: number, y: number): void;
  rect(x: number, y: number, width: number, height: number): void;
  fillRect(x: number, y: number, width: number, height: number): void;
  strokeRect(x: number, y: number, width: number, height: number): void;
  arc(x: number, y: number, r: number, sAngle: number, eAngle: number, counterclockwise?: boolean): void;
  arcTo(x1: number, y1: number, x2: number, y2: number, r: number): void;
  bezierCurveTo(cp1x: number, cp1y: number, cp2x: number, cp2y: number, x: number, y: number): void;
  quadraticCurveTo(cpx: number, cpy: number, x: number, y: number): void;
  setLineDash(segments: number[]): void;
  createLinearGradient(x0: number, y0: number, x1: number, y1: number): CanvasGradient;
  createRadialGradient(x0: number, y0: number, r0: number, x1: number, y1: number, r1: number): CanvasGradient;
  fillText(text: string, x: number, y: number): void;
  measureText(text: string): { width: number };
  drawImage(
    image: WeappImage,
    sx: number,
    sy: number,
    sWidth: number,
    sHeight: number,
    dx: number,
    dy: number,
    dWidth: number,
    dHeight: number
  ): void;
  getImageData(x: number, y: number, width: number, height: number): ImageDataLike;
}

interface WeappCanvas {
  width: number;
  height: number;
  getContext(type: string): CanvasContext;
  createImage?(): WeappImage;
  requestAnimationFrame?(callback: (timestamp?: number) => void): number;
  cancelAnimationFrame?(requestID: number): void;
}

interface TouchPoint {
  x: number;
  y: number;
}

interface ShapeOption {
  fillStyle?: string;
  strokeStyle?: string;
  lineWidth?: number | string;
}
