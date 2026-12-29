import test from 'node:test';
import assert from 'node:assert/strict';
import mprc from '../src/index';
import { createFakeCtx, createFakeCanvas, installWx, callsOf, callNames } from './helpers/fakeCanvas';

function makeGroup() {
  return new mprc.Group() as any;
}

test('Group add, addChildAt and reordering', () => {
  const a: any = new mprc.Rect(1, 1);
  const b: any = new mprc.Rect(1, 1);
  const c: any = new mprc.Rect(1, 1);
  const g = makeGroup();
  assert.equal(g.children.length, 0);
  assert.equal(g.mouseChildren, true);
  assert.equal(g.add(a, b), undefined);
  assert.deepEqual(g.children, [a, b]);
  assert.equal(a.parent, g);
  assert.equal(b.parent, g);

  const other = makeGroup();
  other.add(c);
  assert.equal(other.add(a), undefined);
  assert.deepEqual(other.children, [c, a]);
  assert.deepEqual(g.children, [b]);
  assert.equal(a.parent, other);

  assert.equal(g.add(b), undefined);
  assert.deepEqual(g.children, [b]);

  const g2 = makeGroup();
  g2.add(a, b, c);
  assert.equal(g2.addChildAt(a, 2), undefined);
  assert.deepEqual(g2.children, [b, c, a]);
  assert.equal(g2.addChildAt(c, 0), undefined);
  assert.deepEqual(g2.children, [c, b, a]);
  const d: any = new mprc.Rect(1, 1);
  assert.equal(g2.addChildAt(d, 1), undefined);
  assert.deepEqual(g2.children, [c, d, b, a]);
  assert.equal(d.parent, g2);
});

test('Group removeChildAt, empty and return values', () => {
  const a: any = new mprc.Rect(1, 1);
  const b: any = new mprc.Rect(1, 1);
  const g = makeGroup();
  g.add(a, b);
  assert.equal(g.removeChildAt(0), undefined);
  assert.deepEqual(g.children, [b]);
  assert.equal(a.parent, null);
  assert.equal(g.removeChildAt(10), undefined);
  assert.deepEqual(g.children, [b]);
  assert.equal(b.parent, g);
  assert.equal(g.removeChildAt(-1), undefined);
  assert.deepEqual(g.children, [b]);
  assert.equal(b.parent, g);
  assert.equal(g.removeChildAt(NaN), undefined);
  assert.deepEqual(g.children, [b]);
  assert.equal(g.removeChildAt(0.5), undefined);
  assert.deepEqual(g.children, [b]);
  assert.equal(b.parent, g);
  assert.equal(g.removeChildAt(0), undefined);
  assert.equal(b.parent, null);
  g.add(a, b);
  assert.equal(g.empty(), undefined);
  assert.equal(g.children.length, 0);
  assert.equal(a.parent, null);
  assert.equal(b.parent, null);
});

test('Group replace normal case and foreign parent rejection', () => {
  const a: any = new mprc.Rect(1, 1);
  const b: any = new mprc.Rect(1, 1);
  const c: any = new mprc.Rect(1, 1);
  const g = makeGroup();
  g.add(a, b, c);
  const replacement: any = new mprc.Rect(2, 2);
  assert.equal(g.replace(replacement, b), undefined);
  assert.deepEqual(g.children, [a, replacement, c]);
  assert.equal(b.parent, null);
  assert.equal(replacement.parent, g);

  const first: any = new mprc.Rect(1, 1);
  const foreignParent = makeGroup();
  const foreign: any = new mprc.Rect(1, 1);
  foreignParent.add(foreign);
  const group2 = makeGroup();
  group2.add(first);
  const x: any = new mprc.Rect(3, 3);
  assert.throws(() => group2.replace(x, foreign), /pre is not a child/);
  assert.deepEqual(group2.children, [first]);
  assert.equal(first.parent, group2);
  assert.deepEqual(foreignParent.children, [foreign]);
  assert.equal(x.parent, null);

  const orphan: any = new mprc.Rect(1, 1);
  assert.throws(() => group2.replace(new mprc.Rect(1, 1), orphan), /pre is not a child/);
  assert.deepEqual(group2.children, [first]);
  assert.equal(first.parent, group2);
});

