import test from 'node:test';
import assert from 'node:assert/strict';
import mprc from '../src/index';
import Shape from '../src/node/shape/shape';
import { createFakeCtx, createFakeCanvas, callNames } from './helpers/fakeCanvas';

test('Graphics command chaining records commands and clear empties cmds', () => {
  const g: any = new mprc.Graphics();
  const methods = [
    'clearRect',
    'rect',
    'setLineDash',
    'strokeRect',
    'fillRect',
    'beginPath',
    'arc',
    'closePath',
    'fillStyle',
    'fill',
    'strokeStyle',
    'lineWidth',
    'lineCap',
    'lineDashOffset',
    'lineJoin',
    'miterLimit',
    'stroke',
    'moveTo',
    'lineTo',
    'bezierCurveTo',
    'quadraticCurveTo',
    'createRadialGradient',
    'createLinearGradient',
    'addColorStop',
    'fillGradient',
    'arcTo'
  ];
  for (const name of methods) {
    assert.equal(typeof g[name], 'function', name);
  }
  assert.equal(g.beginPath(), g);
  assert.equal(g.moveTo(1, 2), g);
  assert.equal(g.lineTo(3, 4), g);
  assert.equal(g.fillStyle('#fff'), g);
  assert.equal(g.fillGradient('ignored', 1), g);
  assert.equal(g.clear(), g);
  assert.deepEqual(g.cmds, []);
  g.rect(1, 2, 3, 4);
  assert.equal(g.cmds.length, 1);
  assert.equal(g.cmds[0][0], 'rect');
  assert.deepEqual(Array.from(g.cmds[0][1]), [1, 2, 3, 4]);
  assert.equal(Object.prototype.toString.call(g.cmds[0][1]), '[object Arguments]');
  assert.equal(g.render === mprc.Graphics.prototype.render, true);
});

test('Graphics render applies styles and forwards canvas methods', () => {
  const fake = createFakeCtx();
  const g: any = new mprc.Graphics();
  g
    .fillStyle('#010203')
    .strokeStyle('#040506')
    .lineWidth(3)
    .lineCap('round')
    .lineDashOffset(2)
    .lineJoin('bevel')
    .miterLimit(8)
    .setLineDash([1, 2])
    .beginPath()
    .moveTo(0, 0)
    .lineTo(10, 0)
    .arcTo(10, 0, 10, 10, 2)
    .quadraticCurveTo(5, 5, 0, 10)
    .bezierCurveTo(1, 2, 3, 4, 5, 6)
    .rect(1, 1, 2, 2)
    .arc(0, 0, 3, 0, 1)
    .closePath()
    .stroke()
    .fill()
    .fillRect(1, 2, 3, 4)
    .strokeRect(5, 6, 7, 8)
    .clearRect(9, 10, 11, 12);
  g.render(fake.ctx);
  assert.deepEqual(fake.calls, [
    ['=fillStyle', '#010203'],
    ['=strokeStyle', '#040506'],
    ['=lineWidth', 3],
    ['=lineCap', 'round'],
    ['=lineDashOffset', 2],
    ['=lineJoin', 'bevel'],
    ['=miterLimit', 8],
    ['setLineDash', [1, 2]],
    ['beginPath'],
    ['moveTo', 0, 0],
    ['lineTo', 10, 0],
    ['arcTo', 10, 0, 10, 10, 2],
    ['quadraticCurveTo', 5, 5, 0, 10],
    ['bezierCurveTo', 1, 2, 3, 4, 5, 6],
    ['rect', 1, 1, 2, 2],
    ['arc', 0, 0, 3, 0, 1],
    ['closePath'],
    ['stroke'],
    ['fill'],
    ['fillRect', 1, 2, 3, 4],
    ['strokeRect', 5, 6, 7, 8],
    ['clearRect', 9, 10, 11, 12]
  ]);
});

