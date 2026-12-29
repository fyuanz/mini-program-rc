import Node, { RenderableNode } from './node';
import Matrix2D from '../geom/matrix2d';

export default class Group extends Node {
  children: Node[];
  mouseChildren: boolean;

  constructor() {
    super();
    this.children = [];
    this.mouseChildren = true;
  }

  add(): void {
    const len = arguments.length;
    for (let i = 0; i < len; i++) {
      const c: Node = arguments[i];
      const parent = c.parent;
      if (parent) {
        parent.removeChildAt!(parent.children!.indexOf(c));
      }
      this.children.push(c);
      c.parent = this;
    }
  }

  addChildAt(child: Node, index: number): void {
    let par = child.parent;
    par && par.removeChildAt!(par.children!.indexOf(child));
    child.parent = this;
    this.children.splice(index, 0, child);
  }

  removeChildAt(index: number): void {
    if (typeof index !== 'number' || index !== Math.floor(index) || index < 0 || index >= this.children.length) {
      return;
    }
    let child = this.children[index];
    if (child) {
      child.parent = null;
    }
    this.children.splice(index, 1);
  }

  replace(current: Node, pre: Node): void {
    const index = this.children.indexOf(pre);
    if (index < 0) {
      throw new Error('Group.replace: pre is not a child of this group');
    }
    this.removeChildAt(index);
    this.addChildAt(current, index);
  }

  remove(child?: Node | null): void {
    const len = arguments.length;
    for (let i = 0; i < len; i++) {
      const target = arguments[i] as Node | null | undefined;
      if (!target) continue;
      for (let j = this.children.length - 1; j >= 0; j--) {
        const removed = this.children[j];
        if (target.id === removed.id) {
          removed.parent = null;
          this.children.splice(j, 1);
        }
      }
    }
  }

  empty(): void {
    this.children.forEach(child => {
      child.parent = null;
    });
    this.children.length = 0;
  }

  destroy(): void {
    this.empty();
    if (this.parent) {
      const parent = this.parent;
      const index = parent.children ? parent.children.indexOf(this) : -1;
      if (index >= 0) {
        parent.removeChildAt!(index);
      }
      this.parent = null;
    }
  }

  _getObjectsUnderPoint(x: number, y: number, hitCtx: CanvasContext | null): Node | null {
    if (!this._testMask(this, x, y, hitCtx)) {
      return null;
    }
    const scratch: HitTestScratch = {
      matrices: [],
      own: new Matrix2D(),
      leaf: new Matrix2D(),
      mask: new Matrix2D()
    };
    const rootMatrix = computeFullMatrix(this, new Matrix2D(), scratch.own);
    return hitTestChildren(this, x, y, hitCtx, rootMatrix, computeAlpha(this), scratch, 0);
  }

  _testMask(target: Node, x: number, y: number, hitCtx: CanvasContext | null): boolean {
    const mask = target.mask;
    if (!mask) {
      return true;
    }
    if (!hitCtx) {
      return false;
    }
    const ctx = hitCtx;
    let mtx = this._props.matrix;
    if (target.fixed) {
      mtx.identity();
    } else {
      let parent = target.parent;
      mtx = parent ? parent.getConcatenatedMatrix(mtx) : mtx.identity();
    }
    mtx = mask.getMatrix(mask._props.matrix).prependMatrix(mtx);

    ctx.beginPath();
    ctx.setTransform(mtx.a, mtx.b, mtx.c, mtx.d, mtx.tx - x, mtx.ty - y);
    mask.render(ctx);
    ctx.fillStyle = '#000';
    ctx.fill();
    const hit = this._testHit(ctx);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, 2, 2);
    return hit;
  }

  _testHit(ctx: CanvasContext): boolean {
    return ctx.getImageData(0, 0, 1, 1).data[3] > 1;
  }

  checkPointInAABB(x: number, y: number, AABB: number[]): boolean {
    let minX = AABB[0];
    if (x < minX) return false;
    let minY = AABB[1];
    if (y < minY) return false;
    let maxX = minX + AABB[2];
    if (x > maxX) return false;
    let maxY = minY + AABB[3];
    if (y > maxY) return false;
    return true;
  }
}

interface HitTestScratch {
  matrices: Matrix2D[];
  own: Matrix2D;
  leaf: Matrix2D;
  mask: Matrix2D;
}

function computeFullMatrix(node: Node, out: Matrix2D, own: Matrix2D): Matrix2D {
  if (node.fixed) {
    return node.getMatrix(out);
  }
  const parent = node.parent;
  if (parent) {
    computeFullMatrix(parent, out, own);
    node.getMatrix(own);
    return out.appendMatrix(own);
  }
  return node.getMatrix(out);
}

function computeChildFullMatrix(
  child: Node,
  parentMatrix: Matrix2D,
  out: Matrix2D,
  own: Matrix2D
): Matrix2D {
  if (child.fixed) {
    return child.getMatrix(out);
  }
  out.copy(parentMatrix);
  child.getMatrix(own);
  return out.appendMatrix(own);
}

