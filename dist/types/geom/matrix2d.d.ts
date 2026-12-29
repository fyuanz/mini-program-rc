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
    appendTransform(x: number, y: number, scaleX: number, scaleY: number, rotation: number, skewX: number, skewY: number, regX?: number, regY?: number): this;
    prependTransform(x: number, y: number, scaleX: number, scaleY: number, rotation: number, skewX: number, skewY: number, regX?: number, regY?: number): this;
    rotate(angle: number): this;
    skew(skewX: number, skewY: number): this;
    scale(x: number, y: number): this;
    translate(x: number, y: number): this;
    identity(): this;
    invert(): this;
    isIdentity(): boolean;
    equals(matrix: Matrix2D): boolean;
    transformPoint(x: number, y: number, pt?: object): {
        x: number;
        y: number;
    };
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
declare var Matrix2D: Matrix2DConstructor;
export default Matrix2D;
