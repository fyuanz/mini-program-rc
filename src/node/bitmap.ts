import Node from './node';

const CACHE_LIMIT = 128;
const cacheOrder: string[] = [];

function getCache(src: string): WeappImage | undefined {
  if (!Object.prototype.hasOwnProperty.call(Bitmap.cache, src)) {
    return undefined;
  }
  return Bitmap.cache[src];
}

function setCache(src: string, img: WeappImage): void {
  Object.defineProperty(Bitmap.cache, src, {
    value: img,
    writable: true,
    enumerable: true,
    configurable: true
  });
  const index = cacheOrder.indexOf(src);
  if (index >= 0) {
    cacheOrder.splice(index, 1);
  }
  cacheOrder.push(src);
  while (cacheOrder.length > CACHE_LIMIT) {
    const oldest = cacheOrder.shift()!;
    if (Object.prototype.hasOwnProperty.call(Bitmap.cache, oldest)) {
      delete Bitmap.cache[oldest];
    }
  }
}

class Bitmap extends Node {
  img: WeappImage;
  rect: number[];
  width: number;
  height: number;
  static cache: Record<string, WeappImage>;

  constructor(img: WeappImage) {
    super();
    const cached = img.src ? getCache(img.src) : undefined;
    if (cached) {
      this.img = cached;
      this.rect = [0, 0, this.img.width, this.img.height];
      this.width = this.img.width;
      this.height = this.img.height;
    } else {
      this.img = img;
      this.rect = [0, 0, img.width, img.height];
      this.width = img.width;
      this.height = img.height;
      if (img.src) setCache(img.src, img);
    }
  }

  render(ctx: CanvasContext): void {
    let rect = this.rect;
    ctx.drawImage(this.img, rect[0], rect[1], rect[2], rect[3], 0, 0, rect[2], rect[3]);
  }
}

Bitmap.cache = {};

export default Bitmap;
