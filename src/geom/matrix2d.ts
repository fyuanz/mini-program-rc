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
  type Affine = [number, number, number, number, number, number];
  const DEG_TO_RAD = Math.PI / 180;

  function multiply(left: Affine, right: Affine): Affine {
    const a1 = left[0];
    const b1 = left[1];
    const c1 = left[2];
    const d1 = left[3];
    const tx1 = left[4];
    const ty1 = left[5];
    const a2 = right[0];
    const b2 = right[1];
    const c2 = right[2];
    const d2 = right[3];
    const tx2 = right[4];
    const ty2 = right[5];
    return [
      a1 * a2 + c1 * b2,
      b1 * a2 + d1 * b2,
      a1 * c2 + c1 * d2,
      b1 * c2 + d1 * d2,
      a1 * tx2 + c1 * ty2 + tx1,
      b1 * tx2 + d1 * ty2 + ty1
    ];
  }

  function read(m: Matrix2D): Affine {
    return [m.a, m.b, m.c, m.d, m.tx, m.ty];
  }

  function write(m: Matrix2D, values: Affine): void {
    m.a = values[0];
    m.b = values[1];
    m.c = values[2];
    m.d = values[3];
    m.tx = values[4];
    m.ty = values[5];
  }

  function translation(x: number, y: number): Affine {
    return [1, 0, 0, 1, x, y];
  }

  function scaling(x: number, y: number): Affine {
    return [x, 0, 0, y, 0, 0];
  }

  function rotationBasis(cos: number, sin: number): Affine {
    return [cos, sin, -sin, cos, 0, 0];
  }

  function trig(degrees: number): { cos: number; sin: number } {
    const angle = degrees * DEG_TO_RAD;
    return { cos: Math.cos(angle), sin: Math.sin(angle) };
  }

  function skewBasis(skewX: number, skewY: number): Affine {
    const x = skewX * DEG_TO_RAD;
    const y = skewY * DEG_TO_RAD;
    return [Math.cos(y), Math.sin(y), -Math.sin(x), Math.cos(x), 0, 0];
  }

  function localTransform(
    x: number,
    y: number,
    scaleX: number,
    scaleY: number,
    degrees: number,
    skewX: number,
    skewY: number
  ): Affine {
    const turn = degrees % 360 ? trig(degrees) : { cos: 1, sin: 0 };
    const oriented = multiply(rotationBasis(turn.cos, turn.sin), scaling(scaleX, scaleY));
    const move = translation(x, y);
    if (skewX || skewY) {
      return multiply(multiply(move, skewBasis(skewX, skewY)), oriented);
    }
    return multiply(move, oriented);
  }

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
    write(this, multiply(read(this), [a, b, c, d, tx, ty]));
    return this;
  };

  p.prepend = function (a, b, c, d, tx, ty): Matrix2D {
    write(this, multiply([a, b, c, d, tx, ty], read(this)));
    return this;
  };

  p.appendMatrix = function (matrix): Matrix2D {
    return this.append(matrix.a, matrix.b, matrix.c, matrix.d, matrix.tx, matrix.ty);
  };

  p.prependMatrix = function (matrix): Matrix2D {
    return this.prepend(matrix.a, matrix.b, matrix.c, matrix.d, matrix.tx, matrix.ty);
  };

  p.appendTransform = function (x, y, scaleX, scaleY, degrees, skewX, skewY, regX?, regY?): Matrix2D {
    write(this, multiply(read(this), localTransform(x, y, scaleX, scaleY, degrees, skewX, skewY)));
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
    write(this, multiply(localTransform(x, y, scaleX, scaleY, degrees, skewX, skewY), read(this)));
    return this;
  };

  p.rotate = function (angle): Matrix2D {
    const turn = trig(angle);
    write(this, multiply(read(this), rotationBasis(turn.cos, turn.sin)));
    return this;
  };

  p.skew = function (skewX, skewY): Matrix2D {
    write(this, multiply(read(this), skewBasis(skewX, skewY)));
    return this;
  };

  p.scale = function (x, y): Matrix2D {
    write(this, multiply(read(this), scaling(x, y)));
    return this;
  };

  p.translate = function (x, y): Matrix2D {
    write(this, multiply(read(this), translation(x, y)));
    return this;
  };

  p.identity = function (): Matrix2D {
    return this.setValues(1, 0, 0, 1, 0, 0);
  };

  p.invert = function (): Matrix2D {
    const m = read(this);
    const det = m[0] * m[3] - m[1] * m[2];
    write(this, [
      m[3] / det,
      -m[1] / det,
      -m[2] / det,
      m[0] / det,
      (m[2] * m[5] - m[3] * m[4]) / det,
      -(m[0] * m[5] - m[1] * m[4]) / det
    ]);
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
