import Group from './group';
import Node from './node';
import Render from '../render/index';
import { ScriptEvent } from '../event/event';
interface StageTouchEvent {
    type: string;
    stageX: number;
    stageY: number;
    touches: TouchPoint[];
    changedTouches: TouchPoint[];
}
declare class Stage extends Group {
    container: WeappCanvas;
    width: number;
    height: number;
    dpr: number;
    ctx: CanvasContext;
    render: Render;
    hitCtx: CanvasContext | null;
    touchObject: Node | null;
    ___instanceof: string;
    _mouseDownX: number;
    _mouseDownY: number;
    _mouseUpX: number;
    _mouseUpY: number;
    preStageX: number | null;
    preStageY: number | null;
    _rafId: number | null;
    _lastTime: number | null;
    constructor(container: WeappCanvas, width: number, height: number);
    update(): void;
    setHitCanvas(hitCanvas: WeappCanvas): void;
    getTextWidth(text: string, font: string): number;
    loadImage(url: string): Promise<WeappImage>;
    touchStartHandler(evt: StageTouchEvent): void;
    touchMoveHandler(evt: StageTouchEvent): void;
    touchEndHandler(evt: StageTouchEvent): void;
    getObjectUnderPoint(evt: StageTouchEvent | ScriptEvent): Node;
    private __dispatchEvent;
    start(): this;
    stop(): this;
    destroy(): void;
}
export default Stage;
