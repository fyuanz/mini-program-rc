import Shape from './shape';

class Rect extends Shape {
  width: number;
  height: number;
  option: ShapeOption;
  constructor(width: number, height: number, option?: ShapeOption) {
    super();

    this.width = width;
    this.height = height;
    this.option = option || {};
  }

  draw(): void {
    if (this.option.fillStyle) {
      this.fillStyle(this.option.fillStyle);
      this.fillRect(0, 0, this.width, this.height);
    }

    if (this.option.strokeStyle) {
      this.strokeStyle(this.option.strokeStyle);
      if (typeof this.option.lineWidth === 'number') {
        this.lineWidth(this.option.lineWidth);
      }
      this.strokeRect(0, 0, this.width, this.height);
    }
  }
}

export default Rect;
