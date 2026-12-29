import Shape from './shape';
interface PolygonOptions {
    strokeColor?: string;
    fillColor?: string;
}
declare class Polygon extends Shape {
    vertex: number[][];
    options: PolygonOptions;
    strokeColor?: string;
    fillColor?: string;
    constructor(vertex?: number[][], options?: PolygonOptions);
    draw(): void;
}
export default Polygon;
