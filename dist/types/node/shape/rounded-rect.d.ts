import Shape from './shape';
interface RoundedRectOption extends ShapeOption {
    lt?: boolean;
    rt?: boolean;
    lb?: boolean;
    rb?: boolean;
}
declare class RoundedRect extends Shape {
    option: RoundedRectOption;
    r: number;
    width: number;
    height: number;
    constructor(width: number, height: number, r: number, option?: RoundedRectOption);
    draw(): void;
}
export default RoundedRect;
