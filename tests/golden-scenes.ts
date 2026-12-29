import { createFakeCanvas, installWx, Call } from './helpers/fakeCanvas';

export interface GoldenScene {
  name: string;
  build: (api: any) => Call[];
}

function basicStage(api: any): Call[] {
  installWx(2);
  const fake = createFakeCanvas();
  const stage: any = new api.Stage(fake.canvas, 320, 240);

  const group: any = new api.Group();
  group.x = 10;
  group.y = 20;
  group.alpha = 0.5;
  group.compositeOperation = 'multiply';
  group.shadow = { color: '#000000', offsetX: 1, offsetY: 2, blur: 3 };

  const rect: any = new api.Rect(40, 30, { fillStyle: '#ff0000', strokeStyle: '#0000ff', lineWidth: 2 });
  rect.x = 5;
  rect.y = 6;
  rect.alpha = 0.5;
  group.add(rect);

  const inner: any = new api.Group();
  inner.x = 4;
  inner.y = 6;
  inner.alpha = 0.5;
  const circle: any = new api.Circle(8, { fillStyle: '#00ff00' });
  circle.x = 1;
  circle.y = 2;
  inner.add(circle);
  group.add(inner);

  stage.add(group);

  const hidden: any = new api.Rect(10, 10, { fillStyle: '#000000' });
  hidden.visible = false;
  stage.add(hidden);

  const text: any = new api.Text('Hi', { font: '12px Arial', color: '#ffffff', textAlign: 'center', baseline: 'middle' });
  text.x = 15;
  text.y = 16;
  stage.add(text);

  const bm: any = new api.Bitmap({ src: 'golden-basic.png', width: 20, height: 10 });
  bm.x = 30;
  bm.y = 40;
  bm.scale = 0.5;
  stage.add(bm);

  stage.update();
  return fake.ctx.calls;
}

function maskClip(api: any): Call[] {
  installWx(1);
  const fake = createFakeCanvas();
  const stage: any = new api.Stage(fake.canvas, 100, 80);

  const masked: any = new api.Rect(50, 40, { fillStyle: '#123456' });
  masked.x = 5;
  masked.y = 6;
  const mask: any = new api.Graphics();
  mask.x = 2;
  mask.y = 3;
  mask.beginPath();
  mask.arc(0, 0, 10, 0, Math.PI * 2);
  mask.closePath();
  masked.clip(mask);
  stage.add(masked);

  const group: any = new api.Group();
  group.x = 1;
  group.y = 2;
  const groupMask: any = new api.Graphics();
  groupMask.fillStyle('#000000');
  groupMask.fillRect(0, 0, 100, 80);
  group.clip(groupMask);
  const bm: any = new api.Bitmap({ src: 'golden-mask.png', width: 8, height: 6 });
  bm.alpha = 0.5;
  group.add(bm);
  stage.add(group);

  stage.update();
  return fake.ctx.calls;
}

function graphicsAndShapes(api: any): Call[] {
  installWx(1);
  const fake = createFakeCanvas();
  const stage: any = new api.Stage(fake.canvas, 120, 90);

  const graphics: any = new api.Graphics();
  graphics.x = 2;
  graphics.y = 3;
  graphics
    .createLinearGradient(0, 0, 10, 0)
    .addColorStop(0, '#ff0000')
    .addColorStop(1, '#0000ff')
    .fillGradient()
    .beginPath()
    .rect(0, 0, 10, 10)
    .fill();
  stage.add(graphics);

  const ellipse: any = new api.Ellipse(16, 8, { fillStyle: '#abcdef', strokeStyle: '#123456', lineWidth: 1 });
  ellipse.x = 10;
  stage.add(ellipse);

  const rounded: any = new api.RoundedRect(24, 12, 4, { fillStyle: '#111111', strokeStyle: '#222222' });
  rounded.x = 40;
  stage.add(rounded);

  const sector: any = new api.Sector(9, 0, Math.PI / 2, { fillStyle: '#333333', strokeStyle: '#444444', lineWidth: 2 });
  sector.x = 70;
  stage.add(sector);

  const polygon: any = new api.Polygon(
    [
      [0, 0],
      [12, 0],
      [6, 9]
    ],
    { fillColor: '#555555', strokeColor: '#666666' }
  );
  polygon.x = 4;
  polygon.y = 50;
  stage.add(polygon);

  const equal: any = new api.EquilateralPolygon(5, 10, { fillStyle: '#777777' });
  equal.x = 40;
  equal.y = 50;
  stage.add(equal);

  const arrow: any = new api.ArrowPath(
    [
      { x: 0, y: 0 },
      { x: 5, y: 0 },
      { x: 10, y: 5 }
    ],
    { strokeStyle: '#888888', lineWidth: 2, headSize: 4 }
  );
  arrow.x = 70;
  arrow.y = 50;
  stage.add(arrow);

  stage.update();
  return fake.ctx.calls;
}

