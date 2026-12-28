import test from 'node:test';
import assert from 'node:assert/strict';
import Matrix2D from '../src/geom/matrix2d';
import Rectangle from '../src/geom/rectangle';
import DisplayProps from '../src/geom/displayProps';
import UID from '../src/utils/uid';

function close(actual: number, expected: number, eps = 1e-10) {
  assert.ok(Math.abs(actual - expected) <= eps, `${actual} != ${expected}`);
}

function mat(m: any) {
  return [m.a, m.b, m.c, m.d, m.tx, m.ty];
}

test('Matrix2D defaults and setValues', () => {
  assert.deepEqual(mat(new Matrix2D()), [1, 0, 0, 1, 0, 0]);
  assert.deepEqual(mat(new Matrix2D(2, 3, 4, 5, 6, 7)), [2, 3, 4, 5, 6, 7]);
  const m = new Matrix2D();
  assert.equal(m.setValues(0, undefined, undefined, 0, 0, undefined), m);
  assert.deepEqual(mat(m), [0, 0, 0, 0, 0, 0]);
  assert.equal(m.setValues(null as any, null as any, null as any, null as any, null as any, null as any), m);
  assert.deepEqual(mat(m), [1, 0, 0, 1, 0, 0]);
  assert.equal(Matrix2D.DEG_TO_RAD, Math.PI / 180);
  assert.equal((Matrix2D as any).identity.isIdentity(), true);
});

test('Matrix2D append and prepend', () => {
  const base = new Matrix2D(2, 3, 4, 5, 6, 7);
  const next = new Matrix2D(1, 2, 3, 4, 5, 6);
  const appended = base.clone().append(1, 2, 3, 4, 5, 6);
  assert.deepEqual(mat(appended), [2 * 1 + 4 * 2, 3 * 1 + 5 * 2, 2 * 3 + 4 * 4, 3 * 3 + 5 * 4, 2 * 5 + 4 * 6 + 6, 3 * 5 + 5 * 6 + 7]);
  const prepended = base.clone().prepend(1, 2, 3, 4, 5, 6);
  assert.deepEqual(mat(prepended), [1 * 2 + 3 * 3, 2 * 2 + 4 * 3, 1 * 4 + 3 * 5, 2 * 4 + 4 * 5, 1 * 6 + 3 * 7 + 5, 2 * 6 + 4 * 7 + 6]);
  assert.deepEqual(mat(base.clone().appendMatrix(next)), mat(appended));
  assert.deepEqual(mat(base.clone().prependMatrix(next)), mat(prepended));
});

test('Matrix2D identity path when append receives identity', () => {
  const m = new Matrix2D(2, 3, 4, 5, 6, 7);
  m.append(1, 0, 0, 1, 2, 3);
  assert.deepEqual(mat(m), [2, 3, 4, 5, 22, 28]);
});

test('Matrix2D appendTransform and prependTransform', () => {
  const m = new Matrix2D();
  m.appendTransform(10, 20, 2, 3, 90, 0, 0, 0, 0);
  close(m.a, 0);
  close(m.b, 2);
  close(m.c, -3);
  close(m.d, 0);
  close(m.tx, 10);
  close(m.ty, 20);

  const withReg = new Matrix2D();
  withReg.appendTransform(10, 20, 2, 3, 90, 0, 0, 4, 5);
  close(withReg.tx, 10 - (4 * withReg.a + 5 * withReg.c));
  close(withReg.ty, 20 - (4 * withReg.b + 5 * withReg.d));

  const skewed = new Matrix2D();
  skewed.appendTransform(0, 0, 1, 1, 0, 30, 45, 0, 0);
  const manual = new Matrix2D();
  manual
    .append(Math.cos((45 * Math.PI) / 180), Math.sin((45 * Math.PI) / 180), -Math.sin((30 * Math.PI) / 180), Math.cos((30 * Math.PI) / 180), 0, 0)
    .append(1, 0, 0, 1, 0, 0);
  close(skewed.a, manual.a);
  close(skewed.b, manual.b);
  close(skewed.c, manual.c);
  close(skewed.d, manual.d);

  const noRotation = new Matrix2D();
  noRotation.appendTransform(5, 6, 2, 4, 360, 0, 0, 0, 0);
  assert.deepEqual(mat(noRotation), [2, 0, 0, 4, 5, 6]);

  const p1 = new Matrix2D(2, 0, 0, 2, 0, 0);
  p1.prependTransform(3, 4, 1, 1, 0, 0, 0, 0, 0);
  assert.deepEqual(mat(p1), [2, 0, 0, 2, 3, 4]);

  const p2 = new Matrix2D(2, 0, 0, 2, 0, 0);
  p2.prependTransform(3, 4, 1, 1, 0, 0, 0, 1, 2);
  assert.deepEqual(mat(p2), [2, 0, 0, 2, 2, 2]);

  const p3 = new Matrix2D(2, 0, 0, 2, 0, 0);
  p3.prependTransform(0, 0, 1, 1, 0, 0, 0, 1, 2);
  assert.deepEqual(mat(p3), [2, 0, 0, 2, -1, -2]);
});

