import Bitmap from './bitmap';
export interface SpriteOptions {
    frameRate?: number;
    loop?: boolean;
}
export default class Sprite extends Bitmap {
    frames: WeappImage[];
    frameRate: number;
    loop: boolean;
    currentFrame: number;
    playing: boolean;
    _elapsed: number;
    constructor(frames: WeappImage[], options?: SpriteOptions);
    play(): void;
    pause(): void;
    stop(): void;
    gotoAndStop(index: number): void;
    update(dt: number): void;
    private _applyFrame;
}
