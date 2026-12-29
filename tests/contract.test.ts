import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import mprc from '../src/index';
import Render from '../src/render/index';
import { installWx, createFakeCanvas } from './helpers/fakeCanvas';

const requireFromProject = createRequire(path.join(process.cwd(), 'package.json'));
const distEntry = requireFromProject('./dist/main.js');

const EXPORT_KEYS = [
  'Render',
  'Stage',
  'Group',
  'Bitmap',
  'Text',
  'Graphics',
  'Shape',
  'Rect',
  'Circle',
  'RoundedRect',
  'ArrowPath',
  'Ellipse',
  'Polygon',
  'Sector',
  'EquilateralPolygon',
  'loadImage',
  'Sprite',
  'Path'
];

const PROTO_METHODS: Record<string, string[]> = {
  Render: ['update', 'clear', 'render', '_render', '_applyShadow'],
  Stage: [
    'update',
    'setHitCanvas',
    'getTextWidth',
    'loadImage',
    'touchStartHandler',
    'touchMoveHandler',
    'touchEndHandler',
    'getObjectUnderPoint',
    '__dispatchEvent',
    'start',
    'stop',
    'destroy'
  ],
  Group: [
    'add',
    'addChildAt',
    'removeChildAt',
    'replace',
    'remove',
    'empty',
    'destroy',
    '_getObjectsUnderPoint',
    '_testMask',
    '_testHit',
    'checkPointInAABB'
  ],
  Bitmap: ['render'],
  Text: ['render'],
  Graphics: [
    'clearRect',
    'rect',
    'clear',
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
    'arcTo',
    'svgPath',
    'render'
  ],
  Shape: ['draw', 'render'],
  Rect: ['draw'],
  Circle: ['draw'],
  RoundedRect: ['draw'],
  ArrowPath: ['draw', 'drawArrow'],
  Ellipse: ['draw'],
  Polygon: ['draw'],
  Sector: ['draw'],
  EquilateralPolygon: ['initVertex', 'draw'],
  Sprite: ['play', 'pause', 'stop', 'gotoAndStop', 'update', '_applyFrame'],
  Path: ['draw']
};

const CTOR_ARITY: Record<string, number> = {
  Render: 3,
  Stage: 3,
  Group: 0,
  Bitmap: 1,
  Text: 2,
  Graphics: 0,
  Shape: 0,
  Rect: 3,
  Circle: 2,
  RoundedRect: 4,
  ArrowPath: 2,
  Ellipse: 3,
  Polygon: 2,
  Sector: 4,
  EquilateralPolygon: 3,
  loadImage: 2,
  Sprite: 2,
  Path: 2
};

const BASE_OWN = [
  'parent',
  'id',
  'x',
  'y',
  'scaleY',
  'scaleX',
  'rotation',
  'skewX',
  'skewY',
  'regX',
  'regY',
  'alpha',
  'visible',
  'shadow',
  'mask',
  '_props',
  '_rectangle',
  '_bounds',
  'compositeOperation',
  'hitBox',
  'ignoreHit',
  'fixed',
  'filter'
];

const GRAPHICS_OWN = [...BASE_OWN, 'cmds', 'currentGradient'];

const OWN_KEYS: Record<string, string[]> = {
  Group: [...BASE_OWN, 'children', 'mouseChildren'],
  Stage: [
    ...BASE_OWN,
    'children',
    'mouseChildren',
    'container',
    'width',
    'height',
    'dpr',
    'ctx',
    'render',
    'hitCtx',
    'touchObject',
    '___instanceof',
    '_rafId',
    '_lastTime'
  ],
  Render: ['ctx', 'width', 'height'],
  Graphics: GRAPHICS_OWN,
  Shape: GRAPHICS_OWN,
  Rect: [...GRAPHICS_OWN, 'width', 'height', 'option'],
  Circle: [...GRAPHICS_OWN, 'option', 'r', '_dp'],
  Ellipse: [...GRAPHICS_OWN, 'option', 'width', 'height'],
  RoundedRect: [...GRAPHICS_OWN, 'option', 'r', 'width', 'height'],
  Sector: [...GRAPHICS_OWN, 'option', 'r', 'from', 'to'],
  ArrowPath: [...GRAPHICS_OWN, 'path', 'option'],
  Polygon: [...GRAPHICS_OWN, 'vertex', 'options', 'strokeColor', 'fillColor'],
  EquilateralPolygon: [...GRAPHICS_OWN, 'num', 'r', 'options', 'vertex'],
  Path: [...GRAPHICS_OWN, 'pathData', 'option'],
  Text: [...BASE_OWN, 'text', 'font', 'color', 'textAlign', 'baseline'],
  Bitmap: [...BASE_OWN, 'img', 'rect', 'width', 'height'],
  Sprite: [...BASE_OWN, 'img', 'rect', 'width', 'height', 'frames', 'frameRate', 'loop', 'currentFrame', 'playing', '_elapsed']
};