test('Group remove semantics', () => {
  const a: any = new mprc.Rect(1, 1);
  const b: any = new mprc.Rect(1, 1);
  const c: any = new mprc.Rect(1, 1);
  const g = makeGroup();
  g.add(a, b, c);
  assert.equal(g.remove(null), undefined);
  assert.deepEqual(g.children, [a, b, c]);
  assert.equal(g.remove(a, c), undefined);
  assert.deepEqual(g.children, [b]);
  assert.equal(a.parent, null);
  assert.equal(c.parent, null);
  assert.equal(g.remove(new mprc.Rect(1, 1)), undefined);

  const d: any = new mprc.Rect(1, 1);
  const e: any = new mprc.Rect(1, 1);
  e.id = d.id;
  g.add(d, e);
  g.remove(d);
  assert.deepEqual(g.children, [b]);
  assert.equal(d.parent, null);
  assert.equal(e.parent, null);

  const g2 = makeGroup();
  g2.add(d, e);
  assert.equal(g2.remove(d, null), undefined);
  assert.deepEqual(g2.children, []);
  assert.equal(d.parent, null);
  assert.equal(e.parent, null);

  const x: any = new mprc.Rect(1, 1);
  const y: any = new mprc.Rect(1, 1);
  const z: any = new mprc.Rect(1, 1);
  const g3 = makeGroup();
  g3.add(x, y, z);
  g3.remove(x, y);
  assert.deepEqual(g3.children, [z]);
  assert.equal(x.parent, null);
  assert.equal(y.parent, null);
  assert.equal(z.parent, g3);
});

test('Group destroy empties itself and detaches from parent', () => {
  const root = makeGroup();
  const mid = makeGroup();
  const sibling: any = new mprc.Rect(1, 1);
  const leaf: any = new mprc.Rect(1, 1);
  root.add(mid, sibling);
  mid.add(leaf);
  assert.equal(root.destroy, mprc.Group.prototype.destroy);
  assert.equal(mid.destroy(), undefined);
  assert.deepEqual(mid.children, []);
  assert.equal(mid.parent, null);
  assert.equal(leaf.parent, null);
  assert.deepEqual(root.children, [sibling]);
  assert.equal(sibling.parent, root);
  assert.equal((new mprc.Rect(1, 1) as any).destroy, undefined);

  installWx(2);
  const stage: any = new mprc.Stage(createFakeCanvas().canvas, 100, 200);
  const childGroup = makeGroup();
  const otherChild: any = new mprc.Rect(1, 1);
  const innerLeaf: any = new mprc.Rect(1, 1);
  stage.add(childGroup, otherChild);
  childGroup.add(innerLeaf);
  assert.equal(childGroup.destroy(), undefined);
  assert.deepEqual(childGroup.children, []);
  assert.equal(childGroup.parent, null);
  assert.equal(innerLeaf.parent, null);
  assert.deepEqual(stage.children, [otherChild]);
  assert.equal(otherChild.parent, stage);
});

test('Group destroy with stale parent does not remove a sibling', () => {
  const root = makeGroup();
  const a: any = new mprc.Rect(1, 1);
  const b: any = new mprc.Rect(1, 1);
  root.add(a, b);
  const ghost = makeGroup();
  ghost.parent = root;
  assert.equal(ghost.destroy(), undefined);
  assert.deepEqual(root.children, [a, b]);
  assert.equal(a.parent, root);
  assert.equal(b.parent, root);
  assert.equal(ghost.parent, null);
});

test('Group add with stale old parent does not remove a sibling', () => {
  const oldParent = makeGroup();
  const sibling: any = new mprc.Rect(1, 1);
  oldParent.add(sibling);
  const orphan: any = new mprc.Rect(1, 1);
  orphan.parent = oldParent;
  const target = makeGroup();
  target.add(orphan);
  assert.deepEqual(oldParent.children, [sibling]);
  assert.equal(sibling.parent, oldParent);
  assert.deepEqual(target.children, [orphan]);
  assert.equal(orphan.parent, target);
});

