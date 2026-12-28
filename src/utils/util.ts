export function loadImage(url: string, canvas: WeappCanvas): Promise<WeappImage> {
  return new Promise<WeappImage>((resolve, reject) => {
    const image = canvas.createImage();
    image.src = url;
    image.onload = function () {
      resolve(image);
    };
    image.onerror = function (error: unknown) {
      reject(error);
    };
  });
}
