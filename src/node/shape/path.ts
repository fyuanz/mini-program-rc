import Shape from './shape';
import { parseSvgPath, SvgPathCommand } from '../../utils/svgPath';

const pathCache: WeakMap<Path, { data: string; cmds: SvgPathCommand[] }> = new WeakMap();

class Path extends Shape {
  pathData: string;
  option: ShapeOption;

  constructor(pathData: string, option?: ShapeOption) {
    super();

    this.pathData = pathData;
    this.option = option || {};
  }

  draw(): void {
    const data = this.pathData;
    let cached = pathCache.get(this);
    if (!cached || cached.data !== data) {
      cached = { data, cmds: parseSvgPath(data) };
      pathCache.set(this, cached);
    }
    const cmds = cached.cmds;
    for (let i = 0; i < cmds.length; i++) {
      this.cmds.push([cmds[i][0], cmds[i][1]]);
    }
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