test('checkPointInAABB is inclusive', () => {
  const g = makeGroup();
  assert.equal(g.checkPointInAABB(0, 0, [0, 0, 10, 10]), true);
  assert.equal(g.checkPointInAABB(10, 10, [0, 0, 10, 10]), true);
  assert.equal(g.checkPointInAABB(-1, 0, [0, 0, 10, 10]), false);
  assert.equal(g.checkPointInAABB(0, -1, [0, 0, 10, 10]), false);
  assert.equal(g.checkPointInAABB(11, 0, [0, 0, 10, 10]), false);
  assert.equal(g.checkPointInAABB(0, 11, [0, 0, 10, 10]), false);
});

test('_testHit threshold is alpha > 1', () => {
  const g = makeGroup();
  assert.equal(g._testHit(createFakeCtx({ hitAlpha: 0 }).ctx), false);
  assert.equal(g._testHit(createFakeCtx({ hitAlpha: 1 }).ctx), false);
  assert.equal(g._testHit(createFakeCtx({ hitAlpha: 2 }).ctx), true);
  const fake = createFakeCtx({ hitAlpha: 255 });
  assert.equal(g._testHit(fake.ctx), true);
  assert.deepEqual(fake.calls, [['getImageData', 0, 0, 1, 1]]);
});

test('_getObjectsUnderPoint picks topmost child and records hit ctx sequence', () => {
  const g = makeGroup();
  const lower: any = new mprc.Rect(10, 10, { fillStyle: '#111' });
  const upper: any = new mprc.Rect(4, 5, { fillStyle: '#222' });
  upper.x = 3;
  upper.y = 4;
  g.add(lower, upper);
  const hitCtx = createFakeCtx({ hitAlpha: 255 });
  const result = g._getObjectsUnderPoint(10, 20, hitCtx.ctx);
  assert.equal(result, upper);
  assert.deepEqual(hitCtx.calls, [
    ['=globalAlpha', 1],
    ['setTransform', 1, 0, 0, 1, 3 - 10, 4 - 20],
    ['=fillStyle', '#222'],
    ['fillRect', 0, 0, 4, 5],
    ['getImageData', 0, 0, 1, 1],
    ['setTransform', 1, 0, 0, 1, 0, 0],
    ['clearRect', 0, 0, 2, 2]
  ]);
});

test('_getObjectsUnderPoint returns null when every pixel test misses', () => {
  const g = makeGroup();
  const lower: any = new mprc.Rect(10, 10, { fillStyle: '#111' });
  const upper: any = new mprc.Rect(4, 5, { fillStyle: '#222' });
  g.add(lower, upper);
  const hitCtx = createFakeCtx({ hitAlpha: 0 });
  assert.equal(g._getObjectsUnderPoint(1, 2, hitCtx.ctx), null);
  const fills = callsOf(hitCtx.calls, '=fillStyle').map(c => c[1]);
  assert.deepEqual(fills, ['#222', '#111']);
  assert.equal(callsOf(hitCtx.calls, 'getImageData').length, 2);
  assert.equal(callsOf(hitCtx.calls, 'clearRect').length, 2);
  const resetCount = callsOf(hitCtx.calls, 'setTransform').filter(c => c[1] === 1 && c[2] === 0 && c[3] === 0 && c[4] === 1 && c[5] === 0 && c[6] === 0).length;
  assert.equal(resetCount, 2);
});

