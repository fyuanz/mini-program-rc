import { createCanvasImage } from './env';

export function loadImage(url: string, canvas: WeappCanvas): Promise<WeappImage> {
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
