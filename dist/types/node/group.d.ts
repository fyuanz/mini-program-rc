import Node from './node';
export default class Group extends Node {
    children: Node[];
    mouseChildren: boolean;
    constructor();
    add(): void;
    addChildAt(child: Node, index: number): void;
    removeChildAt(index: number): void;
    replace(current: Node, pre: Node): void;
    remove(child?: Node | null): void;
    empty(): void;
    destroy(): void;
    _getObjectsUnderPoint(x: number, y: number, hitCtx: CanvasContext | null): Node | null;
    _testMask(target: Node, x: number, y: number, hitCtx: CanvasContext | null): boolean;
    _testHit(ctx: CanvasContext): boolean;
    checkPointInAABB(x: number, y: number, AABB: number[]): boolean;
}
