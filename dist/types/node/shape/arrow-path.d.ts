import Shape from './shape';
interface ArrowPathOption extends ShapeOption {
    headSize?: number;
}
declare class ArrowPath extends Shape {
    path: TouchPoint[] & ((d: string) => this);
    option: ArrowPathOption;
    constructor(path: TouchPoint[], option?: ArrowPathOption);
    draw(): void;
    drawArrow(fromX: number, fromY: number, toX: number, toY: number, theta: number): void;
}
export default ArrowPath;
