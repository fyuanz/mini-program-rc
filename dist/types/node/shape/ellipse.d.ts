import Shape from './shape';
declare class Ellipse extends Shape {
    width: number;
    height: number;
    option: ShapeOption;
    constructor(width: number, height: number, option?: ShapeOption);
    draw(): void;
}
export default Ellipse;