test('Graphics gradient command round trip', () => {
  const fake = createFakeCtx();
  const g: any = new mprc.Graphics();
  g.createLinearGradient(0, 0, 10, 0).addColorStop(0, 'red').addColorStop(1, 'blue').fillGradient('dropped').fill();
  assert.equal(g.cmds.length, 5);
  assert.deepEqual(g.cmds[3], ['fillGradient']);
  g.render(fake.ctx);
  assert.deepEqual(fake.calls, [
    ['createLinearGradient', 0, 0, 10, 0],
    ['gradient.addColorStop', 1, 0, 'red'],
    ['gradient.addColorStop', 1, 1, 'blue'],
    [
      '=fillStyle',
      {
        __kind: 'gradient',
        id: 1,
        method: 'createLinearGradient',
        args: [0, 0, 10, 0],
        stops: [
          [0, 'red'],
          [1, 'blue']
        ]
      }
    ],
    ['fill']
  ]);
  assert.equal(g.currentGradient.method, 'createLinearGradient');
  assert.equal(g.currentGradient.stops.length, 2);
});

test('Graphics radial gradient and clear keep currentGradient', () => {
  const fake = createFakeCtx();
  const g: any = new mprc.Graphics();
  g.createRadialGradient(0, 0, 1, 0, 0, 5).addColorStop(0.5, 'green').fillGradient();
  g.render(fake.ctx);
  assert.equal(g.currentGradient.id, 1);
  assert.equal(g.currentGradient.method, 'createRadialGradient');
  g.clear();
  assert.deepEqual(g.cmds, []);
  assert.equal(g.currentGradient.id, 1);
  assert.deepEqual(fake.calls[0], ['createRadialGradient', 0, 0, 1, 0, 0, 5]);
});

test('Graphics addColorStop without gradient does nothing during render', () => {
  const fake = createFakeCtx();
  const g: any = new mprc.Graphics();
  g.addColorStop(0, 'red').fillGradient();
  g.render(fake.ctx);
  assert.deepEqual(fake.calls, [['=fillStyle', null]]);
});

test('Rect draw variants', () => {
  const fillFake = createFakeCtx();
  (new mprc.Rect(10, 20, { fillStyle: 'red' }) as any).render(fillFake.ctx);
  assert.deepEqual(fillFake.calls, [
    ['=fillStyle', 'red'],
    ['fillRect', 0, 0, 10, 20]
  ]);

  const strokeFake = createFakeCtx();
  (new mprc.Rect(10, 20, { strokeStyle: 'blue', lineWidth: 3 }) as any).render(strokeFake.ctx);
  assert.deepEqual(strokeFake.calls, [
    ['=strokeStyle', 'blue'],
    ['=lineWidth', 3],
    ['strokeRect', 0, 0, 10, 20]
  ]);

  const bothFake = createFakeCtx();
  (new mprc.Rect(10, 20, { fillStyle: 'red', strokeStyle: 'blue', lineWidth: '2' }) as any).render(bothFake.ctx);
  assert.deepEqual(bothFake.calls, [
    ['=fillStyle', 'red'],
    ['fillRect', 0, 0, 10, 20],
    ['=strokeStyle', 'blue'],
    ['strokeRect', 0, 0, 10, 20]
  ]);

  const emptyFake = createFakeCtx();
  const rect: any = new mprc.Rect(10, 20);
  assert.deepEqual(rect.option, {});
  rect.render(emptyFake.ctx);
  assert.deepEqual(emptyFake.calls, []);
  assert.deepEqual(rect.cmds.map((c: any) => c[0]), []);
});

