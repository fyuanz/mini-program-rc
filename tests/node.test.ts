import test from 'node:test';
import assert from 'node:assert/strict';
import Node from '../src/node/node';
import Event from '../src/event/event';
import Matrix2D from '../src/geom/matrix2d';
import mprc from '../src/index';
import { createFakeCanvas, installWx } from './helpers/fakeCanvas';

function mat(m: any) {
  return [m.a, m.b, m.c, m.d, m.tx, m.ty];
}

test('Node defaults and scale semantics', () => {
  const n: any = new Node();
  assert.equal(n.parent, null);
  assert.equal(typeof n.id, 'number');
  assert.deepEqual([n.x, n.y, n.scaleX, n.scaleY, n.rotation, n.skewX, n.skewY, n.regX, n.regY], [0, 0, 1, 1, 0, 0, 0, 0, 0]);
  assert.equal(n.alpha, 1);
  assert.equal(n.visible, true);
  assert.equal(n.shadow, null);
  assert.equal(n.mask, null);
  assert.equal(n.compositeOperation, null);
  assert.equal(n.hitBox, null);
  assert.equal(n.ignoreHit, false);
  assert.equal(n._bounds, null);
  assert.equal(n.___instanceof, undefined);
  assert.equal(n.scale, 1);
  n.scale = 3;
  assert.equal(n.scaleX, 3);
  assert.equal(n.scaleY, 3);
  n.scaleX = 2;
  assert.equal(n.scale, 2);
  n.scaleY = 5;
  assert.equal(n.scale, 2);
});

test('Node isVisible and clip state', () => {
  const n: any = new mprc.Group();
  assert.equal(n.isVisible(), true);
  n.visible = false;
  assert.equal(n.isVisible(), false);
  n.visible = true;
  n.alpha = 0;
  assert.equal(n.isVisible(), false);
  n.alpha = 1;
  n.scaleX = 0;
  assert.equal(n.isVisible(), false);
  n.scaleX = 1;
  n.scaleY = 0;
  assert.equal(n.isVisible(), false);
  n.scaleY = 1;
  const g = new mprc.Graphics();
  assert.equal(n.clip(g), undefined);
  assert.equal(n.mask, g);
  assert.equal(n.unclip(), undefined);
  assert.equal(n.mask, null);
});

test('Node stage getter walks to root Stage', () => {
  installWx(2);
  const fake = createFakeCanvas();
  const stage: any = new mprc.Stage(fake.canvas, 10, 20);
  const group: any = new mprc.Group();
  const rect: any = new mprc.Rect(1, 1);
  assert.equal(rect.stage, null);
  group.add(rect);
  assert.equal(rect.stage, null);
  stage.add(group);
  assert.equal(rect.stage, stage);
  assert.equal(group.stage, stage);
  assert.equal(stage.stage, stage);
  const lone: any = new mprc.Group();
  assert.equal(lone.stage, null);
});

