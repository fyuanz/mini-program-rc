import Node from './node';

interface TextOption {
  font?: string;
  color?: string;
  textAlign?: string;
  baseline?: string;
}

class Text extends Node {
  text: string;
  font: string;
  color: string;
  textAlign: string;
  baseline: string;

  constructor(text: string, option?: TextOption) {
    super();
    this.text = text;
    option = option || {};
    this.font = option.font || '10px sans-serif';
    this.color = option.color || 'black';
    this.textAlign = option.textAlign || 'left';
    this.baseline = option.baseline || 'top';
  }

  render(ctx: CanvasContext): void {
    ctx.font = this.font;
    ctx.fillStyle = this.color;
    ctx.textAlign = this.textAlign;
    ctx.textBaseline = this.baseline;
    ctx.fillText(this.text, 0, 0);
  }
}

export default Text;
