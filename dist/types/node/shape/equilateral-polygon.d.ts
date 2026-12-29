import Shape from './shape';
declare class EquilateralPolygon extends Shape {
    num: number;
    r: number;
    options: ShapeOption;
    vertex: number[][];
    constructor(num: number, r: number, options?: ShapeOption);
    initVertex(): void;
    draw(): void;
}
export default EquilateralPolygon;
