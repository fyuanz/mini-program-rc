import Group from '../node/group';
import Matrix2D from '../geom/matrix2d';
import Node, { RenderableNode } from '../node/node';
import Stage from '../node/stage';
import { Shadow } from '../node/node';

export default class Render {
  ctx: CanvasContext;
  width: number;
  height: number;
  constructor(ctx: CanvasContext, width: number, height: number) {
    this.ctx = ctx;
    this.width = width;
    this.height = height;
  }

  update(stage: Stage): void {
    this.clear(this.ctx, this.width, this.height);
    this.render(this.ctx, stage);
  }

  clear(ctx: CanvasContext, width: number, height: number): void {
    ctx.clearRect(0, 0, width, height);
  }

  render(ctx: CanvasContext, o: Node): void {
    let mtx = o._props.matrix;
    o.getMatrix(mtx);
    if (o.children) {
      let list = o.children.slice(0);
      let l = list.length;
      for (let i = 0; i < l; i++) {
        let child = list[i];
        if (!child.isVisible()) {
          continue;
        }
        ctx.save();
        this._render(ctx, child, mtx);
        ctx.restore();
      }
    } else {
      this._render(ctx, o, mtx);
    }
  }

  _render(ctx: CanvasContext, o: Node, mtx?: Matrix2D): void {
    let mask = o.mask;
    if (mtx) {
      ctx.transform(mtx.a, mtx.b, mtx.c, mtx.d, mtx.tx, mtx.ty);
    }
    if (o.fixed) {
      const parentMtx = o.parent ? o.parent.getConcatenatedMatrix(new Matrix2D()) : null;
      if (parentMtx && !parentMtx.isIdentity()) {
        parentMtx.invert();
        ctx.transform(parentMtx.a, parentMtx.b, parentMtx.c, parentMtx.d, parentMtx.tx, parentMtx.ty);
      }
    }
    mtx = o._props.matrix;

    if (mask) {
      mask.getMatrix(mtx);
      ctx.transform(mtx.a, mtx.b, mtx.c, mtx.d, mtx.tx, mtx.ty);
      ctx.beginPath();
      mask.render(ctx);
      ctx.clip();

      mtx.invert();
      ctx.transform(mtx.a, mtx.b, mtx.c, mtx.d, mtx.tx, mtx.ty);
    }

    o.getMatrix(mtx);
    ctx.transform(mtx.a, mtx.b, mtx.c, mtx.d, mtx.tx, mtx.ty);

    ctx.globalAlpha *= o.alpha;
    if (o.compositeOperation) {
      ctx.globalCompositeOperation = o.compositeOperation;
    }
    if (o.shadow) {
      this._applyShadow(ctx, o.shadow);
    }
    if (o.filter) {
      ctx.filter = o.filter;
    }
    if (o instanceof Group) {
      let list = o.children.slice(0);
      let l = list.length;
      for (let i = 0; i < l; i++) {
        let child = list[i];
        if (!child.isVisible()) {
          continue;
        }
        ctx.save();
        this._render(ctx, child);
        ctx.restore();
      }
    } else {
      (o as RenderableNode).render(ctx);
    }
  }

  _applyShadow(ctx: CanvasContext, shadow: Shadow): void {
    shadow = shadow;
    ctx.shadowColor = shadow.color;
    ctx.shadowOffsetX = shadow.offsetX;
    ctx.shadowOffsetY = shadow.offsetY;
    ctx.shadowBlur = shadow.blur;
  }
}
