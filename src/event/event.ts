import Node from '../node/node';

const _type: unique symbol = Symbol('type');
const _bubbles: unique symbol = Symbol('bubbles');
const _originalEvent: unique symbol = Symbol('_originalEvent');

export interface ScriptEvent {
  stageX: number;
  stageY: number;
  dx: number;
  dy: number;
  type: string;
  bubbles: boolean;
  originalEvent: unknown;
  cancelBubble: boolean;
  target: Node;
  stopPropagation: () => void;
}

export default class Event implements ScriptEvent {
  stageX!: number;
  stageY!: number;
  dx!: number;
  dy!: number;
  [_type]: string;
  [_bubbles]: boolean;
  [_originalEvent]: unknown;
  cancelBubble: boolean;
  target!: Node;

  constructor() {
    this[_type] = '';
    this[_originalEvent] = null;
    this[_bubbles] = true;
    this.cancelBubble = false;
  }

  stopPropagation(): void {
    this.cancelBubble = true;
  }

  get type(): string {
    return this[_type];
  }

  set type(value: string) {
    this[_type] = value;
  }

  get originalEvent(): unknown {
    return this[_originalEvent];
  }

  set originalEvent(value: unknown) {
    this[_originalEvent] = value;
  }

  get bubbles(): boolean {
    return this[_bubbles];
  }

  set bubbles(value: boolean) {
    this[_bubbles] = value;
  }
}
