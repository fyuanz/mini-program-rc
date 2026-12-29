import Shape from './shape';

interface PolygonOptions {
  strokeColor?: string;
  fillColor?: string;
}

class Polygon extends Shape {
  vertex: number[][];
  options: PolygonOptions;
  strokeColor?: string;
  fillColor?: string;

  constructor(vertex?: number[][], options?: PolygonOptions) {
    super();

    this.vertex = vertex || [];
    this.options = options || {};
    this.strokeColor = this.options.strokeColor;
    this.fillColor = this.options.fillColor;
  }

  draw(): void {
    if (!this.vertex.length) {
      return;
    }
    this.clear().beginPath();
    this.strokeStyle(this.strokeColor);
    this.moveTo(this.vertex[0][0], this.vertex[0][1]);

    for (let i = 1, len = this.vertex.length; i < len; i++) {
      this.lineTo(this.vertex[i][0], this.vertex[i][1]);
    }
    this.closePath();
    if (this.strokeColor) {
      this.strokeStyle(this.strokeColor);
      this.stroke();
    }
    if (this.fillColor) {
      this.fillStyle(this.fillColor);
      this.fill();
    }
  }
}

export default Polygon;
