import Shape from './shape';
declare class Circle extends Shape {
    r: number;
    option: ShapeOption;
    _dp: number;
    constructor(r: number, option?: ShapeOption);
    draw(): void;
}
export default Circle;