test('_getObjectsUnderPoint skips invisible, ignoreHit and failing masks', () => {
  const g = makeGroup();
  const skipped1: any = new mprc.Rect(10, 10, { fillStyle: '#1' });
  skipped1.visible = false;
  const skipped2: any = new mprc.Rect(10, 10, { fillStyle: '#2' });
  skipped2.ignoreHit = true;
  const zeroAlpha: any = new mprc.Rect(10, 10, { fillStyle: '#3' });
  zeroAlpha.alpha = 0;
  const masked: any = new mprc.Rect(10, 10, { fillStyle: '#4' });
  const mask: any = new mprc.Graphics();
  mask.fillStyle('#000').fillRect(0, 0, 1, 1);
  masked.mask = mask;
  const visible: any = new mprc.Rect(2, 2, { fillStyle: '#5' });
  g.add(skipped1, skipped2, zeroAlpha, masked, visible);

  const missAll = createFakeCtx({ hitAlpha: 0 });
  assert.equal(g._getObjectsUnderPoint(0, 0, missAll.ctx), null);
  assert.deepEqual(callsOf(missAll.calls, '=fillStyle').map(c => c[1]), ['#5', '#000', '#000']);
  assert.equal(callsOf(missAll.calls, 'getImageData').length, 2);

  const hitAll = createFakeCtx({ hitAlpha: 255 });
  assert.equal(g._getObjectsUnderPoint(0, 0, hitAll.ctx), visible);
  assert.deepEqual(callsOf(hitAll.calls, '=fillStyle').map(c => c[1]), ['#5']);
  assert.equal(callsOf(hitAll.calls, 'clearRect').length, 1);
});

test('_getObjectsUnderPoint group traversal and mouseChildren flag', () => {
  const outer = makeGroup();
  const inner = makeGroup();
  const deep: any = new mprc.Rect(5, 5, { fillStyle: '#abc' });
  inner.add(deep);
  outer.add(inner);
  const hitCtx = createFakeCtx({ hitAlpha: 255 });
  const result = outer._getObjectsUnderPoint(0, 0, hitCtx.ctx);
  assert.equal(result, deep);
  assert.equal(callsOf(hitCtx.calls, '=fillStyle').length, 1);

  outer.mouseChildren = false;
  const hitCtx2 = createFakeCtx({ hitAlpha: 255 });
  assert.equal(outer._getObjectsUnderPoint(0, 0, hitCtx2.ctx), outer);

  const outer2 = makeGroup();
  outer2.mouseChildren = false;
  const direct: any = new mprc.Rect(5, 5, { fillStyle: '#def' });
  outer2.add(direct);
  const hitCtx3 = createFakeCtx({ hitAlpha: 255 });
  assert.equal(outer2._getObjectsUnderPoint(0, 0, hitCtx3.ctx), outer2);
});

test('_getObjectsUnderPoint hitBox on non-group uses rectangle hit without pixel test or bounds mutation', () => {
  const g = makeGroup();
  const rect: any = new mprc.Rect(5, 5, { fillStyle: '#fed' });
  rect.x = 10;
  rect.y = 10;
  rect.setBounds(1, 2, 3, 4);
  rect.hitBox = [0, 0, 20, 20];
  g.add(rect);

  const miss = createFakeCtx({ hitAlpha: 0 });
  assert.equal(g._getObjectsUnderPoint(0, 0, miss.ctx), null);
  assert.equal(miss.calls.length, 0);
  assert.deepEqual([rect._bounds.x, rect._bounds.y, rect._bounds.width, rect._bounds.height], [1, 2, 3, 4]);

  const hit = createFakeCtx({ hitAlpha: 0 });
  assert.equal(g._getObjectsUnderPoint(15, 15, hit.ctx), rect);
  assert.equal(hit.calls.length, 0);
  assert.equal(g._getObjectsUnderPoint(30, 30, createFakeCtx({ hitAlpha: 0 }).ctx), rect);
  assert.deepEqual([rect._bounds.x, rect._bounds.y, rect._bounds.width, rect._bounds.height], [1, 2, 3, 4]);

  const missOutside = createFakeCtx({ hitAlpha: 255 });
  assert.equal(g._getObjectsUnderPoint(100, 100, missOutside.ctx), null);
  assert.equal(missOutside.calls.length, 0);
});

