import Shape from './shape';
declare class Path extends Shape {
    pathData: string;
    option: ShapeOption;
    constructor(pathData: string, option?: ShapeOption);
    draw(): void;
}
export default Path;