test('Circle draw variants and order', () => {
  const fillFake = createFakeCtx();
  const circle: any = new mprc.Circle(5, { fillStyle: 'red' });
  assert.equal(circle.r, 5);
  assert.equal(circle._dp, Math.PI * 2);
  circle.render(fillFake.ctx);
  assert.deepEqual(fillFake.calls, [
    ['beginPath'],
    ['arc', 0, 0, 5, 0, Math.PI * 2, false],
    ['=fillStyle', 'red'],
    ['fill']
  ]);

  const strokeFake = createFakeCtx();
  (new mprc.Circle(5, { strokeStyle: '#000', lineWidth: 0 }) as any).render(strokeFake.ctx);
  assert.deepEqual(strokeFake.calls, [
    ['beginPath'],
    ['arc', 0, 0, 5, 0, Math.PI * 2, false],
    ['=lineWidth', 0],
    ['=strokeStyle', '#000'],
    ['stroke']
  ]);

  const bothFake = createFakeCtx();
  (new mprc.Circle(2, { fillStyle: 'red', strokeStyle: 'blue', lineWidth: 1 }) as any).render(bothFake.ctx);
  assert.deepEqual(bothFake.calls, [
    ['beginPath'],
    ['arc', 0, 0, 2, 0, Math.PI * 2, false],
    ['=lineWidth', 1],
    ['=strokeStyle', 'blue'],
    ['stroke'],
    ['=fillStyle', 'red'],
    ['fill']
  ]);
});

test('Ellipse draw uses bezier kappa path', () => {
  const w = 10;
  const h = 20;
  const k = 0.5522848;
  const ox = (w / 2) * k;
  const oy = (h / 2) * k;
  const xe = w;
  const ye = h;
  const xm = w / 2;
  const ym = h / 2;
  const fake = createFakeCtx();
  const ellipse: any = new mprc.Ellipse(w, h, { fillStyle: 'red', strokeStyle: 'blue', lineWidth: 2 });
  ellipse.render(fake.ctx);
  assert.deepEqual(fake.calls, [
    ['beginPath'],
    ['moveTo', 0, ym],
    ['bezierCurveTo', 0, ym - oy, xm - ox, 0, xm, 0],
    ['bezierCurveTo', xm + ox, 0, xe, ym - oy, xe, ym],
    ['bezierCurveTo', xe, ym + oy, xm + ox, ye, xm, ye],
    ['bezierCurveTo', xm - ox, ye, 0, ym + oy, 0, ym],
    ['=lineWidth', 2],
    ['=strokeStyle', 'blue'],
    ['stroke'],
    ['=fillStyle', 'red'],
    ['fill']
  ]);
  const emptyFake = createFakeCtx();
  (new mprc.Ellipse(10, 20) as any).render(emptyFake.ctx);
  assert.deepEqual(emptyFake.calls.map(c => c[0]), ['beginPath', 'moveTo', 'bezierCurveTo', 'bezierCurveTo', 'bezierCurveTo', 'bezierCurveTo']);
});