test('_getObjectsUnderPoint hitBox on group returns group when child misses', () => {
  const g = makeGroup();
  const sub = makeGroup();
  const leaf: any = new mprc.Rect(2, 2, { fillStyle: '#777' });
  sub.add(leaf);
  sub.hitBox = [0, 0, 10, 10];
  g.add(sub);

  const miss = createFakeCtx({ hitAlpha: 0 });
  assert.equal(g._getObjectsUnderPoint(5, 5, miss.ctx), sub);
  assert.equal(callsOf(miss.calls, 'fillStyle').length, 0);

  const hit = createFakeCtx({ hitAlpha: 255 });
  assert.equal(g._getObjectsUnderPoint(5, 5, hit.ctx), leaf);

  const outer = makeGroup();
  const sub2 = makeGroup();
  const leaf2: any = new mprc.Rect(2, 2, { fillStyle: '#888' });
  sub2.add(leaf2);
  sub2.hitBox = [0, 0, 10, 10];
  outer.mouseChildren = false;
  outer.add(sub2);
  assert.equal(outer._getObjectsUnderPoint(5, 5, createFakeCtx({ hitAlpha: 0 }).ctx), outer);
  assert.equal(outer._getObjectsUnderPoint(5, 5, createFakeCtx({ hitAlpha: 255 }).ctx), outer);
});

test('_getObjectsUnderPoint handles null hit context safely', () => {
  const g = makeGroup();
  const plain: any = new mprc.Rect(10, 10, { fillStyle: '#111' });
  g.add(plain);
  assert.equal(g._getObjectsUnderPoint(5, 5, null), null);
  assert.equal(g._testMask(plain, 5, 5, null), true);

  const maskedGroup = makeGroup();
  const mask: any = new mprc.Graphics();
  mask.fillStyle('#000').fillRect(0, 0, 5, 5);
  maskedGroup.mask = mask;
  assert.equal(maskedGroup._testMask(maskedGroup, 1, 1, null), false);
  assert.equal(maskedGroup._getObjectsUnderPoint(1, 1, null), null);

  const maskedChildGroup = makeGroup();
  const maskedChild: any = new mprc.Rect(5, 5, { fillStyle: '#222' });
  maskedChild.mask = mask;
  maskedChildGroup.add(maskedChild);
  assert.equal(maskedChildGroup._getObjectsUnderPoint(1, 1, null), null);

  const boxGroup = makeGroup();
  const box: any = new mprc.Rect(5, 5, { fillStyle: '#333' });
  box.x = 10;
  box.y = 10;
  box.hitBox = [0, 0, 20, 20];
  boxGroup.add(box);
  assert.equal(boxGroup._getObjectsUnderPoint(15, 15, null), box);
  assert.equal(boxGroup._getObjectsUnderPoint(0, 0, null), null);

  const groupBoxParent = makeGroup();
  const groupBox = makeGroup();
  groupBox.hitBox = [0, 0, 10, 10];
  groupBoxParent.add(groupBox);
  assert.equal(groupBoxParent._getObjectsUnderPoint(5, 5, null), groupBox);
  assert.equal(groupBoxParent._getObjectsUnderPoint(50, 50, null), null);
});

test('_getObjectsUnderPoint uses concatenated alpha and matrix offset', () => {
  const g = makeGroup();
  g.alpha = 0.5;
  g.x = 7;
  const rect: any = new mprc.Rect(3, 3, { fillStyle: '#123' });
  rect.alpha = 0.5;
  rect.x = 2;
  rect.scaleX = 2;
  rect.scaleY = 4;
  g.add(rect);
  const hitCtx = createFakeCtx({ hitAlpha: 255 });
  assert.equal(g._getObjectsUnderPoint(11, 13, hitCtx.ctx), rect);
  assert.deepEqual(callsOf(hitCtx.calls, '=globalAlpha')[0], ['=globalAlpha', 0.25]);
  assert.deepEqual(callsOf(hitCtx.calls, 'setTransform')[0], ['setTransform', 2, 0, 0, 4, 9 - 11, 0 - 13]);
});

