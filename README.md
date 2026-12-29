# mini-program-rc [![](https://img.shields.io/npm/v/mini-program-rc)](https://www.npmjs.com/package/mini-program-rc)

一个轻量级的 Canvas 2D 渲染引擎，支持微信小程序、微信小游戏、Web。

## 特性

- 高性能且松耦合的渲染架构
- 超轻量级的代码体积
- 基于 Canvas 2D，按设备像素比缩放适配高清显示
- 树状元素管理与 Group 嵌套，支持 transform、alpha、compositeOperation 等属性继承
- 像素级事件体系，支持 tap、touchstart/touchmove/touchend 与单指 drag
- 支持可变形的 clip 裁剪，以及不叠加祖辈 transform 的 fixed 定位
- 内置 Text、Bitmap、Sprite 帧动画、Graphics 与多种 Shape 矢量对象
- 支持 SVG Path 字符串解析（`Graphics.svgPath` 与 `Path`）
- 支持 shadow、filter 滤镜等视觉效果
- 内置图片加载器（`Stage.loadImage` / `loadImage`）
- 可选内置帧循环（默认关闭，按需 `stage.start()` / `stage.stop()` 驱动 Sprite 与渲染）

---

## 快捷访问

- [一分钟入门使用](#一分钟入门使用)
- [Web 端使用](#web-端使用)
- [微信小游戏使用](#微信小游戏使用)
- [查看项目示例或二次开发](#查看项目示例或二次开发)
- [内置对象](#内置对象)
  - [Group](#group)
    - [Group 方法](#group-方法)
      - [add](#add)
      - [remove](#remove)
      - [empty](#empty)
      - [replace](#replace)
  - [Stage](#stage)
    - [Stage 方法](#stage-方法)
      - [update](#update)
      - [start](#start)
      - [stop](#stop)
      - [setHitCanvas](#sethitcanvas)
      - [getTextWidth](#gettextwidth)
      - [loadImage](#loadimage)
  - [Bitmap](#bitmap)
  - [Sprite](#sprite)
  - [Text](#text)
  - [Graphics](#graphics)
    - [Graphics.svgPath](#graphicssvgpath)
  - [Shape](#shape)
    - [Rect](#rect)
    - [Circle](#circle)
    - [Ellipse](#ellipse)
    - [RoundedRect](#roundedrect)
    - [Path](#path)
    - [ArrowPath](#arrowpath)
    - [Polygon](#polygon)
    - [Sector](#sector)
    - [EquilateralPolygon](#equilateralpolygon)
- [属性](#属性)
  - [Transform](#transform)
  - [Alpha](#alpha)
  - [CompositeOperation](#compositeoperation)
  - [Shadow](#shadow)
  - [Fixed](#fixed)
  - [Filter](#filter)
  - [Stage](#stage-1)
- [方法](#方法)
  - [destroy](#destroy)
- [事件](#事件)
- [裁剪](#裁剪)
- [自定义对象](#自定义对象)
  - [自定义 Shape](#自定义-shape)
  - [自定义 Element](#自定义-element)
- [图片加载器](#图片加载器)
- [适用场景与建议](#适用场景与建议)
- [注意事项](#注意事项)
- [License](#license)

## 一分钟入门使用

下载本项目到本地，通过 npm 下载依赖，然后使用命令`npm run build`构建

拷贝 dist 目录下的 main.js 到微信小程序项目中。

npm 包的入口 `main` 已指向压缩版 `dist/main.min.js`，类型提示来自 `dist/types/index.d.ts`；直接拷贝文件使用时也可选用 `dist/main.min.js`。

在 page 或者 component 中使用

在页面的 wxml 里声明 canvas；基础库 2.16.1+ 无需额外 hit-canvas，低版本兜底见下文

_基础库 2.16.1+ 自动使用离屏 canvas 做像素级命中检测，无需额外 hit-canvas；低版本需放置隐藏 hit-canvas 并调用 `setHitCanvas`。_

```html
<view class="container">
  <view class="container">
    <canvas
      bindtouchend="touchend"
      bindtouchmove="touchmove"
      bindtouchstart="touchstart"
      class="canvas"
      id="canvas"
      style="width:{{width}}px;height:{{height}}px"
      type="2d"
    ></canvas>
    <!-- 低版本兜底：隐藏 hit-canvas，基础库 2.16.1+ 可省略 -->
    <canvas
      class="hit-canvas"
      id="hitCanvas"
      style="width:{{width}}px;height:{{height}}px"
      type="2d"
    ></canvas>
  </view>
</view>
```

低版本兜底：在 wxss 中隐藏 class="hit-canvas"（基础库 2.16.1+ 可省略）

```css
.hit-canvas {
  position: fixed;
  top: -999rpx;
  left: -999rpx;
}
```

在 js 中引入并初始化项目

```JavaScript
import mprc from './main.js';
const { Stage, Group, Graphics, Rect, Circle } = mprc;

Page({
  data: {
    width: 375,
    height: 300
  },

  onReady: async function () {
    const canvas = await this.getContainer('#canvas');
    this.stage = new Stage(canvas, this.data.width, this.data.height);
    // 低版本兜底：基础库 2.16.1+ 可省略
    const hitCanvas = await this.getContainer('#hitCanvas');
    this.stage.setHitCanvas(hitCanvas);
  },

  // 事件监听
  touchstart: function (event) {
    this.stage.touchStartHandler(event);
  },

  touchmove: function (event) {
    this.stage.touchMoveHandler(event);
  },

  touchend: function (event) {
    this.stage.touchEndHandler(event);
  },

  // 获取canvas对象方法
  getContainer(id) {
    return new Promise((resolve, reject) => {
      const query = wx.createSelectorQuery();
      query
        .select(id)
        .fields({ node: true, size: true })
        .exec(res => {
          const canvas = res[0].node;
          resolve(canvas);
        });
    });
  }
});
```

初始化项目后绘制内容

```JavaScript
const stage = this.stage;

// 集合容器，设置透明度
const group = new Group();
group.x = 50;
group.y = 50;
group.alpha = 0.8;

// 绘制矩形图形，设置透明度，透明度会与集合的透明度合并展示
const rect = new Rect(100, 200, {
  fillStyle: '#000000'
});
rect.alpha = 0.2;
rect.hitBox = [0, 0, 100, 200];

// 设置裁剪，将会对矩形裁剪
const clipPath = new Graphics();
clipPath.arc(50, 50, 50, 0, Math.PI * 2);
rect.clip(clipPath);

// 绘制圆形图形，设置拖拽事件
const circle = new Circle(50, {
  fillStyle: 'red'
});
circle.on('drag', function (event) {
  circle.x += event.dx;
  circle.y += event.dy;
  stage.update();
});

// 将矩形和圆形图形放入集合之中
group.add(circle);
group.add(rect);

// 将集合放入根容器
stage.add(group);

// 更新渲染
stage.update();
```

## Web 端使用

Web 浏览器直接使用原生 HTMLCanvasElement（Canvas 2D），按 `window.devicePixelRatio` 缩放适配高清显示。

引入方式一：UMD script 标签（全局入口为 `window.miniProgramRC.default`）：

```html
<script src="./dist/main.js"></script>
<script>
  const { Stage, Rect } = window.miniProgramRC.default;
</script>
```

引入方式二：bundler 中通过 npm 引入：

```JavaScript
import mprc from 'mini-program-rc';
const { Stage, Rect } = mprc;
```

页面中放置渲染 canvas 与一个隐藏的 hit-canvas（用于像素级命中检测）：

```html
<canvas id="canvas" style="width: 375px; height: 300px"></canvas>
<canvas id="hitCanvas" style="position: fixed; top: -9999px; left: -9999px"></canvas>
```

初始化并绑定 DOM 触摸事件（`clientX` / `clientY` 会依据 `getBoundingClientRect()` 自动换算为 Stage 坐标，无需手工转换）：

```JavaScript
const canvas = document.querySelector('#canvas');
const hitCanvas = document.querySelector('#hitCanvas');
const stage = new Stage(canvas, 375, 300);
stage.setHitCanvas(hitCanvas);

const rect = new Rect(100, 100, { fillStyle: '#f4862c' });
rect.hitBox = [0, 0, 100, 100];
stage.add(rect);
stage.update();

canvas.addEventListener('touchstart', event => stage.touchStartHandler(event));
canvas.addEventListener('touchmove', event => stage.touchMoveHandler(event));
canvas.addEventListener('touchend', event => stage.touchEndHandler(event));

window.addEventListener('beforeunload', () => stage.stop());
```

页面卸载时请调用 `stage.stop()`（若启用了 `stage.start()` 帧循环，务必停止以避免后台持续运行）。

## 微信小游戏使用

微信小游戏通过 `wx.createCanvas()` 创建全屏主画布，使用 `wx.getSystemInfoSync()` 的 `windowWidth` / `windowHeight` 作为逻辑宽高传入 `new Stage(canvas, windowWidth, windowHeight)`。主画布没有 DOM `getBoundingClientRect`，`clientX` / `clientY` 会按全屏主画布（原点为左上角）自动换算为 Stage 坐标，无需手工转换。基础库 2.16.1+ 自动创建离屏 canvas 完成像素级命中检测，无需额外 hit-canvas 或调用 `setHitCanvas`。

```JavaScript
import mprc from './main.js';
const { Stage, Rect } = mprc;

const canvas = wx.createCanvas();
const { windowWidth, windowHeight } = wx.getSystemInfoSync();
const stage = new Stage(canvas, windowWidth, windowHeight);

const rect = new Rect(100, 100, { fillStyle: '#f4862c' });
rect.hitBox = [0, 0, 100, 100];
stage.add(rect);
stage.update();

wx.onTouchStart(event => stage.touchStartHandler(event));
wx.onTouchMove(event => stage.touchMoveHandler(event));
wx.onTouchEnd(event => stage.touchEndHandler(event));

stage.start();
```

需要连续动画或逐帧渲染时按需调用 `stage.start()`，小游戏 `onHide` / `onDestroy` 时调用 `stage.stop()` 停止帧循环。

## 查看项目示例或二次开发

`npm run watch`

用微信小程序编辑器导入该项目下的 weapp 文件。

## 内置对象

### Group

用于分组，group 也可以嵌套 group，父容器的属性会叠加在子属性上, 例如：

- group 的 x 是 100, group 里的 bitmap 的 x 是 200， 最后 bitmap 渲染到 stage 上的 x 是 300
- group 的 alpha 是 0.7, group 里的 bitmap 的 alpha 是 0.6, 最后 bitmap 渲染到 stage 上的 alpha 是 0.42

```JavaScript
const group = new Group();
const rect = new Rect(100, 100, {
  fillStyle: 'black'
});
group.add(rect);
stage.add(group);
stage.update();
```

group 拥有常用的 add 和 remove 方法进行元素的增加和删除。先 add 的会先绘制，所有后 add 的会盖在先 add 的上面。

#### Group 方法

##### add

添加对象

```JavaScript
group.add(child);
```

##### remove

移除对象

```JavaScript
group.remove(child);
```

##### empty

清空子对象

```JavaScript
group.empty();
```

##### replace

使用一个对象替代子对象

```JavaScript
group.replace(current, pre);
```

### Stage

最大的顶层容器，继承自 Group，所以 Group 拥有的方法它全都有。

#### Stage 方法

##### update

任何元素添加到 Stage 上是看不到的，须要执行 update 方法。

任何元素属性的修改请执行 stage.update() 来更新渲染。

```JavaScript
stage.update();
```

##### start

启动内置帧循环，优先使用 `container.requestAnimationFrame`，Web 浏览器下回退全局 `requestAnimationFrame`，逐帧推进子树中所有 `playing === true` 的 Sprite 并渲染；默认不开启，重复调用幂等。宿主缺少 `requestAnimationFrame` / `cancelAnimationFrame` 时会抛出错误。

```JavaScript
stage.start();
```

##### stop

停止内置帧循环，之后不再自动推进 Sprite 或渲染，仍可手动调用 `stage.update()` 更新画面。建议页面 `onHide` / `onUnload` 时调用。

```JavaScript
stage.stop();
```

##### setHitCanvas

设置模拟虚拟 canvas，接受一个参数 canvas 对象，用于计算像素级的 touch 事件目标。基础库 2.16.1+ 已自动使用离屏 canvas，显式调用会覆盖默认离屏画布。

```JavaScript
stage.setHitCanvas(hitCanvas);
```

##### getTextWidth

获取要渲染文字的宽度，两个参数，第一个参数是 `text: string`，待绘制的文字，第二个参数是 `font: string`，设置的文字样式。

##### loadImage

Stage 内置图片加载器，接受一个参数`url: string`，返回一个 Promise 对象。

Promise 执行结果是 Image 对象，用于 bitmap 绘制。

```JavaScript
const stage = new Stage(canvas, 200, 200);
const imgObj2 = await stage.loadImage('../logo.png');

const bitmap = new Bitmap(imgObj2);
stage.add(bitmap);
stage.update();
```

### Bitmap

Bitmap 接受一个参数，Image 对象的实例，不能使用 url 或者本地路径，bitmap 为同步，无回调方法。

```JavaScript
const bitmap = new Bitmap(img);
stage.add(bitmap);
stage.update();
```

可以设置图片裁剪显示区域，和其他 transform 属性:

```JavaScript
const bitmap = new Bitmap(img);
bitmap.x = 50;

const clipPath = new Graphics();
clipPath.rect(0, 0, 100, 200);
clipPath.x = 0;
clipPath.y = 50;
bitmap.clip(clipPath);
stage.add(bitmap);
stage.update();
```

### Sprite

Sprite 继承自 Bitmap，按顺序播放传入的 Image 数组，`frameRate` 默认为 12，`loop` 默认为 true。时间由调用方传入（单位毫秒），Sprite 不自行计时。

不启用帧循环时的手动驱动方式：

```JavaScript
const sprite = new Sprite(frames, { frameRate: 12, loop: true });
sprite.play();
stage.add(sprite);

function tick(dt) {
  sprite.update(dt);
  stage.update();
}
```

启用 `stage.start()` 后，Stage 会自动按帧驱动所有 `playing === true` 的 Sprite 并渲染，无需手写 tick：

```JavaScript
const sprite = new Sprite(frames, { frameRate: 12, loop: true });
sprite.play();
stage.add(sprite);
stage.start();

stage.stop();
```

内置帧循环默认关闭，需要连续动画时显式调用 `stage.start()`；页面 `onHide` / `onUnload` 时请调用 `stage.stop()` 停止帧循环，避免后台持续运行。

### Text

文本对象

```JavaScript
const text = new Text(item.key, {
  font: `normal normal 20px Arial`,
  color: '#000000',
  baseline: 'bottom'
});
```

### Graphics

绘图对象，用于使用基本的连缀方式的 Canvas 指令绘制图形。

```JavaScript
const graphics = new Graphics();
graphics
  .beginPath()
  .arc(0, 0, 10, 0, Math.PI * 2)
  .closePath()
  .fillStyle('#f4862c')
  .fill()
  .strokeStyle('black')
  .stroke();

graphics.x = 100;
graphics.y = 200;

stage.add(graphics);
```

特别注意，如果你在某个循环中执行 graphics 连缀绘制操作，请务必加上 clear() 方法，否则绘制命令会不断累积，导致内存与绘制开销持续增长:

```JavaScript
setInterval(function () {
  graphics
    .clear()
    .beginPath()
    .arc(0, 0, 10, 0, Math.PI * 2)
    .stroke();
}, 16);
```

#### Graphics.svgPath

`svgPath(d: string)` 接受 SVG path 的 `d` 字符串，解析后按 Canvas 指令追加到 `Graphics.cmds`，返回 `this` 支持连缀；支持 `M/m`、`L/l`、`H/h`、`V/v`、`C/c`、`S/s`、`Q/q`、`T/t`、`A/a`、`Z/z`。

```JavaScript
const g = new Graphics();
g.svgPath('M10 10 L60 10 A20 20 0 0 1 60 50 Z')
  .fillStyle('#f4862c')
  .fill()
  .strokeStyle('black')
  .stroke();
stage.add(g);
stage.update();
```

### Shape

#### Rect

```JavaScript
const rect = new Rect(200, 100, {
  fillStyle: 'black'
});
```

#### Circle

```JavaScript
const circle = new Circle(10);
```

#### Ellipse

```JavaScript
const ellipse = new Ellipse(120, 20);
```

#### Path

`new Path(pathData, option?)` 使用 SVG path 字符串绘制矢量形状，option 支持 `fillStyle`、`strokeStyle`、`lineWidth`。

```JavaScript
const path = new Path('M0 0 L50 0 L50 50 Z', {
  fillStyle: '#f4862c',
  strokeStyle: '#000000',
  lineWidth: 2
});
stage.add(path);
stage.update();
```

#### RoundedRect

`new RoundedRect(width, height, r, option?)`，圆角矩形。option 支持 `fillStyle`、`strokeStyle`、`lineWidth`，以及 `lt`/`rt`/`lb`/`rb` 控制四个角的圆角开关（默认全为 true）。

#### ArrowPath

`new ArrowPath(path, option?)`，折线与箭头。`path` 为 `[{ x, y }, ...]` 顶点数组，option 支持 `strokeStyle`、`lineWidth`、`headSize`。

#### Polygon

`new Polygon(vertex, options?)`，多边形。`vertex` 为 `[[x, y], ...]` 顶点数组，`options` 使用 `fillColor`、`strokeColor`。

#### Sector

`new Sector(r, from, to, option?)`，扇形，`from`/`to` 为弧度，option 支持 `fillStyle`、`strokeStyle`、`lineWidth`。

#### EquilateralPolygon

`new EquilateralPolygon(num, r, options?)`，正多边形，`num` 为边数、`r` 为外接圆半径，options 支持 `fillStyle`、`strokeStyle`、`lineWidth`。

## 属性

### Transform

| 属性名   | 描述                            |
| -------- | ------------------------------- |
| x        | 水平偏移                        |
| y        | 竖直偏移                        |
| scaleX   | 水平缩放                        |
| scaleY   | 竖直缩放                        |
| scale    | 同时设置或读取 scaleX 和 scaleY |
| rotation | 旋转                            |
| skewX    | 歪斜 X                          |
| skewY    | 歪斜 Y                          |
| regX     | 旋转基点 X                      |
| regY     | 旋转基点 Y                      |

### Alpha

| 属性名 | 描述         |
| ------ | ------------ |
| alpha  | 元素的透明度 |

如果父子都设置了 alpha 会进行乘法叠加。

### CompositeOperation

| 属性名             | 描述                             |
| ------------------ | -------------------------------- |
| compositeOperation | 源图像绘制到目标图像上的叠加模式 |

注意这里如果自身没有定义 compositeOperation 会进行向上查找，找到最近的定义了 compositeOperation 的父容器作为自己的 compositeOperation。

### Shadow

| 属性名 | 描述 |
| ------ | ---- |
| shadow | 阴影 |

使用方式:

```JavaScript
obj.shadow = {
  color: '#42B035',
  offsetX: -5,
  offsetY: 5,
  blur: 10
};
```

### Fixed

| 属性名 | 描述                                       |
| ------ | ------------------------------------------ |
| fixed  | 是否相对 Stage 逻辑坐标固定定位，默认 false |

`fixed = true` 的节点在渲染与命中检测时都不叠加祖辈 transform，只从自身矩阵开始；其子孙以该 fixed 节点矩阵为基准。`alpha`、`visible`、`shadow`、`compositeOperation` 仍沿完整祖先链继承，不受 fixed 影响。

```JavaScript
const group = new Group();
group.x = 100;
group.y = 50;
group.scale = 2;

const badge = new Rect(40, 20, { fillStyle: '#f4862c' });
badge.fixed = true;
badge.x = 10;
badge.y = 10;
group.add(badge);
stage.add(group);
stage.update();
```

### Filter

| 属性名 | 描述                                              |
| ------ | ------------------------------------------------- |
| filter | CSS filter 字符串，默认 null，透传给 `ctx.filter` |

```JavaScript
const rect = new Rect(100, 100, { fillStyle: '#f4862c' });
rect.filter = 'blur(4px) grayscale(100%)';
stage.add(rect);
stage.update();
```

该能力依赖宿主 `CanvasRenderingContext2D.filter`：微信开发者工具与 Web 环境有效，但微信真机暂不支持 `ctx.filter`（微信官方社区已确认）。在真机上需自行降级，例如使用 `shadow`、`compositeOperation` 或图片预滤镜。

### Stage

| 属性名 | 描述                 |
| ------ | -------------------- |
| stage  | 获取元素所在的 Stage |

使用方式:

```JavaScript
obj.stage;
```

## 方法

### destroy

销毁自己

```js
obj.destroy();
```

注意：Group 销毁会清空自身直接子节点（不递归销毁孙节点），并把自身从父级移除，不会销毁父级或 Stage

## 事件

| 事件名     | 描述               |
| ---------- | ------------------ |
| tap        | 手指触摸后马上离开 |
| touchstart | 手指触摸动作开始   |
| touchmove  | 手指触摸后移动     |
| touchend   | 手指触摸动作结束   |
| drag       | 拖拽               |

事件触发精确到像素级。如果要使用元素的矩形区域为点击区域，则需要设置元素的 hitBox 。

## 裁剪

```JavaScript
const stage = new Stage(canvas, 600, 400);
const bitmap = new Bitmap(imgObj2);

const clipPath = new Graphics();
clipPath.arc(40, 40, 25, 0, Math.PI * 2);
bitmap.clip(clipPath);

stage.add(bitmap);
```

使用下面的代码可以得到同样的效果:

```JavaScript
const stage = new Stage(canvas, 600, 400);
const bitmap = new Bitmap(imgObj2);

const clipPath = new Graphics();
clipPath.x = 40;
clipPath.y = 40;
clipPath.arc(0, 0, 25, 0, Math.PI * 2);
bitmap.clip(clipPath);

stage.add(bitmap);
```

裁剪区域同样支持所有 transform 属性(x,y,scaleX,scaleY,rotation,skewX,skewY,regX,regY)。

## 自定义对象

### 自定义 Shape

自定义 Shape 继承自 Shape:

```JavaScript
class Sector extends Shape {
  constructor(r, from, to, option) {
    super();

    this.option = option || {};
    this.r = r;
    this.from = from;
    this.to = to;
  }

  draw() {
    this.beginPath()
      .moveTo(0, 0)
      .arc(0, 0, this.r, this.from, this.to)
      .closePath()
      .fillStyle(this.option.fillStyle)
      .fill()
      .strokeStyle(this.option.strokeStyle)
      .lineWidth(this.option.lineWidth)
      .stroke();
  }
}
```

使用 Shape:

```JavaScript
const sector = new Sector(10, 0, Math.PI / 6, {
  fillStyle: 'red',
  lineWidth: 2
})
stage.add(sector)
stage.update()
```

### 自定义 Element

自定义 Element 继承自 Group:

```JavaScript
class Button extends Group {
  constructor (stage, option) {
    super()
    this.width = option.width
    this.roundedRect = new RoundedRect(option.width, option.height, option.r)
    this.text = new Text(option.text, {
      font: option.font,
      color: option.color
    })

    this.text.x = option.width / 2 - stage.getTextWidth(option.text, option.font) / 2 * this.text.scaleX
    this.text.y = option.height / 2 - 10 + 5 * this.text.scaleY
    this.add(this.roundedRect, this.text)
  }
}

export default Button
```

使用:

```JavaScript
const button = new Button(stage, {
  width: 100,
  height: 40,
  text: 'Click Me!'
});
```

一般情况下，稍微复杂组合体都建议使用继承自 Group，这样利于扩展也方便管理自身内部的元件。

## 图片加载器

图片加载器返回 Promise

```JavaScript
const { loadImage } = mprc;

// canvas 参数为获取的 canvas 节点对象
const imgObj = await loadImage('../logo.png', canvas);

// stage的图片加载方法
const stage = new Stage(canvas, 200, 200);
const imgObj2 = await stage.loadImage('../logo.png');

const bitmap = new Bitmap(imgObj2);
stage.add(bitmap);
stage.update();
```

## 适用场景与建议

项目轻量，使用简单，可用于对文字、图片、图形等绘制。适合海报、拼图、图表展示，以及交互复杂的轻量 2D 游戏（棋牌、卡牌、解谜、回合制、文字类等）开发。

对手势相关事件有良好的支持，内置拖拽功能，支持矩形边界和像素级边界两种选择方式；命中检测基于离屏 / hit-canvas 像素判定，目前仅支持单指拖拽，不支持多点触控手势。

帧循环按需启停：默认关闭，静态内容在状态变化时调用 `stage.update()` 即可；连续动画调用 `stage.start()` 自动驱动，页面退出时用 `stage.stop()` 停止。

引擎保持轻量，没有提供离屏缓存、碰撞检测与物理系统；若要开发大量对象高频运动的实时动作游戏，更适合选用带缓存与物理能力的游戏引擎。

项目对 canvas 的初始化采用显式设置宽高和通过缩放适应像素密度，显示高清。

## 注意事项

- _本项目支持微信小程序 canvas 2D（基础库 2.9.0 以上版本）、微信小游戏与 Web 浏览器 Canvas 2D_

- _该项目初始化传入参数为 canvas 对象而不是 ID，所以应获取 canvas 对象后初始化，具体请查看示例代码（Web 端即 `document.querySelector('canvas')` 得到的元素）_

## License

MIT