test('Node setTransform', () => {
  const n: any = new Node();
  assert.equal(n.setTransform(1, 2, 3, 4, 5, 6, 7, 8, 9), n);
  assert.deepEqual([n.x, n.y, n.scaleX, n.scaleY, n.rotation, n.skewX, n.skewY, n.regX, n.regY], [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  n.setTransform(0, null as any, null as any, undefined as any, 0, 0, 0, 0, 0);
  assert.deepEqual([n.x, n.y, n.scaleX, n.scaleY, n.rotation], [0, 0, 1, 1, 0]);
});

test('Node getMatrix and getConcatenatedMatrix', () => {
  const n: any = new mprc.Group();
  n.x = 10;
  n.y = 20;
  const supplied = new Matrix2D(9, 9, 9, 9, 9, 9);
  const result = n.getMatrix(supplied);
  assert.equal(result, supplied);
  assert.deepEqual(mat(result), [1, 0, 0, 1, 10, 20]);
  const fresh = n.getMatrix();
  assert.deepEqual(mat(fresh), [1, 0, 0, 1, 10, 20]);

  const parent: any = new mprc.Group();
  parent.x = 10;
  parent.y = 20;
  const child: any = new mprc.Group();
  child.x = 1;
  child.y = 2;
  child.scaleX = 2;
  child.scaleY = 3;
  parent.add(child);
  assert.deepEqual(mat(child.getConcatenatedMatrix(new Matrix2D())), [2, 0, 0, 3, 11, 22]);

  parent.rotation = 90;
  const rotated = child.getConcatenatedMatrix(new Matrix2D());
  assert.equal(Math.round(rotated.a * 1e10) / 1e10, 0);
  assert.equal(Math.round(rotated.b * 1e10) / 1e10, 2);
  assert.equal(Math.round(rotated.c * 1e10) / 1e10, -3);
  assert.equal(Math.round(rotated.d * 1e10) / 1e10, 0);
  assert.equal(Math.round(rotated.tx * 1e10) / 1e10, 8);
  assert.equal(Math.round(rotated.ty * 1e10) / 1e10, 21);
});

test('Node getConcatenatedDisplayProps', () => {
  const parent: any = new mprc.Group();
  parent.alpha = 0.5;
  parent.visible = true;
  parent.shadow = { color: 'p', offsetX: 0, offsetY: 0, blur: 0 };
  parent.compositeOperation = 'lighter';
  const child: any = new mprc.Group();
  child.alpha = 0.5;
  child.x = 3;
  parent.add(child);

  const props = child.getConcatenatedDisplayProps();
  assert.equal(props.alpha, 0.25);
  assert.equal(props.visible, true);
  assert.equal(props.shadow, parent.shadow);
  assert.equal(props.compositeOperation, 'lighter');
  assert.deepEqual(mat(props.matrix), [1, 0, 0, 1, 3, 0]);

  child.shadow = { color: 'c', offsetX: 0, offsetY: 0, blur: 0 };
  child.compositeOperation = 'source-over';
  child.visible = false;
  const props2 = child.getConcatenatedDisplayProps();
  assert.equal(props2.visible, false);
  assert.equal(props2.shadow, child.shadow);
  assert.equal(props2.compositeOperation, 'source-over');

  parent.alpha = 0;
  const reused = child.getConcatenatedDisplayProps(props);
  assert.equal(reused, props);
  assert.equal(reused.alpha, 0);
  parent.alpha = 0.5;
  parent.visible = false;
});

test('Node bounds copy semantics and transformed bounds', () => {
  const n: any = new mprc.Group();
  assert.equal(n.getBounds(), null);
  assert.equal(n.setBounds(0, 0, 10, 20), undefined);
  const first = n.getBounds();
  const second = n.getBounds();
  assert.equal(first, second);
  assert.equal(first, n._rectangle);
  assert.deepEqual([first.x, first.y, first.width, first.height], [0, 0, 10, 20]);
  first.x = 999;
  assert.equal(n.getBounds().x, 0);
  assert.equal(n.setBounds(null as any, 0, 0, 0), undefined);
  assert.equal(n.getBounds(), null);

  n.setBounds(0, 0, 10, 20);
  n.x = 5;
  n.y = 6;
  n.scaleX = 2;
  n.scaleY = 2;
  const transformed = n.getTransformedBounds();
  assert.deepEqual([transformed.x, transformed.y, transformed.width, transformed.height], [5, 6, 20, 40]);

  const bounds = new (mprc.Group as any)().setBounds(0, 0, 10, 20);
  assert.equal(bounds, undefined);
  const plain = new mprc.Group();
  plain.setBounds(0, 0, 10, 20);
  const ignored = plain._getBounds(undefined, true);
  assert.deepEqual([ignored.x, ignored.y, ignored.width, ignored.height], [0, 0, 10, 20]);

  const offset = new mprc.Group();
  offset.setBounds(3, 4, 10, 20);
  const moved = offset._getBounds();
  assert.deepEqual([moved.x, moved.y, moved.width, moved.height], [3, 4, 10, 20]);

  const withMatrix = new mprc.Group();
  withMatrix.setBounds(0, 0, 10, 10);
  withMatrix.x = 2;
  const m = new Matrix2D(1, 0, 0, 1, 5, 0);
  const combined = withMatrix._getBounds(m);
  assert.deepEqual([combined.x, combined.y, combined.width, combined.height], [7, 0, 10, 10]);

  const nullBounds = new mprc.Group();
  assert.equal(nullBounds._transformBounds(null as any, m), null);
});

test('Event defaults, accessors and stopPropagation', () => {
  const ev: any = new Event();
  assert.deepEqual(Object.keys(ev), ['cancelBubble']);
  assert.equal(Object.getOwnPropertySymbols(ev).length, 3);
  assert.equal(ev.type, '');
  assert.equal(ev.bubbles, true);
  assert.equal(ev.originalEvent, null);
  assert.equal(ev.cancelBubble, false);
  assert.equal(ev.stageX, undefined);
  assert.equal(ev.stageY, undefined);
  assert.equal(ev.dx, undefined);
  assert.equal(ev.dy, undefined);
  assert.equal(ev.target, undefined);
  ev.type = 'drag';
  ev.bubbles = false;
  const original = { id: 1 };
  ev.originalEvent = original;
  assert.equal(ev.type, 'drag');
  assert.equal(ev.bubbles, false);
  assert.equal(ev.originalEvent, original);
  assert.equal(ev.stopPropagation(), undefined);
  assert.equal(ev.cancelBubble, true);
});

test('event listener registration return values and removal', () => {
  const n: any = new mprc.Group();
  const fn = () => undefined;
  assert.equal(n.on('tap', fn), undefined);
  assert.equal(n.off('tap', fn), undefined);
  assert.equal(n.addEventListener('tap', fn), n);
  assert.equal(n.addEventListener('tap', fn, true), n);
  assert.equal(n.addEventListener('tap', fn, { once: true }), n);
  assert.equal(n.removeEventListener('tap', fn), n);
  assert.equal(n.removeEventListener('tap', fn, true), n);
  assert.equal(n.removeEventListener('tap', fn, { capture: false }), n);
  assert.equal(n.removeEventListener('missing', fn), n);
});

test('event dispatch order, target, this binding and bubbling', () => {
  const parent: any = new mprc.Group();
  const child: any = new mprc.Group();
  const leaf: any = new mprc.Rect(1, 1);
  parent.add(child);
  child.add(leaf);
  const log: string[] = [];
  const thisValues: any[] = [];
  const make = (label: string) => function (this: any, ev: any) {
    log.push(label);
    thisValues.push(this);
    assert.ok(ev instanceof Event);
  };
  leaf.addEventListener('tap', make('leaf-bubble'), { capture: false });
  leaf.addEventListener('tap', make('leaf-capture'), { capture: true });
  child.addEventListener('tap', make('child-bubble'));
  child.addEventListener('tap', make('child-capture'), true);
  parent.addEventListener('tap', make('parent-bubble'));
  parent.addEventListener('tap', make('parent-capture'), { capture: true });

  const ev: any = new Event();
  ev.type = 'tap';
  leaf.dispatchEvent(ev);
  assert.deepEqual(log, ['parent-capture', 'child-capture', 'leaf-capture', 'leaf-bubble', 'child-bubble', 'parent-bubble']);
  assert.equal(ev.target, leaf);
  assert.deepEqual(thisValues, [parent, child, leaf, leaf, child, parent]);

  const nonBubbling = new Event();
  nonBubbling.type = 'tap';
  nonBubbling.bubbles = false;
  log.length = 0;
  leaf.dispatchEvent(nonBubbling);
  assert.deepEqual(log, ['leaf-capture', 'leaf-bubble']);
  assert.equal(nonBubbling.target, leaf);
});

test('event dispatch stopPropagation quirks', () => {
  const root: any = new mprc.Group();
  const mid: any = new mprc.Group();
  const leaf: any = new mprc.Rect(1, 1);
  root.add(mid);
  mid.add(leaf);
  const log: string[] = [];

  const onRootBubble = (ev: any) => {
    log.push('root-bubble');
    ev.stopPropagation();
  };
  root.addEventListener('tap', () => log.push('root-bubble-first'));
  root.addEventListener('tap', onRootBubble);
  root.addEventListener('tap', () => log.push('root-bubble-third'));
  leaf.addEventListener('tap', () => log.push('leaf-bubble'));

  const ev = new Event();
  ev.type = 'tap';
  leaf.dispatchEvent(ev);
  assert.deepEqual(log, ['leaf-bubble', 'root-bubble-first', 'root-bubble', 'root-bubble-third']);

  log.length = 0;
  const ev2 = new Event();
  ev2.type = 'tap';
  root.addEventListener(
    'tap',
    (e: any) => {
      log.push('root-capture');
      e.stopPropagation();
    },
    { capture: true }
  );
  root.addEventListener('tap', () => log.push('root-capture-second'), { capture: true });
  mid.addEventListener('tap', () => log.push('mid-capture'), { capture: true });
  leaf.dispatchEvent(ev2);
  assert.deepEqual(log, ['root-capture', 'root-capture-second', 'mid-capture']);
  assert.equal(ev2.cancelBubble, true);
});

test('once listeners are removed after first dispatch', () => {
  const n: any = new mprc.Group();
  let bubbleCount = 0;
  let captureCount = 0;
  const bubble = () => {
    bubbleCount += 1;
  };
  const capture = () => {
    captureCount += 1;
  };
  n.on('tap', bubble, { once: true });
  n.on('tap', capture, { capture: true, once: true });
  for (let i = 0; i < 3; i++) {
    const ev = new Event();
    ev.type = 'tap';
    n.dispatchEvent(ev);
  }
  assert.equal(bubbleCount, 1);
  assert.equal(captureCount, 1);
});

test('removeEventListener only removes first duplicate', () => {
  const n: any = new mprc.Group();
  let count = 0;
  const fn = () => {
    count += 1;
  };
  n.on('tap', fn);
  n.on('tap', fn);
  n.removeEventListener('tap', fn);
  const ev = new Event();
  ev.type = 'tap';
  n.dispatchEvent(ev);
  assert.equal(count, 1);
});

test('once listener does not skip later listeners on the same node', () => {
  const n: any = new mprc.Group();
  const log: string[] = [];
  n.on('tap', () => log.push('once-bubble'), { once: true });
  n.on('tap', () => log.push('normal-bubble'));
  n.on('tap', () => log.push('last-bubble'));
  n.on('tap', () => log.push('once-capture'), { capture: true, once: true });
  n.on('tap', () => log.push('normal-capture'), { capture: true });
  n.on('tap', () => log.push('last-capture'), true);

  const ev = new Event();
  ev.type = 'tap';
  n.dispatchEvent(ev);
  assert.deepEqual(log, ['once-capture', 'normal-capture', 'last-capture', 'once-bubble', 'normal-bubble', 'last-bubble']);

  log.length = 0;
  const ev2 = new Event();
  ev2.type = 'tap';
  n.dispatchEvent(ev2);
  assert.deepEqual(log, ['normal-capture', 'last-capture', 'normal-bubble', 'last-bubble']);
});

test('ancestor listeners receive this bound to the ancestor node', () => {
  const parent: any = new mprc.Group();
  const child: any = new mprc.Group();
  parent.add(child);
  const seen: any[] = [];
  parent.on('tap', function (this: any) {
    seen.push(['parent-bubble', this]);
  });
  parent.on('tap', function (this: any) {
    seen.push(['parent-capture', this]);
  }, true);
  child.on('tap', function (this: any) {
    seen.push(['child-bubble', this]);
  });
  const ev = new Event();
  ev.type = 'tap';
  child.dispatchEvent(ev);
  assert.deepEqual(seen, [
    ['parent-capture', parent],
    ['child-bubble', child],
    ['parent-bubble', parent]
  ]);
});

test('dispatchEvent on listener mutating array and missing type', () => {
  const n: any = new mprc.Group();
  const ev = new Event();
  ev.type = 'none';
  assert.equal(n.dispatchEvent(ev), undefined);
  assert.equal(ev.target, n);
  assert.equal(Object.prototype.hasOwnProperty.call(ev, 'target'), true);
});

test('listener registered with capture boolean is isolated from bubble', () => {
  const n: any = new mprc.Group();
  const log: string[] = [];
  n.on('x', () => log.push('bubble'), false);
  n.on('x', () => log.push('capture'), true);
  const ev = new Event();
  ev.type = 'x';
  n.dispatchEvent(ev);
  assert.deepEqual(log, ['capture', 'bubble']);
});