test('_testMask sequence when mask hits and when mask misses', () => {
  const g = makeGroup();
  const mask: any = new mprc.Graphics();
  mask.x = 3;
  mask.fillStyle('#000').fillRect(0, 0, 5, 5);
  g.mask = mask;
  const child: any = new mprc.Rect(2, 2, { fillStyle: '#456' });
  g.add(child);

  const hitCtx = createFakeCtx({ hitAlpha: 255 });
  assert.equal(g._testMask(g, 4, 6, hitCtx.ctx), true);
  assert.deepEqual(hitCtx.calls, [
    ['beginPath'],
    ['setTransform', 1, 0, 0, 1, 3 - 4, 0 - 6],
    ['=fillStyle', '#000'],
    ['fillRect', 0, 0, 5, 5],
    ['=fillStyle', '#000'],
    ['fill'],
    ['getImageData', 0, 0, 1, 1],
    ['setTransform', 1, 0, 0, 1, 0, 0],
    ['clearRect', 0, 0, 2, 2]
  ]);

  const missCtx = createFakeCtx({ hitAlpha: 0 });
  assert.equal(g._testMask(g, 4, 6, missCtx.ctx), false);
  assert.deepEqual(callNames(missCtx.calls), [
    'beginPath',
    'setTransform',
    '=fillStyle',
    'fillRect',
    '=fillStyle',
    'fill',
    'getImageData',
    'setTransform',
    'clearRect'
  ]);

  const noMask = makeGroup();
  const unusedCtx = createFakeCtx();
  assert.equal(noMask._testMask(noMask, 0, 0, unusedCtx.ctx), true);
  assert.deepEqual(unusedCtx.calls, []);
  assert.equal(noMask._testMask(noMask, 0, 0, null), true);
});

test('Group mask is tested before children in _getObjectsUnderPoint', () => {
  const g = makeGroup();
  const mask: any = new mprc.Graphics();
  mask.fillStyle('#000').fillRect(0, 0, 5, 5);
  g.mask = mask;
  const child: any = new mprc.Rect(2, 2, { fillStyle: '#888' });
  g.add(child);

  const miss = createFakeCtx({ hitAlpha: 0 });
  assert.equal(g._getObjectsUnderPoint(1, 1, miss.ctx), null);
  assert.equal(callsOf(miss.calls, 'fillRect').length, 1);
  assert.ok(!callsOf(miss.calls, '=fillStyle').some(c => c[1] === '#888'));

  const hit = createFakeCtx({ hitAlpha: 255 });
  assert.equal(g._getObjectsUnderPoint(1, 1, hit.ctx), child);
  assert.ok(callsOf(hit.calls, '=fillStyle').some(c => c[1] === '#888'));
});

test('_getObjectsUnderPoint does not call getConcatenatedDisplayProps', () => {
  const outer = makeGroup();
  outer.x = 5;
  outer.alpha = 0.5;
  const inner = makeGroup();
  inner.x = 3;
  inner.alpha = 0.5;
  const mask: any = new mprc.Graphics();
  mask.fillStyle('#000').fillRect(0, 0, 20, 20);
  inner.mask = mask;
  const boxed: any = new mprc.Rect(4, 4, { fillStyle: '#abc' });
  boxed.x = 2;
  boxed.hitBox = [0, 0, 10, 10];
  const fixed: any = new mprc.Rect(3, 3, { fillStyle: '#def' });
  fixed.x = 1;
  fixed.y = 2;
  fixed.fixed = true;
  inner.add(boxed, fixed);
  outer.add(inner);
  const proto = Object.getPrototypeOf(mprc.Group.prototype) as any;
  const original = proto.getConcatenatedDisplayProps;
  let calls = 0;
  proto.getConcatenatedDisplayProps = function (this: any, ...args: any[]) {
    calls += 1;
    return original.apply(this, args);
  };
  try {
    fixed.ignoreHit = true;
    const boxHit = createFakeCtx({ hitAlpha: 255 });
    assert.equal(outer._getObjectsUnderPoint(12, 5, boxHit.ctx), boxed);
    fixed.ignoreHit = false;
    const fixedHit = createFakeCtx({ hitAlpha: 255 });
    assert.equal(outer._getObjectsUnderPoint(1, 2, fixedHit.ctx), fixed);
  } finally {
    proto.getConcatenatedDisplayProps = original;
  }
  assert.equal(calls, 0);
});