test('RoundedRect draw variants', () => {
  const fake = createFakeCtx();
  const rr: any = new mprc.RoundedRect(20, 10, 4, { fillStyle: 'red', strokeStyle: 'blue' });
  assert.deepEqual(rr.option, { lineWidth: 1, lt: true, rt: true, lb: true, rb: true, fillStyle: 'red', strokeStyle: 'blue' });
  rr.render(fake.ctx);
  assert.deepEqual(fake.calls, [
    ['beginPath'],
    ['moveTo', 4, 0],
    ['arcTo', 20, 0, 20, 10, 4],
    ['arcTo', 20, 10, 0, 10, 4],
    ['arcTo', 0, 10, 0, 0, 4],
    ['arcTo', 0, 0, 4, 0, 4],
    ['closePath'],
    ['=fillStyle', 'red'],
    ['fill'],
    ['=lineWidth', 1],
    ['=strokeStyle', 'blue'],
    ['stroke']
  ]);

  const cornersFake = createFakeCtx();
  const corners: any = new mprc.RoundedRect(20, 10, 4, { fillStyle: 'red', lt: false, rb: false });
  corners.render(cornersFake.ctx);
  assert.deepEqual(cornersFake.calls, [
    ['beginPath'],
    ['moveTo', 4, 0],
    ['arcTo', 20, 0, 20, 10, 4],
    ['lineTo', 20, 10],
    ['arcTo', 0, 10, 0, 0, 4],
    ['lineTo', 0, 0],
    ['closePath'],
    ['=fillStyle', 'red'],
    ['fill']
  ]);

  const strokeFake = createFakeCtx();
  (new mprc.RoundedRect(20, 10, 4, { strokeStyle: 'blue', lineWidth: 2 }) as any).render(strokeFake.ctx);
  assert.deepEqual(strokeFake.calls, [
    ['beginPath'],
    ['moveTo', 4, 0],
    ['arcTo', 20, 0, 20, 10, 4],
    ['arcTo', 20, 10, 0, 10, 4],
    ['arcTo', 0, 10, 0, 0, 4],
    ['arcTo', 0, 0, 4, 0, 4],
    ['closePath'],
    ['=lineWidth', 2],
    ['=strokeStyle', 'blue'],
    ['stroke']
  ]);

  const strokeCornersFake = createFakeCtx();
  (new mprc.RoundedRect(20, 10, 4, { strokeStyle: 'blue', lt: false, rb: false }) as any).render(strokeCornersFake.ctx);
  assert.deepEqual(strokeCornersFake.calls, [
    ['beginPath'],
    ['moveTo', 4, 0],
    ['arcTo', 20, 0, 20, 10, 4],
    ['lineTo', 20, 10],
    ['arcTo', 0, 10, 0, 0, 4],
    ['lineTo', 0, 0],
    ['closePath'],
    ['=lineWidth', 1],
    ['=strokeStyle', 'blue'],
    ['stroke']
  ]);

  const zero: any = new mprc.RoundedRect(20, 10, undefined as any);
  assert.equal(zero.r, 0);
  assert.deepEqual(zero.option, { lineWidth: 1, lt: true, rt: true, lb: true, rb: true });
});

test('Sector draw only queues styles that exist', () => {
  const fake = createFakeCtx();
  const sector: any = new mprc.Sector(10, 0, Math.PI / 2, { fillStyle: 'red', strokeStyle: 'blue', lineWidth: 2 });
  sector.render(fake.ctx);
  assert.deepEqual(fake.calls, [
    ['beginPath'],
    ['moveTo', 0, 0],
    ['arc', 0, 0, 10, 0, Math.PI / 2],
    ['closePath'],
    ['=fillStyle', 'red'],
    ['fill'],
    ['=strokeStyle', 'blue'],
    ['=lineWidth', 2],
    ['stroke']
  ]);

  const bareFake = createFakeCtx();
  (new mprc.Sector(5, 0, 1) as any).render(bareFake.ctx);
  assert.deepEqual(bareFake.calls, [
    ['beginPath'],
    ['moveTo', 0, 0],
    ['arc', 0, 0, 5, 0, 1],
    ['closePath']
  ]);

  const fillFake = createFakeCtx();
  (new mprc.Sector(5, 0, 1, { fillStyle: 'red' }) as any).render(fillFake.ctx);
  assert.deepEqual(fillFake.calls, [
    ['beginPath'],
    ['moveTo', 0, 0],
    ['arc', 0, 0, 5, 0, 1],
    ['closePath'],
    ['=fillStyle', 'red'],
    ['fill']
  ]);

  const strokeFake = createFakeCtx();
  (new mprc.Sector(5, 0, 1, { strokeStyle: 'blue', lineWidth: '2' }) as any).render(strokeFake.ctx);
  assert.deepEqual(strokeFake.calls, [
    ['beginPath'],
    ['moveTo', 0, 0],
    ['arc', 0, 0, 5, 0, 1],
    ['closePath'],
    ['=strokeStyle', 'blue'],
    ['stroke']
  ]);
});

function round(value: number) {
  const rounded = Math.round(value * 1e9) / 1e9;
  return rounded === 0 ? 0 : rounded;
}

function roundCall(call: any) {
  return call.map((item: any) => (typeof item === 'number' ? round(item) : item));
}

