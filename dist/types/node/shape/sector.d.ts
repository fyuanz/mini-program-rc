import Shape from './shape';
declare class Sector extends Shape {
    option: ShapeOption;
    r: number;
    from: number;
    to: number;
    constructor(r: number, from: number, to: number, option?: ShapeOption);
    draw(): void;
}
export default Sector;
