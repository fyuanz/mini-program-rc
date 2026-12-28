import Node from './node';

type Command = [string, IArguments?];

const assMap: Record<string, boolean> = {
  fillStyle: true,
  strokeStyle: true,
  lineWidth: true,
  lineCap: true,
  lineDashOffset: true,
  lineJoin: true,
  miterLimit: true
};

class Graphics extends Node {
  cmds: Command[];
  currentGradient: CanvasGradient | null;
  constructor() {
    super();
    this.cmds = [];
    this.currentGradient = null;
  }

  clearRect(...params: unknown[]) {
    this.cmds.push(['clearRect', arguments]);
    return this;
  }

  rect(...params: unknown[]) {
    this.cmds.push(['rect', arguments]);
    return this;
  }

  clear(...params: unknown[]) {
    this.cmds.length = 0;
    return this;
  }

  setLineDash(...params: unknown[]) {
    this.cmds.push(['setLineDash', arguments]);
    return this;
  }

  strokeRect(...params: unknown[]) {
    this.cmds.push(['strokeRect', arguments]);
    return this;
  }

  fillRect(...params: unknown[]) {
    this.cmds.push(['fillRect', arguments]);
    return this;
  }

  beginPath(...params: unknown[]) {
    this.cmds.push(['beginPath', arguments]);
    return this;
  }

  arc(...params: unknown[]) {
    this.cmds.push(['arc', arguments]);
    return this;
  }

  closePath(...params: unknown[]) {
    this.cmds.push(['closePath', arguments]);
    return this;
  }

  fillStyle(...params: unknown[]) {
    this.cmds.push(['fillStyle', arguments]);
    return this;
  }

  fill(...params: unknown[]) {
    this.cmds.push(['fill', arguments]);
    return this;
  }

  strokeStyle(...params: unknown[]) {
    this.cmds.push(['strokeStyle', arguments]);
    return this;
  }

  lineWidth(...params: unknown[]) {
    this.cmds.push(['lineWidth', arguments]);
    return this;
  }

  lineCap(...params: unknown[]) {
    this.cmds.push(['lineCap', arguments]);
    return this;
  }

  lineDashOffset(...params: unknown[]) {
    this.cmds.push(['lineDashOffset', arguments]);
    return this;
  }

  lineJoin(...params: unknown[]) {
    this.cmds.push(['lineJoin', arguments]);
    return this;
  }

  miterLimit(...params: unknown[]) {
    this.cmds.push(['miterLimit', arguments]);
    return this;
  }

  stroke(...params: unknown[]) {
    this.cmds.push(['stroke', arguments]);
    return this;
  }

  moveTo(...params: unknown[]) {
    this.cmds.push(['moveTo', arguments]);
    return this;
  }

  lineTo(...params: unknown[]) {
    this.cmds.push(['lineTo', arguments]);
    return this;
  }

  bezierCurveTo(...params: unknown[]) {
    this.cmds.push(['bezierCurveTo', arguments]);
    return this;
  }

  quadraticCurveTo(...params: unknown[]) {
    this.cmds.push(['quadraticCurveTo', arguments]);
    return this;
  }

  createRadialGradient(...params: unknown[]) {
    this.cmds.push(['createRadialGradient', arguments]);
    return this;
  }

  createLinearGradient(...params: unknown[]) {
    this.cmds.push(['createLinearGradient', arguments]);
    return this;
  }

  addColorStop(...params: unknown[]) {
    this.cmds.push(['addColorStop', arguments]);
    return this;
  }

  fillGradient(...params: unknown[]) {
    this.cmds.push(['fillGradient']);
    return this;
  }

  arcTo(...params: unknown[]) {
    this.cmds.push(['arcTo', arguments]);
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