test('ArrowPath two-point and multi-point draw', () => {
  const fake = createFakeCtx();
  const arrow: any = new mprc.ArrowPath(
    [
      { x: 0, y: 0 },
      { x: 10, y: 0 }
    ],
    { strokeStyle: 'red', lineWidth: 2, headSize: 4 }
  );
  assert.deepEqual(arrow.option, { strokeStyle: 'red', lineWidth: 2, headSize: 4 });
  arrow.render(fake.ctx);
  assert.deepEqual(fake.calls.map(roundCall), [
    ['beginPath'],
    ['moveTo', round(0 - 4 * Math.cos(((180 + 30) * Math.PI) / 180)), round(0 - 4 * Math.sin(((180 + 30) * Math.PI) / 180))],
    ['moveTo', 0, 0],
    ['lineTo', 10, 0],
    ['moveTo', round(10 + 4 * Math.cos(((180 + 30) * Math.PI) / 180)), round(0 + 4 * Math.sin(((180 + 30) * Math.PI) / 180))],
    ['lineTo', 10, 0],
    ['lineTo', round(10 + 4 * Math.cos(((180 - 30) * Math.PI) / 180)), round(0 + 4 * Math.sin(((180 - 30) * Math.PI) / 180))],
    ['=strokeStyle', 'red'],
    ['=lineWidth', 2],
    ['stroke']
  ]);

  const defaultFake = createFakeCtx();
  const defaultArrow: any = new mprc.ArrowPath([
    { x: 0, y: 0 },
    { x: 10, y: 0 }
  ]);
  assert.deepEqual(defaultArrow.option, { strokeStyle: 'black', lineWidth: 1, headSize: 10 });
  assert.equal(defaultArrow.drawArrow(0, 0, 10, 0, 30), undefined);

  const multiFake = createFakeCtx();
  const multi: any = new mprc.ArrowPath([
    { x: 0, y: 0 },
    { x: 5, y: 0 },
    { x: 10, y: 0 }
  ]);
  multi.render(multiFake.ctx);
  assert.deepEqual(callNames(multiFake.calls), [
    'beginPath',
    'moveTo',
    'lineTo',
    'moveTo',
    'moveTo',
    'lineTo',
    'moveTo',
    'lineTo',
    'lineTo',
    '=strokeStyle',
    '=lineWidth',
    'stroke'
  ]);
  assert.equal(multiFake.calls[1][1], 0);
  assert.equal(multiFake.calls[1][2], 0);
  assert.equal(multiFake.calls[2][1], 5);
});

test('ArrowPath with fewer than two points is a safe no-op', () => {
  for (const path of [[], [{ x: 1, y: 2 }]]) {
    const fake = createFakeCtx();
    const arrow: any = new mprc.ArrowPath(path as any, { strokeStyle: 'red' });
    assert.equal(arrow.path, path);
    assert.doesNotThrow(() => arrow.render(fake.ctx));
    assert.deepEqual(fake.calls, []);
  }
});

test('Polygon draw variants', () => {
  const fake = createFakeCtx();
  const poly: any = new mprc.Polygon(
    [
      [0, 0],
      [10, 0],
      [5, 5]
    ],
    { strokeColor: 'blue', fillColor: 'red' }
  );
  poly.render(fake.ctx);
  assert.deepEqual(fake.calls, [
    ['beginPath'],
    ['=strokeStyle', 'blue'],
    ['moveTo', 0, 0],
    ['lineTo', 10, 0],
    ['lineTo', 5, 5],
    ['closePath'],
    ['=strokeStyle', 'blue'],
    ['stroke'],
    ['=fillStyle', 'red'],
    ['fill']
  ]);

  const bareFake = createFakeCtx();
  const bare: any = new mprc.Polygon([[0, 0], [1, 1]]);
  assert.deepEqual(bare.options, {});
  assert.equal(bare.strokeColor, undefined);
  assert.equal(bare.fillColor, undefined);
  bare.render(bareFake.ctx);
  assert.deepEqual(bareFake.calls, [
    ['beginPath'],
    ['=strokeStyle', { $undefined: true }],
    ['moveTo', 0, 0],
    ['lineTo', 1, 1],
    ['closePath']
  ]);

  const defaultVertex: any = new mprc.Polygon();
  assert.deepEqual(defaultVertex.vertex, []);
  const defaultFake = createFakeCtx();
  assert.doesNotThrow(() => defaultVertex.render(defaultFake.ctx));
  assert.deepEqual(defaultFake.calls, []);
  const emptyFake = createFakeCtx();
  const empty: any = new mprc.Polygon([], { strokeColor: 'blue', fillColor: 'red' });
  assert.doesNotThrow(() => empty.render(emptyFake.ctx));
  assert.deepEqual(emptyFake.calls, []);
});

