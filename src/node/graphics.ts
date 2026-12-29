import Node from './node';
import { parseSvgPath } from '../utils/svgPath';

type Command = [string, (any[] | IArguments)?];

const assMap: Record<string, boolean> = {
  fillStyle: true,
  strokeStyle: true,
  lineWidth: true,
  lineCap: true,
  lineDashOffset: true,
  lineJoin: true,
  miterLimit: true
};

function record<T extends Graphics>(g: T, name: string, args: IArguments): T {
  g.cmds.push([name, args]);
  return g;
}

class Graphics extends Node {
  cmds: Command[];
  currentGradient: CanvasGradient | null;
  constructor() {
    super();
    this.cmds = [];
    this.currentGradient = null;
  }

  clearRect(...params: unknown[]) {
    return record(this, 'clearRect', arguments);
  }

  rect(...params: unknown[]) {
    return record(this, 'rect', arguments);
  }

  clear(...params: unknown[]) {
    this.cmds.length = 0;
    return this;
  }

  setLineDash(...params: unknown[]) {
    return record(this, 'setLineDash', arguments);
  }

  strokeRect(...params: unknown[]) {
    return record(this, 'strokeRect', arguments);
  }

  fillRect(...params: unknown[]) {
    return record(this, 'fillRect', arguments);
  }

  beginPath(...params: unknown[]) {
    return record(this, 'beginPath', arguments);
  }

  arc(...params: unknown[]) {
    return record(this, 'arc', arguments);
  }

  closePath(...params: unknown[]) {
    return record(this, 'closePath', arguments);
  }

  fillStyle(...params: unknown[]) {
    return record(this, 'fillStyle', arguments);
  }

  fill(...params: unknown[]) {
    return record(this, 'fill', arguments);
  }

  strokeStyle(...params: unknown[]) {
    return record(this, 'strokeStyle', arguments);
  }

  lineWidth(...params: unknown[]) {
    return record(this, 'lineWidth', arguments);
  }

  lineCap(...params: unknown[]) {
    return record(this, 'lineCap', arguments);
  }

  lineDashOffset(...params: unknown[]) {
    return record(this, 'lineDashOffset', arguments);
  }

  lineJoin(...params: unknown[]) {
    return record(this, 'lineJoin', arguments);
  }

  miterLimit(...params: unknown[]) {
    return record(this, 'miterLimit', arguments);
  }

  stroke(...params: unknown[]) {
    return record(this, 'stroke', arguments);
  }

  moveTo(...params: unknown[]) {
    return record(this, 'moveTo', arguments);
  }

  lineTo(...params: unknown[]) {
    return record(this, 'lineTo', arguments);
  }

  bezierCurveTo(...params: unknown[]) {
    return record(this, 'bezierCurveTo', arguments);
  }

  quadraticCurveTo(...params: unknown[]) {
    return record(this, 'quadraticCurveTo', arguments);
  }

  createRadialGradient(...params: unknown[]) {
    return record(this, 'createRadialGradient', arguments);
  }

  createLinearGradient(...params: unknown[]) {
    return record(this, 'createLinearGradient', arguments);
  }

  addColorStop(...params: unknown[]) {
    return record(this, 'addColorStop', arguments);
  }

  fillGradient(...params: unknown[]) {
    this.cmds.push(['fillGradient']);
    return this;
  }

  arcTo(...params: unknown[]) {
    return record(this, 'arcTo', arguments);
  }

  svgPath(d: string) {
    const cmds = parseSvgPath(d);
    for (let i = 0; i < cmds.length; i++) {
      this.cmds.push([cmds[i][0], cmds[i][1]]);
    }
    return this;
  }

  render(ctx: CanvasContext): void {
    this.cmds.forEach(cmd => {
      const methodName = cmd[0];
      if (assMap[methodName]) {
        ctx[methodName] = cmd[1]![0];
      } else if (methodName === 'addColorStop') {
        this.currentGradient && this.currentGradient.addColorStop(cmd[1]![0], cmd[1]![1]);
      } else if (methodName === 'fillGradient') {
        ctx.fillStyle = this.currentGradient;
      } else {
        let result = (ctx[methodName] as (...args: unknown[]) => unknown).apply(
          ctx,
          Array.prototype.slice.call(cmd[1])
        );
        if (methodName === 'createRadialGradient' || methodName === 'createLinearGradient') {
          this.currentGradient = result as CanvasGradient;
        }
      }
    });
  }
}

export default Graphics;