test('Matrix2D rotate, skew, scale, translate', () => {
  const r = new Matrix2D().rotate(90);
  close(r.a, 0);
  close(r.b, 1);
  close(r.c, -1);
  close(r.d, 0);
  const s = new Matrix2D().skew(45, 0);
  close(s.c, -Math.SQRT1_2);
  close(s.d, Math.SQRT1_2);
  close(s.a, 1);
  close(s.b, 0);
  const scaled = new Matrix2D(2, 3, 4, 5, 6, 7).scale(2, 3);
  assert.deepEqual(mat(scaled), [4, 6, 12, 15, 6, 7]);
  const translated = new Matrix2D(2, 3, 4, 5, 6, 7).translate(2, 3);
  assert.deepEqual(mat(translated), [2, 3, 4, 5, 6 + (2 * 2 + 4 * 3), 7 + (3 * 2 + 5 * 3)]);
});

test('Matrix2D identity, invert, isIdentity, equals, copy, clone', () => {
  const m = new Matrix2D(2, 3, 4, 5, 6, 7);
  const inv = m.clone().invert();
  const prod = m.clone().appendMatrix(inv);
  close(prod.a, 1);
  close(prod.b, 0);
  close(prod.c, 0);
  close(prod.d, 1);
  close(prod.tx, 0);
  close(prod.ty, 0);
  assert.equal(new Matrix2D().isIdentity(), true);
  assert.equal(m.isIdentity(), false);
  assert.equal(m.equals(new Matrix2D(2, 3, 4, 5, 6, 7)), true);
  assert.equal(m.equals(new Matrix2D()), false);
  const copied = new Matrix2D().copy(m);
  assert.notEqual(copied, m);
  assert.deepEqual(mat(copied), mat(m));
  const cloned = m.clone();
  assert.notEqual(cloned, m);
  assert.deepEqual(mat(cloned), mat(m));
  const same = m.identity();
  assert.equal(same, m);
  assert.equal(m.isIdentity(), true);
  assert.equal(m.toString(), '[Matrix2D (a=1 b=0 c=0 d=1 tx=0 ty=0)]');
});

test('Matrix2D transformPoint and decompose', () => {
  const p = new Matrix2D(2, 3, 4, 5, 6, 7).transformPoint(1, 2);
  assert.deepEqual({ x: p.x, y: p.y }, { x: 1 * 2 + 2 * 4 + 6, y: 1 * 3 + 2 * 5 + 7 });
  const target = { a: 1 };
  const out = new Matrix2D(2, 0, 0, 3, 4, 5).transformPoint(1, 1, target);
  assert.equal(out, target);
  assert.equal((out as any).a, 1);
  const d = new Matrix2D().appendTransform(10, 20, 2, 3, 30, 0, 0, 0, 0).decompose({});
  close(d.x, 10);
  close(d.y, 20);
  close(d.scaleX, 2);
  close(d.scaleY, 3);
  close(d.rotation, 30);
  assert.equal(d.skewX, 0);
  assert.equal(d.skewY, 0);
  const d2 = new Matrix2D(1, 0, -0.5, 1, 0, 0).decompose();
  close(d2.skewX, Math.atan2(0.5, 1) / (Math.PI / 180));
  close(d2.skewY, 0);
  const d3 = new Matrix2D().decompose();
  assert.equal(d3.rotation, undefined);
  assert.equal(Object.is(d3.skewX, -0), true);
  assert.equal(d3.skewY, 0);
});

test('Rectangle setValues, extend, copy, contains, isEmpty, clone', () => {
  const r = new Rectangle();
  assert.deepEqual([r.x, r.y, r.width, r.height], [0, 0, 0, 0]);
  assert.equal(r.setValues(1, 2, 3, 4), r);
  assert.deepEqual([r.x, r.y, r.width, r.height], [1, 2, 3, 4]);
  const e = new Rectangle(10, 10, 5, 5);
  e.extend(0, 12, 3, 4);
  assert.deepEqual([e.x, e.y, e.width, e.height], [0, 10, 15, 6]);
  e.extend(100, 100, undefined as any, undefined as any);
  assert.deepEqual([e.x, e.y, e.width, e.height], [0, 10, 100, 90]);
  assert.equal(new Rectangle(0, 0, 10, 10).contains(0, 0, 10, 10), true);
  assert.equal(new Rectangle(0, 0, 10, 10).contains(-1, 0, 1, 1), false);
  assert.equal(new Rectangle(0, 0, 10, 10).contains(1, 1), true);
  assert.equal(new Rectangle(0, 0, 0, 10).isEmpty(), true);
  assert.equal(new Rectangle(0, 0, 10, 10).isEmpty(), false);
  const copy = new Rectangle().copy(e);
  assert.deepEqual([copy.x, copy.y, copy.width, copy.height], [0, 10, 100, 90]);
  const clone = e.clone();
  assert.notEqual(clone, e);
  assert.deepEqual([clone.x, clone.y, clone.width, clone.height], [0, 10, 100, 90]);
});