test('EquilateralPolygon initVertex and draw', () => {
  const even: any = new mprc.EquilateralPolygon(4, 10, { fillStyle: 'red', strokeStyle: 'blue', lineWidth: 2 });
  assert.equal(even.vertex.length, 4);
  assert.deepEqual(even.vertex.map((p: number[]) => [round(p[0]), round(p[1])]), [
    [10, 0],
    [0, 10],
    [-10, 0],
    [0, -10]
  ]);
  const fake = createFakeCtx();
  even.render(fake.ctx);
  assert.deepEqual(fake.calls.map(roundCall).map((c: any) => (Array.isArray(c[1]) ? [c[0], c[1].map?.(round)] : c)), [
    ['beginPath'],
    ['moveTo', 10, 0],
    ['lineTo', 0, 10],
    ['lineTo', -10, 0],
    ['lineTo', 0, -10],
    ['closePath'],
    ['=fillStyle', 'red'],
    ['fill'],
    ['=strokeStyle', 'blue'],
    ['=lineWidth', 2],
    ['stroke']
  ]);

  const odd: any = new mprc.EquilateralPolygon(3, 10);
  assert.equal(odd.vertex.length, 3);
  assert.deepEqual(odd.vertex.map((p: number[]) => [round(p[0]), round(p[1])]), [
    [0, -10],
    [round(10 * Math.cos((2 * Math.PI) / 3 - Math.PI / 2)), 5],
    [round(10 * Math.cos((4 * Math.PI) / 3 - Math.PI / 2)), 5]
  ]);
  odd.num = 4;
  odd.r = 2;
  odd.initVertex();
  assert.equal(odd.vertex.length, 4);
  assert.deepEqual([round(odd.vertex[0][0]), round(odd.vertex[0][1])], [2, 0]);

  const strokeOnlyFake = createFakeCtx();
  (new mprc.EquilateralPolygon(4, 10, { strokeStyle: 'blue', lineWidth: '2' }) as any).render(strokeOnlyFake.ctx);
  assert.deepEqual(strokeOnlyFake.calls.map((c: any) => c[0]), [
    'beginPath',
    'moveTo',
    'lineTo',
    'lineTo',
    'lineTo',
    'closePath',
    '=strokeStyle',
    'stroke'
  ]);
});

test('EquilateralPolygon with invalid side count is a safe no-op', () => {
  for (const num of [0, -4, 2, 2.5, NaN, Infinity]) {
    const fake = createFakeCtx();
    const poly: any = new mprc.EquilateralPolygon(num, 10, { fillStyle: 'red', strokeStyle: 'blue', lineWidth: 2 });
    assert.equal(poly.num, num);
    assert.equal(poly.r, 10);
    assert.deepEqual(poly.vertex, []);
    assert.doesNotThrow(() => poly.render(fake.ctx));
    assert.deepEqual(fake.calls, []);
  }
  const recovered: any = new mprc.EquilateralPolygon(4, 10);
  recovered.num = 0;
  recovered.initVertex();
  assert.deepEqual(recovered.vertex, []);
});

