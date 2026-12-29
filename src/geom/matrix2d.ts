interface Matrix2DDecomposed {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotation: number;
  skewX: number;
  skewY: number;
}

interface Matrix2D {
  a: number;
  b: number;
  c: number;
  d: number;
  tx: number;
  ty: number;
  setValues(a?: number, b?: number, c?: number, d?: number, tx?: number, ty?: number): this;
  append(a: number, b: number, c: number, d: number, tx: number, ty: number): this;
  prepend(a: number, b: number, c: number, d: number, tx: number, ty: number): this;
  appendMatrix(matrix: Matrix2D): this;
  prependMatrix(matrix: Matrix2D): this;
  appendTransform(
    x: number,
    y: number,
    scaleX: number,
    scaleY: number,
    rotation: number,
    skewX: number,
    skewY: number,
    regX?: number,
    regY?: number
  ): this;
  prependTransform(
    x: number,
    y: number,
    scaleX: number,
    scaleY: number,
    rotation: number,
    skewX: number,
    skewY: number,
    regX?: number,
    regY?: number
  ): this;
  rotate(angle: number): this;
  skew(skewX: number, skewY: number): this;
  scale(x: number, y: number): this;
  translate(x: number, y: number): this;
  identity(): this;
  invert(): this;
  isIdentity(): boolean;
  equals(matrix: Matrix2D): boolean;
  transformPoint(x: number, y: number, pt?: object): { x: number; y: number };
  decompose(target?: Partial<Matrix2DDecomposed>): Matrix2DDecomposed;
  copy(matrix: Matrix2D): this;
  clone(): Matrix2D;
  toString(): string;
}

interface Matrix2DConstructor {
  new (a?: number, b?: number, c?: number, d?: number, tx?: number, ty?: number): Matrix2D;
  DEG_TO_RAD: number;
  identity: Matrix2D;
  prototype: Matrix2D;
}

