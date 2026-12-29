import Node from './node';
declare class Bitmap extends Node {
    img: WeappImage;
    rect: number[];
    width: number;
    height: number;
    static cache: Record<string, WeappImage>;
    constructor(img: WeappImage);
    render(ctx: CanvasContext): void;
}
export default Bitmap;