test('Bitmap caching, render and missing-src isolation', () => {
  const cache: any = mprc.Bitmap.cache;
  for (const key of Object.keys(cache)) delete cache[key];
  const img1: any = { src: 'a.png', width: 10, height: 20 };
  const img2: any = { src: 'a.png', width: 99, height: 88 };
  const b1: any = new mprc.Bitmap(img1);
  assert.equal(b1.img, img1);
  assert.deepEqual(b1.rect, [0, 0, 10, 20]);
  assert.equal(b1.width, 10);
  assert.equal(b1.height, 20);
  assert.equal(cache['a.png'], img1);
  const b2: any = new mprc.Bitmap(img2);
  assert.equal(b2.img, img1);
  assert.equal(b2.width, 10);
  assert.equal(b2.height, 20);

  const noSrcA: any = { width: 1, height: 2 };
  const noSrcB: any = { width: 3, height: 4 };
  const ba: any = new mprc.Bitmap(noSrcA);
  const bb: any = new mprc.Bitmap(noSrcB);
  assert.equal(ba.img, noSrcA);
  assert.deepEqual(ba.rect, [0, 0, 1, 2]);
  assert.equal(ba.width, 1);
  assert.equal(ba.height, 2);
  assert.equal(bb.img, noSrcB);
  assert.equal(bb.width, 3);
  assert.equal(bb.height, 4);
  assert.equal(cache['undefined'], undefined);
  assert.equal(Object.keys(cache).includes('undefined'), false);

  const fake = createFakeCtx();
  b1.render(fake.ctx);
  assert.deepEqual(fake.calls, [['drawImage', { src: 'a.png', width: 10, height: 20 }, 0, 0, 10, 20, 0, 0, 10, 20]]);

  b1.rect = [1, 2, 3, 4];
  const fake2 = createFakeCtx();
  b1.render(fake2.ctx);
  assert.deepEqual(fake2.calls, [['drawImage', { src: 'a.png', width: 10, height: 20 }, 1, 2, 3, 4, 0, 0, 3, 4]]);

  for (const key of Object.keys(cache)) delete cache[key];
});

test('Text defaults, options and render', () => {
  const fake = createFakeCtx();
  const text: any = new mprc.Text('hi');
  assert.equal(text.text, 'hi');
  assert.equal(text.font, '10px sans-serif');
  assert.equal(text.color, 'black');
  assert.equal(text.textAlign, 'left');
  assert.equal(text.baseline, 'top');
  assert.equal(text.getWidth, undefined);
  text.render(fake.ctx);
  assert.deepEqual(fake.calls, [
    ['=font', '10px sans-serif'],
    ['=fillStyle', 'black'],
    ['=textAlign', 'left'],
    ['=textBaseline', 'top'],
    ['fillText', 'hi', 0, 0]
  ]);

  const fake2 = createFakeCtx();
  const custom: any = new mprc.Text('yo', { font: '20px Arial', color: 'red', textAlign: 'center', baseline: 'bottom' });
  custom.render(fake2.ctx);
  assert.deepEqual(fake2.calls, [
    ['=font', '20px Arial'],
    ['=fillStyle', 'red'],
    ['=textAlign', 'center'],
    ['=textBaseline', 'bottom'],
    ['fillText', 'yo', 0, 0]
  ]);
});

test('custom Shape subclass render calls clear then draw then render', () => {
  const order: string[] = [];
  class Custom extends Shape {
    draw() {
      order.push('draw');
      this.beginPath();
      this.moveTo(1, 2);
      this.lineTo(3, 4);
      this.strokeStyle('red');
      this.lineWidth(2);
      this.stroke();
    }
  }
  const instance: any = new Custom();
  const originalClear = instance.clear.bind(instance);
  instance.clear = function () {
    order.push('clear');
    return originalClear();
  };
  const fake = createFakeCtx();
  instance.render(fake.ctx);
  assert.deepEqual(order, ['clear', 'draw']);
  assert.deepEqual(fake.calls, [
    ['beginPath'],
    ['moveTo', 1, 2],
    ['lineTo', 3, 4],
    ['=strokeStyle', 'red'],
    ['=lineWidth', 2],
    ['stroke']
  ]);
  assert.equal(typeof mprc.Shape.prototype.draw, 'function');
  assert.equal((new mprc.Shape() as any).draw(), undefined);
});

