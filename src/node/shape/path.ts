import Shape from './shape';

class Path extends Shape {
  pathData: string;
  option: ShapeOption;

  constructor(pathData: string, option?: ShapeOption) {
    super();

    this.pathData = pathData;
    this.option = option || {};
  }

  draw(): void {
    this.svgPath(this.pathData);
    if (this.option.fillStyle) {
      this.fillStyle(this.option.fillStyle);
      this.fill();
    }
    if (this.option.strokeStyle) {
      this.strokeStyle(this.option.strokeStyle);
      if (typeof this.option.lineWidth === 'number') {
        this.lineWidth(this.option.lineWidth);
      }
      this.stroke();
    }
  }
}

export default Path;
