export interface FrameLoop {
    request(callback: (timestamp?: number) => void): number;
    cancel(requestID: number): void;
}
interface TouchLike {
    x?: number;
    y?: number;
    clientX?: number;
    clientY?: number;
}
interface TouchXY {
    x: number;
    y: number;
}
export declare function getDevicePixelRatio(): number;
export declare function createCanvasImage(canvas: WeappCanvas): WeappImage;
export declare function createOffscreenHitContext(width: number, height: number): CanvasContext | null;
export declare function resolveFrameLoop(canvas: WeappCanvas): FrameLoop | null;
export declare function getTouchPosition(point: TouchLike, canvas: WeappCanvas): TouchXY;
export {};