test('Shape prototype render exists on prototype chain only once', () => {
  const fake = createFakeCanvas();
  const shape: any = new mprc.Shape();
  shape.fillStyle('red').fillRect(0, 0, 1, 1);
  assert.equal(shape.cmds.length, 2);
  shape.render(fake.ctx.ctx);
  assert.deepEqual(fake.ctx.calls, []);
  assert.equal(shape.cmds.length, 0);
});

test('Path caches parsed commands across renders and re-parses changed pathData', () => {
  const path: any = new mprc.Path('M0 0 L10 0 L10 10 Z');
  const fake = createFakeCtx();
  path.render(fake.ctx);
  assert.deepEqual(callNames(fake.calls), ['moveTo', 'lineTo', 'lineTo', 'closePath']);
  const firstCalls = fake.calls.slice();
  const firstArgs = path.cmds.map((cmd: any) => cmd[1]);
  fake.calls.length = 0;
  path.render(fake.ctx);
  assert.deepEqual(fake.calls, firstCalls);
  assert.deepEqual(path.cmds.map((cmd: any) => cmd[1]), firstArgs);
  for (let i = 0; i < firstArgs.length; i++) {
    assert.equal(path.cmds[i][1], firstArgs[i]);
  }
  path.pathData = 'M0 0 L20 20';
  fake.calls.length = 0;
  path.render(fake.ctx);
  assert.deepEqual(callNames(fake.calls), ['moveTo', 'lineTo']);
  assert.deepEqual(fake.calls[1].slice(1), [20, 20]);
  assert.notEqual(path.cmds[1][1], firstArgs[1]);
  assert.deepEqual(
    path.cmds.map((cmd: any) => [cmd[0], Array.from(cmd[1] || [])]),
    [
      ['moveTo', [0, 0]],
      ['lineTo', [20, 20]]
    ]
  );
});

test('Bitmap cache handles special keys and evicts oldest entries at the limit', () => {
  const cache: any = mprc.Bitmap.cache;
  for (const key of Object.keys(cache)) delete cache[key];
  const protoImg: any = { src: '__proto__', width: 1, height: 2 };
  const toStrImg: any = { src: 'toString', width: 3, height: 4 };
  const p: any = new mprc.Bitmap(protoImg);
  const t: any = new mprc.Bitmap(toStrImg);
  assert.equal(p.img, protoImg);
  assert.equal(t.img, toStrImg);
  assert.equal(Object.getPrototypeOf(cache), Object.prototype);
  assert.equal(Object.prototype.hasOwnProperty.call(cache, '__proto__'), true);
  assert.equal(Object.prototype.hasOwnProperty.call(cache, 'toString'), true);
  assert.equal(cache['__proto__'], protoImg);
  assert.equal(cache['toString'], toStrImg);
  const pHit: any = new mprc.Bitmap({ src: '__proto__', width: 9, height: 9 });
  const tHit: any = new mprc.Bitmap({ src: 'toString', width: 9, height: 9 });
  assert.equal(pHit.img, protoImg);
  assert.equal(tHit.img, toStrImg);

  for (const key of Object.keys(cache)) delete cache[key];
  for (let i = 0; i < 128; i++) {
    new mprc.Bitmap({ src: 'bounded-' + i, width: i + 1, height: i + 2 });
  }
  assert.equal(Object.keys(cache).length, 128);
  assert.equal(Object.prototype.hasOwnProperty.call(cache, 'bounded-0'), true);
  const extraImg: any = { src: 'bounded-128', width: 200, height: 201 };
  new mprc.Bitmap(extraImg);
  assert.equal(Object.keys(cache).length, 128);
  assert.equal(Object.prototype.hasOwnProperty.call(cache, 'bounded-0'), false);
  assert.equal(cache['bounded-128'], extraImg);
  assert.equal(Object.prototype.hasOwnProperty.call(cache, 'bounded-1'), true);
  for (const key of Object.keys(cache)) delete cache[key];
});
