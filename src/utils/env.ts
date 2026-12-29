export interface FrameLoop {
  request(callback: (timestamp?: number) => void): number;
  cancel(requestID: number): void;
}

interface TouchLike {
  x?: number;
  y?: number;
  clientX?: number;
  clientY?: number;
}

interface TouchXY {
  x: number;
  y: number;
}

export function getDevicePixelRatio(): number {
  if (typeof wx !== 'undefined' && typeof wx.getSystemInfoSync === 'function') {
    return wx.getSystemInfoSync().pixelRatio;
  }
  if (typeof window !== 'undefined' && window.devicePixelRatio) {
    return window.devicePixelRatio;
  }
  return 1;
}

export function createCanvasImage(canvas: WeappCanvas): WeappImage {
  if (typeof canvas.createImage === 'function') {
    return canvas.createImage();
  }
  if (typeof Image === 'function') {
    return new Image() as unknown as WeappImage;
  }
  throw new Error('createImage requires canvas.createImage() or a global Image constructor');
}

export function createOffscreenHitContext(width: number, height: number): CanvasContext | null {
  if (typeof wx === 'undefined' || typeof wx.createOffscreenCanvas !== 'function') {
    return null;
  }
  try {
    const canvas = wx.createOffscreenCanvas({ type: '2d', width, height });
    if (!canvas || typeof canvas !== 'object' || typeof canvas.getContext !== 'function') {
      return null;
    }
    const ctx = canvas.getContext('2d');
    return ctx && typeof ctx === 'object' ? ctx : null;
  } catch {
    return null;
  }
}

export function resolveFrameLoop(canvas: WeappCanvas): FrameLoop | null {
  const containerRequest = canvas.requestAnimationFrame;
  const containerCancel = canvas.cancelAnimationFrame;
  if (typeof containerRequest === 'function' && typeof containerCancel === 'function') {
    return {
      request(callback: (timestamp?: number) => void): number {
        return containerRequest.call(canvas, callback);
      },
      cancel(requestID: number): void {
        containerCancel.call(canvas, requestID);
      }
    };
  }
  if (typeof requestAnimationFrame === 'function' && typeof cancelAnimationFrame === 'function') {
    return {
      request(callback: (timestamp?: number) => void): number {
        return requestAnimationFrame(callback);
      },
      cancel(requestID: number): void {
        cancelAnimationFrame(requestID);
      }
    };
  }
  return null;
}

export function getTouchPosition(point: TouchLike, canvas: WeappCanvas): TouchXY {
  if (typeof point.x === 'number' && typeof point.y === 'number') {
    return { x: point.x, y: point.y };
  }
  if (typeof point.clientX === 'number' && typeof point.clientY === 'number') {
    const getRect = (canvas as { getBoundingClientRect?: () => { left: number; top: number } }).getBoundingClientRect;
    if (typeof getRect === 'function') {
      const rect = getRect.call(canvas);
      return { x: point.clientX - rect.left, y: point.clientY - rect.top };
    }
    return { x: point.clientX, y: point.clientY };
  }
  return point as TouchXY;
}
