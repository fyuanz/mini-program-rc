import Node from './node';
interface TextOption {
    font?: string;
    color?: string;
    textAlign?: string;
    baseline?: string;
}
declare class Text extends Node {
    text: string;
    font: string;
    color: string;
    textAlign: string;
    baseline: string;
    constructor(text: string, option?: TextOption);
    render(ctx: CanvasContext): void;
}
export default Text;
