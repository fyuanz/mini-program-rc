import Graphics from '../graphics';
declare class Shape extends Graphics {
    draw(): void;
    render(ctx: CanvasContext): void;
}
export default Shape;