test('DisplayProps defaults and setValue', () => {
  const d = new DisplayProps();
  assert.equal(d.visible, true);
  assert.equal(d.alpha, 1);
  assert.equal(d.shadow, null);
  assert.equal(d.compositeOperation, null);
  assert.equal(d.matrix.isIdentity(), true);
  const shadow = { color: 'red', offsetX: 1, offsetY: 2, blur: 3 };
  assert.equal(d.setValue(false, 0.5, shadow, 'lighter'), d);
  assert.equal(d.visible, false);
  assert.equal(d.alpha, 0.5);
  assert.equal(d.shadow, shadow);
  assert.equal(d.compositeOperation, 'lighter');
  assert.equal(d.setValue(undefined, undefined, undefined, undefined, new Matrix2D(2, 0, 0, 2, 1, 1)), d);
  assert.equal(d.visible, true);
  assert.equal(d.alpha, 1);
  assert.equal(d.matrix.isIdentity(), false);
  const auto = d.setValue();
  assert.equal(d.matrix, auto.matrix);
  assert.equal(auto.matrix.isIdentity(), true);
});

test('DisplayProps append and prepend semantics', () => {
  const shadowA = { color: 'a', offsetX: 0, offsetY: 0, blur: 0 };
  const shadowB = { color: 'b', offsetX: 0, offsetY: 0, blur: 0 };
  const append = new DisplayProps();
  append.append(false, 0.5, shadowA as any, 'lighter');
  assert.equal(append.visible, false);
  assert.equal(append.alpha, 0.5);
  assert.equal(append.shadow, shadowA);
  assert.equal(append.compositeOperation, 'lighter');
  append.append(true, 0.5, shadowB as any, null as any);
  assert.equal(append.visible, false);
  assert.equal(append.alpha, 0.25);
  assert.equal(append.shadow, shadowB);
  assert.equal(append.compositeOperation, 'lighter');

  const prepend = new DisplayProps();
  prepend.prepend(true, 0.5, shadowA, 'lighter');
  prepend.prepend(true, 0.5, shadowB, 'source-over');
  assert.equal(prepend.visible, true);
  assert.equal(prepend.alpha, 0.25);
  assert.equal(prepend.shadow, shadowA);
  assert.equal(prepend.compositeOperation, 'lighter');

  const appM = new DisplayProps();
  appM.append(true, 1, undefined as any, undefined as any, new Matrix2D(1, 0, 0, 1, 10, 0));
  appM.append(true, 1, undefined as any, undefined as any, new Matrix2D(1, 0, 0, 1, 0, 20));
  assert.deepEqual(mat(appM.matrix), [1, 0, 0, 1, 10, 20]);

  const preM = new DisplayProps();
  preM.prepend(true, 1, null as any, null as any, new Matrix2D(1, 0, 0, 1, 10, 0));
  preM.prepend(true, 1, null as any, null as any, new Matrix2D(1, 0, 0, 1, 0, 20));
  assert.deepEqual(mat(preM.matrix), [1, 0, 0, 1, 10, 20]);

  const combined = new DisplayProps();
  combined.append(true, 1, shadowA as any, 'a', new Matrix2D(1, 0, 0, 1, 1, 0));
  combined.prepend(true, 1, shadowB, 'b', new Matrix2D(1, 0, 0, 1, 0, 1));
  assert.deepEqual(mat(combined.matrix), [1, 0, 0, 1, 1, 1]);
  assert.equal(combined.shadow, shadowA);
  assert.equal(combined.compositeOperation, 'a');

  const identity = new DisplayProps(false, 0, shadowA as any, 'x');
  assert.equal(identity.identity(), identity);
  assert.equal(identity.visible, true);
  assert.equal(identity.alpha, 1);
  assert.equal(identity.shadow, null);
  assert.equal(identity.compositeOperation, null);
  assert.equal(identity.matrix.isIdentity(), true);
});

test('UID is a shared incrementing counter object', () => {
  assert.deepEqual(Object.keys(UID), ['_nextID', 'get']);
  const first = UID.get();
  const second = UID.get();
  assert.equal(second, first + 1);
  assert.equal(UID._nextID, second + 1);
});
