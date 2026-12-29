import Matrix2D from '../geom/matrix2d';
import Node from '../node/node';
import Stage from '../node/stage';
import { Shadow } from '../node/node';
export default class Render {
    ctx: CanvasContext;
    width: number;
    height: number;
    constructor(ctx: CanvasContext, width: number, height: number);
    update(stage: Stage): void;
    clear(ctx: CanvasContext, width: number, height: number): void;
    render(ctx: CanvasContext, o: Node): void;
    _render(ctx: CanvasContext, o: Node, mtx?: Matrix2D): void;
    _applyShadow(ctx: CanvasContext, shadow: Shadow): void;
}