function instantiate(name: string): any {
  const fake = createFakeCanvas();
  switch (name) {
    case 'Render':
      return new Render(fake.ctx.ctx, 100, 200);
    case 'Stage':
      installWx(2);
      return new mprc.Stage(fake.canvas, 100, 200);
    case 'Group':
      return new mprc.Group();
    case 'Bitmap':
      return new mprc.Bitmap({ src: 'contract.png', width: 10, height: 20 });
    case 'Text':
      return new mprc.Text('hi');
    case 'Graphics':
      return new mprc.Graphics();
    case 'Shape':
      return new mprc.Shape();
    case 'Rect':
      return new mprc.Rect(10, 20);
    case 'Circle':
      return new mprc.Circle(5);
    case 'Ellipse':
      return new mprc.Ellipse(10, 20);
    case 'RoundedRect':
      return new mprc.RoundedRect(10, 20, 3);
    case 'ArrowPath':
      return new mprc.ArrowPath([
        { x: 0, y: 0 },
        { x: 1, y: 1 }
      ]);
    case 'Polygon':
      return new mprc.Polygon([
        [0, 0],
        [1, 1]
      ]);
    case 'Sector':
      return new mprc.Sector(10, 0, 1);
    case 'EquilateralPolygon':
      return new mprc.EquilateralPolygon(3, 10);
    case 'Sprite':
      return new mprc.Sprite([{ width: 10, height: 20 }]);
    case 'Path':
      return new mprc.Path('M0 0 L10 10');
    default:
      throw new Error('unknown export ' + name);
  }
}

test('src entry exports exact keys in order', () => {
  assert.deepEqual(Object.keys(mprc), EXPORT_KEYS);
  for (const key of EXPORT_KEYS) {
    assert.equal(typeof (mprc as any)[key], 'function', key);
  }
  assert.equal(Object.getPrototypeOf(mprc), Object.prototype);
});

test('dist entry has CommonJS default-export shape', () => {
  assert.deepEqual(Object.keys(distEntry), ['default']);
  const desc = Object.getOwnPropertyDescriptor(distEntry, '__esModule');
  assert.ok(desc);
  assert.equal(desc!.value, true);
  assert.equal(desc!.enumerable, false);
  assert.equal(distEntry.default, distEntry.default);
  assert.deepEqual(Object.keys(distEntry.default), EXPORT_KEYS);
  for (const key of EXPORT_KEYS) {
    assert.equal(typeof distEntry.default[key], 'function', key);
  }
});

test('package.json keeps entry fields', () => {
  const pkg = requireFromProject('./package.json');
  assert.equal(pkg.name, 'mini-program-rc');
  assert.equal(pkg.main, 'dist/main.min.js');
  assert.equal(pkg.license, 'MIT');
});

test('class names, arity and prototype method sets are stable', () => {
  for (const key of EXPORT_KEYS) {
    const cls: any = (mprc as any)[key];
    assert.equal(cls.name, key, key);
    assert.equal(cls.length, CTOR_ARITY[key], key + '.length');
    if (key === 'loadImage') continue;
    const names = Object.getOwnPropertyNames(cls.prototype).filter(n => n !== 'constructor');
    if (PROTO_METHODS[key]) {
      assert.deepEqual(names, PROTO_METHODS[key], key + '.prototype');
      for (const m of names) {
        const desc = Object.getOwnPropertyDescriptor(cls.prototype, m);
        assert.equal(typeof desc!.value, 'function', key + '.' + m);
      }
    }
  }
});

test('output classes are functions whose prototypes match on src and dist', () => {
  for (const key of EXPORT_KEYS) {
    const srcCls: any = (mprc as any)[key];
    const distCls: any = distEntry.default[key];
    assert.equal(typeof distCls, 'function', key);
    if (key === 'loadImage') continue;
    assert.deepEqual(
      Object.getOwnPropertyNames(distCls.prototype).sort(),
      Object.getOwnPropertyNames(srcCls.prototype).sort(),
      key
    );
  }
});

test('prototype inheritance chains are stable', () => {
  assert.equal(Object.getPrototypeOf(mprc.Stage.prototype), mprc.Group.prototype);
  assert.equal(Object.getPrototypeOf(mprc.Group.prototype).constructor.name, 'Node');
  assert.equal(Object.getPrototypeOf(mprc.Shape.prototype), mprc.Graphics.prototype);
  assert.equal(Object.getPrototypeOf(mprc.Graphics.prototype).constructor.name, 'Node');
  for (const key of ['Rect', 'Circle', 'RoundedRect', 'ArrowPath', 'Ellipse', 'Polygon', 'Sector', 'EquilateralPolygon', 'Path']) {
    assert.equal(Object.getPrototypeOf((mprc as any)[key].prototype), mprc.Shape.prototype, key);
  }
  assert.equal(Object.getPrototypeOf(mprc.Bitmap.prototype).constructor.name, 'Node');
  assert.equal(Object.getPrototypeOf(mprc.Text.prototype).constructor.name, 'Node');
});

test('instance own enumerable property names and order are stable', () => {
  for (const name of Object.keys(OWN_KEYS)) {
    const instance = instantiate(name);
    assert.deepEqual(Object.keys(instance), OWN_KEYS[name], name);
  }
});

test('static properties are stable', () => {
  assert.deepEqual(Object.getOwnPropertyNames(mprc.Bitmap).filter(n => !['length', 'name', 'prototype'].includes(n)), ['cache']);
  assert.equal(typeof mprc.Bitmap.cache, 'object');
  assert.equal(Object.getPrototypeOf(mprc.Bitmap.cache), Object.prototype);
  for (const key of Object.keys(mprc.Bitmap.cache)) {
    delete (mprc.Bitmap.cache as any)[key];
  }
});

test('Stage prototype private dispatch method still exists at runtime', () => {
  assert.equal(typeof (mprc.Stage.prototype as any).__dispatchEvent, 'function');
});