test('_getObjectsUnderPoint tests nested group mask once and keeps fixed render coords and alpha', () => {
  const outer = makeGroup();
  outer.x = 10;
  outer.y = 20;
  outer.scaleX = 2;
  outer.scaleY = 2;
  outer.alpha = 0.5;
  const inner = makeGroup();
  inner.x = 5;
  inner.y = 6;
  inner.scaleX = 3;
  inner.scaleY = 3;
  inner.alpha = 0.5;
  const mask: any = new mprc.Graphics();
  mask.fillStyle('#000').fillRect(0, 0, 1, 1);
  let maskRenders = 0;
  const originalRender = mask.render;
  mask.render = function (ctx: any) {
    maskRenders += 1;
    return originalRender.call(this, ctx);
  };
  inner.mask = mask;
  const fixed: any = new mprc.Rect(4, 5, { fillStyle: '#abc' });
  fixed.x = 1;
  fixed.y = 2;
  fixed.fixed = true;
  fixed.alpha = 0.5;
  inner.add(fixed);
  outer.add(inner);
  const hitCtx = createFakeCtx({ hitAlpha: 255 });
  assert.equal(outer._getObjectsUnderPoint(2, 2, hitCtx.ctx), fixed);
  assert.equal(maskRenders, 1);
  assert.deepEqual(callsOf(hitCtx.calls, '=globalAlpha').map(c => c[1]), [0.125]);
  assert.deepEqual(
    callsOf(hitCtx.calls, 'setTransform').map(c => c.slice(1)),
    [
      [2, 0, 0, 2, 10 - 2, 20 - 2],
      [1, 0, 0, 1, 0, 0],
      [1, 0, 0, 1, 1 - 2, 2 - 2],
      [1, 0, 0, 1, 0, 0]
    ]
  );
});

test('_getObjectsUnderPoint hitBox uses cumulative matrix for nested and fixed nodes without mutating bounds', () => {
  const outer = makeGroup();
  outer.x = 10;
  outer.y = 20;
  outer.scaleX = 2;
  outer.scaleY = 2;
  const inner = makeGroup();
  inner.x = 5;
  inner.y = 6;
  inner.scaleX = 3;
  inner.scaleY = 3;
  const boxed: any = new mprc.Rect(2, 2, { fillStyle: '#abc' });
  boxed.x = 4;
  boxed.y = 5;
  boxed.hitBox = [0, 0, 10, 10];
  boxed.setBounds(7, 8, 9, 10);
  const fixed: any = new mprc.Rect(3, 3, { fillStyle: '#def' });
  fixed.x = 1;
  fixed.y = 2;
  fixed.fixed = true;
  fixed.hitBox = [0, 0, 5, 5];
  inner.add(boxed, fixed);
  outer.add(inner);

  const inside = createFakeCtx({ hitAlpha: 255 });
  assert.equal(outer._getObjectsUnderPoint(50, 70, inside.ctx), boxed);
  assert.equal(inside.calls.length, 0);
  const edge = createFakeCtx({ hitAlpha: 255 });
  assert.equal(outer._getObjectsUnderPoint(44, 62, edge.ctx), boxed);
  assert.equal(edge.calls.length, 0);
  const outside = createFakeCtx({ hitAlpha: 255 });
  assert.equal(outer._getObjectsUnderPoint(43, 62, outside.ctx), null);
  assert.equal(outside.calls.length, 0);
  const fixedHit = createFakeCtx({ hitAlpha: 255 });
  assert.equal(outer._getObjectsUnderPoint(2, 2, fixedHit.ctx), fixed);
  assert.equal(fixedHit.calls.length, 0);
  assert.deepEqual(
    [boxed._bounds.x, boxed._bounds.y, boxed._bounds.width, boxed._bounds.height],
    [7, 8, 9, 10]
  );
});