function fixedPositioning(api: any): Call[] {
  installWx(2);
  const fake = createFakeCanvas();
  const stage: any = new api.Stage(fake.canvas, 200, 160);

  const outer: any = new api.Group();
  outer.x = 50;
  outer.y = 60;
  outer.scale = 2;
  outer.rotation = 30;
  outer.alpha = 0.5;
  outer.shadow = { color: '#000000', offsetX: 2, offsetY: 3, blur: 4 };
  outer.compositeOperation = 'multiply';

  const fixedRect: any = new api.Rect(20, 10, { fillStyle: '#ff5500' });
  fixedRect.x = 10;
  fixedRect.y = 20;
  fixedRect.fixed = true;
  outer.add(fixedRect);

  const fixedGroup: any = new api.Group();
  fixedGroup.x = 30;
  fixedGroup.y = 40;
  fixedGroup.fixed = true;
  const child: any = new api.Circle(6, { fillStyle: '#00aa88' });
  child.x = 5;
  child.y = 7;
  fixedGroup.add(child);
  outer.add(fixedGroup);

  const normal: any = new api.Rect(10, 10, { fillStyle: '#0000ff' });
  normal.x = 5;
  normal.y = 6;
  outer.add(normal);

  stage.add(outer);
  stage.update();
  return fake.ctx.calls;
}

function svgPath(api: any): Call[] {
  installWx(1);
  const fake = createFakeCanvas();
  const stage: any = new api.Stage(fake.canvas, 120, 100);

  const graphics: any = new api.Graphics();
  graphics.x = 5;
  graphics.y = 6;
  graphics
    .svgPath('M0 0 L10 0 10 10 h-5 v-5 C10 10 20 10 30 0 S40 -10 50 0 Q60 10 70 0 T90 0')
    .strokeStyle('#123456')
    .lineWidth(2)
    .stroke();
  stage.add(graphics);

  const arcShape: any = new api.Path('M0 0 A5 5 0 0 1 10 0 Z', {
    fillStyle: '#abcdef',
    strokeStyle: '#222222',
    lineWidth: 1
  });
  arcShape.x = 10;
  arcShape.y = 40;
  stage.add(arcShape);

  const empty: any = new api.Path('', { fillStyle: '#ff0000' });
  stage.add(empty);

  stage.update();
  return fake.ctx.calls;
}

function nodeFilter(api: any): Call[] {
  installWx(1);
  const fake = createFakeCanvas();
  const stage: any = new api.Stage(fake.canvas, 120, 100);

  const group: any = new api.Group();
  group.x = 10;
  group.y = 10;
  group.filter = 'blur(4px) grayscale(100%)';
  group.shadow = { color: '#000000', offsetX: 1, offsetY: 2, blur: 3 };

  const rect: any = new api.Rect(20, 10, { fillStyle: '#ff0000' });
  rect.filter = 'contrast(120%)';
  group.add(rect);
  stage.add(group);

  const plain: any = new api.Rect(8, 8, { fillStyle: '#00ff00' });
  plain.filter = '';
  stage.add(plain);

  stage.update();
  return fake.ctx.calls;
}

export const scenes: GoldenScene[] = [
  { name: 'basic-stage', build: basicStage },
  { name: 'mask-clip', build: maskClip },
  { name: 'graphics-shapes', build: graphicsAndShapes },
  { name: 'fixed-positioning', build: fixedPositioning },
  { name: 'svg-path', build: svgPath },
  { name: 'node-filter', build: nodeFilter }
];