function computeAlpha(node: Node): number {
  const parent = node.parent;
  return parent ? computeAlpha(parent) * node.alpha : node.alpha;
}

function testMaskWithBase(
  group: Group,
  target: Node,
  base: Matrix2D | null,
  x: number,
  y: number,
  hitCtx: CanvasContext | null,
  scratch: HitTestScratch
): boolean {
  const mask = target.mask;
  if (!mask) {
    return true;
  }
  if (!hitCtx) {
    return false;
  }
  const ctx = hitCtx;
  mask.getMatrix(scratch.own);
  if (base) {
    scratch.mask.copy(base);
    scratch.mask.appendMatrix(scratch.own);
  } else {
    scratch.mask.identity();
    scratch.mask.appendMatrix(scratch.own);
  }
  const m = scratch.mask;
  ctx.beginPath();
  ctx.setTransform(m.a, m.b, m.c, m.d, m.tx - x, m.ty - y);
  mask.render(ctx);
  ctx.fillStyle = '#000';
  ctx.fill();
  const hit = group._testHit(ctx);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, 2, 2);
  return hit;
}

function hitBoxContains(node: Node, matrix: Matrix2D, x: number, y: number): boolean {
  const hitBox = node.hitBox!;
  const hx = hitBox[0] || 0;
  const hy = hitBox[1] || 0;
  const hw = hitBox[2] || 0;
  const hh = hitBox[3] || 0;
  const tx = matrix.a * hx + matrix.c * hy + matrix.tx;
  const ty = matrix.b * hx + matrix.d * hy + matrix.ty;
  const x_a = hw * matrix.a;
  const x_b = hw * matrix.b;
  const y_c = hh * matrix.c;
  const y_d = hh * matrix.d;
  let minX = tx;
  let maxX = tx;
  let minY = ty;
  let maxY = ty;
  let value = x_a + tx;
  if (value < minX) {
    minX = value;
  } else if (value > maxX) {
    maxX = value;
  }
  value = x_a + y_c + tx;
  if (value < minX) {
    minX = value;
  } else if (value > maxX) {
    maxX = value;
  }
  value = y_c + tx;
  if (value < minX) {
    minX = value;
  } else if (value > maxX) {
    maxX = value;
  }
  value = x_b + ty;
  if (value < minY) {
    minY = value;
  } else if (value > maxY) {
    maxY = value;
  }
  value = x_b + y_d + ty;
  if (value < minY) {
    minY = value;
  } else if (value > maxY) {
    maxY = value;
  }
  value = y_d + ty;
  if (value < minY) {
    minY = value;
  } else if (value > maxY) {
    maxY = value;
  }
  if (x < minX) return false;
  if (y < minY) return false;
  if (x > minX + (maxX - minX)) return false;
  if (y > minY + (maxY - minY)) return false;
  return true;
}

function hitTestChildren(
  group: Group,
  x: number,
  y: number,
  hitCtx: CanvasContext | null,
  groupMatrix: Matrix2D,
  groupAlpha: number,
  scratch: HitTestScratch,
  depth: number
): Node | null {
  const children = group.children;
  for (let i = children.length - 1; i >= 0; i--) {
    const child = children[i];
    if (!child.isVisible() || child.ignoreHit) {
      continue;
    }
    const maskBase = child.fixed ? null : groupMatrix;
    if (!testMaskWithBase(group, child, maskBase, x, y, hitCtx, scratch)) {
      continue;
    }
    const isGroup = child instanceof Group;
    const hitBox = child.hitBox;
    let childMatrix: Matrix2D;
    if (isGroup) {
      let slot = scratch.matrices[depth];
      if (!slot) {
        slot = scratch.matrices[depth] = new Matrix2D();
      }
      childMatrix = computeChildFullMatrix(child, groupMatrix, slot, scratch.own);
    } else {
      if (!hitBox && !hitCtx) {
        continue;
      }
      childMatrix = computeChildFullMatrix(child, groupMatrix, scratch.leaf, scratch.own);
    }
    if (hitBox && !hitBoxContains(child, childMatrix, x, y)) {
      continue;
    }
    const childAlpha = groupAlpha * child.alpha;
    if (isGroup) {
      const result = hitTestChildren(
        child as Group,
        x,
        y,
        hitCtx,
        childMatrix,
        childAlpha,
        scratch,
        depth + 1
      );
      if (hitBox) {
        const target = result || child;
        return !group.mouseChildren ? group : target;
      }
      if (result) {
        return !group.mouseChildren ? group : result;
      }
      continue;
    }
    if (hitBox) {
      return !group.mouseChildren ? group : child;
    }
    const ctx = hitCtx!;
    ctx.globalAlpha = childAlpha;
    ctx.setTransform(
      childMatrix.a,
      childMatrix.b,
      childMatrix.c,
      childMatrix.d,
      childMatrix.tx - x,
      childMatrix.ty - y
    );
    (child as RenderableNode).render(ctx);
    const hit = group._testHit(ctx);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, 2, 2);
    if (!hit) {
      continue;
    }
    return !group.mouseChildren ? group : child;
  }
  return null;
}