var Matrix2D: Matrix2DConstructor = (function () {
  const DEG_TO_RAD = Math.PI / 180;

  const Matrix2D = function Matrix2D(
    this: Matrix2D,
    a?: number,
    b?: number,
    c?: number,
    d?: number,
    tx?: number,
    ty?: number
  ): void {
    this.setValues(a, b, c, d, tx, ty);
  } as unknown as Matrix2DConstructor;

  Matrix2D.DEG_TO_RAD = DEG_TO_RAD;
  Matrix2D.identity = null as any;

  const p = Matrix2D.prototype;

  p.setValues = function (a?, b?, c?, d?, tx?, ty?): Matrix2D {
    this.a = a == null ? 1 : a;
    this.b = b || 0;
    this.c = c || 0;
    this.d = d == null ? 1 : d;
    this.tx = tx || 0;
    this.ty = ty || 0;
    return this;
  };

  p.append = function (a, b, c, d, tx, ty): Matrix2D {
    const a1 = this.a;
    const b1 = this.b;
    const c1 = this.c;
    const d1 = this.d;
    const tx1 = this.tx;
    const ty1 = this.ty;
    this.a = a1 * a + c1 * b;
    this.b = b1 * a + d1 * b;
    this.c = a1 * c + c1 * d;
    this.d = b1 * c + d1 * d;
    this.tx = a1 * tx + c1 * ty + tx1;
    this.ty = b1 * tx + d1 * ty + ty1;
    return this;
  };

  p.prepend = function (a, b, c, d, tx, ty): Matrix2D {
    const a2 = this.a;
    const b2 = this.b;
    const c2 = this.c;
    const d2 = this.d;
    const tx2 = this.tx;
    const ty2 = this.ty;
    this.a = a * a2 + c * b2;
    this.b = b * a2 + d * b2;
    this.c = a * c2 + c * d2;
    this.d = b * c2 + d * d2;
    this.tx = a * tx2 + c * ty2 + tx;
    this.ty = b * tx2 + d * ty2 + ty;
    return this;
  };

  p.appendMatrix = function (matrix): Matrix2D {
    return this.append(matrix.a, matrix.b, matrix.c, matrix.d, matrix.tx, matrix.ty);
  };

  p.prependMatrix = function (matrix): Matrix2D {
    return this.prepend(matrix.a, matrix.b, matrix.c, matrix.d, matrix.tx, matrix.ty);
  };

  p.appendTransform = function (x, y, scaleX, scaleY, degrees, skewX, skewY, regX?, regY?): Matrix2D {
    const a1 = this.a;
    const b1 = this.b;
    const c1 = this.c;
    const d1 = this.d;
    const tx1 = this.tx;
    const ty1 = this.ty;
    let cos: number;
    let sin: number;
    if (degrees % 360) {
      const angle = degrees * DEG_TO_RAD;
      cos = Math.cos(angle);
      sin = Math.sin(angle);
    } else {
      cos = 1;
      sin = 0;
    }
    const oA = cos * scaleX + -sin * 0;
    const oB = sin * scaleX + cos * 0;
    const oC = cos * 0 + -sin * scaleY;
    const oD = sin * 0 + cos * scaleY;
    const oTx = cos * 0 + -sin * 0 + 0;
    const oTy = sin * 0 + cos * 0 + 0;
    let lA: number;
    let lB: number;
    let lC: number;
    let lD: number;
    let lTx: number;
    let lTy: number;
    if (skewX || skewY) {
      const radX = skewX * DEG_TO_RAD;
      const radY = skewY * DEG_TO_RAD;
      const kA = Math.cos(radY);
      const kB = Math.sin(radY);
      const kC = -Math.sin(radX);
      const kD = Math.cos(radX);
      const m1A = 1 * kA + 0 * kB;
      const m1B = 0 * kA + 1 * kB;
      const m1C = 1 * kC + 0 * kD;
      const m1D = 0 * kC + 1 * kD;
      const m1Tx = 1 * 0 + 0 * 0 + x;
      const m1Ty = 0 * 0 + 1 * 0 + y;
      lA = m1A * oA + m1C * oB;
      lB = m1B * oA + m1D * oB;
      lC = m1A * oC + m1C * oD;
      lD = m1B * oC + m1D * oD;
      lTx = m1A * oTx + m1C * oTy + m1Tx;
      lTy = m1B * oTx + m1D * oTy + m1Ty;
    } else {
      lA = 1 * oA + 0 * oB;
      lB = 0 * oA + 1 * oB;
      lC = 1 * oC + 0 * oD;
      lD = 0 * oC + 1 * oD;
      lTx = 1 * oTx + 0 * oTy + x;
      lTy = 0 * oTx + 1 * oTy + y;
    }
    this.a = a1 * lA + c1 * lB;
    this.b = b1 * lA + d1 * lB;
    this.c = a1 * lC + c1 * lD;
    this.d = b1 * lC + d1 * lD;
    this.tx = a1 * lTx + c1 * lTy + tx1;
    this.ty = b1 * lTx + d1 * lTy + ty1;
    if (regX || regY) {
      this.tx -= regX! * this.a + regY! * this.c;
      this.ty -= regX! * this.b + regY! * this.d;
    }
    return this;
  };

  p.prependTransform = function (x, y, scaleX, scaleY, degrees, skewX, skewY, regX?, regY?): Matrix2D {
    if (regX || regY) {
      this.tx -= regX!;
      this.ty -= regY!;
    }
    const a2 = this.a;
    const b2 = this.b;
    const c2 = this.c;
    const d2 = this.d;
    const tx2 = this.tx;
    const ty2 = this.ty;
    let cos: number;
    let sin: number;
    if (degrees % 360) {
      const angle = degrees * DEG_TO_RAD;
      cos = Math.cos(angle);
      sin = Math.sin(angle);
    } else {
      cos = 1;
      sin = 0;
    }
    const oA = cos * scaleX + -sin * 0;
    const oB = sin * scaleX + cos * 0;
    const oC = cos * 0 + -sin * scaleY;
    const oD = sin * 0 + cos * scaleY;
    const oTx = cos * 0 + -sin * 0 + 0;
    const oTy = sin * 0 + cos * 0 + 0;
    let lA: number;
    let lB: number;
    let lC: number;
    let lD: number;
    let lTx: number;
    let lTy: number;
    if (skewX || skewY) {
      const radX = skewX * DEG_TO_RAD;
      const radY = skewY * DEG_TO_RAD;
      const kA = Math.cos(radY);
      const kB = Math.sin(radY);
      const kC = -Math.sin(radX);
      const kD = Math.cos(radX);
      const m1A = 1 * kA + 0 * kB;
      const m1B = 0 * kA + 1 * kB;
      const m1C = 1 * kC + 0 * kD;
      const m1D = 0 * kC + 1 * kD;
      const m1Tx = 1 * 0 + 0 * 0 + x;
      const m1Ty = 0 * 0 + 1 * 0 + y;
      lA = m1A * oA + m1C * oB;
      lB = m1B * oA + m1D * oB;
      lC = m1A * oC + m1C * oD;
      lD = m1B * oC + m1D * oD;
      lTx = m1A * oTx + m1C * oTy + m1Tx;
      lTy = m1B * oTx + m1D * oTy + m1Ty;
    } else {
      lA = 1 * oA + 0 * oB;
      lB = 0 * oA + 1 * oB;
      lC = 1 * oC + 0 * oD;
      lD = 0 * oC + 1 * oD;
      lTx = 1 * oTx + 0 * oTy + x;
      lTy = 0 * oTx + 1 * oTy + y;
    }
    this.a = lA * a2 + lC * b2;
    this.b = lB * a2 + lD * b2;
    this.c = lA * c2 + lC * d2;
    this.d = lB * c2 + lD * d2;
    this.tx = lA * tx2 + lC * ty2 + lTx;
    this.ty = lB * tx2 + lD * ty2 + lTy;
    return this;
  };

  p.rotate = function (angle): Matrix2D {
    const rad = angle * DEG_TO_RAD;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const negSin = -sin;
    const a1 = this.a;
    const b1 = this.b;
    const c1 = this.c;
    const d1 = this.d;
    const tx1 = this.tx;
    const ty1 = this.ty;
    this.a = a1 * cos + c1 * sin;
    this.b = b1 * cos + d1 * sin;
    this.c = a1 * negSin + c1 * cos;
    this.d = b1 * negSin + d1 * cos;
    this.tx = a1 * 0 + c1 * 0 + tx1;
    this.ty = b1 * 0 + d1 * 0 + ty1;
    return this;
  };

  p.skew = function (skewX, skewY): Matrix2D {
    const radX = skewX * DEG_TO_RAD;
    const radY = skewY * DEG_TO_RAD;
    const cosY = Math.cos(radY);
    const sinY = Math.sin(radY);
    const negSinX = -Math.sin(radX);
    const cosX = Math.cos(radX);
    const a1 = this.a;
    const b1 = this.b;
    const c1 = this.c;
    const d1 = this.d;
    const tx1 = this.tx;
    const ty1 = this.ty;
    this.a = a1 * cosY + c1 * sinY;
    this.b = b1 * cosY + d1 * sinY;
    this.c = a1 * negSinX + c1 * cosX;
    this.d = b1 * negSinX + d1 * cosX;
    this.tx = a1 * 0 + c1 * 0 + tx1;
    this.ty = b1 * 0 + d1 * 0 + ty1;
    return this;
  };

  p.scale = function (x, y): Matrix2D {
    const a1 = this.a;
    const b1 = this.b;
    const c1 = this.c;
    const d1 = this.d;
    const tx1 = this.tx;
    const ty1 = this.ty;
    this.a = a1 * x + c1 * 0;
    this.b = b1 * x + d1 * 0;
    this.c = a1 * 0 + c1 * y;
    this.d = b1 * 0 + d1 * y;
    this.tx = a1 * 0 + c1 * 0 + tx1;
    this.ty = b1 * 0 + d1 * 0 + ty1;
    return this;
  };

  p.translate = function (x, y): Matrix2D {
    const a1 = this.a;
    const b1 = this.b;
    const c1 = this.c;
    const d1 = this.d;
    const tx1 = this.tx;
    const ty1 = this.ty;
    this.a = a1 * 1 + c1 * 0;
    this.b = b1 * 1 + d1 * 0;
    this.c = a1 * 0 + c1 * 1;
    this.d = b1 * 0 + d1 * 1;
    this.tx = a1 * x + c1 * y + tx1;
    this.ty = b1 * x + d1 * y + ty1;
    return this;
  };

  p.identity = function (): Matrix2D {
    return this.setValues(1, 0, 0, 1, 0, 0);
  };

  p.invert = function (): Matrix2D {
    const a = this.a;
    const b = this.b;
    const c = this.c;
    const d = this.d;
    const tx = this.tx;
    const ty = this.ty;
    const det = a * d - b * c;
    this.a = d / det;
    this.b = -b / det;
    this.c = -c / det;
    this.d = a / det;
    this.tx = (c * ty - d * tx) / det;
    this.ty = -(a * ty - b * tx) / det;
    return this;
  };

  p.isIdentity = function (): boolean {
    return this.tx === 0 && this.ty === 0 && this.a === 1 && this.b === 0 && this.c === 0 && this.d === 1;
  };

  p.equals = function (matrix): boolean {
    return (
      this.tx === matrix.tx &&
      this.ty === matrix.ty &&
      this.a === matrix.a &&
      this.b === matrix.b &&
      this.c === matrix.c &&
      this.d === matrix.d
    );
  };

  p.transformPoint = function (x, y, pt?): { x: number; y: number } {
    const target: any = pt || {};
    target.x = x * this.a + y * this.c + this.tx;
    target.y = x * this.b + y * this.d + this.ty;
    return target;
  };

  p.decompose = function (target?): Matrix2DDecomposed {
    const out = (target == null ? {} : target) as Matrix2DDecomposed;
    out.x = this.tx;
    out.y = this.ty;
    out.scaleX = Math.sqrt(this.a * this.a + this.b * this.b);
    out.scaleY = Math.sqrt(this.c * this.c + this.d * this.d);
    const columnXAngle = Math.atan2(-this.c, this.d);
    const columnYAngle = Math.atan2(this.b, this.a);
    if (Math.abs(1 - columnXAngle / columnYAngle) < 0.00001) {
      let angle = columnYAngle / DEG_TO_RAD;
      if (this.a < 0 && this.d >= 0) {
        angle += angle <= 0 ? 180 : -180;
      }
      out.rotation = angle;
      out.skewX = 0;
      out.skewY = 0;
    } else {
      out.skewX = columnXAngle / DEG_TO_RAD;
      out.skewY = columnYAngle / DEG_TO_RAD;
    }
    return out;
  };

  p.copy = function (matrix): Matrix2D {
    return this.setValues(matrix.a, matrix.b, matrix.c, matrix.d, matrix.tx, matrix.ty);
  };

  p.clone = function (): Matrix2D {
    return new Matrix2D(this.a, this.b, this.c, this.d, this.tx, this.ty);
  };

  p.toString = function (): string {
    return (
      '[Matrix2D (a=' +
      this.a +
      ' b=' +
      this.b +
      ' c=' +
      this.c +
      ' d=' +
      this.d +
      ' tx=' +
      this.tx +
      ' ty=' +
      this.ty +
      ')]'
    );
  };

  Matrix2D.identity = new Matrix2D();
  return Matrix2D;
})() as unknown as Matrix2DConstructor;

export default Matrix2D;
