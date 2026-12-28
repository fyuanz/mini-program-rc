import Shape from './shape';

class Sector extends Shape {
  option: ShapeOption;
  r: number;
  from: number;
  to: number;

  constructor(r: number, from: number, to: number, option?: ShapeOption) {
    super();

    this.option = option || {};
    this.r = r;
    this.from = from;
    this.to = to;
  }

  draw(): void {
    this.beginPath()
      .moveTo(0, 0)
      .arc(0, 0, this.r, this.from, this.to)
      .closePath()
      .fillStyle(this.option.fillStyle)
      .fill()
      .strokeStyle(this.option.strokeStyle)
      .lineWidth(this.option.lineWidth)
      .stroke();
  }
}

export default Sector;
