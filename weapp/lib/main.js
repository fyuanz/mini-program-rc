(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define("miniProgramRC", [], factory);
	else if(typeof exports === 'object')
		exports["miniProgramRC"] = factory();
	else
		root["miniProgramRC"] = factory();
})(this, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/event/event.ts"
/*!****************************!*\
  !*** ./src/event/event.ts ***!
  \****************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
var _type = Symbol('type');
var _bubbles = Symbol('bubbles');
var _originalEvent = Symbol('_originalEvent');
var Event = /** @class */ (function () {
    function Event() {
        this[_type] = '';
        this[_originalEvent] = null;
        this[_bubbles] = true;
        this.cancelBubble = false;
    }
    Event.prototype.stopPropagation = function () {
        this.cancelBubble = true;
    };
    Object.defineProperty(Event.prototype, "type", {
        get: function () {
            return this[_type];
        },
        set: function (value) {
            this[_type] = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Event.prototype, "originalEvent", {
        get: function () {
            return this[_originalEvent];
        },
        set: function (value) {
            this[_originalEvent] = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Event.prototype, "bubbles", {
        get: function () {
            return this[_bubbles];
        },
        set: function (value) {
            this[_bubbles] = value;
        },
        enumerable: false,
        configurable: true
    });
    return Event;
}());
exports["default"] = Event;


/***/ },

/***/ "./src/geom/displayProps.ts"
/*!**********************************!*\
  !*** ./src/geom/displayProps.ts ***!
  \**********************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var matrix2d_1 = __importDefault(__webpack_require__(/*! ./matrix2d */ "./src/geom/matrix2d.ts"));
var DisplayProps = /** @class */ (function () {
    function DisplayProps(visible, alpha, shadow, compositeOperation, matrix) {
        this.setValue(visible, alpha, shadow, compositeOperation, matrix);
    }
    DisplayProps.prototype.setValue = function (visible, alpha, shadow, compositeOperation, matrix) {
        this.visible = visible == null ? true : !!visible;
        this.alpha = alpha == null ? 1 : alpha;
        this.shadow = shadow || null;
        this.compositeOperation = compositeOperation || null;
        this.matrix = matrix || (this.matrix && this.matrix.identity()) || new matrix2d_1.default();
        return this;
    };
    DisplayProps.prototype.append = function (visible, alpha, shadow, compositeOperation, matrix) {
        this.alpha *= alpha;
        this.shadow = shadow || this.shadow;
        this.compositeOperation = compositeOperation || this.compositeOperation;
        this.visible = this.visible && visible;
        matrix && this.matrix.appendMatrix(matrix);
        return this;
    };
    DisplayProps.prototype.prepend = function (visible, alpha, shadow, compositeOperation, matrix) {
        this.alpha *= alpha;
        this.shadow = this.shadow || shadow;
        this.compositeOperation = this.compositeOperation || compositeOperation;
        this.visible = this.visible && visible;
        matrix && this.matrix.prependMatrix(matrix);
        return this;
    };
    DisplayProps.prototype.identity = function () {
        this.visible = true;
        this.alpha = 1;
        this.shadow = this.compositeOperation = null;
        this.matrix.identity();
        return this;
    };
    return DisplayProps;
}());
exports["default"] = DisplayProps;


/***/ },

/***/ "./src/geom/matrix2d.ts"
/*!******************************!*\
  !*** ./src/geom/matrix2d.ts ***!
  \******************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
var Matrix2D = (function () {
    var DEG_TO_RAD = Math.PI / 180;
    var Matrix2D = function Matrix2D(a, b, c, d, tx, ty) {
        this.setValues(a, b, c, d, tx, ty);
    };
    Matrix2D.DEG_TO_RAD = DEG_TO_RAD;
    Matrix2D.identity = null;
    var p = Matrix2D.prototype;
    p.setValues = function (a, b, c, d, tx, ty) {
        this.a = a == null ? 1 : a;
        this.b = b || 0;
        this.c = c || 0;
        this.d = d == null ? 1 : d;
        this.tx = tx || 0;
        this.ty = ty || 0;
        return this;
    };
    p.append = function (a, b, c, d, tx, ty) {
        var a1 = this.a;
        var b1 = this.b;
        var c1 = this.c;
        var d1 = this.d;
        var tx1 = this.tx;
        var ty1 = this.ty;
        this.a = a1 * a + c1 * b;
        this.b = b1 * a + d1 * b;
        this.c = a1 * c + c1 * d;
        this.d = b1 * c + d1 * d;
        this.tx = a1 * tx + c1 * ty + tx1;
        this.ty = b1 * tx + d1 * ty + ty1;
        return this;
    };
    p.prepend = function (a, b, c, d, tx, ty) {
        var a2 = this.a;
        var b2 = this.b;
        var c2 = this.c;
        var d2 = this.d;
        var tx2 = this.tx;
        var ty2 = this.ty;
        this.a = a * a2 + c * b2;
        this.b = b * a2 + d * b2;
        this.c = a * c2 + c * d2;
        this.d = b * c2 + d * d2;
        this.tx = a * tx2 + c * ty2 + tx;
        this.ty = b * tx2 + d * ty2 + ty;
        return this;
    };
    p.appendMatrix = function (matrix) {
        return this.append(matrix.a, matrix.b, matrix.c, matrix.d, matrix.tx, matrix.ty);
    };
    p.prependMatrix = function (matrix) {
        return this.prepend(matrix.a, matrix.b, matrix.c, matrix.d, matrix.tx, matrix.ty);
    };
    p.appendTransform = function (x, y, scaleX, scaleY, degrees, skewX, skewY, regX, regY) {
        var a1 = this.a;
        var b1 = this.b;
        var c1 = this.c;
        var d1 = this.d;
        var tx1 = this.tx;
        var ty1 = this.ty;
        var cos;
        var sin;
        if (degrees % 360) {
            var angle = degrees * DEG_TO_RAD;
            cos = Math.cos(angle);
            sin = Math.sin(angle);
        }
        else {
            cos = 1;
            sin = 0;
        }
        var oA = cos * scaleX + -sin * 0;
        var oB = sin * scaleX + cos * 0;
        var oC = cos * 0 + -sin * scaleY;
        var oD = sin * 0 + cos * scaleY;
        var oTx = cos * 0 + -sin * 0 + 0;
        var oTy = sin * 0 + cos * 0 + 0;
        var lA;
        var lB;
        var lC;
        var lD;
        var lTx;
        var lTy;
        if (skewX || skewY) {
            var radX = skewX * DEG_TO_RAD;
            var radY = skewY * DEG_TO_RAD;
            var kA = Math.cos(radY);
            var kB = Math.sin(radY);
            var kC = -Math.sin(radX);
            var kD = Math.cos(radX);
            var m1A = 1 * kA + 0 * kB;
            var m1B = 0 * kA + 1 * kB;
            var m1C = 1 * kC + 0 * kD;
            var m1D = 0 * kC + 1 * kD;
            var m1Tx = 1 * 0 + 0 * 0 + x;
            var m1Ty = 0 * 0 + 1 * 0 + y;
            lA = m1A * oA + m1C * oB;
            lB = m1B * oA + m1D * oB;
            lC = m1A * oC + m1C * oD;
            lD = m1B * oC + m1D * oD;
            lTx = m1A * oTx + m1C * oTy + m1Tx;
            lTy = m1B * oTx + m1D * oTy + m1Ty;
        }
        else {
            lA = 1 * oA + 0 * oB;
            lB = 0 * oA + 1 * oB;
            lC = 1 * oC + 0 * oD;
            lD = 0 * oC + 1 * oD;
            lTx = 1 * oTx + 0 * oTy + x;
            lTy = 0 * oTx + 1 * oTy + y;
        }
        this.a = a1 * lA + c1 * lB;
        this.b = b1 * lA + d1 * lB;
        this.c = a1 * lC + c1 * lD;
        this.d = b1 * lC + d1 * lD;
        this.tx = a1 * lTx + c1 * lTy + tx1;
        this.ty = b1 * lTx + d1 * lTy + ty1;
        if (regX || regY) {
            this.tx -= regX * this.a + regY * this.c;
            this.ty -= regX * this.b + regY * this.d;
        }
        return this;
    };
    p.prependTransform = function (x, y, scaleX, scaleY, degrees, skewX, skewY, regX, regY) {
        if (regX || regY) {
            this.tx -= regX;
            this.ty -= regY;
        }
        var a2 = this.a;
        var b2 = this.b;
        var c2 = this.c;
        var d2 = this.d;
        var tx2 = this.tx;
        var ty2 = this.ty;
        var cos;
        var sin;
        if (degrees % 360) {
            var angle = degrees * DEG_TO_RAD;
            cos = Math.cos(angle);
            sin = Math.sin(angle);
        }
        else {
            cos = 1;
            sin = 0;
        }
        var oA = cos * scaleX + -sin * 0;
        var oB = sin * scaleX + cos * 0;
        var oC = cos * 0 + -sin * scaleY;
        var oD = sin * 0 + cos * scaleY;
        var oTx = cos * 0 + -sin * 0 + 0;
        var oTy = sin * 0 + cos * 0 + 0;
        var lA;
        var lB;
        var lC;
        var lD;
        var lTx;
        var lTy;
        if (skewX || skewY) {
            var radX = skewX * DEG_TO_RAD;
            var radY = skewY * DEG_TO_RAD;
            var kA = Math.cos(radY);
            var kB = Math.sin(radY);
            var kC = -Math.sin(radX);
            var kD = Math.cos(radX);
            var m1A = 1 * kA + 0 * kB;
            var m1B = 0 * kA + 1 * kB;
            var m1C = 1 * kC + 0 * kD;
            var m1D = 0 * kC + 1 * kD;
            var m1Tx = 1 * 0 + 0 * 0 + x;
            var m1Ty = 0 * 0 + 1 * 0 + y;
            lA = m1A * oA + m1C * oB;
            lB = m1B * oA + m1D * oB;
            lC = m1A * oC + m1C * oD;
            lD = m1B * oC + m1D * oD;
            lTx = m1A * oTx + m1C * oTy + m1Tx;
            lTy = m1B * oTx + m1D * oTy + m1Ty;
        }
        else {
            lA = 1 * oA + 0 * oB;
            lB = 0 * oA + 1 * oB;
            lC = 1 * oC + 0 * oD;
            lD = 0 * oC + 1 * oD;
            lTx = 1 * oTx + 0 * oTy + x;
            lTy = 0 * oTx + 1 * oTy + y;
        }
        this.a = lA * a2 + lC * b2;
        this.b = lB * a2 + lD * b2;
        this.c = lA * c2 + lC * d2;
        this.d = lB * c2 + lD * d2;
        this.tx = lA * tx2 + lC * ty2 + lTx;
        this.ty = lB * tx2 + lD * ty2 + lTy;
        return this;
    };
    p.rotate = function (angle) {
        var rad = angle * DEG_TO_RAD;
        var cos = Math.cos(rad);
        var sin = Math.sin(rad);
        var negSin = -sin;
        var a1 = this.a;
        var b1 = this.b;
        var c1 = this.c;
        var d1 = this.d;
        var tx1 = this.tx;
        var ty1 = this.ty;
        this.a = a1 * cos + c1 * sin;
        this.b = b1 * cos + d1 * sin;
        this.c = a1 * negSin + c1 * cos;
        this.d = b1 * negSin + d1 * cos;
        this.tx = a1 * 0 + c1 * 0 + tx1;
        this.ty = b1 * 0 + d1 * 0 + ty1;
        return this;
    };
    p.skew = function (skewX, skewY) {
        var radX = skewX * DEG_TO_RAD;
        var radY = skewY * DEG_TO_RAD;
        var cosY = Math.cos(radY);
        var sinY = Math.sin(radY);
        var negSinX = -Math.sin(radX);
        var cosX = Math.cos(radX);
        var a1 = this.a;
        var b1 = this.b;
        var c1 = this.c;
        var d1 = this.d;
        var tx1 = this.tx;
        var ty1 = this.ty;
        this.a = a1 * cosY + c1 * sinY;
        this.b = b1 * cosY + d1 * sinY;
        this.c = a1 * negSinX + c1 * cosX;
        this.d = b1 * negSinX + d1 * cosX;
        this.tx = a1 * 0 + c1 * 0 + tx1;
        this.ty = b1 * 0 + d1 * 0 + ty1;
        return this;
    };
    p.scale = function (x, y) {
        var a1 = this.a;
        var b1 = this.b;
        var c1 = this.c;
        var d1 = this.d;
        var tx1 = this.tx;
        var ty1 = this.ty;
        this.a = a1 * x + c1 * 0;
        this.b = b1 * x + d1 * 0;
        this.c = a1 * 0 + c1 * y;
        this.d = b1 * 0 + d1 * y;
        this.tx = a1 * 0 + c1 * 0 + tx1;
        this.ty = b1 * 0 + d1 * 0 + ty1;
        return this;
    };
    p.translate = function (x, y) {
        var a1 = this.a;
        var b1 = this.b;
        var c1 = this.c;
        var d1 = this.d;
        var tx1 = this.tx;
        var ty1 = this.ty;
        this.a = a1 * 1 + c1 * 0;
        this.b = b1 * 1 + d1 * 0;
        this.c = a1 * 0 + c1 * 1;
        this.d = b1 * 0 + d1 * 1;
        this.tx = a1 * x + c1 * y + tx1;
        this.ty = b1 * x + d1 * y + ty1;
        return this;
    };
    p.identity = function () {
        return this.setValues(1, 0, 0, 1, 0, 0);
    };
    p.invert = function () {
        var a = this.a;
        var b = this.b;
        var c = this.c;
        var d = this.d;
        var tx = this.tx;
        var ty = this.ty;
        var det = a * d - b * c;
        this.a = d / det;
        this.b = -b / det;
        this.c = -c / det;
        this.d = a / det;
        this.tx = (c * ty - d * tx) / det;
        this.ty = -(a * ty - b * tx) / det;
        return this;
    };
    p.isIdentity = function () {
        return this.tx === 0 && this.ty === 0 && this.a === 1 && this.b === 0 && this.c === 0 && this.d === 1;
    };
    p.equals = function (matrix) {
        return (this.tx === matrix.tx &&
            this.ty === matrix.ty &&
            this.a === matrix.a &&
            this.b === matrix.b &&
            this.c === matrix.c &&
            this.d === matrix.d);
    };
    p.transformPoint = function (x, y, pt) {
        var target = pt || {};
        target.x = x * this.a + y * this.c + this.tx;
        target.y = x * this.b + y * this.d + this.ty;
        return target;
    };
    p.decompose = function (target) {
        var out = (target == null ? {} : target);
        out.x = this.tx;
        out.y = this.ty;
        out.scaleX = Math.sqrt(this.a * this.a + this.b * this.b);
        out.scaleY = Math.sqrt(this.c * this.c + this.d * this.d);
        var columnXAngle = Math.atan2(-this.c, this.d);
        var columnYAngle = Math.atan2(this.b, this.a);
        if (Math.abs(1 - columnXAngle / columnYAngle) < 0.00001) {
            var angle = columnYAngle / DEG_TO_RAD;
            if (this.a < 0 && this.d >= 0) {
                angle += angle <= 0 ? 180 : -180;
            }
            out.rotation = angle;
            out.skewX = 0;
            out.skewY = 0;
        }
        else {
            out.skewX = columnXAngle / DEG_TO_RAD;
            out.skewY = columnYAngle / DEG_TO_RAD;
        }
        return out;
    };
    p.copy = function (matrix) {
        return this.setValues(matrix.a, matrix.b, matrix.c, matrix.d, matrix.tx, matrix.ty);
    };
    p.clone = function () {
        return new Matrix2D(this.a, this.b, this.c, this.d, this.tx, this.ty);
    };
    p.toString = function () {
        return ('[Matrix2D (a=' +
            this.a +
            ' b=' +
            this.b +
            ' c=' +
            this.c +
            ' d=' +
            this.d +
            ' tx=' +
            this.tx +
            ' ty=' +
            this.ty +
            ')]');
    };
    Matrix2D.identity = new Matrix2D();
    return Matrix2D;
})();
exports["default"] = Matrix2D;


/***/ },

/***/ "./src/geom/rectangle.ts"
/*!*******************************!*\
  !*** ./src/geom/rectangle.ts ***!
  \*******************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
var Rectangle = /** @class */ (function () {
    function Rectangle(x, y, width, height) {
        this.setValues(x, y, width, height);
    }
    Rectangle.prototype.setValues = function (x, y, width, height) {
        this.x = x || 0;
        this.y = y || 0;
        this.width = width || 0;
        this.height = height || 0;
        return this;
    };
    Rectangle.prototype.extend = function (x, y, width, height) {
        width = width || 0;
        height = height || 0;
        if (x + width > this.x + this.width) {
            this.width = x + width - this.x;
        }
        if (y + height > this.y + this.height) {
            this.height = y + height - this.y;
        }
        if (x < this.x) {
            this.width += this.x - x;
            this.x = x;
        }
        if (y < this.y) {
            this.height += this.y - y;
            this.y = y;
        }
        return this;
    };
    Rectangle.prototype.copy = function (rectangle) {
        return this.setValues(rectangle.x, rectangle.y, rectangle.width, rectangle.height);
    };
    Rectangle.prototype.contains = function (x, y, width, height) {
        width = width || 0;
        height = height || 0;
        return (x >= this.x &&
            x + width <= this.x + this.width &&
            y >= this.y &&
            y + height <= this.y + this.height);
    };
    Rectangle.prototype.isEmpty = function () {
        return this.width <= 0 || this.height <= 0;
    };
    Rectangle.prototype.clone = function () {
        return new Rectangle(this.x, this.y, this.width, this.height);
    };
    return Rectangle;
}());
exports["default"] = Rectangle;


/***/ },

/***/ "./src/index.ts"
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var index_1 = __importDefault(__webpack_require__(/*! ./render/index */ "./src/render/index.ts"));
var stage_1 = __importDefault(__webpack_require__(/*! ./node/stage */ "./src/node/stage.ts"));
var group_1 = __importDefault(__webpack_require__(/*! ./node/group */ "./src/node/group.ts"));
var bitmap_1 = __importDefault(__webpack_require__(/*! ./node/bitmap */ "./src/node/bitmap.ts"));
var text_1 = __importDefault(__webpack_require__(/*! ./node/text */ "./src/node/text.ts"));
var graphics_1 = __importDefault(__webpack_require__(/*! ./node/graphics */ "./src/node/graphics.ts"));
var shape_1 = __importDefault(__webpack_require__(/*! ./node/shape/shape */ "./src/node/shape/shape.ts"));
var rect_1 = __importDefault(__webpack_require__(/*! ./node/shape/rect */ "./src/node/shape/rect.ts"));
var circle_1 = __importDefault(__webpack_require__(/*! ./node/shape/circle */ "./src/node/shape/circle.ts"));
var rounded_rect_1 = __importDefault(__webpack_require__(/*! ./node/shape/rounded-rect */ "./src/node/shape/rounded-rect.ts"));
var arrow_path_1 = __importDefault(__webpack_require__(/*! ./node/shape/arrow-path */ "./src/node/shape/arrow-path.ts"));
var ellipse_1 = __importDefault(__webpack_require__(/*! ./node/shape/ellipse */ "./src/node/shape/ellipse.ts"));
var polygon_1 = __importDefault(__webpack_require__(/*! ./node/shape/polygon */ "./src/node/shape/polygon.ts"));
var sector_1 = __importDefault(__webpack_require__(/*! ./node/shape/sector */ "./src/node/shape/sector.ts"));
var equilateral_polygon_1 = __importDefault(__webpack_require__(/*! ./node/shape/equilateral-polygon */ "./src/node/shape/equilateral-polygon.ts"));
var sprite_1 = __importDefault(__webpack_require__(/*! ./node/sprite */ "./src/node/sprite.ts"));
var path_1 = __importDefault(__webpack_require__(/*! ./node/shape/path */ "./src/node/shape/path.ts"));
var utils = __importStar(__webpack_require__(/*! ./utils/util */ "./src/utils/util.ts"));
var mprc = {
    Render: index_1.default,
    Stage: stage_1.default,
    Group: group_1.default,
    Bitmap: bitmap_1.default,
    Text: text_1.default,
    Graphics: graphics_1.default,
    Shape: shape_1.default,
    Rect: rect_1.default,
    Circle: circle_1.default,
    RoundedRect: rounded_rect_1.default,
    ArrowPath: arrow_path_1.default,
    Ellipse: ellipse_1.default,
    Polygon: polygon_1.default,
    Sector: sector_1.default,
    EquilateralPolygon: equilateral_polygon_1.default,
    loadImage: utils.loadImage,
    Sprite: sprite_1.default,
    Path: path_1.default
};
exports["default"] = mprc;


/***/ },

/***/ "./src/node/bitmap.ts"
/*!****************************!*\
  !*** ./src/node/bitmap.ts ***!
  \****************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var node_1 = __importDefault(__webpack_require__(/*! ./node */ "./src/node/node.ts"));
var CACHE_LIMIT = 128;
var cacheOrder = [];
function getCache(src) {
    if (!Object.prototype.hasOwnProperty.call(Bitmap.cache, src)) {
        return undefined;
    }
    return Bitmap.cache[src];
}
function setCache(src, img) {
    Object.defineProperty(Bitmap.cache, src, {
        value: img,
        writable: true,
        enumerable: true,
        configurable: true
    });
    var index = cacheOrder.indexOf(src);
    if (index >= 0) {
        cacheOrder.splice(index, 1);
    }
    cacheOrder.push(src);
    while (cacheOrder.length > CACHE_LIMIT) {
        var oldest = cacheOrder.shift();
        if (Object.prototype.hasOwnProperty.call(Bitmap.cache, oldest)) {
            delete Bitmap.cache[oldest];
        }
    }
}
var Bitmap = /** @class */ (function (_super) {
    __extends(Bitmap, _super);
    function Bitmap(img) {
        var _this = _super.call(this) || this;
        var cached = img.src ? getCache(img.src) : undefined;
        if (cached) {
            _this.img = cached;
            _this.rect = [0, 0, _this.img.width, _this.img.height];
            _this.width = _this.img.width;
            _this.height = _this.img.height;
        }
        else {
            _this.img = img;
            _this.rect = [0, 0, img.width, img.height];
            _this.width = img.width;
            _this.height = img.height;
            if (img.src)
                setCache(img.src, img);
        }
        return _this;
    }
    Bitmap.prototype.render = function (ctx) {
        var rect = this.rect;
        ctx.drawImage(this.img, rect[0], rect[1], rect[2], rect[3], 0, 0, rect[2], rect[3]);
    };
    return Bitmap;
}(node_1.default));
Bitmap.cache = {};
exports["default"] = Bitmap;


/***/ },

/***/ "./src/node/graphics.ts"
/*!******************************!*\
  !*** ./src/node/graphics.ts ***!
  \******************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var node_1 = __importDefault(__webpack_require__(/*! ./node */ "./src/node/node.ts"));
var svgPath_1 = __webpack_require__(/*! ../utils/svgPath */ "./src/utils/svgPath.ts");
var assMap = {
    fillStyle: true,
    strokeStyle: true,
    lineWidth: true,
    lineCap: true,
    lineDashOffset: true,
    lineJoin: true,
    miterLimit: true
};
function record(g, name, args) {
    g.cmds.push([name, args]);
    return g;
}
var Graphics = /** @class */ (function (_super) {
    __extends(Graphics, _super);
    function Graphics() {
        var _this = _super.call(this) || this;
        _this.cmds = [];
        _this.currentGradient = null;
        return _this;
    }
    Graphics.prototype.clearRect = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'clearRect', arguments);
    };
    Graphics.prototype.rect = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'rect', arguments);
    };
    Graphics.prototype.clear = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        this.cmds.length = 0;
        return this;
    };
    Graphics.prototype.setLineDash = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'setLineDash', arguments);
    };
    Graphics.prototype.strokeRect = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'strokeRect', arguments);
    };
    Graphics.prototype.fillRect = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'fillRect', arguments);
    };
    Graphics.prototype.beginPath = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'beginPath', arguments);
    };
    Graphics.prototype.arc = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'arc', arguments);
    };
    Graphics.prototype.closePath = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'closePath', arguments);
    };
    Graphics.prototype.fillStyle = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'fillStyle', arguments);
    };
    Graphics.prototype.fill = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'fill', arguments);
    };
    Graphics.prototype.strokeStyle = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'strokeStyle', arguments);
    };
    Graphics.prototype.lineWidth = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'lineWidth', arguments);
    };
    Graphics.prototype.lineCap = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'lineCap', arguments);
    };
    Graphics.prototype.lineDashOffset = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'lineDashOffset', arguments);
    };
    Graphics.prototype.lineJoin = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'lineJoin', arguments);
    };
    Graphics.prototype.miterLimit = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'miterLimit', arguments);
    };
    Graphics.prototype.stroke = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'stroke', arguments);
    };
    Graphics.prototype.moveTo = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'moveTo', arguments);
    };
    Graphics.prototype.lineTo = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'lineTo', arguments);
    };
    Graphics.prototype.bezierCurveTo = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'bezierCurveTo', arguments);
    };
    Graphics.prototype.quadraticCurveTo = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'quadraticCurveTo', arguments);
    };
    Graphics.prototype.createRadialGradient = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'createRadialGradient', arguments);
    };
    Graphics.prototype.createLinearGradient = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'createLinearGradient', arguments);
    };
    Graphics.prototype.addColorStop = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'addColorStop', arguments);
    };
    Graphics.prototype.fillGradient = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        this.cmds.push(['fillGradient']);
        return this;
    };
    Graphics.prototype.arcTo = function () {
        var params = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            params[_i] = arguments[_i];
        }
        return record(this, 'arcTo', arguments);
    };
    Graphics.prototype.svgPath = function (d) {
        var cmds = (0, svgPath_1.parseSvgPath)(d);
        for (var i = 0; i < cmds.length; i++) {
            this.cmds.push([cmds[i][0], cmds[i][1]]);
        }
        return this;
    };
    Graphics.prototype.render = function (ctx) {
        var cmds = this.cmds;
        for (var i = 0; i < cmds.length; i++) {
            var cmd = cmds[i];
            var methodName = cmd[0];
            if (assMap[methodName]) {
                ctx[methodName] = cmd[1][0];
            }
            else if (methodName === 'addColorStop') {
                this.currentGradient && this.currentGradient.addColorStop(cmd[1][0], cmd[1][1]);
            }
            else if (methodName === 'fillGradient') {
                ctx.fillStyle = this.currentGradient;
            }
            else {
                var result = ctx[methodName].apply(ctx, cmd[1]);
                if (methodName === 'createRadialGradient' || methodName === 'createLinearGradient') {
                    this.currentGradient = result;
                }
            }
        }
    };
    return Graphics;
}(node_1.default));
exports["default"] = Graphics;


/***/ },

/***/ "./src/node/group.ts"
/*!***************************!*\
  !*** ./src/node/group.ts ***!
  \***************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var node_1 = __importDefault(__webpack_require__(/*! ./node */ "./src/node/node.ts"));
var matrix2d_1 = __importDefault(__webpack_require__(/*! ../geom/matrix2d */ "./src/geom/matrix2d.ts"));
var Group = /** @class */ (function (_super) {
    __extends(Group, _super);
    function Group() {
        var _this = _super.call(this) || this;
        _this.children = [];
        _this.mouseChildren = true;
        return _this;
    }
    Group.prototype.add = function () {
        var len = arguments.length;
        for (var i = 0; i < len; i++) {
            var c = arguments[i];
            var parent_1 = c.parent;
            if (parent_1) {
                parent_1.removeChildAt(parent_1.children.indexOf(c));
            }
            this.children.push(c);
            c.parent = this;
        }
    };
    Group.prototype.addChildAt = function (child, index) {
        var par = child.parent;
        par && par.removeChildAt(par.children.indexOf(child));
        child.parent = this;
        this.children.splice(index, 0, child);
    };
    Group.prototype.removeChildAt = function (index) {
        if (typeof index !== 'number' || index !== Math.floor(index) || index < 0 || index >= this.children.length) {
            return;
        }
        var child = this.children[index];
        if (child) {
            child.parent = null;
        }
        this.children.splice(index, 1);
    };
    Group.prototype.replace = function (current, pre) {
        var index = this.children.indexOf(pre);
        if (index < 0) {
            throw new Error('Group.replace: pre is not a child of this group');
        }
        this.removeChildAt(index);
        this.addChildAt(current, index);
    };
    Group.prototype.remove = function (child) {
        var len = arguments.length;
        for (var i = 0; i < len; i++) {
            var target = arguments[i];
            if (!target)
                continue;
            for (var j = this.children.length - 1; j >= 0; j--) {
                var removed = this.children[j];
                if (target.id === removed.id) {
                    removed.parent = null;
                    this.children.splice(j, 1);
                }
            }
        }
    };
    Group.prototype.empty = function () {
        this.children.forEach(function (child) {
            child.parent = null;
        });
        this.children.length = 0;
    };
    Group.prototype.destroy = function () {
        this.empty();
        if (this.parent) {
            var parent_2 = this.parent;
            var index = parent_2.children ? parent_2.children.indexOf(this) : -1;
            if (index >= 0) {
                parent_2.removeChildAt(index);
            }
            this.parent = null;
        }
    };
    Group.prototype._getObjectsUnderPoint = function (x, y, hitCtx) {
        if (!this._testMask(this, x, y, hitCtx)) {
            return null;
        }
        var scratch = {
            matrices: [],
            own: new matrix2d_1.default(),
            leaf: new matrix2d_1.default(),
            mask: new matrix2d_1.default()
        };
        var rootMatrix = computeFullMatrix(this, new matrix2d_1.default(), scratch.own);
        return hitTestChildren(this, x, y, hitCtx, rootMatrix, computeAlpha(this), scratch, 0);
    };
    Group.prototype._testMask = function (target, x, y, hitCtx) {
        var mask = target.mask;
        if (!mask) {
            return true;
        }
        if (!hitCtx) {
            return false;
        }
        var ctx = hitCtx;
        var mtx = this._props.matrix;
        if (target.fixed) {
            mtx.identity();
        }
        else {
            var parent_3 = target.parent;
            mtx = parent_3 ? parent_3.getConcatenatedMatrix(mtx) : mtx.identity();
        }
        mtx = mask.getMatrix(mask._props.matrix).prependMatrix(mtx);
        ctx.beginPath();
        ctx.setTransform(mtx.a, mtx.b, mtx.c, mtx.d, mtx.tx - x, mtx.ty - y);
        mask.render(ctx);
        ctx.fillStyle = '#000';
        ctx.fill();
        var hit = this._testHit(ctx);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, 2, 2);
        return hit;
    };
    Group.prototype._testHit = function (ctx) {
        return ctx.getImageData(0, 0, 1, 1).data[3] > 1;
    };
    Group.prototype.checkPointInAABB = function (x, y, AABB) {
        var minX = AABB[0];
        if (x < minX)
            return false;
        var minY = AABB[1];
        if (y < minY)
            return false;
        var maxX = minX + AABB[2];
        if (x > maxX)
            return false;
        var maxY = minY + AABB[3];
        if (y > maxY)
            return false;
        return true;
    };
    return Group;
}(node_1.default));
exports["default"] = Group;
function computeFullMatrix(node, out, own) {
    if (node.fixed) {
        return node.getMatrix(out);
    }
    var parent = node.parent;
    if (parent) {
        computeFullMatrix(parent, out, own);
        node.getMatrix(own);
        return out.appendMatrix(own);
    }
    return node.getMatrix(out);
}
function computeChildFullMatrix(child, parentMatrix, out, own) {
    if (child.fixed) {
        return child.getMatrix(out);
    }
    out.copy(parentMatrix);
    child.getMatrix(own);
    return out.appendMatrix(own);
}
function computeAlpha(node) {
    var parent = node.parent;
    return parent ? computeAlpha(parent) * node.alpha : node.alpha;
}
function testMaskWithBase(group, target, base, x, y, hitCtx, scratch) {
    var mask = target.mask;
    if (!mask) {
        return true;
    }
    if (!hitCtx) {
        return false;
    }
    var ctx = hitCtx;
    mask.getMatrix(scratch.own);
    if (base) {
        scratch.mask.copy(base);
        scratch.mask.appendMatrix(scratch.own);
    }
    else {
        scratch.mask.identity();
        scratch.mask.appendMatrix(scratch.own);
    }
    var m = scratch.mask;
    ctx.beginPath();
    ctx.setTransform(m.a, m.b, m.c, m.d, m.tx - x, m.ty - y);
    mask.render(ctx);
    ctx.fillStyle = '#000';
    ctx.fill();
    var hit = group._testHit(ctx);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, 2, 2);
    return hit;
}
function hitBoxContains(node, matrix, x, y) {
    var hitBox = node.hitBox;
    var hx = hitBox[0] || 0;
    var hy = hitBox[1] || 0;
    var hw = hitBox[2] || 0;
    var hh = hitBox[3] || 0;
    var tx = matrix.a * hx + matrix.c * hy + matrix.tx;
    var ty = matrix.b * hx + matrix.d * hy + matrix.ty;
    var x_a = hw * matrix.a;
    var x_b = hw * matrix.b;
    var y_c = hh * matrix.c;
    var y_d = hh * matrix.d;
    var minX = tx;
    var maxX = tx;
    var minY = ty;
    var maxY = ty;
    var value = x_a + tx;
    if (value < minX) {
        minX = value;
    }
    else if (value > maxX) {
        maxX = value;
    }
    value = x_a + y_c + tx;
    if (value < minX) {
        minX = value;
    }
    else if (value > maxX) {
        maxX = value;
    }
    value = y_c + tx;
    if (value < minX) {
        minX = value;
    }
    else if (value > maxX) {
        maxX = value;
    }
    value = x_b + ty;
    if (value < minY) {
        minY = value;
    }
    else if (value > maxY) {
        maxY = value;
    }
    value = x_b + y_d + ty;
    if (value < minY) {
        minY = value;
    }
    else if (value > maxY) {
        maxY = value;
    }
    value = y_d + ty;
    if (value < minY) {
        minY = value;
    }
    else if (value > maxY) {
        maxY = value;
    }
    if (x < minX)
        return false;
    if (y < minY)
        return false;
    if (x > minX + (maxX - minX))
        return false;
    if (y > minY + (maxY - minY))
        return false;
    return true;
}
function hitTestChildren(group, x, y, hitCtx, groupMatrix, groupAlpha, scratch, depth) {
    var children = group.children;
    for (var i = children.length - 1; i >= 0; i--) {
        var child = children[i];
        if (!child.isVisible() || child.ignoreHit) {
            continue;
        }
        var maskBase = child.fixed ? null : groupMatrix;
        if (!testMaskWithBase(group, child, maskBase, x, y, hitCtx, scratch)) {
            continue;
        }
        var isGroup = child instanceof Group;
        var hitBox = child.hitBox;
        var childMatrix = void 0;
        if (isGroup) {
            var slot = scratch.matrices[depth];
            if (!slot) {
                slot = scratch.matrices[depth] = new matrix2d_1.default();
            }
            childMatrix = computeChildFullMatrix(child, groupMatrix, slot, scratch.own);
        }
        else {
            if (!hitBox && !hitCtx) {
                continue;
            }
            childMatrix = computeChildFullMatrix(child, groupMatrix, scratch.leaf, scratch.own);
        }
        if (hitBox && !hitBoxContains(child, childMatrix, x, y)) {
            continue;
        }
        var childAlpha = groupAlpha * child.alpha;
        if (isGroup) {
            var result = hitTestChildren(child, x, y, hitCtx, childMatrix, childAlpha, scratch, depth + 1);
            if (hitBox) {
                var target = result || child;
                return !group.mouseChildren ? group : target;
            }
            if (result) {
                return !group.mouseChildren ? group : result;
            }
            continue;
        }
        if (hitBox) {
            return !group.mouseChildren ? group : child;
        }
        var ctx = hitCtx;
        ctx.globalAlpha = childAlpha;
        ctx.setTransform(childMatrix.a, childMatrix.b, childMatrix.c, childMatrix.d, childMatrix.tx - x, childMatrix.ty - y);
        child.render(ctx);
        var hit = group._testHit(ctx);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, 2, 2);
        if (!hit) {
            continue;
        }
        return !group.mouseChildren ? group : child;
    }
    return null;
}


/***/ },

/***/ "./src/node/node.ts"
/*!**************************!*\
  !*** ./src/node/node.ts ***!
  \**************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var uid_1 = __importDefault(__webpack_require__(/*! ../utils/uid */ "./src/utils/uid.ts"));
var displayProps_1 = __importDefault(__webpack_require__(/*! ../geom/displayProps */ "./src/geom/displayProps.ts"));
var rectangle_1 = __importDefault(__webpack_require__(/*! ../geom/rectangle */ "./src/geom/rectangle.ts"));
var matrix2d_1 = __importDefault(__webpack_require__(/*! ../geom/matrix2d */ "./src/geom/matrix2d.ts"));
var _eventListeners = Symbol('eventListeners');
var _captureEventListeners = Symbol('captureEventListeners');
function prependFixedAncestors(node, mtx) {
    var o = node;
    while ((o = o.parent)) {
        mtx.prependMatrix(o.getMatrix(o._props.matrix));
        if (o.fixed)
            break;
    }
    return mtx;
}
var Node = /** @class */ (function () {
    function Node() {
        this[_eventListeners] = {};
        this[_captureEventListeners] = {};
        this.parent = null;
        this.id = uid_1.default.get();
        this.x = 0;
        this.y = 0;
        this.scale = 1;
        this.scaleX = 1;
        this.scaleY = 1;
        this.rotation = 0;
        this.skewX = 0;
        this.skewY = 0;
        this.regX = 0;
        this.regY = 0;
        this.alpha = 1;
        this.visible = true;
        this.shadow = null;
        this.mask = null;
        this._props = new displayProps_1.default();
        this._rectangle = new rectangle_1.default();
        this._bounds = null;
        this.compositeOperation = null;
        this.hitBox = null;
        this.ignoreHit = false;
        this.fixed = false;
        this.filter = null;
    }
    Object.defineProperty(Node.prototype, "stage", {
        get: function () {
            var o = this;
            while (o.parent) {
                o = o.parent;
            }
            if (o.___instanceof === 'Stage')
                return o;
            return null;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Node.prototype, "scale", {
        get: function () {
            return this.scaleX;
        },
        set: function (scale) {
            this.scaleX = this.scaleY = scale;
        },
        enumerable: false,
        configurable: true
    });
    Node.prototype.isVisible = function () {
        return this.visible && this.alpha > 0 && this.scaleX !== 0 && this.scaleY !== 0;
    };
    Node.prototype.clip = function (graphics) {
        this.mask = graphics;
    };
    Node.prototype.unclip = function () {
        this.mask = null;
    };
    Node.prototype.setTransform = function (x, y, scaleX, scaleY, rotation, skewX, skewY, regX, regY) {
        this.x = x || 0;
        this.y = y || 0;
        this.scaleX = scaleX == null ? 1 : scaleX;
        this.scaleY = scaleY == null ? 1 : scaleY;
        this.rotation = rotation || 0;
        this.skewX = skewX || 0;
        this.skewY = skewY || 0;
        this.regX = regX || 0;
        this.regY = regY || 0;
        return this;
    };
    Node.prototype.getMatrix = function (matrix) {
        var o = this;
        var mtx = matrix || new matrix2d_1.default();
        return (mtx.identity() &&
            mtx.appendTransform(o.x, o.y, o.scaleX, o.scaleY, o.rotation, o.skewX, o.skewY, o.regX, o.regY));
    };
    Node.prototype.getConcatenatedMatrix = function (matrix) {
        var mtx = this.getMatrix(matrix);
        if (this.fixed)
            return mtx;
        return prependFixedAncestors(this, mtx);
    };
    Node.prototype.getConcatenatedDisplayProps = function (props) {
        props = props ? props.identity() : new displayProps_1.default();
        var o = this;
        var mtx = o.getMatrix(props.matrix);
        do {
            props.prepend(o.visible, o.alpha, o.shadow, o.compositeOperation);
        } while ((o = o.parent));
        if (!this.fixed) {
            prependFixedAncestors(this, mtx);
        }
        return props;
    };
    Node.prototype.getBounds = function () {
        if (this._bounds) {
            return this._rectangle.copy(this._bounds);
        }
        return null;
    };
    Node.prototype.setBounds = function (x, y, width, height) {
        if (x === null) {
            this._bounds = x;
            return;
        }
        this._bounds = (this._bounds || new rectangle_1.default()).setValues(x, y, width, height);
    };
    Node.prototype.getTransformedBounds = function () {
        return this._getBounds();
    };
    Node.prototype._getBounds = function (matrix, ignoreTransform) {
        return this._transformBounds(this.getBounds(), matrix, ignoreTransform);
    };
    Node.prototype._transformBounds = function (bounds, matrix, ignoreTransform) {
        if (!bounds) {
            return bounds;
        }
        var x = bounds.x, y = bounds.y, width = bounds.width, height = bounds.height, mtx = new matrix2d_1.default();
        mtx = ignoreTransform ? mtx.identity() : this.getMatrix(mtx);
        if (x || y) {
            mtx.appendTransform(0, 0, 1, 1, 0, 0, 0, -x, -y);
        }
        if (matrix) {
            mtx.prependMatrix(matrix);
        }
        var x_a = width * mtx.a, x_b = width * mtx.b;
        var y_c = height * mtx.c, y_d = height * mtx.d;
        var tx = mtx.tx, ty = mtx.ty;
        var minX = tx, maxX = tx, minY = ty, maxY = ty;
        if ((x = x_a + tx) < minX) {
            minX = x;
        }
        else if (x > maxX) {
            maxX = x;
        }
        if ((x = x_a + y_c + tx) < minX) {
            minX = x;
        }
        else if (x > maxX) {
            maxX = x;
        }
        if ((x = y_c + tx) < minX) {
            minX = x;
        }
        else if (x > maxX) {
            maxX = x;
        }
        if ((y = x_b + ty) < minY) {
            minY = y;
        }
        else if (y > maxY) {
            maxY = y;
        }
        if ((y = x_b + y_d + ty) < minY) {
            minY = y;
        }
        else if (y > maxY) {
            maxY = y;
        }
        if ((y = y_d + ty) < minY) {
            minY = y;
        }
        else if (y > maxY) {
            maxY = y;
        }
        return bounds.setValues(minX, minY, maxX - minX, maxY - minY);
    };
    Node.prototype.on = function (type, listener, options) {
        this.addEventListener(type, listener, options);
    };
    Node.prototype.off = function (type, listener, options) {
        this.removeEventListener(type, listener, options);
    };
    Node.prototype.addEventListener = function (type, listener, options) {
        if (typeof options === 'boolean')
            options = { capture: options };
        var _a = options || {}, capture = _a.capture, once = _a.once;
        var eventListeners = capture ? _captureEventListeners : _eventListeners;
        this[eventListeners][type] = this[eventListeners][type] || [];
        this[eventListeners][type].push({ listener: listener, once: once });
        return this;
    };
    Node.prototype.removeEventListener = function (type, listener, options) {
        if (typeof options === 'boolean')
            options = { capture: options };
        var capture = (options || {}).capture;
        var eventListeners = capture ? _captureEventListeners : _eventListeners;
        if (this[eventListeners][type]) {
            var listeners = this[eventListeners][type];
            for (var i = 0; i < listeners.length; i++) {
                var _listener = listeners[i].listener;
                if (listener === _listener) {
                    this[eventListeners][type].splice(i, 1);
                    break;
                }
            }
        }
        return this;
    };
    Node.prototype.dispatchEvent = function (event) {
        event.target = this;
        var type = event.type;
        var elements = [this];
        var parent = this.parent;
        while (event.bubbles && parent) {
            elements.push(parent);
            parent = parent.parent;
        }
        for (var i = elements.length - 1; i >= 0; i--) {
            var element = elements[i];
            var listeners = element[_captureEventListeners] && element[_captureEventListeners][type];
            if (listeners && listeners.length) {
                var snapshot = listeners.slice(0);
                for (var j = 0; j < snapshot.length; j++) {
                    var entry = snapshot[j];
                    entry.listener.call(element, event);
                    if (entry.once) {
                        var index = listeners.indexOf(entry);
                        if (index >= 0) {
                            listeners.splice(index, 1);
                        }
                    }
                }
            }
            if (!event.bubbles && event.cancelBubble)
                break;
        }
        if (!event.cancelBubble) {
            for (var i = 0; i < elements.length; i++) {
                var element = elements[i];
                var listeners = element[_eventListeners] && element[_eventListeners][type];
                if (listeners && listeners.length) {
                    var snapshot = listeners.slice(0);
                    for (var j = 0; j < snapshot.length; j++) {
                        var entry = snapshot[j];
                        entry.listener.call(element, event);
                        if (entry.once) {
                            var index = listeners.indexOf(entry);
                            if (index >= 0) {
                                listeners.splice(index, 1);
                            }
                        }
                    }
                }
                if (!event.bubbles || event.cancelBubble)
                    break;
            }
        }
    };
    return Node;
}());
exports["default"] = Node;


/***/ },

/***/ "./src/node/shape/arrow-path.ts"
/*!**************************************!*\
  !*** ./src/node/shape/arrow-path.ts ***!
  \**************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var shape_1 = __importDefault(__webpack_require__(/*! ./shape */ "./src/node/shape/shape.ts"));
var ArrowPath = /** @class */ (function (_super) {
    __extends(ArrowPath, _super);
    function ArrowPath(path, option) {
        var _this = _super.call(this) || this;
        _this.path = path;
        _this.option = Object.assign({
            strokeStyle: 'black',
            lineWidth: 1,
            headSize: 10
        }, option);
        return _this;
    }
    ArrowPath.prototype.draw = function () {
        var path = this.path;
        var len = path.length;
        if (len < 2) {
            return;
        }
        this.beginPath();
        if (len === 2) {
            this.drawArrow(path[0].x, path[0].y, path[1].x, path[1].y, 30);
        }
        else {
            this.moveTo(path[0].x, path[0].y);
            for (var i = 1; i < len - 1; i++) {
                this.lineTo(path[i].x, path[i].y);
            }
            this.drawArrow(path[len - 2].x, path[len - 2].y, path[len - 1].x, path[len - 1].y, 30);
        }
        this.stroke();
    };
    ArrowPath.prototype.drawArrow = function (fromX, fromY, toX, toY, theta) {
        var angle = (Math.atan2(fromY - toY, fromX - toX) * 180) / Math.PI, angle1 = ((angle + theta) * Math.PI) / 180, angle2 = ((angle - theta) * Math.PI) / 180, hs = this.option.headSize, topX = hs * Math.cos(angle1), topY = hs * Math.sin(angle1), botX = hs * Math.cos(angle2), botY = hs * Math.sin(angle2);
        var arrowX = fromX - topX, arrowY = fromY - topY;
        this.moveTo(arrowX, arrowY);
        this.moveTo(fromX, fromY);
        this.lineTo(toX, toY);
        arrowX = toX + topX;
        arrowY = toY + topY;
        this.moveTo(arrowX, arrowY);
        this.lineTo(toX, toY);
        arrowX = toX + botX;
        arrowY = toY + botY;
        this.lineTo(arrowX, arrowY);
        this.strokeStyle(this.option.strokeStyle);
        this.lineWidth(this.option.lineWidth);
    };
    return ArrowPath;
}(shape_1.default));
exports["default"] = ArrowPath;


/***/ },

/***/ "./src/node/shape/circle.ts"
/*!**********************************!*\
  !*** ./src/node/shape/circle.ts ***!
  \**********************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var shape_1 = __importDefault(__webpack_require__(/*! ./shape */ "./src/node/shape/shape.ts"));
var Circle = /** @class */ (function (_super) {
    __extends(Circle, _super);
    function Circle(r, option) {
        var _this = _super.call(this) || this;
        _this.option = option || {};
        _this.r = r;
        _this._dp = Math.PI * 2;
        return _this;
    }
    Circle.prototype.draw = function () {
        this.beginPath();
        this.arc(0, 0, this.r, 0, this._dp, false);
        if (this.option.strokeStyle) {
            if (this.option.lineWidth !== undefined) {
                this.lineWidth(this.option.lineWidth);
            }
            this.strokeStyle(this.option.strokeStyle);
            this.stroke();
        }
        if (this.option.fillStyle) {
            this.fillStyle(this.option.fillStyle);
            this.fill();
        }
    };
    return Circle;
}(shape_1.default));
exports["default"] = Circle;


/***/ },

/***/ "./src/node/shape/ellipse.ts"
/*!***********************************!*\
  !*** ./src/node/shape/ellipse.ts ***!
  \***********************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var shape_1 = __importDefault(__webpack_require__(/*! ./shape */ "./src/node/shape/shape.ts"));
var Ellipse = /** @class */ (function (_super) {
    __extends(Ellipse, _super);
    function Ellipse(width, height, option) {
        var _this = _super.call(this) || this;
        _this.option = option || {};
        _this.width = width;
        _this.height = height;
        return _this;
    }
    Ellipse.prototype.draw = function () {
        var w = this.width;
        var h = this.height;
        var k = 0.5522848;
        var ox = (w / 2) * k;
        var oy = (h / 2) * k;
        var xe = w;
        var ye = h;
        var xm = w / 2;
        var ym = h / 2;
        this.beginPath();
        this.moveTo(0, ym);
        this.bezierCurveTo(0, ym - oy, xm - ox, 0, xm, 0);
        this.bezierCurveTo(xm + ox, 0, xe, ym - oy, xe, ym);
        this.bezierCurveTo(xe, ym + oy, xm + ox, ye, xm, ye);
        this.bezierCurveTo(xm - ox, ye, 0, ym + oy, 0, ym);
        if (this.option.strokeStyle) {
            if (this.option.lineWidth !== undefined) {
                this.lineWidth(this.option.lineWidth);
            }
            this.strokeStyle(this.option.strokeStyle);
            this.stroke();
        }
        if (this.option.fillStyle) {
            this.fillStyle(this.option.fillStyle);
            this.fill();
        }
    };
    return Ellipse;
}(shape_1.default));
exports["default"] = Ellipse;


/***/ },

/***/ "./src/node/shape/equilateral-polygon.ts"
/*!***********************************************!*\
  !*** ./src/node/shape/equilateral-polygon.ts ***!
  \***********************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var shape_1 = __importDefault(__webpack_require__(/*! ./shape */ "./src/node/shape/shape.ts"));
var EquilateralPolygon = /** @class */ (function (_super) {
    __extends(EquilateralPolygon, _super);
    function EquilateralPolygon(num, r, options) {
        var _this = _super.call(this) || this;
        _this.num = num;
        _this.r = r;
        _this.options = options || {};
        _this.vertex = [];
        _this.initVertex();
        return _this;
    }
    EquilateralPolygon.prototype.initVertex = function () {
        this.vertex.length = 0;
        var num = this.num;
        var r = this.r;
        if (typeof num !== 'number' || !isFinite(num) || num < 3 || num !== Math.floor(num)) {
            return;
        }
        var i, startX, startY, newX, newY;
        if (num % 2 === 0) {
            startX = r * Math.cos((2 * Math.PI * 0) / num);
            startY = r * Math.sin((2 * Math.PI * 0) / num);
            this.vertex.push([startX, startY]);
            for (i = 1; i < num; i++) {
                newX = r * Math.cos((2 * Math.PI * i) / num);
                newY = r * Math.sin((2 * Math.PI * i) / num);
                this.vertex.push([newX, newY]);
            }
        }
        else {
            startX = r * Math.cos((2 * Math.PI * 0) / num - Math.PI / 2);
            startY = r * Math.sin((2 * Math.PI * 0) / num - Math.PI / 2);
            this.vertex.push([startX, startY]);
            for (i = 1; i < num; i++) {
                newX = r * Math.cos((2 * Math.PI * i) / num - Math.PI / 2);
                newY = r * Math.sin((2 * Math.PI * i) / num - Math.PI / 2);
                this.vertex.push([newX, newY]);
            }
        }
    };
    EquilateralPolygon.prototype.draw = function () {
        if (!this.vertex.length) {
            return;
        }
        this.beginPath();
        this.moveTo(this.vertex[0][0], this.vertex[0][1]);
        for (var i = 1, len = this.vertex.length; i < len; i++) {
            this.lineTo(this.vertex[i][0], this.vertex[i][1]);
        }
        this.closePath();
        if (this.options.fillStyle) {
            this.fillStyle(this.options.fillStyle);
            this.fill();
        }
        if (this.options.strokeStyle) {
            this.strokeStyle(this.options.strokeStyle);
            if (typeof this.options.lineWidth === 'number') {
                this.lineWidth(this.options.lineWidth);
            }
            this.stroke();
        }
    };
    return EquilateralPolygon;
}(shape_1.default));
exports["default"] = EquilateralPolygon;


/***/ },

/***/ "./src/node/shape/path.ts"
/*!********************************!*\
  !*** ./src/node/shape/path.ts ***!
  \********************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var shape_1 = __importDefault(__webpack_require__(/*! ./shape */ "./src/node/shape/shape.ts"));
var svgPath_1 = __webpack_require__(/*! ../../utils/svgPath */ "./src/utils/svgPath.ts");
var pathCache = new WeakMap();
var Path = /** @class */ (function (_super) {
    __extends(Path, _super);
    function Path(pathData, option) {
        var _this = _super.call(this) || this;
        _this.pathData = pathData;
        _this.option = option || {};
        return _this;
    }
    Path.prototype.draw = function () {
        var data = this.pathData;
        var cached = pathCache.get(this);
        if (!cached || cached.data !== data) {
            cached = { data: data, cmds: (0, svgPath_1.parseSvgPath)(data) };
            pathCache.set(this, cached);
        }
        var cmds = cached.cmds;
        for (var i = 0; i < cmds.length; i++) {
            this.cmds.push([cmds[i][0], cmds[i][1]]);
        }
        if (this.option.fillStyle) {
            this.fillStyle(this.option.fillStyle);
            this.fill();
        }
        if (this.option.strokeStyle) {
            this.strokeStyle(this.option.strokeStyle);
            if (typeof this.option.lineWidth === 'number') {
                this.lineWidth(this.option.lineWidth);
            }
            this.stroke();
        }
    };
    return Path;
}(shape_1.default));
exports["default"] = Path;


/***/ },

/***/ "./src/node/shape/polygon.ts"
/*!***********************************!*\
  !*** ./src/node/shape/polygon.ts ***!
  \***********************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var shape_1 = __importDefault(__webpack_require__(/*! ./shape */ "./src/node/shape/shape.ts"));
var Polygon = /** @class */ (function (_super) {
    __extends(Polygon, _super);
    function Polygon(vertex, options) {
        var _this = _super.call(this) || this;
        _this.vertex = vertex || [];
        _this.options = options || {};
        _this.strokeColor = _this.options.strokeColor;
        _this.fillColor = _this.options.fillColor;
        return _this;
    }
    Polygon.prototype.draw = function () {
        if (!this.vertex.length) {
            return;
        }
        this.clear().beginPath();
        this.strokeStyle(this.strokeColor);
        this.moveTo(this.vertex[0][0], this.vertex[0][1]);
        for (var i = 1, len = this.vertex.length; i < len; i++) {
            this.lineTo(this.vertex[i][0], this.vertex[i][1]);
        }
        this.closePath();
        if (this.strokeColor) {
            this.strokeStyle(this.strokeColor);
            this.stroke();
        }
        if (this.fillColor) {
            this.fillStyle(this.fillColor);
            this.fill();
        }
    };
    return Polygon;
}(shape_1.default));
exports["default"] = Polygon;


/***/ },

/***/ "./src/node/shape/rect.ts"
/*!********************************!*\
  !*** ./src/node/shape/rect.ts ***!
  \********************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var shape_1 = __importDefault(__webpack_require__(/*! ./shape */ "./src/node/shape/shape.ts"));
var Rect = /** @class */ (function (_super) {
    __extends(Rect, _super);
    function Rect(width, height, option) {
        var _this = _super.call(this) || this;
        _this.width = width;
        _this.height = height;
        _this.option = option || {};
        return _this;
    }
    Rect.prototype.draw = function () {
        if (this.option.fillStyle) {
            this.fillStyle(this.option.fillStyle);
            this.fillRect(0, 0, this.width, this.height);
        }
        if (this.option.strokeStyle) {
            this.strokeStyle(this.option.strokeStyle);
            if (typeof this.option.lineWidth === 'number') {
                this.lineWidth(this.option.lineWidth);
            }
            this.strokeRect(0, 0, this.width, this.height);
        }
    };
    return Rect;
}(shape_1.default));
exports["default"] = Rect;


/***/ },

/***/ "./src/node/shape/rounded-rect.ts"
/*!****************************************!*\
  !*** ./src/node/shape/rounded-rect.ts ***!
  \****************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var shape_1 = __importDefault(__webpack_require__(/*! ./shape */ "./src/node/shape/shape.ts"));
var RoundedRect = /** @class */ (function (_super) {
    __extends(RoundedRect, _super);
    function RoundedRect(width, height, r, option) {
        var _this = _super.call(this) || this;
        _this.option = Object.assign({
            lineWidth: 1,
            lt: true,
            rt: true,
            lb: true,
            rb: true
        }, option);
        _this.r = r || 0;
        _this.width = width;
        _this.height = height;
        return _this;
    }
    RoundedRect.prototype.draw = function () {
        var width = this.width, height = this.height, r = this.r;
        var ax = r, ay = 0, bx = width, by = 0, cx = width, cy = height, dx = 0, dy = height, ex = 0, ey = 0;
        this.beginPath();
        this.moveTo(ax, ay);
        if (this.option.rt) {
            this.arcTo(bx, by, cx, cy, r);
        }
        else {
            this.lineTo(bx, by);
        }
        if (this.option.rb) {
            this.arcTo(cx, cy, dx, dy, r);
        }
        else {
            this.lineTo(cx, cy);
        }
        if (this.option.lb) {
            this.arcTo(dx, dy, ex, ey, r);
        }
        else {
            this.lineTo(dx, dy);
        }
        if (this.option.lt) {
            this.arcTo(ex, ey, ax, ay, r);
        }
        else {
            this.lineTo(ex, ey);
        }
        this.closePath();
        if (this.option.fillStyle) {
            this.fillStyle(this.option.fillStyle);
            this.fill();
        }
        if (this.option.strokeStyle) {
            this.lineWidth(this.option.lineWidth);
            this.strokeStyle(this.option.strokeStyle);
            this.stroke();
        }
    };
    return RoundedRect;
}(shape_1.default));
exports["default"] = RoundedRect;


/***/ },

/***/ "./src/node/shape/sector.ts"
/*!**********************************!*\
  !*** ./src/node/shape/sector.ts ***!
  \**********************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var shape_1 = __importDefault(__webpack_require__(/*! ./shape */ "./src/node/shape/shape.ts"));
var Sector = /** @class */ (function (_super) {
    __extends(Sector, _super);
    function Sector(r, from, to, option) {
        var _this = _super.call(this) || this;
        _this.option = option || {};
        _this.r = r;
        _this.from = from;
        _this.to = to;
        return _this;
    }
    Sector.prototype.draw = function () {
        this.beginPath()
            .moveTo(0, 0)
            .arc(0, 0, this.r, this.from, this.to)
            .closePath();
        if (this.option.fillStyle) {
            this.fillStyle(this.option.fillStyle);
            this.fill();
        }
        if (this.option.strokeStyle) {
            this.strokeStyle(this.option.strokeStyle);
            if (typeof this.option.lineWidth === 'number') {
                this.lineWidth(this.option.lineWidth);
            }
            this.stroke();
        }
    };
    return Sector;
}(shape_1.default));
exports["default"] = Sector;


/***/ },

/***/ "./src/node/shape/shape.ts"
/*!*********************************!*\
  !*** ./src/node/shape/shape.ts ***!
  \*********************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var graphics_1 = __importDefault(__webpack_require__(/*! ../graphics */ "./src/node/graphics.ts"));
var Shape = /** @class */ (function (_super) {
    __extends(Shape, _super);
    function Shape() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Shape.prototype.draw = function () { };
    Shape.prototype.render = function (ctx) {
        this.clear();
        this.draw();
        _super.prototype.render.call(this, ctx);
    };
    return Shape;
}(graphics_1.default));
exports["default"] = Shape;


/***/ },

/***/ "./src/node/sprite.ts"
/*!****************************!*\
  !*** ./src/node/sprite.ts ***!
  \****************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var bitmap_1 = __importDefault(__webpack_require__(/*! ./bitmap */ "./src/node/bitmap.ts"));
var Sprite = /** @class */ (function (_super) {
    __extends(Sprite, _super);
    function Sprite(frames, options) {
        var _this = this;
        if (frames.length === 0) {
            throw new Error('Sprite requires at least one frame');
        }
        options = options || {};
        var frameRate = options.frameRate === undefined ? 12 : options.frameRate;
        if (!(frameRate > 0) || !isFinite(frameRate)) {
            throw new Error('Sprite frameRate must be positive');
        }
        var loop = options.loop === undefined ? true : options.loop;
        _this = _super.call(this, frames[0]) || this;
        _this.frames = frames;
        _this.frameRate = frameRate;
        _this.loop = loop;
        _this.currentFrame = 0;
        _this.playing = false;
        _this._elapsed = 0;
        return _this;
    }
    Sprite.prototype.play = function () {
        this.playing = true;
    };
    Sprite.prototype.pause = function () {
        this.playing = false;
    };
    Sprite.prototype.stop = function () {
        this.playing = false;
        this.currentFrame = 0;
        this._elapsed = 0;
        this._applyFrame();
    };
    Sprite.prototype.gotoAndStop = function (index) {
        if (typeof index !== 'number' ||
            !isFinite(index) ||
            Math.floor(index) !== index ||
            index < 0 ||
            index >= this.frames.length) {
            throw new Error('Sprite frame index out of range');
        }
        this.playing = false;
        this.currentFrame = index;
        this._elapsed = 0;
        this._applyFrame();
    };
    Sprite.prototype.update = function (dt) {
        if (!this.playing || !(dt > 0))
            return;
        var total = this._elapsed + dt;
        var frameDuration = 1000 / this.frameRate;
        var steps = Math.floor(total / frameDuration);
        var elapsed = total - steps * frameDuration;
        var lastFrame = this.frames.length - 1;
        var previousFrame = this.currentFrame;
        if (this.loop) {
            this._elapsed = elapsed;
            this.currentFrame = (this.currentFrame + steps) % this.frames.length;
        }
        else if (steps >= this.frames.length - this.currentFrame) {
            this.currentFrame = lastFrame;
            this._elapsed = 0;
            this.playing = false;
        }
        else {
            this._elapsed = elapsed;
            this.currentFrame += steps;
        }
        if (this.currentFrame !== previousFrame) {
            this._applyFrame();
        }
    };
    Sprite.prototype._applyFrame = function () {
        var frame = this.frames[this.currentFrame];
        this.img = frame;
        if (this.rect) {
            this.rect[0] = 0;
            this.rect[1] = 0;
            this.rect[2] = frame.width;
            this.rect[3] = frame.height;
        }
        else {
            this.rect = [0, 0, frame.width, frame.height];
        }
        this.width = frame.width;
        this.height = frame.height;
    };
    return Sprite;
}(bitmap_1.default));
exports["default"] = Sprite;


/***/ },

/***/ "./src/node/stage.ts"
/*!***************************!*\
  !*** ./src/node/stage.ts ***!
  \***************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var group_1 = __importDefault(__webpack_require__(/*! ./group */ "./src/node/group.ts"));
var sprite_1 = __importDefault(__webpack_require__(/*! ./sprite */ "./src/node/sprite.ts"));
var index_1 = __importDefault(__webpack_require__(/*! ../render/index */ "./src/render/index.ts"));
var event_1 = __importDefault(__webpack_require__(/*! ../event/event */ "./src/event/event.ts"));
var env_1 = __webpack_require__(/*! ../utils/env */ "./src/utils/env.ts");
var cancelSources = [];
function updatePlayingSprites(node, dt) {
    if (node instanceof sprite_1.default && node.playing) {
        node.update(dt);
    }
    var children = node.children;
    if (children) {
        for (var i = 0; i < children.length; i++) {
            updatePlayingSprites(children[i], dt);
        }
    }
}
var Stage = /** @class */ (function (_super) {
    __extends(Stage, _super);
    function Stage(container, width, height) {
        var _this = _super.call(this) || this;
        _this.container = container;
        _this.width = width;
        _this.height = height;
        var ctx = container.getContext('2d');
        var dpr = (0, env_1.getDevicePixelRatio)();
        container.width = width * dpr;
        container.height = height * dpr;
        ctx.scale(dpr, dpr);
        _this.dpr = dpr;
        _this.ctx = ctx;
        _this.render = new index_1.default(ctx, container.width, container.height);
        _this.hitCtx = null;
        _this.touchObject = null;
        _this.___instanceof = 'Stage';
        _this._rafId = null;
        _this._lastTime = null;
        _this.hitCtx = (0, env_1.createOffscreenHitContext)(width, height);
        return _this;
    }
    Stage.prototype.update = function () {
        this.render.update(this);
    };
    Stage.prototype.setHitCanvas = function (hitCanvas) {
        var hitCtx = hitCanvas.getContext('2d');
        hitCanvas.width = this.width;
        hitCanvas.height = this.height;
        this.hitCtx = hitCtx;
    };
    Stage.prototype.getTextWidth = function (text, font) {
        this.ctx.font = font;
        return this.ctx.measureText(text).width;
    };
    Stage.prototype.loadImage = function (url) {
        var canvas = this.container;
        return new Promise(function (resolve, reject) {
            var image = (0, env_1.createCanvasImage)(canvas);
            image.onload = function () {
                resolve(image);
            };
            image.onerror = function (error) {
                reject(error);
            };
            image.src = url;
        });
    };
    Stage.prototype.touchStartHandler = function (evt) {
        var p1 = (0, env_1.getTouchPosition)(evt.touches[0], this.container);
        evt.stageX = Math.round(p1.x);
        evt.stageY = Math.round(p1.y);
        var obj = this.getObjectUnderPoint(evt);
        this.touchObject = obj;
        this._mouseDownX = evt.stageX;
        this._mouseDownY = evt.stageY;
        this.preStageX = evt.stageX;
        this.preStageY = evt.stageY;
        this.__dispatchEvent(obj, evt);
    };
    Stage.prototype.touchMoveHandler = function (evt) {
        var p1 = (0, env_1.getTouchPosition)(evt.touches[0], this.container);
        var touchesLength = evt.touches.length;
        evt.stageX = Math.round(p1.x);
        evt.stageY = Math.round(p1.y);
        var mockEvt = new event_1.default();
        mockEvt.stageX = evt.stageX;
        mockEvt.stageY = evt.stageY;
        mockEvt.originalEvent = evt;
        if (this.touchObject && touchesLength === 1) {
            mockEvt.type = 'drag';
            mockEvt.dx = mockEvt.stageX - this.preStageX;
            mockEvt.dy = mockEvt.stageY - this.preStageY;
            this.preStageX = mockEvt.stageX;
            this.preStageY = mockEvt.stageY;
            this.touchObject.dispatchEvent(mockEvt);
        }
        this.__dispatchEvent(this.touchObject, evt);
    };
    Stage.prototype.touchEndHandler = function (evt) {
        var p1 = (0, env_1.getTouchPosition)(evt.changedTouches[0], this.container);
        evt.stageX = Math.round(p1.x);
        evt.stageY = Math.round(p1.y);
        var obj = this.getObjectUnderPoint(evt);
        this._mouseUpX = evt.stageX;
        this._mouseUpY = evt.stageY;
        this.__dispatchEvent(this.touchObject, evt);
        this.touchObject = null;
        this.preStageX = null;
        this.preStageY = null;
        if (obj &&
            Math.abs(this._mouseDownX - this._mouseUpX) < 10 &&
            Math.abs(this._mouseDownY - this._mouseUpY) < 10) {
            var mockEvt = new event_1.default();
            mockEvt.stageX = evt.stageX;
            mockEvt.stageY = evt.stageY;
            mockEvt.originalEvent = evt;
            mockEvt.type = 'tap';
            obj.dispatchEvent(mockEvt);
        }
    };
    Stage.prototype.getObjectUnderPoint = function (evt) {
        var x = evt.stageX;
        var y = evt.stageY;
        return this._getObjectsUnderPoint(x, y, this.hitCtx) || this;
    };
    Stage.prototype.__dispatchEvent = function (obj, evt) {
        if (!obj)
            return;
        var mockEvt = new event_1.default();
        mockEvt.stageX = evt.stageX;
        mockEvt.stageY = evt.stageY;
        mockEvt.originalEvent = evt;
        mockEvt.type = evt.type;
        obj.dispatchEvent(mockEvt);
    };
    Stage.prototype.start = function () {
        var _this = this;
        if (this._rafId !== null)
            return this;
        var loopSource = (0, env_1.resolveFrameLoop)(this.container);
        if (!loopSource) {
            throw new Error('Stage.start requires container.requestAnimationFrame and container.cancelAnimationFrame (or global requestAnimationFrame and cancelAnimationFrame)');
        }
        for (var i = cancelSources.length - 1; i >= 0; i--) {
            if (cancelSources[i].stage === this)
                cancelSources.splice(i, 1);
        }
        cancelSources.push({ stage: this, cancel: loopSource.cancel });
        this._lastTime = null;
        var loop = function (timestamp) {
            var currentId = _this._rafId;
            try {
                var now = typeof timestamp === 'number' ? timestamp : Date.now();
                var dt = 0;
                if (_this._lastTime !== null) {
                    dt = now - _this._lastTime;
                    if (dt > 100)
                        dt = 100;
                }
                _this._lastTime = now;
                if (dt > 0) {
                    updatePlayingSprites(_this, dt);
                }
                _this.update();
            }
            finally {
                if (_this._rafId === currentId) {
                    _this._rafId = loopSource.request(loop);
                }
            }
        };
        this._rafId = loopSource.request(loop);
        return this;
    };
    Stage.prototype.stop = function () {
        if (this._rafId !== null) {
            var id = this._rafId;
            var cancel = null;
            var index = -1;
            for (var i = cancelSources.length - 1; i >= 0; i--) {
                if (cancelSources[i].stage === this) {
                    cancel = cancelSources[i].cancel;
                    index = i;
                    break;
                }
            }
            if (cancel) {
                cancel(id);
                cancelSources.splice(index, 1);
            }
            else {
                var loopSource = (0, env_1.resolveFrameLoop)(this.container);
                if (loopSource)
                    loopSource.cancel(id);
            }
            this._rafId = null;
            this._lastTime = null;
        }
        return this;
    };
    Stage.prototype.destroy = function () {
        this.stop();
        this.hitCtx = null;
        _super.prototype.destroy.call(this);
    };
    return Stage;
}(group_1.default));
exports["default"] = Stage;


/***/ },

/***/ "./src/node/text.ts"
/*!**************************!*\
  !*** ./src/node/text.ts ***!
  \**************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var node_1 = __importDefault(__webpack_require__(/*! ./node */ "./src/node/node.ts"));
var Text = /** @class */ (function (_super) {
    __extends(Text, _super);
    function Text(text, option) {
        var _this = _super.call(this) || this;
        _this.text = text;
        option = option || {};
        _this.font = option.font || '10px sans-serif';
        _this.color = option.color || 'black';
        _this.textAlign = option.textAlign || 'left';
        _this.baseline = option.baseline || 'top';
        return _this;
    }
    Text.prototype.render = function (ctx) {
        ctx.font = this.font;
        ctx.fillStyle = this.color;
        ctx.textAlign = this.textAlign;
        ctx.textBaseline = this.baseline;
        ctx.fillText(this.text, 0, 0);
    };
    return Text;
}(node_1.default));
exports["default"] = Text;


/***/ },

/***/ "./src/render/index.ts"
/*!*****************************!*\
  !*** ./src/render/index.ts ***!
  \*****************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
var group_1 = __importDefault(__webpack_require__(/*! ../node/group */ "./src/node/group.ts"));
var matrix2d_1 = __importDefault(__webpack_require__(/*! ../geom/matrix2d */ "./src/geom/matrix2d.ts"));
var Render = /** @class */ (function () {
    function Render(ctx, width, height) {
        this.ctx = ctx;
        this.width = width;
        this.height = height;
    }
    Render.prototype.update = function (stage) {
        this.clear(this.ctx, this.width, this.height);
        this.render(this.ctx, stage);
    };
    Render.prototype.clear = function (ctx, width, height) {
        ctx.clearRect(0, 0, width, height);
    };
    Render.prototype.render = function (ctx, o) {
        var mtx = o._props.matrix;
        o.getMatrix(mtx);
        if (o.children) {
            var list = o.children.slice(0);
            var l = list.length;
            for (var i = 0; i < l; i++) {
                var child = list[i];
                if (!child.isVisible()) {
                    continue;
                }
                ctx.save();
                this._render(ctx, child, mtx);
                ctx.restore();
            }
        }
        else {
            this._render(ctx, o, mtx);
        }
    };
    Render.prototype._render = function (ctx, o, mtx) {
        var mask = o.mask;
        if (mtx) {
            ctx.transform(mtx.a, mtx.b, mtx.c, mtx.d, mtx.tx, mtx.ty);
        }
        if (o.fixed) {
            var parentMtx = o.parent ? o.parent.getConcatenatedMatrix(new matrix2d_1.default()) : null;
            if (parentMtx && !parentMtx.isIdentity()) {
                parentMtx.invert();
                ctx.transform(parentMtx.a, parentMtx.b, parentMtx.c, parentMtx.d, parentMtx.tx, parentMtx.ty);
            }
        }
        mtx = o._props.matrix;
        if (mask) {
            mask.getMatrix(mtx);
            ctx.transform(mtx.a, mtx.b, mtx.c, mtx.d, mtx.tx, mtx.ty);
            ctx.beginPath();
            mask.render(ctx);
            ctx.clip();
            mtx.invert();
            ctx.transform(mtx.a, mtx.b, mtx.c, mtx.d, mtx.tx, mtx.ty);
        }
        o.getMatrix(mtx);
        ctx.transform(mtx.a, mtx.b, mtx.c, mtx.d, mtx.tx, mtx.ty);
        ctx.globalAlpha *= o.alpha;
        if (o.compositeOperation) {
            ctx.globalCompositeOperation = o.compositeOperation;
        }
        if (o.shadow) {
            this._applyShadow(ctx, o.shadow);
        }
        if (o.filter) {
            ctx.filter = o.filter;
        }
        if (o instanceof group_1.default) {
            var list = o.children.slice(0);
            var l = list.length;
            for (var i = 0; i < l; i++) {
                var child = list[i];
                if (!child.isVisible()) {
                    continue;
                }
                ctx.save();
                this._render(ctx, child);
                ctx.restore();
            }
        }
        else {
            o.render(ctx);
        }
    };
    Render.prototype._applyShadow = function (ctx, shadow) {
        shadow = shadow;
        ctx.shadowColor = shadow.color;
        ctx.shadowOffsetX = shadow.offsetX;
        ctx.shadowOffsetY = shadow.offsetY;
        ctx.shadowBlur = shadow.blur;
    };
    return Render;
}());
exports["default"] = Render;


/***/ },

/***/ "./src/utils/env.ts"
/*!**************************!*\
  !*** ./src/utils/env.ts ***!
  \**************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.getDevicePixelRatio = getDevicePixelRatio;
exports.createCanvasImage = createCanvasImage;
exports.createOffscreenHitContext = createOffscreenHitContext;
exports.resolveFrameLoop = resolveFrameLoop;
exports.getTouchPosition = getTouchPosition;
function getDevicePixelRatio() {
    if (typeof wx !== 'undefined' && typeof wx.getSystemInfoSync === 'function') {
        return wx.getSystemInfoSync().pixelRatio;
    }
    if (typeof window !== 'undefined' && window.devicePixelRatio) {
        return window.devicePixelRatio;
    }
    return 1;
}
function createCanvasImage(canvas) {
    if (typeof canvas.createImage === 'function') {
        return canvas.createImage();
    }
    if (typeof Image === 'function') {
        return new Image();
    }
    throw new Error('createImage requires canvas.createImage() or a global Image constructor');
}
function createOffscreenHitContext(width, height) {
    if (typeof wx === 'undefined' || typeof wx.createOffscreenCanvas !== 'function') {
        return null;
    }
    try {
        var canvas = wx.createOffscreenCanvas({ type: '2d', width: width, height: height });
        if (!canvas || typeof canvas !== 'object' || typeof canvas.getContext !== 'function') {
            return null;
        }
        var ctx = canvas.getContext('2d');
        return ctx && typeof ctx === 'object' ? ctx : null;
    }
    catch (_a) {
        return null;
    }
}
function resolveFrameLoop(canvas) {
    var containerRequest = canvas.requestAnimationFrame;
    var containerCancel = canvas.cancelAnimationFrame;
    if (typeof containerRequest === 'function' && typeof containerCancel === 'function') {
        return {
            request: function (callback) {
                return containerRequest.call(canvas, callback);
            },
            cancel: function (requestID) {
                containerCancel.call(canvas, requestID);
            }
        };
    }
    if (typeof requestAnimationFrame === 'function' && typeof cancelAnimationFrame === 'function') {
        return {
            request: function (callback) {
                return requestAnimationFrame(callback);
            },
            cancel: function (requestID) {
                cancelAnimationFrame(requestID);
            }
        };
    }
    return null;
}
function getTouchPosition(point, canvas) {
    if (typeof point.x === 'number' && typeof point.y === 'number') {
        return { x: point.x, y: point.y };
    }
    if (typeof point.clientX === 'number' && typeof point.clientY === 'number') {
        var getRect = canvas.getBoundingClientRect;
        if (typeof getRect === 'function') {
            var rect = getRect.call(canvas);
            return { x: point.clientX - rect.left, y: point.clientY - rect.top };
        }
        return { x: point.clientX, y: point.clientY };
    }
    return point;
}


/***/ },

/***/ "./src/utils/svgPath.ts"
/*!******************************!*\
  !*** ./src/utils/svgPath.ts ***!
  \******************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.parseSvgPath = parseSvgPath;
var TOKEN_RE = /[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?/g;
var ARITY = {
    M: 2,
    L: 2,
    H: 1,
    V: 1,
    C: 6,
    S: 4,
    Q: 4,
    T: 2,
    A: 7,
    Z: 0
};
function tokenize(d) {
    var source = String(d == null ? '' : d);
    var tokens = [];
    var pos = 0;
    while (pos < source.length) {
        var ch = source[pos];
        if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r' || ch === ',') {
            pos++;
            continue;
        }
        TOKEN_RE.lastIndex = pos;
        var match = TOKEN_RE.exec(source);
        if (!match || match.index !== pos)
            break;
        if (/^[a-zA-Z]$/.test(match[0]))
            tokens.push({ cmd: match[0] });
        else
            tokens.push({ num: Number(match[0]) });
        pos = TOKEN_RE.lastIndex;
    }
    return tokens;
}
function appendArc(cmds, x1, y1, rx, ry, rotationDeg, largeArc, sweep, x2, y2) {
    if (x1 === x2 && y1 === y2)
        return;
    rx = Math.abs(rx);
    ry = Math.abs(ry);
    if (rx === 0 || ry === 0) {
        cmds.push(['lineTo', [x2, y2]]);
        return;
    }
    var phi = (rotationDeg * Math.PI) / 180;
    var cosPhi = Math.cos(phi);
    var sinPhi = Math.sin(phi);
    var dx = (x1 - x2) / 2;
    var dy = (y1 - y2) / 2;
    var x1p = cosPhi * dx + sinPhi * dy;
    var y1p = -sinPhi * dx + cosPhi * dy;
    var lambda = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
    if (lambda > 1) {
        var scale = Math.sqrt(lambda);
        rx *= scale;
        ry *= scale;
    }
    var denom = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
    var ratio = Math.max(0, (rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p) / denom);
    var coef = (largeArc === sweep ? -1 : 1) * Math.sqrt(ratio);
    var cxp = coef * ((rx * y1p) / ry);
    var cyp = coef * ((-ry * x1p) / rx);
    var cx = cosPhi * cxp - sinPhi * cyp + (x1 + x2) / 2;
    var cy = sinPhi * cxp + cosPhi * cyp + (y1 + y2) / 2;
    var ux = (x1p - cxp) / rx;
    var uy = (y1p - cyp) / ry;
    var vx = (-x1p - cxp) / rx;
    var vy = (-y1p - cyp) / ry;
    var dot = Math.max(-1, Math.min(1, ux * vx + uy * vy));
    var delta = Math.acos(dot);
    if (ux * vy - uy * vx < 0)
        delta = -delta;
    if (!sweep && delta > 0)
        delta -= 2 * Math.PI;
    if (sweep && delta < 0)
        delta += 2 * Math.PI;
    var startAngle = Math.atan2(uy, ux) + phi;
    cmds.push(['arc', [cx, cy, rx, startAngle, startAngle + delta, !sweep]]);
}
function parseSvgPath(d) {
    var tokens = tokenize(d);
    var cmds = [];
    var index = 0;
    var x = 0;
    var y = 0;
    var startX = 0;
    var startY = 0;
    var prevCmd = '';
    var cubicCtrl = null;
    var quadCtrl = null;
    var peekNumber = function () {
        var tok = tokens[index];
        return tok && 'num' in tok ? tok.num : null;
    };
    var takeNumber = function () {
        var n = peekNumber();
        if (n !== null)
            index++;
        return n;
    };
    while (index < tokens.length) {
        var tok = tokens[index];
        if (!('cmd' in tok))
            break;
        var letter = tok.cmd;
        var upper = letter.toUpperCase();
        if (!(upper in ARITY))
            break;
        index++;
        var relative = letter !== upper;
        var active = upper;
        var first = true;
        while (true) {
            var arity = ARITY[active];
            if (arity === 0) {
                cmds.push(['closePath', []]);
                x = startX;
                y = startY;
                cubicCtrl = null;
                quadCtrl = null;
                prevCmd = 'Z';
                break;
            }
            var nums = [];
            var complete = true;
            for (var k = 0; k < arity; k++) {
                var n = takeNumber();
                if (n === null) {
                    complete = false;
                    break;
                }
                nums.push(n);
            }
            if (!complete)
                break;
            var nx = 0;
            var ny = 0;
            switch (active) {
                case 'M':
                case 'L':
                    nx = relative ? x + nums[0] : nums[0];
                    ny = relative ? y + nums[1] : nums[1];
                    cmds.push([active === 'M' ? 'moveTo' : 'lineTo', [nx, ny]]);
                    if (active === 'M') {
                        startX = nx;
                        startY = ny;
                    }
                    x = nx;
                    y = ny;
                    cubicCtrl = null;
                    quadCtrl = null;
                    break;
                case 'H':
                    nx = relative ? x + nums[0] : nums[0];
                    cmds.push(['lineTo', [nx, y]]);
                    x = nx;
                    cubicCtrl = null;
                    quadCtrl = null;
                    break;
                case 'V':
                    ny = relative ? y + nums[0] : nums[0];
                    cmds.push(['lineTo', [x, ny]]);
                    y = ny;
                    cubicCtrl = null;
                    quadCtrl = null;
                    break;
                case 'C': {
                    var c1x = relative ? x + nums[0] : nums[0];
                    var c1y = relative ? y + nums[1] : nums[1];
                    var c2x = relative ? x + nums[2] : nums[2];
                    var c2y = relative ? y + nums[3] : nums[3];
                    nx = relative ? x + nums[4] : nums[4];
                    ny = relative ? y + nums[5] : nums[5];
                    cmds.push(['bezierCurveTo', [c1x, c1y, c2x, c2y, nx, ny]]);
                    cubicCtrl = [c2x, c2y];
                    quadCtrl = null;
                    x = nx;
                    y = ny;
                    break;
                }
                case 'S': {
                    var cubic = prevCmd === 'C' || prevCmd === 'S' ? cubicCtrl : null;
                    var c1x = cubic ? 2 * x - cubic[0] : x;
                    var c1y = cubic ? 2 * y - cubic[1] : y;
                    var c2x = relative ? x + nums[0] : nums[0];
                    var c2y = relative ? y + nums[1] : nums[1];
                    nx = relative ? x + nums[2] : nums[2];
                    ny = relative ? y + nums[3] : nums[3];
                    cmds.push(['bezierCurveTo', [c1x, c1y, c2x, c2y, nx, ny]]);
                    cubicCtrl = [c2x, c2y];
                    quadCtrl = null;
                    x = nx;
                    y = ny;
                    break;
                }
                case 'Q': {
                    var cpx = relative ? x + nums[0] : nums[0];
                    var cpy = relative ? y + nums[1] : nums[1];
                    nx = relative ? x + nums[2] : nums[2];
                    ny = relative ? y + nums[3] : nums[3];
                    cmds.push(['quadraticCurveTo', [cpx, cpy, nx, ny]]);
                    quadCtrl = [cpx, cpy];
                    cubicCtrl = null;
                    x = nx;
                    y = ny;
                    break;
                }
                case 'T': {
                    var quad = prevCmd === 'Q' || prevCmd === 'T' ? quadCtrl : null;
                    var cpx = quad ? 2 * x - quad[0] : x;
                    var cpy = quad ? 2 * y - quad[1] : y;
                    nx = relative ? x + nums[0] : nums[0];
                    ny = relative ? y + nums[1] : nums[1];
                    cmds.push(['quadraticCurveTo', [cpx, cpy, nx, ny]]);
                    quadCtrl = [cpx, cpy];
                    cubicCtrl = null;
                    x = nx;
                    y = ny;
                    break;
                }
                case 'A': {
                    nx = relative ? x + nums[5] : nums[5];
                    ny = relative ? y + nums[6] : nums[6];
                    appendArc(cmds, x, y, nums[0], nums[1], nums[2], nums[3] !== 0, nums[4] !== 0, nx, ny);
                    x = nx;
                    y = ny;
                    cubicCtrl = null;
                    quadCtrl = null;
                    break;
                }
            }
            prevCmd = active.toUpperCase();
            if (first && active === 'M') {
                active = relative ? 'l' : 'L';
            }
            first = false;
            if (peekNumber() === null)
                break;
        }
    }
    return cmds;
}
exports["default"] = parseSvgPath;


/***/ },

/***/ "./src/utils/uid.ts"
/*!**************************!*\
  !*** ./src/utils/uid.ts ***!
  \**************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
var UID = {
    _nextID: 0,
    get: function () {
        return UID._nextID++;
    }
};
exports["default"] = UID;


/***/ },

/***/ "./src/utils/util.ts"
/*!***************************!*\
  !*** ./src/utils/util.ts ***!
  \***************************/
(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.loadImage = loadImage;
var env_1 = __webpack_require__(/*! ./env */ "./src/utils/env.ts");
function loadImage(url, canvas) {
    return new Promise(function (resolve, reject) {
        var image = (0, env_1.createCanvasImage)(canvas);
        image.onload = function () {
            resolve(image);
        };
        image.onerror = function (error) {
            reject(error);
        };
        image.src = url;
    });
}


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.ts");
/******/ 	
/******/ 	return __webpack_exports__;
/******/ })()
;
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFpbi5qcyIsIm1hcHBpbmdzIjoiQUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDQUFDO0FBQ0QsTzs7Ozs7Ozs7OztBQ1ZhO0FBQ2IsOENBQTZDLEVBQUUsYUFBYSxFQUFDO0FBQzdEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQSxDQUFDO0FBQ0Qsa0JBQWU7Ozs7Ozs7Ozs7O0FDL0NGO0FBQ2I7QUFDQSw2Q0FBNkM7QUFDN0M7QUFDQSw4Q0FBNkMsRUFBRSxhQUFhLEVBQUM7QUFDN0QsaUNBQWlDLG1CQUFPLENBQUMsMENBQVk7QUFDckQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQ0FBQztBQUNELGtCQUFlOzs7Ozs7Ozs7OztBQzNDRjtBQUNiLDhDQUE2QyxFQUFFLGFBQWEsRUFBQztBQUM3RDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSx1Q0FBdUM7QUFDdkM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLENBQUM7QUFDRCxrQkFBZTs7Ozs7Ozs7Ozs7QUM1VkY7QUFDYiw4Q0FBNkMsRUFBRSxhQUFhLEVBQUM7QUFDN0Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFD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QTtBQUNBLENBQUM7QUFDRCxrQkFBZTtBQUNmO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHNDQUFzQyxRQUFRO0FBQzlDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNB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QTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsK0NBQStDLFFBQVE7QUFDdkQ7QUFDQTtBQUNBO0FBQ0EsNkJBQTZCLHdDQUF3QztBQUNyRTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG1EQUFtRCxRQUFRO0FBQzNEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FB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Q0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsNEJBQTRCLFdBQVc7QUFDdkM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGtCQUFlOzs7Ozs7Ozs7OztBQ3JQRjtBQUNiLDhDQUE2QyxFQUFFLGFBQWEsRUFBQztBQUM3RDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxrQkFBZTs7Ozs7Ozs7Ozs7QUNSRjtBQUNiLDhDQUE2QyxFQUFFLGFBQWEsRUFBQztBQUM3RCxpQkFBaUI7QUFDakIsWUFBWSxtQkFBTyxDQUFDLGlDQUFPO0FBQzNCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMOzs7Ozs7O1VDZkE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7OztVRTVCQTtVQUNBO1VBQ0E7VUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL21pbmlQcm9ncmFtUkMvd2VicGFjay91bml2ZXJzYWxNb2R1bGVEZWZpbml0aW9uIiwid2VicGFjazovL21pbmlQcm9ncmFtUkMvLi9zcmMvZXZlbnQvZXZlbnQudHMiLCJ3ZWJwYWNrOi8vbWluaVByb2dyYW1SQy8uL3NyYy9nZW9tL2Rpc3BsYXlQcm9wcy50cyIsIndlYnBhY2s6Ly9taW5pUHJvZ3JhbVJDLy4vc3JjL2dlb20vbWF0cml4MmQudHMiLCJ3ZWJwYWNrOi8vbWluaVByb2dyYW1SQy8uL3NyYy9nZW9tL3JlY3RhbmdsZS50cyIsIndlYnBhY2s6Ly9taW5pUHJvZ3JhbVJDLy4vc3JjL2luZGV4LnRzIiwid2VicGFjazovL21pbmlQcm9ncmFtUkMvLi9zcmMvbm9kZS9iaXRtYXAudHMiLCJ3ZWJwYWNrOi8vbWluaVByb2dyYW1SQy8uL3NyYy9ub2RlL2dyYXBoaWNzLnRzIiwid2VicGFjazovL21pbmlQcm9ncmFtUkMvLi9zcmMvbm9kZS9ncm91cC50cyIsIndlYnBhY2s6Ly9taW5pUHJvZ3JhbVJDLy4vc3JjL25vZGUvbm9kZS50cyIsIndlYnBhY2s6Ly9taW5pUHJvZ3JhbVJDLy4vc3JjL25vZGUvc2hhcGUvYXJyb3ctcGF0aC50cyIsIndlYnBhY2s6Ly9taW5pUHJvZ3JhbVJDLy4vc3JjL25vZGUvc2hhcGUvY2lyY2xlLnRzIiwid2VicGFjazovL21pbmlQcm9ncmFtUkMvLi9zcmMvbm9kZS9zaGFwZS9lbGxpcHNlLnRzIiwid2VicGFjazovL21pbmlQcm9ncmFtUkMvLi9zcmMvbm9kZS9zaGFwZS9lcXVpbGF0ZXJhbC1wb2x5Z29uLnRzIiwid2VicGFjazovL21pbmlQcm9ncmFtUkMvLi9zcmMvbm9kZS9zaGFwZS9wYXRoLnRzIiwid2VicGFjazovL21pbmlQcm9ncmFtUkMvLi9zcmMvbm9kZS9zaGFwZS9wb2x5Z29uLnRzIiwid2VicGFjazovL21pbmlQcm9ncmFtUkMvLi9zcmMvbm9kZS9zaGFwZS9yZWN0LnRzIiwid2VicGFjazovL21pbmlQcm9ncmFtUkMvLi9zcmMvbm9kZS9zaGFwZS9yb3VuZGVkLXJlY3QudHMiLCJ3ZWJwYWNrOi8vbWluaVByb2dyYW1SQy8uL3NyYy9ub2RlL3NoYXBlL3NlY3Rvci50cyIsIndlYnBhY2s6Ly9taW5pUHJvZ3JhbVJDLy4vc3JjL25vZGUvc2hhcGUvc2hhcGUudHMiLCJ3ZWJwYWNrOi8vbWluaVByb2dyYW1SQy8uL3NyYy9ub2RlL3Nwcml0ZS50cyIsIndlYnBhY2s6Ly9taW5pUHJvZ3JhbVJDLy4vc3JjL25vZGUvc3RhZ2UudHMiLCJ3ZWJwYWNrOi8vbWluaVByb2dyYW1SQy8uL3NyYy9ub2RlL3RleHQudHMiLCJ3ZWJwYWNrOi8vbWluaVByb2dyYW1SQy8uL3NyYy9yZW5kZXIvaW5kZXgudHMiLCJ3ZWJwYWNrOi8vbWluaVByb2dyYW1SQy8uL3NyYy91dGlscy9lbnYudHMiLCJ3ZWJwYWNrOi8vbWluaVByb2dyYW1SQy8uL3NyYy91dGlscy9zdmdQYXRoLnRzIiwid2VicGFjazovL21pbmlQcm9ncmFtUkMvLi9zcmMvdXRpbHMvdWlkLnRzIiwid2VicGFjazovL21pbmlQcm9ncmFtUkMvLi9zcmMvdXRpbHMvdXRpbC50cyIsIndlYnBhY2s6Ly9taW5pUHJvZ3JhbVJDL3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL21pbmlQcm9ncmFtUkMvd2VicGFjay9iZWZvcmUtc3RhcnR1cCIsIndlYnBhY2s6Ly9taW5pUHJvZ3JhbVJDL3dlYnBhY2svc3RhcnR1cCIsIndlYnBhY2s6Ly9taW5pUHJvZ3JhbVJDL3dlYnBhY2svYWZ0ZXItc3RhcnR1cCJdLCJzb3VyY2VzQ29udGVudCI6WyIoZnVuY3Rpb24gd2VicGFja1VuaXZlcnNhbE1vZHVsZURlZmluaXRpb24ocm9vdCwgZmFjdG9yeSkge1xuXHRpZih0eXBlb2YgZXhwb3J0cyA9PT0gJ29iamVjdCcgJiYgdHlwZW9mIG1vZHVsZSA9PT0gJ29iamVjdCcpXG5cdFx0bW9kdWxlLmV4cG9ydHMgPSBmYWN0b3J5KCk7XG5cdGVsc2UgaWYodHlwZW9mIGRlZmluZSA9PT0gJ2Z1bmN0aW9uJyAmJiBkZWZpbmUuYW1kKVxuXHRcdGRlZmluZShcIm1pbmlQcm9ncmFtUkNcIiwgW10sIGZhY3RvcnkpO1xuXHRlbHNlIGlmKHR5cGVvZiBleHBvcnRzID09PSAnb2JqZWN0Jylcblx0XHRleHBvcnRzW1wibWluaVByb2dyYW1SQ1wiXSA9IGZhY3RvcnkoKTtcblx0ZWxzZVxuXHRcdHJvb3RbXCJtaW5pUHJvZ3JhbVJDXCJdID0gZmFjdG9yeSgpO1xufSkodGhpcywgKCkgPT4ge1xucmV0dXJuICIsIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xudmFyIF90eXBlID0gU3ltYm9sKCd0eXBlJyk7XG52YXIgX2J1YmJsZXMgPSBTeW1ib2woJ2J1YmJsZXMnKTtcbnZhciBfb3JpZ2luYWxFdmVudCA9IFN5bWJvbCgnX29yaWdpbmFsRXZlbnQnKTtcbnZhciBFdmVudCA9IC8qKiBAY2xhc3MgKi8gKGZ1bmN0aW9uICgpIHtcbiAgICBmdW5jdGlvbiBFdmVudCgpIHtcbiAgICAgICAgdGhpc1tfdHlwZV0gPSAnJztcbiAgICAgICAgdGhpc1tfb3JpZ2luYWxFdmVudF0gPSBudWxsO1xuICAgICAgICB0aGlzW19idWJibGVzXSA9IHRydWU7XG4gICAgICAgIHRoaXMuY2FuY2VsQnViYmxlID0gZmFsc2U7XG4gICAgfVxuICAgIEV2ZW50LnByb3RvdHlwZS5zdG9wUHJvcGFnYXRpb24gPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHRoaXMuY2FuY2VsQnViYmxlID0gdHJ1ZTtcbiAgICB9O1xuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShFdmVudC5wcm90b3R5cGUsIFwidHlwZVwiLCB7XG4gICAgICAgIGdldDogZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXNbX3R5cGVdO1xuICAgICAgICB9LFxuICAgICAgICBzZXQ6IGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgdGhpc1tfdHlwZV0gPSB2YWx1ZTtcbiAgICAgICAgfSxcbiAgICAgICAgZW51bWVyYWJsZTogZmFsc2UsXG4gICAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZVxuICAgIH0pO1xuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShFdmVudC5wcm90b3R5cGUsIFwib3JpZ2luYWxFdmVudFwiLCB7XG4gICAgICAgIGdldDogZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXNbX29yaWdpbmFsRXZlbnRdO1xuICAgICAgICB9LFxuICAgICAgICBzZXQ6IGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgdGhpc1tfb3JpZ2luYWxFdmVudF0gPSB2YWx1ZTtcbiAgICAgICAgfSxcbiAgICAgICAgZW51bWVyYWJsZTogZmFsc2UsXG4gICAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZVxuICAgIH0pO1xuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShFdmVudC5wcm90b3R5cGUsIFwiYnViYmxlc1wiLCB7XG4gICAgICAgIGdldDogZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXNbX2J1YmJsZXNdO1xuICAgICAgICB9LFxuICAgICAgICBzZXQ6IGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgdGhpc1tfYnViYmxlc10gPSB2YWx1ZTtcbiAgICAgICAgfSxcbiAgICAgICAgZW51bWVyYWJsZTogZmFsc2UsXG4gICAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZVxuICAgIH0pO1xuICAgIHJldHVybiBFdmVudDtcbn0oKSk7XG5leHBvcnRzLmRlZmF1bHQgPSBFdmVudDtcbiIsIlwidXNlIHN0cmljdFwiO1xudmFyIF9faW1wb3J0RGVmYXVsdCA9ICh0aGlzICYmIHRoaXMuX19pbXBvcnREZWZhdWx0KSB8fCBmdW5jdGlvbiAobW9kKSB7XG4gICAgcmV0dXJuIChtb2QgJiYgbW9kLl9fZXNNb2R1bGUpID8gbW9kIDogeyBcImRlZmF1bHRcIjogbW9kIH07XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xudmFyIG1hdHJpeDJkXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcIi4vbWF0cml4MmRcIikpO1xudmFyIERpc3BsYXlQcm9wcyA9IC8qKiBAY2xhc3MgKi8gKGZ1bmN0aW9uICgpIHtcbiAgICBmdW5jdGlvbiBEaXNwbGF5UHJvcHModmlzaWJsZSwgYWxwaGEsIHNoYWRvdywgY29tcG9zaXRlT3BlcmF0aW9uLCBtYXRyaXgpIHtcbiAgICAgICAgdGhpcy5zZXRWYWx1ZSh2aXNpYmxlLCBhbHBoYSwgc2hhZG93LCBjb21wb3NpdGVPcGVyYXRpb24sIG1hdHJpeCk7XG4gICAgfVxuICAgIERpc3BsYXlQcm9wcy5wcm90b3R5cGUuc2V0VmFsdWUgPSBmdW5jdGlvbiAodmlzaWJsZSwgYWxwaGEsIHNoYWRvdywgY29tcG9zaXRlT3BlcmF0aW9uLCBtYXRyaXgpIHtcbiAgICAgICAgdGhpcy52aXNpYmxlID0gdmlzaWJsZSA9PSBudWxsID8gdHJ1ZSA6ICEhdmlzaWJsZTtcbiAgICAgICAgdGhpcy5hbHBoYSA9IGFscGhhID09IG51bGwgPyAxIDogYWxwaGE7XG4gICAgICAgIHRoaXMuc2hhZG93ID0gc2hhZG93IHx8IG51bGw7XG4gICAgICAgIHRoaXMuY29tcG9zaXRlT3BlcmF0aW9uID0gY29tcG9zaXRlT3BlcmF0aW9uIHx8IG51bGw7XG4gICAgICAgIHRoaXMubWF0cml4ID0gbWF0cml4IHx8ICh0aGlzLm1hdHJpeCAmJiB0aGlzLm1hdHJpeC5pZGVudGl0eSgpKSB8fCBuZXcgbWF0cml4MmRfMS5kZWZhdWx0KCk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH07XG4gICAgRGlzcGxheVByb3BzLnByb3RvdHlwZS5hcHBlbmQgPSBmdW5jdGlvbiAodmlzaWJsZSwgYWxwaGEsIHNoYWRvdywgY29tcG9zaXRlT3BlcmF0aW9uLCBtYXRyaXgpIHtcbiAgICAgICAgdGhpcy5hbHBoYSAqPSBhbHBoYTtcbiAgICAgICAgdGhpcy5zaGFkb3cgPSBzaGFkb3cgfHwgdGhpcy5zaGFkb3c7XG4gICAgICAgIHRoaXMuY29tcG9zaXRlT3BlcmF0aW9uID0gY29tcG9zaXRlT3BlcmF0aW9uIHx8IHRoaXMuY29tcG9zaXRlT3BlcmF0aW9uO1xuICAgICAgICB0aGlzLnZpc2libGUgPSB0aGlzLnZpc2libGUgJiYgdmlzaWJsZTtcbiAgICAgICAgbWF0cml4ICYmIHRoaXMubWF0cml4LmFwcGVuZE1hdHJpeChtYXRyaXgpO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9O1xuICAgIERpc3BsYXlQcm9wcy5wcm90b3R5cGUucHJlcGVuZCA9IGZ1bmN0aW9uICh2aXNpYmxlLCBhbHBoYSwgc2hhZG93LCBjb21wb3NpdGVPcGVyYXRpb24sIG1hdHJpeCkge1xuICAgICAgICB0aGlzLmFscGhhICo9IGFscGhhO1xuICAgICAgICB0aGlzLnNoYWRvdyA9IHRoaXMuc2hhZG93IHx8IHNoYWRvdztcbiAgICAgICAgdGhpcy5jb21wb3NpdGVPcGVyYXRpb24gPSB0aGlzLmNvbXBvc2l0ZU9wZXJhdGlvbiB8fCBjb21wb3NpdGVPcGVyYXRpb247XG4gICAgICAgIHRoaXMudmlzaWJsZSA9IHRoaXMudmlzaWJsZSAmJiB2aXNpYmxlO1xuICAgICAgICBtYXRyaXggJiYgdGhpcy5tYXRyaXgucHJlcGVuZE1hdHJpeChtYXRyaXgpO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9O1xuICAgIERpc3BsYXlQcm9wcy5wcm90b3R5cGUuaWRlbnRpdHkgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHRoaXMudmlzaWJsZSA9IHRydWU7XG4gICAgICAgIHRoaXMuYWxwaGEgPSAxO1xuICAgICAgICB0aGlzLnNoYWRvdyA9IHRoaXMuY29tcG9zaXRlT3BlcmF0aW9uID0gbnVsbDtcbiAgICAgICAgdGhpcy5tYXRyaXguaWRlbnRpdHkoKTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfTtcbiAgICByZXR1cm4gRGlzcGxheVByb3BzO1xufSgpKTtcbmV4cG9ydHMuZGVmYXVsdCA9IERpc3BsYXlQcm9wcztcbiIsIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xudmFyIE1hdHJpeDJEID0gKGZ1bmN0aW9uICgpIHtcbiAgICB2YXIgREVHX1RPX1JBRCA9IE1hdGguUEkgLyAxODA7XG4gICAgdmFyIE1hdHJpeDJEID0gZnVuY3Rpb24gTWF0cml4MkQoYSwgYiwgYywgZCwgdHgsIHR5KSB7XG4gICAgICAgIHRoaXMuc2V0VmFsdWVzKGEsIGIsIGMsIGQsIHR4LCB0eSk7XG4gICAgfTtcbiAgICBNYXRyaXgyRC5ERUdfVE9fUkFEID0gREVHX1RPX1JBRDtcbiAgICBNYXRyaXgyRC5pZGVudGl0eSA9IG51bGw7XG4gICAgdmFyIHAgPSBNYXRyaXgyRC5wcm90b3R5cGU7XG4gICAgcC5zZXRWYWx1ZXMgPSBmdW5jdGlvbiAoYSwgYiwgYywgZCwgdHgsIHR5KSB7XG4gICAgICAgIHRoaXMuYSA9IGEgPT0gbnVsbCA/IDEgOiBhO1xuICAgICAgICB0aGlzLmIgPSBiIHx8IDA7XG4gICAgICAgIHRoaXMuYyA9IGMgfHwgMDtcbiAgICAgICAgdGhpcy5kID0gZCA9PSBudWxsID8gMSA6IGQ7XG4gICAgICAgIHRoaXMudHggPSB0eCB8fCAwO1xuICAgICAgICB0aGlzLnR5ID0gdHkgfHwgMDtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfTtcbiAgICBwLmFwcGVuZCA9IGZ1bmN0aW9uIChhLCBiLCBjLCBkLCB0eCwgdHkpIHtcbiAgICAgICAgdmFyIGExID0gdGhpcy5hO1xuICAgICAgICB2YXIgYjEgPSB0aGlzLmI7XG4gICAgICAgIHZhciBjMSA9IHRoaXMuYztcbiAgICAgICAgdmFyIGQxID0gdGhpcy5kO1xuICAgICAgICB2YXIgdHgxID0gdGhpcy50eDtcbiAgICAgICAgdmFyIHR5MSA9IHRoaXMudHk7XG4gICAgICAgIHRoaXMuYSA9IGExICogYSArIGMxICogYjtcbiAgICAgICAgdGhpcy5iID0gYjEgKiBhICsgZDEgKiBiO1xuICAgICAgICB0aGlzLmMgPSBhMSAqIGMgKyBjMSAqIGQ7XG4gICAgICAgIHRoaXMuZCA9IGIxICogYyArIGQxICogZDtcbiAgICAgICAgdGhpcy50eCA9IGExICogdHggKyBjMSAqIHR5ICsgdHgxO1xuICAgICAgICB0aGlzLnR5ID0gYjEgKiB0eCArIGQxICogdHkgKyB0eTE7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH07XG4gICAgcC5wcmVwZW5kID0gZnVuY3Rpb24gKGEsIGIsIGMsIGQsIHR4LCB0eSkge1xuICAgICAgICB2YXIgYTIgPSB0aGlzLmE7XG4gICAgICAgIHZhciBiMiA9IHRoaXMuYjtcbiAgICAgICAgdmFyIGMyID0gdGhpcy5jO1xuICAgICAgICB2YXIgZDIgPSB0aGlzLmQ7XG4gICAgICAgIHZhciB0eDIgPSB0aGlzLnR4O1xuICAgICAgICB2YXIgdHkyID0gdGhpcy50eTtcbiAgICAgICAgdGhpcy5hID0gYSAqIGEyICsgYyAqIGIyO1xuICAgICAgICB0aGlzLmIgPSBiICogYTIgKyBkICogYjI7XG4gICAgICAgIHRoaXMuYyA9IGEgKiBjMiArIGMgKiBkMjtcbiAgICAgICAgdGhpcy5kID0gYiAqIGMyICsgZCAqIGQyO1xuICAgICAgICB0aGlzLnR4ID0gYSAqIHR4MiArIGMgKiB0eTIgKyB0eDtcbiAgICAgICAgdGhpcy50eSA9IGIgKiB0eDIgKyBkICogdHkyICsgdHk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH07XG4gICAgcC5hcHBlbmRNYXRyaXggPSBmdW5jdGlvbiAobWF0cml4KSB7XG4gICAgICAgIHJldHVybiB0aGlzLmFwcGVuZChtYXRyaXguYSwgbWF0cml4LmIsIG1hdHJpeC5jLCBtYXRyaXguZCwgbWF0cml4LnR4LCBtYXRyaXgudHkpO1xuICAgIH07XG4gICAgcC5wcmVwZW5kTWF0cml4ID0gZnVuY3Rpb24gKG1hdHJpeCkge1xuICAgICAgICByZXR1cm4gdGhpcy5wcmVwZW5kKG1hdHJpeC5hLCBtYXRyaXguYiwgbWF0cml4LmMsIG1hdHJpeC5kLCBtYXRyaXgudHgsIG1hdHJpeC50eSk7XG4gICAgfTtcbiAgICBwLmFwcGVuZFRyYW5zZm9ybSA9IGZ1bmN0aW9uICh4LCB5LCBzY2FsZVgsIHNjYWxlWSwgZGVncmVlcywgc2tld1gsIHNrZXdZLCByZWdYLCByZWdZKSB7XG4gICAgICAgIHZhciBhMSA9IHRoaXMuYTtcbiAgICAgICAgdmFyIGIxID0gdGhpcy5iO1xuICAgICAgICB2YXIgYzEgPSB0aGlzLmM7XG4gICAgICAgIHZhciBkMSA9IHRoaXMuZDtcbiAgICAgICAgdmFyIHR4MSA9IHRoaXMudHg7XG4gICAgICAgIHZhciB0eTEgPSB0aGlzLnR5O1xuICAgICAgICB2YXIgY29zO1xuICAgICAgICB2YXIgc2luO1xuICAgICAgICBpZiAoZGVncmVlcyAlIDM2MCkge1xuICAgICAgICAgICAgdmFyIGFuZ2xlID0gZGVncmVlcyAqIERFR19UT19SQUQ7XG4gICAgICAgICAgICBjb3MgPSBNYXRoLmNvcyhhbmdsZSk7XG4gICAgICAgICAgICBzaW4gPSBNYXRoLnNpbihhbmdsZSk7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICBjb3MgPSAxO1xuICAgICAgICAgICAgc2luID0gMDtcbiAgICAgICAgfVxuICAgICAgICB2YXIgb0EgPSBjb3MgKiBzY2FsZVggKyAtc2luICogMDtcbiAgICAgICAgdmFyIG9CID0gc2luICogc2NhbGVYICsgY29zICogMDtcbiAgICAgICAgdmFyIG9DID0gY29zICogMCArIC1zaW4gKiBzY2FsZVk7XG4gICAgICAgIHZhciBvRCA9IHNpbiAqIDAgKyBjb3MgKiBzY2FsZVk7XG4gICAgICAgIHZhciBvVHggPSBjb3MgKiAwICsgLXNpbiAqIDAgKyAwO1xuICAgICAgICB2YXIgb1R5ID0gc2luICogMCArIGNvcyAqIDAgKyAwO1xuICAgICAgICB2YXIgbEE7XG4gICAgICAgIHZhciBsQjtcbiAgICAgICAgdmFyIGxDO1xuICAgICAgICB2YXIgbEQ7XG4gICAgICAgIHZhciBsVHg7XG4gICAgICAgIHZhciBsVHk7XG4gICAgICAgIGlmIChza2V3WCB8fCBza2V3WSkge1xuICAgICAgICAgICAgdmFyIHJhZFggPSBza2V3WCAqIERFR19UT19SQUQ7XG4gICAgICAgICAgICB2YXIgcmFkWSA9IHNrZXdZICogREVHX1RPX1JBRDtcbiAgICAgICAgICAgIHZhciBrQSA9IE1hdGguY29zKHJhZFkpO1xuICAgICAgICAgICAgdmFyIGtCID0gTWF0aC5zaW4ocmFkWSk7XG4gICAgICAgICAgICB2YXIga0MgPSAtTWF0aC5zaW4ocmFkWCk7XG4gICAgICAgICAgICB2YXIga0QgPSBNYXRoLmNvcyhyYWRYKTtcbiAgICAgICAgICAgIHZhciBtMUEgPSAxICoga0EgKyAwICoga0I7XG4gICAgICAgICAgICB2YXIgbTFCID0gMCAqIGtBICsgMSAqIGtCO1xuICAgICAgICAgICAgdmFyIG0xQyA9IDEgKiBrQyArIDAgKiBrRDtcbiAgICAgICAgICAgIHZhciBtMUQgPSAwICoga0MgKyAxICoga0Q7XG4gICAgICAgICAgICB2YXIgbTFUeCA9IDEgKiAwICsgMCAqIDAgKyB4O1xuICAgICAgICAgICAgdmFyIG0xVHkgPSAwICogMCArIDEgKiAwICsgeTtcbiAgICAgICAgICAgIGxBID0gbTFBICogb0EgKyBtMUMgKiBvQjtcbiAgICAgICAgICAgIGxCID0gbTFCICogb0EgKyBtMUQgKiBvQjtcbiAgICAgICAgICAgIGxDID0gbTFBICogb0MgKyBtMUMgKiBvRDtcbiAgICAgICAgICAgIGxEID0gbTFCICogb0MgKyBtMUQgKiBvRDtcbiAgICAgICAgICAgIGxUeCA9IG0xQSAqIG9UeCArIG0xQyAqIG9UeSArIG0xVHg7XG4gICAgICAgICAgICBsVHkgPSBtMUIgKiBvVHggKyBtMUQgKiBvVHkgKyBtMVR5O1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgbEEgPSAxICogb0EgKyAwICogb0I7XG4gICAgICAgICAgICBsQiA9IDAgKiBvQSArIDEgKiBvQjtcbiAgICAgICAgICAgIGxDID0gMSAqIG9DICsgMCAqIG9EO1xuICAgICAgICAgICAgbEQgPSAwICogb0MgKyAxICogb0Q7XG4gICAgICAgICAgICBsVHggPSAxICogb1R4ICsgMCAqIG9UeSArIHg7XG4gICAgICAgICAgICBsVHkgPSAwICogb1R4ICsgMSAqIG9UeSArIHk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5hID0gYTEgKiBsQSArIGMxICogbEI7XG4gICAgICAgIHRoaXMuYiA9IGIxICogbEEgKyBkMSAqIGxCO1xuICAgICAgICB0aGlzLmMgPSBhMSAqIGxDICsgYzEgKiBsRDtcbiAgICAgICAgdGhpcy5kID0gYjEgKiBsQyArIGQxICogbEQ7XG4gICAgICAgIHRoaXMudHggPSBhMSAqIGxUeCArIGMxICogbFR5ICsgdHgxO1xuICAgICAgICB0aGlzLnR5ID0gYjEgKiBsVHggKyBkMSAqIGxUeSArIHR5MTtcbiAgICAgICAgaWYgKHJlZ1ggfHwgcmVnWSkge1xuICAgICAgICAgICAgdGhpcy50eCAtPSByZWdYICogdGhpcy5hICsgcmVnWSAqIHRoaXMuYztcbiAgICAgICAgICAgIHRoaXMudHkgLT0gcmVnWCAqIHRoaXMuYiArIHJlZ1kgKiB0aGlzLmQ7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfTtcbiAgICBwLnByZXBlbmRUcmFuc2Zvcm0gPSBmdW5jdGlvbiAoeCwgeSwgc2NhbGVYLCBzY2FsZVksIGRlZ3JlZXMsIHNrZXdYLCBza2V3WSwgcmVnWCwgcmVnWSkge1xuICAgICAgICBpZiAocmVnWCB8fCByZWdZKSB7XG4gICAgICAgICAgICB0aGlzLnR4IC09IHJlZ1g7XG4gICAgICAgICAgICB0aGlzLnR5IC09IHJlZ1k7XG4gICAgICAgIH1cbiAgICAgICAgdmFyIGEyID0gdGhpcy5hO1xuICAgICAgICB2YXIgYjIgPSB0aGlzLmI7XG4gICAgICAgIHZhciBjMiA9IHRoaXMuYztcbiAgICAgICAgdmFyIGQyID0gdGhpcy5kO1xuICAgICAgICB2YXIgdHgyID0gdGhpcy50eDtcbiAgICAgICAgdmFyIHR5MiA9IHRoaXMudHk7XG4gICAgICAgIHZhciBjb3M7XG4gICAgICAgIHZhciBzaW47XG4gICAgICAgIGlmIChkZWdyZWVzICUgMzYwKSB7XG4gICAgICAgICAgICB2YXIgYW5nbGUgPSBkZWdyZWVzICogREVHX1RPX1JBRDtcbiAgICAgICAgICAgIGNvcyA9IE1hdGguY29zKGFuZ2xlKTtcbiAgICAgICAgICAgIHNpbiA9IE1hdGguc2luKGFuZ2xlKTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIGNvcyA9IDE7XG4gICAgICAgICAgICBzaW4gPSAwO1xuICAgICAgICB9XG4gICAgICAgIHZhciBvQSA9IGNvcyAqIHNjYWxlWCArIC1zaW4gKiAwO1xuICAgICAgICB2YXIgb0IgPSBzaW4gKiBzY2FsZVggKyBjb3MgKiAwO1xuICAgICAgICB2YXIgb0MgPSBjb3MgKiAwICsgLXNpbiAqIHNjYWxlWTtcbiAgICAgICAgdmFyIG9EID0gc2luICogMCArIGNvcyAqIHNjYWxlWTtcbiAgICAgICAgdmFyIG9UeCA9IGNvcyAqIDAgKyAtc2luICogMCArIDA7XG4gICAgICAgIHZhciBvVHkgPSBzaW4gKiAwICsgY29zICogMCArIDA7XG4gICAgICAgIHZhciBsQTtcbiAgICAgICAgdmFyIGxCO1xuICAgICAgICB2YXIgbEM7XG4gICAgICAgIHZhciBsRDtcbiAgICAgICAgdmFyIGxUeDtcbiAgICAgICAgdmFyIGxUeTtcbiAgICAgICAgaWYgKHNrZXdYIHx8IHNrZXdZKSB7XG4gICAgICAgICAgICB2YXIgcmFkWCA9IHNrZXdYICogREVHX1RPX1JBRDtcbiAgICAgICAgICAgIHZhciByYWRZID0gc2tld1kgKiBERUdfVE9fUkFEO1xuICAgICAgICAgICAgdmFyIGtBID0gTWF0aC5jb3MocmFkWSk7XG4gICAgICAgICAgICB2YXIga0IgPSBNYXRoLnNpbihyYWRZKTtcbiAgICAgICAgICAgIHZhciBrQyA9IC1NYXRoLnNpbihyYWRYKTtcbiAgICAgICAgICAgIHZhciBrRCA9IE1hdGguY29zKHJhZFgpO1xuICAgICAgICAgICAgdmFyIG0xQSA9IDEgKiBrQSArIDAgKiBrQjtcbiAgICAgICAgICAgIHZhciBtMUIgPSAwICoga0EgKyAxICoga0I7XG4gICAgICAgICAgICB2YXIgbTFDID0gMSAqIGtDICsgMCAqIGtEO1xuICAgICAgICAgICAgdmFyIG0xRCA9IDAgKiBrQyArIDEgKiBrRDtcbiAgICAgICAgICAgIHZhciBtMVR4ID0gMSAqIDAgKyAwICogMCArIHg7XG4gICAgICAgICAgICB2YXIgbTFUeSA9IDAgKiAwICsgMSAqIDAgKyB5O1xuICAgICAgICAgICAgbEEgPSBtMUEgKiBvQSArIG0xQyAqIG9CO1xuICAgICAgICAgICAgbEIgPSBtMUIgKiBvQSArIG0xRCAqIG9CO1xuICAgICAgICAgICAgbEMgPSBtMUEgKiBvQyArIG0xQyAqIG9EO1xuICAgICAgICAgICAgbEQgPSBtMUIgKiBvQyArIG0xRCAqIG9EO1xuICAgICAgICAgICAgbFR4ID0gbTFBICogb1R4ICsgbTFDICogb1R5ICsgbTFUeDtcbiAgICAgICAgICAgIGxUeSA9IG0xQiAqIG9UeCArIG0xRCAqIG9UeSArIG0xVHk7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICBsQSA9IDEgKiBvQSArIDAgKiBvQjtcbiAgICAgICAgICAgIGxCID0gMCAqIG9BICsgMSAqIG9CO1xuICAgICAgICAgICAgbEMgPSAxICogb0MgKyAwICogb0Q7XG4gICAgICAgICAgICBsRCA9IDAgKiBvQyArIDEgKiBvRDtcbiAgICAgICAgICAgIGxUeCA9IDEgKiBvVHggKyAwICogb1R5ICsgeDtcbiAgICAgICAgICAgIGxUeSA9IDAgKiBvVHggKyAxICogb1R5ICsgeTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmEgPSBsQSAqIGEyICsgbEMgKiBiMjtcbiAgICAgICAgdGhpcy5iID0gbEIgKiBhMiArIGxEICogYjI7XG4gICAgICAgIHRoaXMuYyA9IGxBICogYzIgKyBsQyAqIGQyO1xuICAgICAgICB0aGlzLmQgPSBsQiAqIGMyICsgbEQgKiBkMjtcbiAgICAgICAgdGhpcy50eCA9IGxBICogdHgyICsgbEMgKiB0eTIgKyBsVHg7XG4gICAgICAgIHRoaXMudHkgPSBsQiAqIHR4MiArIGxEICogdHkyICsgbFR5O1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9O1xuICAgIHAucm90YXRlID0gZnVuY3Rpb24gKGFuZ2xlKSB7XG4gICAgICAgIHZhciByYWQgPSBhbmdsZSAqIERFR19UT19SQUQ7XG4gICAgICAgIHZhciBjb3MgPSBNYXRoLmNvcyhyYWQpO1xuICAgICAgICB2YXIgc2luID0gTWF0aC5zaW4ocmFkKTtcbiAgICAgICAgdmFyIG5lZ1NpbiA9IC1zaW47XG4gICAgICAgIHZhciBhMSA9IHRoaXMuYTtcbiAgICAgICAgdmFyIGIxID0gdGhpcy5iO1xuICAgICAgICB2YXIgYzEgPSB0aGlzLmM7XG4gICAgICAgIHZhciBkMSA9IHRoaXMuZDtcbiAgICAgICAgdmFyIHR4MSA9IHRoaXMudHg7XG4gICAgICAgIHZhciB0eTEgPSB0aGlzLnR5O1xuICAgICAgICB0aGlzLmEgPSBhMSAqIGNvcyArIGMxICogc2luO1xuICAgICAgICB0aGlzLmIgPSBiMSAqIGNvcyArIGQxICogc2luO1xuICAgICAgICB0aGlzLmMgPSBhMSAqIG5lZ1NpbiArIGMxICogY29zO1xuICAgICAgICB0aGlzLmQgPSBiMSAqIG5lZ1NpbiArIGQxICogY29zO1xuICAgICAgICB0aGlzLnR4ID0gYTEgKiAwICsgYzEgKiAwICsgdHgxO1xuICAgICAgICB0aGlzLnR5ID0gYjEgKiAwICsgZDEgKiAwICsgdHkxO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9O1xuICAgIHAuc2tldyA9IGZ1bmN0aW9uIChza2V3WCwgc2tld1kpIHtcbiAgICAgICAgdmFyIHJhZFggPSBza2V3WCAqIERFR19UT19SQUQ7XG4gICAgICAgIHZhciByYWRZID0gc2tld1kgKiBERUdfVE9fUkFEO1xuICAgICAgICB2YXIgY29zWSA9IE1hdGguY29zKHJhZFkpO1xuICAgICAgICB2YXIgc2luWSA9IE1hdGguc2luKHJhZFkpO1xuICAgICAgICB2YXIgbmVnU2luWCA9IC1NYXRoLnNpbihyYWRYKTtcbiAgICAgICAgdmFyIGNvc1ggPSBNYXRoLmNvcyhyYWRYKTtcbiAgICAgICAgdmFyIGExID0gdGhpcy5hO1xuICAgICAgICB2YXIgYjEgPSB0aGlzLmI7XG4gICAgICAgIHZhciBjMSA9IHRoaXMuYztcbiAgICAgICAgdmFyIGQxID0gdGhpcy5kO1xuICAgICAgICB2YXIgdHgxID0gdGhpcy50eDtcbiAgICAgICAgdmFyIHR5MSA9IHRoaXMudHk7XG4gICAgICAgIHRoaXMuYSA9IGExICogY29zWSArIGMxICogc2luWTtcbiAgICAgICAgdGhpcy5iID0gYjEgKiBjb3NZICsgZDEgKiBzaW5ZO1xuICAgICAgICB0aGlzLmMgPSBhMSAqIG5lZ1NpblggKyBjMSAqIGNvc1g7XG4gICAgICAgIHRoaXMuZCA9IGIxICogbmVnU2luWCArIGQxICogY29zWDtcbiAgICAgICAgdGhpcy50eCA9IGExICogMCArIGMxICogMCArIHR4MTtcbiAgICAgICAgdGhpcy50eSA9IGIxICogMCArIGQxICogMCArIHR5MTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfTtcbiAgICBwLnNjYWxlID0gZnVuY3Rpb24gKHgsIHkpIHtcbiAgICAgICAgdmFyIGExID0gdGhpcy5hO1xuICAgICAgICB2YXIgYjEgPSB0aGlzLmI7XG4gICAgICAgIHZhciBjMSA9IHRoaXMuYztcbiAgICAgICAgdmFyIGQxID0gdGhpcy5kO1xuICAgICAgICB2YXIgdHgxID0gdGhpcy50eDtcbiAgICAgICAgdmFyIHR5MSA9IHRoaXMudHk7XG4gICAgICAgIHRoaXMuYSA9IGExICogeCArIGMxICogMDtcbiAgICAgICAgdGhpcy5iID0gYjEgKiB4ICsgZDEgKiAwO1xuICAgICAgICB0aGlzLmMgPSBhMSAqIDAgKyBjMSAqIHk7XG4gICAgICAgIHRoaXMuZCA9IGIxICogMCArIGQxICogeTtcbiAgICAgICAgdGhpcy50eCA9IGExICogMCArIGMxICogMCArIHR4MTtcbiAgICAgICAgdGhpcy50eSA9IGIxICogMCArIGQxICogMCArIHR5MTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfTtcbiAgICBwLnRyYW5zbGF0ZSA9IGZ1bmN0aW9uICh4LCB5KSB7XG4gICAgICAgIHZhciBhMSA9IHRoaXMuYTtcbiAgICAgICAgdmFyIGIxID0gdGhpcy5iO1xuICAgICAgICB2YXIgYzEgPSB0aGlzLmM7XG4gICAgICAgIHZhciBkMSA9IHRoaXMuZDtcbiAgICAgICAgdmFyIHR4MSA9IHRoaXMudHg7XG4gICAgICAgIHZhciB0eTEgPSB0aGlzLnR5O1xuICAgICAgICB0aGlzLmEgPSBhMSAqIDEgKyBjMSAqIDA7XG4gICAgICAgIHRoaXMuYiA9IGIxICogMSArIGQxICogMDtcbiAgICAgICAgdGhpcy5jID0gYTEgKiAwICsgYzEgKiAxO1xuICAgICAgICB0aGlzLmQgPSBiMSAqIDAgKyBkMSAqIDE7XG4gICAgICAgIHRoaXMudHggPSBhMSAqIHggKyBjMSAqIHkgKyB0eDE7XG4gICAgICAgIHRoaXMudHkgPSBiMSAqIHggKyBkMSAqIHkgKyB0eTE7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH07XG4gICAgcC5pZGVudGl0eSA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuc2V0VmFsdWVzKDEsIDAsIDAsIDEsIDAsIDApO1xuICAgIH07XG4gICAgcC5pbnZlcnQgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBhID0gdGhpcy5hO1xuICAgICAgICB2YXIgYiA9IHRoaXMuYjtcbiAgICAgICAgdmFyIGMgPSB0aGlzLmM7XG4gICAgICAgIHZhciBkID0gdGhpcy5kO1xuICAgICAgICB2YXIgdHggPSB0aGlzLnR4O1xuICAgICAgICB2YXIgdHkgPSB0aGlzLnR5O1xuICAgICAgICB2YXIgZGV0ID0gYSAqIGQgLSBiICogYztcbiAgICAgICAgdGhpcy5hID0gZCAvIGRldDtcbiAgICAgICAgdGhpcy5iID0gLWIgLyBkZXQ7XG4gICAgICAgIHRoaXMuYyA9IC1jIC8gZGV0O1xuICAgICAgICB0aGlzLmQgPSBhIC8gZGV0O1xuICAgICAgICB0aGlzLnR4ID0gKGMgKiB0eSAtIGQgKiB0eCkgLyBkZXQ7XG4gICAgICAgIHRoaXMudHkgPSAtKGEgKiB0eSAtIGIgKiB0eCkgLyBkZXQ7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH07XG4gICAgcC5pc0lkZW50aXR5ID0gZnVuY3Rpb24gKCkge1xuICAgICAgICByZXR1cm4gdGhpcy50eCA9PT0gMCAmJiB0aGlzLnR5ID09PSAwICYmIHRoaXMuYSA9PT0gMSAmJiB0aGlzLmIgPT09IDAgJiYgdGhpcy5jID09PSAwICYmIHRoaXMuZCA9PT0gMTtcbiAgICB9O1xuICAgIHAuZXF1YWxzID0gZnVuY3Rpb24gKG1hdHJpeCkge1xuICAgICAgICByZXR1cm4gKHRoaXMudHggPT09IG1hdHJpeC50eCAmJlxuICAgICAgICAgICAgdGhpcy50eSA9PT0gbWF0cml4LnR5ICYmXG4gICAgICAgICAgICB0aGlzLmEgPT09IG1hdHJpeC5hICYmXG4gICAgICAgICAgICB0aGlzLmIgPT09IG1hdHJpeC5iICYmXG4gICAgICAgICAgICB0aGlzLmMgPT09IG1hdHJpeC5jICYmXG4gICAgICAgICAgICB0aGlzLmQgPT09IG1hdHJpeC5kKTtcbiAgICB9O1xuICAgIHAudHJhbnNmb3JtUG9pbnQgPSBmdW5jdGlvbiAoeCwgeSwgcHQpIHtcbiAgICAgICAgdmFyIHRhcmdldCA9IHB0IHx8IHt9O1xuICAgICAgICB0YXJnZXQueCA9IHggKiB0aGlzLmEgKyB5ICogdGhpcy5jICsgdGhpcy50eDtcbiAgICAgICAgdGFyZ2V0LnkgPSB4ICogdGhpcy5iICsgeSAqIHRoaXMuZCArIHRoaXMudHk7XG4gICAgICAgIHJldHVybiB0YXJnZXQ7XG4gICAgfTtcbiAgICBwLmRlY29tcG9zZSA9IGZ1bmN0aW9uICh0YXJnZXQpIHtcbiAgICAgICAgdmFyIG91dCA9ICh0YXJnZXQgPT0gbnVsbCA/IHt9IDogdGFyZ2V0KTtcbiAgICAgICAgb3V0LnggPSB0aGlzLnR4O1xuICAgICAgICBvdXQueSA9IHRoaXMudHk7XG4gICAgICAgIG91dC5zY2FsZVggPSBNYXRoLnNxcnQodGhpcy5hICogdGhpcy5hICsgdGhpcy5iICogdGhpcy5iKTtcbiAgICAgICAgb3V0LnNjYWxlWSA9IE1hdGguc3FydCh0aGlzLmMgKiB0aGlzLmMgKyB0aGlzLmQgKiB0aGlzLmQpO1xuICAgICAgICB2YXIgY29sdW1uWEFuZ2xlID0gTWF0aC5hdGFuMigtdGhpcy5jLCB0aGlzLmQpO1xuICAgICAgICB2YXIgY29sdW1uWUFuZ2xlID0gTWF0aC5hdGFuMih0aGlzLmIsIHRoaXMuYSk7XG4gICAgICAgIGlmIChNYXRoLmFicygxIC0gY29sdW1uWEFuZ2xlIC8gY29sdW1uWUFuZ2xlKSA8IDAuMDAwMDEpIHtcbiAgICAgICAgICAgIHZhciBhbmdsZSA9IGNvbHVtbllBbmdsZSAvIERFR19UT19SQUQ7XG4gICAgICAgICAgICBpZiAodGhpcy5hIDwgMCAmJiB0aGlzLmQgPj0gMCkge1xuICAgICAgICAgICAgICAgIGFuZ2xlICs9IGFuZ2xlIDw9IDAgPyAxODAgOiAtMTgwO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgb3V0LnJvdGF0aW9uID0gYW5nbGU7XG4gICAgICAgICAgICBvdXQuc2tld1ggPSAwO1xuICAgICAgICAgICAgb3V0LnNrZXdZID0gMDtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIG91dC5za2V3WCA9IGNvbHVtblhBbmdsZSAvIERFR19UT19SQUQ7XG4gICAgICAgICAgICBvdXQuc2tld1kgPSBjb2x1bW5ZQW5nbGUgLyBERUdfVE9fUkFEO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBvdXQ7XG4gICAgfTtcbiAgICBwLmNvcHkgPSBmdW5jdGlvbiAobWF0cml4KSB7XG4gICAgICAgIHJldHVybiB0aGlzLnNldFZhbHVlcyhtYXRyaXguYSwgbWF0cml4LmIsIG1hdHJpeC5jLCBtYXRyaXguZCwgbWF0cml4LnR4LCBtYXRyaXgudHkpO1xuICAgIH07XG4gICAgcC5jbG9uZSA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBNYXRyaXgyRCh0aGlzLmEsIHRoaXMuYiwgdGhpcy5jLCB0aGlzLmQsIHRoaXMudHgsIHRoaXMudHkpO1xuICAgIH07XG4gICAgcC50b1N0cmluZyA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgcmV0dXJuICgnW01hdHJpeDJEIChhPScgK1xuICAgICAgICAgICAgdGhpcy5hICtcbiAgICAgICAgICAgICcgYj0nICtcbiAgICAgICAgICAgIHRoaXMuYiArXG4gICAgICAgICAgICAnIGM9JyArXG4gICAgICAgICAgICB0aGlzLmMgK1xuICAgICAgICAgICAgJyBkPScgK1xuICAgICAgICAgICAgdGhpcy5kICtcbiAgICAgICAgICAgICcgdHg9JyArXG4gICAgICAgICAgICB0aGlzLnR4ICtcbiAgICAgICAgICAgICcgdHk9JyArXG4gICAgICAgICAgICB0aGlzLnR5ICtcbiAgICAgICAgICAgICcpXScpO1xuICAgIH07XG4gICAgTWF0cml4MkQuaWRlbnRpdHkgPSBuZXcgTWF0cml4MkQoKTtcbiAgICByZXR1cm4gTWF0cml4MkQ7XG59KSgpO1xuZXhwb3J0cy5kZWZhdWx0ID0gTWF0cml4MkQ7XG4iLCJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbnZhciBSZWN0YW5nbGUgPSAvKiogQGNsYXNzICovIChmdW5jdGlvbiAoKSB7XG4gICAgZnVuY3Rpb24gUmVjdGFuZ2xlKHgsIHksIHdpZHRoLCBoZWlnaHQpIHtcbiAgICAgICAgdGhpcy5zZXRWYWx1ZXMoeCwgeSwgd2lkdGgsIGhlaWdodCk7XG4gICAgfVxuICAgIFJlY3RhbmdsZS5wcm90b3R5cGUuc2V0VmFsdWVzID0gZnVuY3Rpb24gKHgsIHksIHdpZHRoLCBoZWlnaHQpIHtcbiAgICAgICAgdGhpcy54ID0geCB8fCAwO1xuICAgICAgICB0aGlzLnkgPSB5IHx8IDA7XG4gICAgICAgIHRoaXMud2lkdGggPSB3aWR0aCB8fCAwO1xuICAgICAgICB0aGlzLmhlaWdodCA9IGhlaWdodCB8fCAwO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9O1xuICAgIFJlY3RhbmdsZS5wcm90b3R5cGUuZXh0ZW5kID0gZnVuY3Rpb24gKHgsIHksIHdpZHRoLCBoZWlnaHQpIHtcbiAgICAgICAgd2lkdGggPSB3aWR0aCB8fCAwO1xuICAgICAgICBoZWlnaHQgPSBoZWlnaHQgfHwgMDtcbiAgICAgICAgaWYgKHggKyB3aWR0aCA+IHRoaXMueCArIHRoaXMud2lkdGgpIHtcbiAgICAgICAgICAgIHRoaXMud2lkdGggPSB4ICsgd2lkdGggLSB0aGlzLng7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHkgKyBoZWlnaHQgPiB0aGlzLnkgKyB0aGlzLmhlaWdodCkge1xuICAgICAgICAgICAgdGhpcy5oZWlnaHQgPSB5ICsgaGVpZ2h0IC0gdGhpcy55O1xuICAgICAgICB9XG4gICAgICAgIGlmICh4IDwgdGhpcy54KSB7XG4gICAgICAgICAgICB0aGlzLndpZHRoICs9IHRoaXMueCAtIHg7XG4gICAgICAgICAgICB0aGlzLnggPSB4O1xuICAgICAgICB9XG4gICAgICAgIGlmICh5IDwgdGhpcy55KSB7XG4gICAgICAgICAgICB0aGlzLmhlaWdodCArPSB0aGlzLnkgLSB5O1xuICAgICAgICAgICAgdGhpcy55ID0geTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9O1xuICAgIFJlY3RhbmdsZS5wcm90b3R5cGUuY29weSA9IGZ1bmN0aW9uIChyZWN0YW5nbGUpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuc2V0VmFsdWVzKHJlY3RhbmdsZS54LCByZWN0YW5nbGUueSwgcmVjdGFuZ2xlLndpZHRoLCByZWN0YW5nbGUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIFJlY3RhbmdsZS5wcm90b3R5cGUuY29udGFpbnMgPSBmdW5jdGlvbiAoeCwgeSwgd2lkdGgsIGhlaWdodCkge1xuICAgICAgICB3aWR0aCA9IHdpZHRoIHx8IDA7XG4gICAgICAgIGhlaWdodCA9IGhlaWdodCB8fCAwO1xuICAgICAgICByZXR1cm4gKHggPj0gdGhpcy54ICYmXG4gICAgICAgICAgICB4ICsgd2lkdGggPD0gdGhpcy54ICsgdGhpcy53aWR0aCAmJlxuICAgICAgICAgICAgeSA+PSB0aGlzLnkgJiZcbiAgICAgICAgICAgIHkgKyBoZWlnaHQgPD0gdGhpcy55ICsgdGhpcy5oZWlnaHQpO1xuICAgIH07XG4gICAgUmVjdGFuZ2xlLnByb3RvdHlwZS5pc0VtcHR5ID0gZnVuY3Rpb24gKCkge1xuICAgICAgICByZXR1cm4gdGhpcy53aWR0aCA8PSAwIHx8IHRoaXMuaGVpZ2h0IDw9IDA7XG4gICAgfTtcbiAgICBSZWN0YW5nbGUucHJvdG90eXBlLmNsb25lID0gZnVuY3Rpb24gKCkge1xuICAgICAgICByZXR1cm4gbmV3IFJlY3RhbmdsZSh0aGlzLngsIHRoaXMueSwgdGhpcy53aWR0aCwgdGhpcy5oZWlnaHQpO1xuICAgIH07XG4gICAgcmV0dXJuIFJlY3RhbmdsZTtcbn0oKSk7XG5leHBvcnRzLmRlZmF1bHQgPSBSZWN0YW5nbGU7XG4iLCJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2NyZWF0ZUJpbmRpbmcgPSAodGhpcyAmJiB0aGlzLl9fY3JlYXRlQmluZGluZykgfHwgKE9iamVjdC5jcmVhdGUgPyAoZnVuY3Rpb24obywgbSwgaywgazIpIHtcbiAgICBpZiAoazIgPT09IHVuZGVmaW5lZCkgazIgPSBrO1xuICAgIHZhciBkZXNjID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihtLCBrKTtcbiAgICBpZiAoIWRlc2MgfHwgKFwiZ2V0XCIgaW4gZGVzYyA/ICFtLl9fZXNNb2R1bGUgOiBkZXNjLndyaXRhYmxlIHx8IGRlc2MuY29uZmlndXJhYmxlKSkge1xuICAgICAgZGVzYyA9IHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbigpIHsgcmV0dXJuIG1ba107IH0gfTtcbiAgICB9XG4gICAgT2JqZWN0LmRlZmluZVByb3BlcnR5KG8sIGsyLCBkZXNjKTtcbn0pIDogKGZ1bmN0aW9uKG8sIG0sIGssIGsyKSB7XG4gICAgaWYgKGsyID09PSB1bmRlZmluZWQpIGsyID0gaztcbiAgICBvW2syXSA9IG1ba107XG59KSk7XG52YXIgX19zZXRNb2R1bGVEZWZhdWx0ID0gKHRoaXMgJiYgdGhpcy5fX3NldE1vZHVsZURlZmF1bHQpIHx8IChPYmplY3QuY3JlYXRlID8gKGZ1bmN0aW9uKG8sIHYpIHtcbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkobywgXCJkZWZhdWx0XCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHYgfSk7XG59KSA6IGZ1bmN0aW9uKG8sIHYpIHtcbiAgICBvW1wiZGVmYXVsdFwiXSA9IHY7XG59KTtcbnZhciBfX2ltcG9ydFN0YXIgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0U3RhcikgfHwgKGZ1bmN0aW9uICgpIHtcbiAgICB2YXIgb3duS2V5cyA9IGZ1bmN0aW9uKG8pIHtcbiAgICAgICAgb3duS2V5cyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzIHx8IGZ1bmN0aW9uIChvKSB7XG4gICAgICAgICAgICB2YXIgYXIgPSBbXTtcbiAgICAgICAgICAgIGZvciAodmFyIGsgaW4gbykgaWYgKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvLCBrKSkgYXJbYXIubGVuZ3RoXSA9IGs7XG4gICAgICAgICAgICByZXR1cm4gYXI7XG4gICAgICAgIH07XG4gICAgICAgIHJldHVybiBvd25LZXlzKG8pO1xuICAgIH07XG4gICAgcmV0dXJuIGZ1bmN0aW9uIChtb2QpIHtcbiAgICAgICAgaWYgKG1vZCAmJiBtb2QuX19lc01vZHVsZSkgcmV0dXJuIG1vZDtcbiAgICAgICAgdmFyIHJlc3VsdCA9IHt9O1xuICAgICAgICBpZiAobW9kICE9IG51bGwpIGZvciAodmFyIGsgPSBvd25LZXlzKG1vZCksIGkgPSAwOyBpIDwgay5sZW5ndGg7IGkrKykgaWYgKGtbaV0gIT09IFwiZGVmYXVsdFwiKSBfX2NyZWF0ZUJpbmRpbmcocmVzdWx0LCBtb2QsIGtbaV0pO1xuICAgICAgICBfX3NldE1vZHVsZURlZmF1bHQocmVzdWx0LCBtb2QpO1xuICAgICAgICByZXR1cm4gcmVzdWx0O1xuICAgIH07XG59KSgpO1xudmFyIF9faW1wb3J0RGVmYXVsdCA9ICh0aGlzICYmIHRoaXMuX19pbXBvcnREZWZhdWx0KSB8fCBmdW5jdGlvbiAobW9kKSB7XG4gICAgcmV0dXJuIChtb2QgJiYgbW9kLl9fZXNNb2R1bGUpID8gbW9kIDogeyBcImRlZmF1bHRcIjogbW9kIH07XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xudmFyIGluZGV4XzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcIi4vcmVuZGVyL2luZGV4XCIpKTtcbnZhciBzdGFnZV8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCIuL25vZGUvc3RhZ2VcIikpO1xudmFyIGdyb3VwXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcIi4vbm9kZS9ncm91cFwiKSk7XG52YXIgYml0bWFwXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcIi4vbm9kZS9iaXRtYXBcIikpO1xudmFyIHRleHRfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9ub2RlL3RleHRcIikpO1xudmFyIGdyYXBoaWNzXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcIi4vbm9kZS9ncmFwaGljc1wiKSk7XG52YXIgc2hhcGVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9ub2RlL3NoYXBlL3NoYXBlXCIpKTtcbnZhciByZWN0XzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcIi4vbm9kZS9zaGFwZS9yZWN0XCIpKTtcbnZhciBjaXJjbGVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9ub2RlL3NoYXBlL2NpcmNsZVwiKSk7XG52YXIgcm91bmRlZF9yZWN0XzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcIi4vbm9kZS9zaGFwZS9yb3VuZGVkLXJlY3RcIikpO1xudmFyIGFycm93X3BhdGhfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9ub2RlL3NoYXBlL2Fycm93LXBhdGhcIikpO1xudmFyIGVsbGlwc2VfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9ub2RlL3NoYXBlL2VsbGlwc2VcIikpO1xudmFyIHBvbHlnb25fMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9ub2RlL3NoYXBlL3BvbHlnb25cIikpO1xudmFyIHNlY3Rvcl8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCIuL25vZGUvc2hhcGUvc2VjdG9yXCIpKTtcbnZhciBlcXVpbGF0ZXJhbF9wb2x5Z29uXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcIi4vbm9kZS9zaGFwZS9lcXVpbGF0ZXJhbC1wb2x5Z29uXCIpKTtcbnZhciBzcHJpdGVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9ub2RlL3Nwcml0ZVwiKSk7XG52YXIgcGF0aF8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCIuL25vZGUvc2hhcGUvcGF0aFwiKSk7XG52YXIgdXRpbHMgPSBfX2ltcG9ydFN0YXIocmVxdWlyZShcIi4vdXRpbHMvdXRpbFwiKSk7XG52YXIgbXByYyA9IHtcbiAgICBSZW5kZXI6IGluZGV4XzEuZGVmYXVsdCxcbiAgICBTdGFnZTogc3RhZ2VfMS5kZWZhdWx0LFxuICAgIEdyb3VwOiBncm91cF8xLmRlZmF1bHQsXG4gICAgQml0bWFwOiBiaXRtYXBfMS5kZWZhdWx0LFxuICAgIFRleHQ6IHRleHRfMS5kZWZhdWx0LFxuICAgIEdyYXBoaWNzOiBncmFwaGljc18xLmRlZmF1bHQsXG4gICAgU2hhcGU6IHNoYXBlXzEuZGVmYXVsdCxcbiAgICBSZWN0OiByZWN0XzEuZGVmYXVsdCxcbiAgICBDaXJjbGU6IGNpcmNsZV8xLmRlZmF1bHQsXG4gICAgUm91bmRlZFJlY3Q6IHJvdW5kZWRfcmVjdF8xLmRlZmF1bHQsXG4gICAgQXJyb3dQYXRoOiBhcnJvd19wYXRoXzEuZGVmYXVsdCxcbiAgICBFbGxpcHNlOiBlbGxpcHNlXzEuZGVmYXVsdCxcbiAgICBQb2x5Z29uOiBwb2x5Z29uXzEuZGVmYXVsdCxcbiAgICBTZWN0b3I6IHNlY3Rvcl8xLmRlZmF1bHQsXG4gICAgRXF1aWxhdGVyYWxQb2x5Z29uOiBlcXVpbGF0ZXJhbF9wb2x5Z29uXzEuZGVmYXVsdCxcbiAgICBsb2FkSW1hZ2U6IHV0aWxzLmxvYWRJbWFnZSxcbiAgICBTcHJpdGU6IHNwcml0ZV8xLmRlZmF1bHQsXG4gICAgUGF0aDogcGF0aF8xLmRlZmF1bHRcbn07XG5leHBvcnRzLmRlZmF1bHQgPSBtcHJjO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19leHRlbmRzID0gKHRoaXMgJiYgdGhpcy5fX2V4dGVuZHMpIHx8IChmdW5jdGlvbiAoKSB7XG4gICAgdmFyIGV4dGVuZFN0YXRpY3MgPSBmdW5jdGlvbiAoZCwgYikge1xuICAgICAgICBleHRlbmRTdGF0aWNzID0gT2JqZWN0LnNldFByb3RvdHlwZU9mIHx8XG4gICAgICAgICAgICAoeyBfX3Byb3RvX186IFtdIH0gaW5zdGFuY2VvZiBBcnJheSAmJiBmdW5jdGlvbiAoZCwgYikgeyBkLl9fcHJvdG9fXyA9IGI7IH0pIHx8XG4gICAgICAgICAgICBmdW5jdGlvbiAoZCwgYikgeyBmb3IgKHZhciBwIGluIGIpIGlmIChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwoYiwgcCkpIGRbcF0gPSBiW3BdOyB9O1xuICAgICAgICByZXR1cm4gZXh0ZW5kU3RhdGljcyhkLCBiKTtcbiAgICB9O1xuICAgIHJldHVybiBmdW5jdGlvbiAoZCwgYikge1xuICAgICAgICBpZiAodHlwZW9mIGIgIT09IFwiZnVuY3Rpb25cIiAmJiBiICE9PSBudWxsKVxuICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNsYXNzIGV4dGVuZHMgdmFsdWUgXCIgKyBTdHJpbmcoYikgKyBcIiBpcyBub3QgYSBjb25zdHJ1Y3RvciBvciBudWxsXCIpO1xuICAgICAgICBleHRlbmRTdGF0aWNzKGQsIGIpO1xuICAgICAgICBmdW5jdGlvbiBfXygpIHsgdGhpcy5jb25zdHJ1Y3RvciA9IGQ7IH1cbiAgICAgICAgZC5wcm90b3R5cGUgPSBiID09PSBudWxsID8gT2JqZWN0LmNyZWF0ZShiKSA6IChfXy5wcm90b3R5cGUgPSBiLnByb3RvdHlwZSwgbmV3IF9fKCkpO1xuICAgIH07XG59KSgpO1xudmFyIF9faW1wb3J0RGVmYXVsdCA9ICh0aGlzICYmIHRoaXMuX19pbXBvcnREZWZhdWx0KSB8fCBmdW5jdGlvbiAobW9kKSB7XG4gICAgcmV0dXJuIChtb2QgJiYgbW9kLl9fZXNNb2R1bGUpID8gbW9kIDogeyBcImRlZmF1bHRcIjogbW9kIH07XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xudmFyIG5vZGVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9ub2RlXCIpKTtcbnZhciBDQUNIRV9MSU1JVCA9IDEyODtcbnZhciBjYWNoZU9yZGVyID0gW107XG5mdW5jdGlvbiBnZXRDYWNoZShzcmMpIHtcbiAgICBpZiAoIU9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChCaXRtYXAuY2FjaGUsIHNyYykpIHtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG4gICAgcmV0dXJuIEJpdG1hcC5jYWNoZVtzcmNdO1xufVxuZnVuY3Rpb24gc2V0Q2FjaGUoc3JjLCBpbWcpIHtcbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoQml0bWFwLmNhY2hlLCBzcmMsIHtcbiAgICAgICAgdmFsdWU6IGltZyxcbiAgICAgICAgd3JpdGFibGU6IHRydWUsXG4gICAgICAgIGVudW1lcmFibGU6IHRydWUsXG4gICAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZVxuICAgIH0pO1xuICAgIHZhciBpbmRleCA9IGNhY2hlT3JkZXIuaW5kZXhPZihzcmMpO1xuICAgIGlmIChpbmRleCA+PSAwKSB7XG4gICAgICAgIGNhY2hlT3JkZXIuc3BsaWNlKGluZGV4LCAxKTtcbiAgICB9XG4gICAgY2FjaGVPcmRlci5wdXNoKHNyYyk7XG4gICAgd2hpbGUgKGNhY2hlT3JkZXIubGVuZ3RoID4gQ0FDSEVfTElNSVQpIHtcbiAgICAgICAgdmFyIG9sZGVzdCA9IGNhY2hlT3JkZXIuc2hpZnQoKTtcbiAgICAgICAgaWYgKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChCaXRtYXAuY2FjaGUsIG9sZGVzdCkpIHtcbiAgICAgICAgICAgIGRlbGV0ZSBCaXRtYXAuY2FjaGVbb2xkZXN0XTtcbiAgICAgICAgfVxuICAgIH1cbn1cbnZhciBCaXRtYXAgPSAvKiogQGNsYXNzICovIChmdW5jdGlvbiAoX3N1cGVyKSB7XG4gICAgX19leHRlbmRzKEJpdG1hcCwgX3N1cGVyKTtcbiAgICBmdW5jdGlvbiBCaXRtYXAoaW1nKSB7XG4gICAgICAgIHZhciBfdGhpcyA9IF9zdXBlci5jYWxsKHRoaXMpIHx8IHRoaXM7XG4gICAgICAgIHZhciBjYWNoZWQgPSBpbWcuc3JjID8gZ2V0Q2FjaGUoaW1nLnNyYykgOiB1bmRlZmluZWQ7XG4gICAgICAgIGlmIChjYWNoZWQpIHtcbiAgICAgICAgICAgIF90aGlzLmltZyA9IGNhY2hlZDtcbiAgICAgICAgICAgIF90aGlzLnJlY3QgPSBbMCwgMCwgX3RoaXMuaW1nLndpZHRoLCBfdGhpcy5pbWcuaGVpZ2h0XTtcbiAgICAgICAgICAgIF90aGlzLndpZHRoID0gX3RoaXMuaW1nLndpZHRoO1xuICAgICAgICAgICAgX3RoaXMuaGVpZ2h0ID0gX3RoaXMuaW1nLmhlaWdodDtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIF90aGlzLmltZyA9IGltZztcbiAgICAgICAgICAgIF90aGlzLnJlY3QgPSBbMCwgMCwgaW1nLndpZHRoLCBpbWcuaGVpZ2h0XTtcbiAgICAgICAgICAgIF90aGlzLndpZHRoID0gaW1nLndpZHRoO1xuICAgICAgICAgICAgX3RoaXMuaGVpZ2h0ID0gaW1nLmhlaWdodDtcbiAgICAgICAgICAgIGlmIChpbWcuc3JjKVxuICAgICAgICAgICAgICAgIHNldENhY2hlKGltZy5zcmMsIGltZyk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIF90aGlzO1xuICAgIH1cbiAgICBCaXRtYXAucHJvdG90eXBlLnJlbmRlciA9IGZ1bmN0aW9uIChjdHgpIHtcbiAgICAgICAgdmFyIHJlY3QgPSB0aGlzLnJlY3Q7XG4gICAgICAgIGN0eC5kcmF3SW1hZ2UodGhpcy5pbWcsIHJlY3RbMF0sIHJlY3RbMV0sIHJlY3RbMl0sIHJlY3RbM10sIDAsIDAsIHJlY3RbMl0sIHJlY3RbM10pO1xuICAgIH07XG4gICAgcmV0dXJuIEJpdG1hcDtcbn0obm9kZV8xLmRlZmF1bHQpKTtcbkJpdG1hcC5jYWNoZSA9IHt9O1xuZXhwb3J0cy5kZWZhdWx0ID0gQml0bWFwO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19leHRlbmRzID0gKHRoaXMgJiYgdGhpcy5fX2V4dGVuZHMpIHx8IChmdW5jdGlvbiAoKSB7XG4gICAgdmFyIGV4dGVuZFN0YXRpY3MgPSBmdW5jdGlvbiAoZCwgYikge1xuICAgICAgICBleHRlbmRTdGF0aWNzID0gT2JqZWN0LnNldFByb3RvdHlwZU9mIHx8XG4gICAgICAgICAgICAoeyBfX3Byb3RvX186IFtdIH0gaW5zdGFuY2VvZiBBcnJheSAmJiBmdW5jdGlvbiAoZCwgYikgeyBkLl9fcHJvdG9fXyA9IGI7IH0pIHx8XG4gICAgICAgICAgICBmdW5jdGlvbiAoZCwgYikgeyBmb3IgKHZhciBwIGluIGIpIGlmIChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwoYiwgcCkpIGRbcF0gPSBiW3BdOyB9O1xuICAgICAgICByZXR1cm4gZXh0ZW5kU3RhdGljcyhkLCBiKTtcbiAgICB9O1xuICAgIHJldHVybiBmdW5jdGlvbiAoZCwgYikge1xuICAgICAgICBpZiAodHlwZW9mIGIgIT09IFwiZnVuY3Rpb25cIiAmJiBiICE9PSBudWxsKVxuICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNsYXNzIGV4dGVuZHMgdmFsdWUgXCIgKyBTdHJpbmcoYikgKyBcIiBpcyBub3QgYSBjb25zdHJ1Y3RvciBvciBudWxsXCIpO1xuICAgICAgICBleHRlbmRTdGF0aWNzKGQsIGIpO1xuICAgICAgICBmdW5jdGlvbiBfXygpIHsgdGhpcy5jb25zdHJ1Y3RvciA9IGQ7IH1cbiAgICAgICAgZC5wcm90b3R5cGUgPSBiID09PSBudWxsID8gT2JqZWN0LmNyZWF0ZShiKSA6IChfXy5wcm90b3R5cGUgPSBiLnByb3RvdHlwZSwgbmV3IF9fKCkpO1xuICAgIH07XG59KSgpO1xudmFyIF9faW1wb3J0RGVmYXVsdCA9ICh0aGlzICYmIHRoaXMuX19pbXBvcnREZWZhdWx0KSB8fCBmdW5jdGlvbiAobW9kKSB7XG4gICAgcmV0dXJuIChtb2QgJiYgbW9kLl9fZXNNb2R1bGUpID8gbW9kIDogeyBcImRlZmF1bHRcIjogbW9kIH07XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xudmFyIG5vZGVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9ub2RlXCIpKTtcbnZhciBzdmdQYXRoXzEgPSByZXF1aXJlKFwiLi4vdXRpbHMvc3ZnUGF0aFwiKTtcbnZhciBhc3NNYXAgPSB7XG4gICAgZmlsbFN0eWxlOiB0cnVlLFxuICAgIHN0cm9rZVN0eWxlOiB0cnVlLFxuICAgIGxpbmVXaWR0aDogdHJ1ZSxcbiAgICBsaW5lQ2FwOiB0cnVlLFxuICAgIGxpbmVEYXNoT2Zmc2V0OiB0cnVlLFxuICAgIGxpbmVKb2luOiB0cnVlLFxuICAgIG1pdGVyTGltaXQ6IHRydWVcbn07XG5mdW5jdGlvbiByZWNvcmQoZywgbmFtZSwgYXJncykge1xuICAgIGcuY21kcy5wdXNoKFtuYW1lLCBhcmdzXSk7XG4gICAgcmV0dXJuIGc7XG59XG52YXIgR3JhcGhpY3MgPSAvKiogQGNsYXNzICovIChmdW5jdGlvbiAoX3N1cGVyKSB7XG4gICAgX19leHRlbmRzKEdyYXBoaWNzLCBfc3VwZXIpO1xuICAgIGZ1bmN0aW9uIEdyYXBoaWNzKCkge1xuICAgICAgICB2YXIgX3RoaXMgPSBfc3VwZXIuY2FsbCh0aGlzKSB8fCB0aGlzO1xuICAgICAgICBfdGhpcy5jbWRzID0gW107XG4gICAgICAgIF90aGlzLmN1cnJlbnRHcmFkaWVudCA9IG51bGw7XG4gICAgICAgIHJldHVybiBfdGhpcztcbiAgICB9XG4gICAgR3JhcGhpY3MucHJvdG90eXBlLmNsZWFyUmVjdCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIHBhcmFtcyA9IFtdO1xuICAgICAgICBmb3IgKHZhciBfaSA9IDA7IF9pIDwgYXJndW1lbnRzLmxlbmd0aDsgX2krKykge1xuICAgICAgICAgICAgcGFyYW1zW19pXSA9IGFyZ3VtZW50c1tfaV07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHJlY29yZCh0aGlzLCAnY2xlYXJSZWN0JywgYXJndW1lbnRzKTtcbiAgICB9O1xuICAgIEdyYXBoaWNzLnByb3RvdHlwZS5yZWN0ID0gZnVuY3Rpb24gKCkge1xuICAgICAgICB2YXIgcGFyYW1zID0gW107XG4gICAgICAgIGZvciAodmFyIF9pID0gMDsgX2kgPCBhcmd1bWVudHMubGVuZ3RoOyBfaSsrKSB7XG4gICAgICAgICAgICBwYXJhbXNbX2ldID0gYXJndW1lbnRzW19pXTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcmVjb3JkKHRoaXMsICdyZWN0JywgYXJndW1lbnRzKTtcbiAgICB9O1xuICAgIEdyYXBoaWNzLnByb3RvdHlwZS5jbGVhciA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIHBhcmFtcyA9IFtdO1xuICAgICAgICBmb3IgKHZhciBfaSA9IDA7IF9pIDwgYXJndW1lbnRzLmxlbmd0aDsgX2krKykge1xuICAgICAgICAgICAgcGFyYW1zW19pXSA9IGFyZ3VtZW50c1tfaV07XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jbWRzLmxlbmd0aCA9IDA7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH07XG4gICAgR3JhcGhpY3MucHJvdG90eXBlLnNldExpbmVEYXNoID0gZnVuY3Rpb24gKCkge1xuICAgICAgICB2YXIgcGFyYW1zID0gW107XG4gICAgICAgIGZvciAodmFyIF9pID0gMDsgX2kgPCBhcmd1bWVudHMubGVuZ3RoOyBfaSsrKSB7XG4gICAgICAgICAgICBwYXJhbXNbX2ldID0gYXJndW1lbnRzW19pXTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcmVjb3JkKHRoaXMsICdzZXRMaW5lRGFzaCcsIGFyZ3VtZW50cyk7XG4gICAgfTtcbiAgICBHcmFwaGljcy5wcm90b3R5cGUuc3Ryb2tlUmVjdCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIHBhcmFtcyA9IFtdO1xuICAgICAgICBmb3IgKHZhciBfaSA9IDA7IF9pIDwgYXJndW1lbnRzLmxlbmd0aDsgX2krKykge1xuICAgICAgICAgICAgcGFyYW1zW19pXSA9IGFyZ3VtZW50c1tfaV07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHJlY29yZCh0aGlzLCAnc3Ryb2tlUmVjdCcsIGFyZ3VtZW50cyk7XG4gICAgfTtcbiAgICBHcmFwaGljcy5wcm90b3R5cGUuZmlsbFJlY3QgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBwYXJhbXMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgIHBhcmFtc1tfaV0gPSBhcmd1bWVudHNbX2ldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZWNvcmQodGhpcywgJ2ZpbGxSZWN0JywgYXJndW1lbnRzKTtcbiAgICB9O1xuICAgIEdyYXBoaWNzLnByb3RvdHlwZS5iZWdpblBhdGggPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBwYXJhbXMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgIHBhcmFtc1tfaV0gPSBhcmd1bWVudHNbX2ldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZWNvcmQodGhpcywgJ2JlZ2luUGF0aCcsIGFyZ3VtZW50cyk7XG4gICAgfTtcbiAgICBHcmFwaGljcy5wcm90b3R5cGUuYXJjID0gZnVuY3Rpb24gKCkge1xuICAgICAgICB2YXIgcGFyYW1zID0gW107XG4gICAgICAgIGZvciAodmFyIF9pID0gMDsgX2kgPCBhcmd1bWVudHMubGVuZ3RoOyBfaSsrKSB7XG4gICAgICAgICAgICBwYXJhbXNbX2ldID0gYXJndW1lbnRzW19pXTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcmVjb3JkKHRoaXMsICdhcmMnLCBhcmd1bWVudHMpO1xuICAgIH07XG4gICAgR3JhcGhpY3MucHJvdG90eXBlLmNsb3NlUGF0aCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIHBhcmFtcyA9IFtdO1xuICAgICAgICBmb3IgKHZhciBfaSA9IDA7IF9pIDwgYXJndW1lbnRzLmxlbmd0aDsgX2krKykge1xuICAgICAgICAgICAgcGFyYW1zW19pXSA9IGFyZ3VtZW50c1tfaV07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHJlY29yZCh0aGlzLCAnY2xvc2VQYXRoJywgYXJndW1lbnRzKTtcbiAgICB9O1xuICAgIEdyYXBoaWNzLnByb3RvdHlwZS5maWxsU3R5bGUgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBwYXJhbXMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgIHBhcmFtc1tfaV0gPSBhcmd1bWVudHNbX2ldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZWNvcmQodGhpcywgJ2ZpbGxTdHlsZScsIGFyZ3VtZW50cyk7XG4gICAgfTtcbiAgICBHcmFwaGljcy5wcm90b3R5cGUuZmlsbCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIHBhcmFtcyA9IFtdO1xuICAgICAgICBmb3IgKHZhciBfaSA9IDA7IF9pIDwgYXJndW1lbnRzLmxlbmd0aDsgX2krKykge1xuICAgICAgICAgICAgcGFyYW1zW19pXSA9IGFyZ3VtZW50c1tfaV07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHJlY29yZCh0aGlzLCAnZmlsbCcsIGFyZ3VtZW50cyk7XG4gICAgfTtcbiAgICBHcmFwaGljcy5wcm90b3R5cGUuc3Ryb2tlU3R5bGUgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBwYXJhbXMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgIHBhcmFtc1tfaV0gPSBhcmd1bWVudHNbX2ldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZWNvcmQodGhpcywgJ3N0cm9rZVN0eWxlJywgYXJndW1lbnRzKTtcbiAgICB9O1xuICAgIEdyYXBoaWNzLnByb3RvdHlwZS5saW5lV2lkdGggPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBwYXJhbXMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgIHBhcmFtc1tfaV0gPSBhcmd1bWVudHNbX2ldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZWNvcmQodGhpcywgJ2xpbmVXaWR0aCcsIGFyZ3VtZW50cyk7XG4gICAgfTtcbiAgICBHcmFwaGljcy5wcm90b3R5cGUubGluZUNhcCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIHBhcmFtcyA9IFtdO1xuICAgICAgICBmb3IgKHZhciBfaSA9IDA7IF9pIDwgYXJndW1lbnRzLmxlbmd0aDsgX2krKykge1xuICAgICAgICAgICAgcGFyYW1zW19pXSA9IGFyZ3VtZW50c1tfaV07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHJlY29yZCh0aGlzLCAnbGluZUNhcCcsIGFyZ3VtZW50cyk7XG4gICAgfTtcbiAgICBHcmFwaGljcy5wcm90b3R5cGUubGluZURhc2hPZmZzZXQgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBwYXJhbXMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgIHBhcmFtc1tfaV0gPSBhcmd1bWVudHNbX2ldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZWNvcmQodGhpcywgJ2xpbmVEYXNoT2Zmc2V0JywgYXJndW1lbnRzKTtcbiAgICB9O1xuICAgIEdyYXBoaWNzLnByb3RvdHlwZS5saW5lSm9pbiA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIHBhcmFtcyA9IFtdO1xuICAgICAgICBmb3IgKHZhciBfaSA9IDA7IF9pIDwgYXJndW1lbnRzLmxlbmd0aDsgX2krKykge1xuICAgICAgICAgICAgcGFyYW1zW19pXSA9IGFyZ3VtZW50c1tfaV07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHJlY29yZCh0aGlzLCAnbGluZUpvaW4nLCBhcmd1bWVudHMpO1xuICAgIH07XG4gICAgR3JhcGhpY3MucHJvdG90eXBlLm1pdGVyTGltaXQgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBwYXJhbXMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgIHBhcmFtc1tfaV0gPSBhcmd1bWVudHNbX2ldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZWNvcmQodGhpcywgJ21pdGVyTGltaXQnLCBhcmd1bWVudHMpO1xuICAgIH07XG4gICAgR3JhcGhpY3MucHJvdG90eXBlLnN0cm9rZSA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIHBhcmFtcyA9IFtdO1xuICAgICAgICBmb3IgKHZhciBfaSA9IDA7IF9pIDwgYXJndW1lbnRzLmxlbmd0aDsgX2krKykge1xuICAgICAgICAgICAgcGFyYW1zW19pXSA9IGFyZ3VtZW50c1tfaV07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHJlY29yZCh0aGlzLCAnc3Ryb2tlJywgYXJndW1lbnRzKTtcbiAgICB9O1xuICAgIEdyYXBoaWNzLnByb3RvdHlwZS5tb3ZlVG8gPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBwYXJhbXMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgIHBhcmFtc1tfaV0gPSBhcmd1bWVudHNbX2ldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZWNvcmQodGhpcywgJ21vdmVUbycsIGFyZ3VtZW50cyk7XG4gICAgfTtcbiAgICBHcmFwaGljcy5wcm90b3R5cGUubGluZVRvID0gZnVuY3Rpb24gKCkge1xuICAgICAgICB2YXIgcGFyYW1zID0gW107XG4gICAgICAgIGZvciAodmFyIF9pID0gMDsgX2kgPCBhcmd1bWVudHMubGVuZ3RoOyBfaSsrKSB7XG4gICAgICAgICAgICBwYXJhbXNbX2ldID0gYXJndW1lbnRzW19pXTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcmVjb3JkKHRoaXMsICdsaW5lVG8nLCBhcmd1bWVudHMpO1xuICAgIH07XG4gICAgR3JhcGhpY3MucHJvdG90eXBlLmJlemllckN1cnZlVG8gPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBwYXJhbXMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgIHBhcmFtc1tfaV0gPSBhcmd1bWVudHNbX2ldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZWNvcmQodGhpcywgJ2JlemllckN1cnZlVG8nLCBhcmd1bWVudHMpO1xuICAgIH07XG4gICAgR3JhcGhpY3MucHJvdG90eXBlLnF1YWRyYXRpY0N1cnZlVG8gPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBwYXJhbXMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgIHBhcmFtc1tfaV0gPSBhcmd1bWVudHNbX2ldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZWNvcmQodGhpcywgJ3F1YWRyYXRpY0N1cnZlVG8nLCBhcmd1bWVudHMpO1xuICAgIH07XG4gICAgR3JhcGhpY3MucHJvdG90eXBlLmNyZWF0ZVJhZGlhbEdyYWRpZW50ID0gZnVuY3Rpb24gKCkge1xuICAgICAgICB2YXIgcGFyYW1zID0gW107XG4gICAgICAgIGZvciAodmFyIF9pID0gMDsgX2kgPCBhcmd1bWVudHMubGVuZ3RoOyBfaSsrKSB7XG4gICAgICAgICAgICBwYXJhbXNbX2ldID0gYXJndW1lbnRzW19pXTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcmVjb3JkKHRoaXMsICdjcmVhdGVSYWRpYWxHcmFkaWVudCcsIGFyZ3VtZW50cyk7XG4gICAgfTtcbiAgICBHcmFwaGljcy5wcm90b3R5cGUuY3JlYXRlTGluZWFyR3JhZGllbnQgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBwYXJhbXMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgIHBhcmFtc1tfaV0gPSBhcmd1bWVudHNbX2ldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZWNvcmQodGhpcywgJ2NyZWF0ZUxpbmVhckdyYWRpZW50JywgYXJndW1lbnRzKTtcbiAgICB9O1xuICAgIEdyYXBoaWNzLnByb3RvdHlwZS5hZGRDb2xvclN0b3AgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBwYXJhbXMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgIHBhcmFtc1tfaV0gPSBhcmd1bWVudHNbX2ldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZWNvcmQodGhpcywgJ2FkZENvbG9yU3RvcCcsIGFyZ3VtZW50cyk7XG4gICAgfTtcbiAgICBHcmFwaGljcy5wcm90b3R5cGUuZmlsbEdyYWRpZW50ID0gZnVuY3Rpb24gKCkge1xuICAgICAgICB2YXIgcGFyYW1zID0gW107XG4gICAgICAgIGZvciAodmFyIF9pID0gMDsgX2kgPCBhcmd1bWVudHMubGVuZ3RoOyBfaSsrKSB7XG4gICAgICAgICAgICBwYXJhbXNbX2ldID0gYXJndW1lbnRzW19pXTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmNtZHMucHVzaChbJ2ZpbGxHcmFkaWVudCddKTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfTtcbiAgICBHcmFwaGljcy5wcm90b3R5cGUuYXJjVG8gPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBwYXJhbXMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgIHBhcmFtc1tfaV0gPSBhcmd1bWVudHNbX2ldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZWNvcmQodGhpcywgJ2FyY1RvJywgYXJndW1lbnRzKTtcbiAgICB9O1xuICAgIEdyYXBoaWNzLnByb3RvdHlwZS5zdmdQYXRoID0gZnVuY3Rpb24gKGQpIHtcbiAgICAgICAgdmFyIGNtZHMgPSAoMCwgc3ZnUGF0aF8xLnBhcnNlU3ZnUGF0aCkoZCk7XG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgY21kcy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgdGhpcy5jbWRzLnB1c2goW2NtZHNbaV1bMF0sIGNtZHNbaV1bMV1dKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9O1xuICAgIEdyYXBoaWNzLnByb3RvdHlwZS5yZW5kZXIgPSBmdW5jdGlvbiAoY3R4KSB7XG4gICAgICAgIHZhciBjbWRzID0gdGhpcy5jbWRzO1xuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGNtZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHZhciBjbWQgPSBjbWRzW2ldO1xuICAgICAgICAgICAgdmFyIG1ldGhvZE5hbWUgPSBjbWRbMF07XG4gICAgICAgICAgICBpZiAoYXNzTWFwW21ldGhvZE5hbWVdKSB7XG4gICAgICAgICAgICAgICAgY3R4W21ldGhvZE5hbWVdID0gY21kWzFdWzBdO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSBpZiAobWV0aG9kTmFtZSA9PT0gJ2FkZENvbG9yU3RvcCcpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmN1cnJlbnRHcmFkaWVudCAmJiB0aGlzLmN1cnJlbnRHcmFkaWVudC5hZGRDb2xvclN0b3AoY21kWzFdWzBdLCBjbWRbMV1bMV0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSBpZiAobWV0aG9kTmFtZSA9PT0gJ2ZpbGxHcmFkaWVudCcpIHtcbiAgICAgICAgICAgICAgICBjdHguZmlsbFN0eWxlID0gdGhpcy5jdXJyZW50R3JhZGllbnQ7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICB2YXIgcmVzdWx0ID0gY3R4W21ldGhvZE5hbWVdLmFwcGx5KGN0eCwgY21kWzFdKTtcbiAgICAgICAgICAgICAgICBpZiAobWV0aG9kTmFtZSA9PT0gJ2NyZWF0ZVJhZGlhbEdyYWRpZW50JyB8fCBtZXRob2ROYW1lID09PSAnY3JlYXRlTGluZWFyR3JhZGllbnQnKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudEdyYWRpZW50ID0gcmVzdWx0O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH07XG4gICAgcmV0dXJuIEdyYXBoaWNzO1xufShub2RlXzEuZGVmYXVsdCkpO1xuZXhwb3J0cy5kZWZhdWx0ID0gR3JhcGhpY3M7XG4iLCJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2V4dGVuZHMgPSAodGhpcyAmJiB0aGlzLl9fZXh0ZW5kcykgfHwgKGZ1bmN0aW9uICgpIHtcbiAgICB2YXIgZXh0ZW5kU3RhdGljcyA9IGZ1bmN0aW9uIChkLCBiKSB7XG4gICAgICAgIGV4dGVuZFN0YXRpY3MgPSBPYmplY3Quc2V0UHJvdG90eXBlT2YgfHxcbiAgICAgICAgICAgICh7IF9fcHJvdG9fXzogW10gfSBpbnN0YW5jZW9mIEFycmF5ICYmIGZ1bmN0aW9uIChkLCBiKSB7IGQuX19wcm90b19fID0gYjsgfSkgfHxcbiAgICAgICAgICAgIGZ1bmN0aW9uIChkLCBiKSB7IGZvciAodmFyIHAgaW4gYikgaWYgKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChiLCBwKSkgZFtwXSA9IGJbcF07IH07XG4gICAgICAgIHJldHVybiBleHRlbmRTdGF0aWNzKGQsIGIpO1xuICAgIH07XG4gICAgcmV0dXJuIGZ1bmN0aW9uIChkLCBiKSB7XG4gICAgICAgIGlmICh0eXBlb2YgYiAhPT0gXCJmdW5jdGlvblwiICYmIGIgIT09IG51bGwpXG4gICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ2xhc3MgZXh0ZW5kcyB2YWx1ZSBcIiArIFN0cmluZyhiKSArIFwiIGlzIG5vdCBhIGNvbnN0cnVjdG9yIG9yIG51bGxcIik7XG4gICAgICAgIGV4dGVuZFN0YXRpY3MoZCwgYik7XG4gICAgICAgIGZ1bmN0aW9uIF9fKCkgeyB0aGlzLmNvbnN0cnVjdG9yID0gZDsgfVxuICAgICAgICBkLnByb3RvdHlwZSA9IGIgPT09IG51bGwgPyBPYmplY3QuY3JlYXRlKGIpIDogKF9fLnByb3RvdHlwZSA9IGIucHJvdG90eXBlLCBuZXcgX18oKSk7XG4gICAgfTtcbn0pKCk7XG52YXIgX19pbXBvcnREZWZhdWx0ID0gKHRoaXMgJiYgdGhpcy5fX2ltcG9ydERlZmF1bHQpIHx8IGZ1bmN0aW9uIChtb2QpIHtcbiAgICByZXR1cm4gKG1vZCAmJiBtb2QuX19lc01vZHVsZSkgPyBtb2QgOiB7IFwiZGVmYXVsdFwiOiBtb2QgfTtcbn07XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG52YXIgbm9kZV8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCIuL25vZGVcIikpO1xudmFyIG1hdHJpeDJkXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcIi4uL2dlb20vbWF0cml4MmRcIikpO1xudmFyIEdyb3VwID0gLyoqIEBjbGFzcyAqLyAoZnVuY3Rpb24gKF9zdXBlcikge1xuICAgIF9fZXh0ZW5kcyhHcm91cCwgX3N1cGVyKTtcbiAgICBmdW5jdGlvbiBHcm91cCgpIHtcbiAgICAgICAgdmFyIF90aGlzID0gX3N1cGVyLmNhbGwodGhpcykgfHwgdGhpcztcbiAgICAgICAgX3RoaXMuY2hpbGRyZW4gPSBbXTtcbiAgICAgICAgX3RoaXMubW91c2VDaGlsZHJlbiA9IHRydWU7XG4gICAgICAgIHJldHVybiBfdGhpcztcbiAgICB9XG4gICAgR3JvdXAucHJvdG90eXBlLmFkZCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGg7XG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgICAgICAgIHZhciBjID0gYXJndW1lbnRzW2ldO1xuICAgICAgICAgICAgdmFyIHBhcmVudF8xID0gYy5wYXJlbnQ7XG4gICAgICAgICAgICBpZiAocGFyZW50XzEpIHtcbiAgICAgICAgICAgICAgICBwYXJlbnRfMS5yZW1vdmVDaGlsZEF0KHBhcmVudF8xLmNoaWxkcmVuLmluZGV4T2YoYykpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5jaGlsZHJlbi5wdXNoKGMpO1xuICAgICAgICAgICAgYy5wYXJlbnQgPSB0aGlzO1xuICAgICAgICB9XG4gICAgfTtcbiAgICBHcm91cC5wcm90b3R5cGUuYWRkQ2hpbGRBdCA9IGZ1bmN0aW9uIChjaGlsZCwgaW5kZXgpIHtcbiAgICAgICAgdmFyIHBhciA9IGNoaWxkLnBhcmVudDtcbiAgICAgICAgcGFyICYmIHBhci5yZW1vdmVDaGlsZEF0KHBhci5jaGlsZHJlbi5pbmRleE9mKGNoaWxkKSk7XG4gICAgICAgIGNoaWxkLnBhcmVudCA9IHRoaXM7XG4gICAgICAgIHRoaXMuY2hpbGRyZW4uc3BsaWNlKGluZGV4LCAwLCBjaGlsZCk7XG4gICAgfTtcbiAgICBHcm91cC5wcm90b3R5cGUucmVtb3ZlQ2hpbGRBdCA9IGZ1bmN0aW9uIChpbmRleCkge1xuICAgICAgICBpZiAodHlwZW9mIGluZGV4ICE9PSAnbnVtYmVyJyB8fCBpbmRleCAhPT0gTWF0aC5mbG9vcihpbmRleCkgfHwgaW5kZXggPCAwIHx8IGluZGV4ID49IHRoaXMuY2hpbGRyZW4ubGVuZ3RoKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdmFyIGNoaWxkID0gdGhpcy5jaGlsZHJlbltpbmRleF07XG4gICAgICAgIGlmIChjaGlsZCkge1xuICAgICAgICAgICAgY2hpbGQucGFyZW50ID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmNoaWxkcmVuLnNwbGljZShpbmRleCwgMSk7XG4gICAgfTtcbiAgICBHcm91cC5wcm90b3R5cGUucmVwbGFjZSA9IGZ1bmN0aW9uIChjdXJyZW50LCBwcmUpIHtcbiAgICAgICAgdmFyIGluZGV4ID0gdGhpcy5jaGlsZHJlbi5pbmRleE9mKHByZSk7XG4gICAgICAgIGlmIChpbmRleCA8IDApIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcignR3JvdXAucmVwbGFjZTogcHJlIGlzIG5vdCBhIGNoaWxkIG9mIHRoaXMgZ3JvdXAnKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnJlbW92ZUNoaWxkQXQoaW5kZXgpO1xuICAgICAgICB0aGlzLmFkZENoaWxkQXQoY3VycmVudCwgaW5kZXgpO1xuICAgIH07XG4gICAgR3JvdXAucHJvdG90eXBlLnJlbW92ZSA9IGZ1bmN0aW9uIChjaGlsZCkge1xuICAgICAgICB2YXIgbGVuID0gYXJndW1lbnRzLmxlbmd0aDtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgICAgICAgdmFyIHRhcmdldCA9IGFyZ3VtZW50c1tpXTtcbiAgICAgICAgICAgIGlmICghdGFyZ2V0KVxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgZm9yICh2YXIgaiA9IHRoaXMuY2hpbGRyZW4ubGVuZ3RoIC0gMTsgaiA+PSAwOyBqLS0pIHtcbiAgICAgICAgICAgICAgICB2YXIgcmVtb3ZlZCA9IHRoaXMuY2hpbGRyZW5bal07XG4gICAgICAgICAgICAgICAgaWYgKHRhcmdldC5pZCA9PT0gcmVtb3ZlZC5pZCkge1xuICAgICAgICAgICAgICAgICAgICByZW1vdmVkLnBhcmVudCA9IG51bGw7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuY2hpbGRyZW4uc3BsaWNlKGosIDEpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH07XG4gICAgR3JvdXAucHJvdG90eXBlLmVtcHR5ID0gZnVuY3Rpb24gKCkge1xuICAgICAgICB0aGlzLmNoaWxkcmVuLmZvckVhY2goZnVuY3Rpb24gKGNoaWxkKSB7XG4gICAgICAgICAgICBjaGlsZC5wYXJlbnQgPSBudWxsO1xuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5jaGlsZHJlbi5sZW5ndGggPSAwO1xuICAgIH07XG4gICAgR3JvdXAucHJvdG90eXBlLmRlc3Ryb3kgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHRoaXMuZW1wdHkoKTtcbiAgICAgICAgaWYgKHRoaXMucGFyZW50KSB7XG4gICAgICAgICAgICB2YXIgcGFyZW50XzIgPSB0aGlzLnBhcmVudDtcbiAgICAgICAgICAgIHZhciBpbmRleCA9IHBhcmVudF8yLmNoaWxkcmVuID8gcGFyZW50XzIuY2hpbGRyZW4uaW5kZXhPZih0aGlzKSA6IC0xO1xuICAgICAgICAgICAgaWYgKGluZGV4ID49IDApIHtcbiAgICAgICAgICAgICAgICBwYXJlbnRfMi5yZW1vdmVDaGlsZEF0KGluZGV4KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMucGFyZW50ID0gbnVsbDtcbiAgICAgICAgfVxuICAgIH07XG4gICAgR3JvdXAucHJvdG90eXBlLl9nZXRPYmplY3RzVW5kZXJQb2ludCA9IGZ1bmN0aW9uICh4LCB5LCBoaXRDdHgpIHtcbiAgICAgICAgaWYgKCF0aGlzLl90ZXN0TWFzayh0aGlzLCB4LCB5LCBoaXRDdHgpKSB7XG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfVxuICAgICAgICB2YXIgc2NyYXRjaCA9IHtcbiAgICAgICAgICAgIG1hdHJpY2VzOiBbXSxcbiAgICAgICAgICAgIG93bjogbmV3IG1hdHJpeDJkXzEuZGVmYXVsdCgpLFxuICAgICAgICAgICAgbGVhZjogbmV3IG1hdHJpeDJkXzEuZGVmYXVsdCgpLFxuICAgICAgICAgICAgbWFzazogbmV3IG1hdHJpeDJkXzEuZGVmYXVsdCgpXG4gICAgICAgIH07XG4gICAgICAgIHZhciByb290TWF0cml4ID0gY29tcHV0ZUZ1bGxNYXRyaXgodGhpcywgbmV3IG1hdHJpeDJkXzEuZGVmYXVsdCgpLCBzY3JhdGNoLm93bik7XG4gICAgICAgIHJldHVybiBoaXRUZXN0Q2hpbGRyZW4odGhpcywgeCwgeSwgaGl0Q3R4LCByb290TWF0cml4LCBjb21wdXRlQWxwaGEodGhpcyksIHNjcmF0Y2gsIDApO1xuICAgIH07XG4gICAgR3JvdXAucHJvdG90eXBlLl90ZXN0TWFzayA9IGZ1bmN0aW9uICh0YXJnZXQsIHgsIHksIGhpdEN0eCkge1xuICAgICAgICB2YXIgbWFzayA9IHRhcmdldC5tYXNrO1xuICAgICAgICBpZiAoIW1hc2spIHtcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIGlmICghaGl0Q3R4KSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgdmFyIGN0eCA9IGhpdEN0eDtcbiAgICAgICAgdmFyIG10eCA9IHRoaXMuX3Byb3BzLm1hdHJpeDtcbiAgICAgICAgaWYgKHRhcmdldC5maXhlZCkge1xuICAgICAgICAgICAgbXR4LmlkZW50aXR5KCk7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICB2YXIgcGFyZW50XzMgPSB0YXJnZXQucGFyZW50O1xuICAgICAgICAgICAgbXR4ID0gcGFyZW50XzMgPyBwYXJlbnRfMy5nZXRDb25jYXRlbmF0ZWRNYXRyaXgobXR4KSA6IG10eC5pZGVudGl0eSgpO1xuICAgICAgICB9XG4gICAgICAgIG10eCA9IG1hc2suZ2V0TWF0cml4KG1hc2suX3Byb3BzLm1hdHJpeCkucHJlcGVuZE1hdHJpeChtdHgpO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5zZXRUcmFuc2Zvcm0obXR4LmEsIG10eC5iLCBtdHguYywgbXR4LmQsIG10eC50eCAtIHgsIG10eC50eSAtIHkpO1xuICAgICAgICBtYXNrLnJlbmRlcihjdHgpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gJyMwMDAnO1xuICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgICB2YXIgaGl0ID0gdGhpcy5fdGVzdEhpdChjdHgpO1xuICAgICAgICBjdHguc2V0VHJhbnNmb3JtKDEsIDAsIDAsIDEsIDAsIDApO1xuICAgICAgICBjdHguY2xlYXJSZWN0KDAsIDAsIDIsIDIpO1xuICAgICAgICByZXR1cm4gaGl0O1xuICAgIH07XG4gICAgR3JvdXAucHJvdG90eXBlLl90ZXN0SGl0ID0gZnVuY3Rpb24gKGN0eCkge1xuICAgICAgICByZXR1cm4gY3R4LmdldEltYWdlRGF0YSgwLCAwLCAxLCAxKS5kYXRhWzNdID4gMTtcbiAgICB9O1xuICAgIEdyb3VwLnByb3RvdHlwZS5jaGVja1BvaW50SW5BQUJCID0gZnVuY3Rpb24gKHgsIHksIEFBQkIpIHtcbiAgICAgICAgdmFyIG1pblggPSBBQUJCWzBdO1xuICAgICAgICBpZiAoeCA8IG1pblgpXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIHZhciBtaW5ZID0gQUFCQlsxXTtcbiAgICAgICAgaWYgKHkgPCBtaW5ZKVxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB2YXIgbWF4WCA9IG1pblggKyBBQUJCWzJdO1xuICAgICAgICBpZiAoeCA+IG1heFgpXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIHZhciBtYXhZID0gbWluWSArIEFBQkJbM107XG4gICAgICAgIGlmICh5ID4gbWF4WSlcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfTtcbiAgICByZXR1cm4gR3JvdXA7XG59KG5vZGVfMS5kZWZhdWx0KSk7XG5leHBvcnRzLmRlZmF1bHQgPSBHcm91cDtcbmZ1bmN0aW9uIGNvbXB1dGVGdWxsTWF0cml4KG5vZGUsIG91dCwgb3duKSB7XG4gICAgaWYgKG5vZGUuZml4ZWQpIHtcbiAgICAgICAgcmV0dXJuIG5vZGUuZ2V0TWF0cml4KG91dCk7XG4gICAgfVxuICAgIHZhciBwYXJlbnQgPSBub2RlLnBhcmVudDtcbiAgICBpZiAocGFyZW50KSB7XG4gICAgICAgIGNvbXB1dGVGdWxsTWF0cml4KHBhcmVudCwgb3V0LCBvd24pO1xuICAgICAgICBub2RlLmdldE1hdHJpeChvd24pO1xuICAgICAgICByZXR1cm4gb3V0LmFwcGVuZE1hdHJpeChvd24pO1xuICAgIH1cbiAgICByZXR1cm4gbm9kZS5nZXRNYXRyaXgob3V0KTtcbn1cbmZ1bmN0aW9uIGNvbXB1dGVDaGlsZEZ1bGxNYXRyaXgoY2hpbGQsIHBhcmVudE1hdHJpeCwgb3V0LCBvd24pIHtcbiAgICBpZiAoY2hpbGQuZml4ZWQpIHtcbiAgICAgICAgcmV0dXJuIGNoaWxkLmdldE1hdHJpeChvdXQpO1xuICAgIH1cbiAgICBvdXQuY29weShwYXJlbnRNYXRyaXgpO1xuICAgIGNoaWxkLmdldE1hdHJpeChvd24pO1xuICAgIHJldHVybiBvdXQuYXBwZW5kTWF0cml4KG93bik7XG59XG5mdW5jdGlvbiBjb21wdXRlQWxwaGEobm9kZSkge1xuICAgIHZhciBwYXJlbnQgPSBub2RlLnBhcmVudDtcbiAgICByZXR1cm4gcGFyZW50ID8gY29tcHV0ZUFscGhhKHBhcmVudCkgKiBub2RlLmFscGhhIDogbm9kZS5hbHBoYTtcbn1cbmZ1bmN0aW9uIHRlc3RNYXNrV2l0aEJhc2UoZ3JvdXAsIHRhcmdldCwgYmFzZSwgeCwgeSwgaGl0Q3R4LCBzY3JhdGNoKSB7XG4gICAgdmFyIG1hc2sgPSB0YXJnZXQubWFzaztcbiAgICBpZiAoIW1hc2spIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIGlmICghaGl0Q3R4KSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdmFyIGN0eCA9IGhpdEN0eDtcbiAgICBtYXNrLmdldE1hdHJpeChzY3JhdGNoLm93bik7XG4gICAgaWYgKGJhc2UpIHtcbiAgICAgICAgc2NyYXRjaC5tYXNrLmNvcHkoYmFzZSk7XG4gICAgICAgIHNjcmF0Y2gubWFzay5hcHBlbmRNYXRyaXgoc2NyYXRjaC5vd24pO1xuICAgIH1cbiAgICBlbHNlIHtcbiAgICAgICAgc2NyYXRjaC5tYXNrLmlkZW50aXR5KCk7XG4gICAgICAgIHNjcmF0Y2gubWFzay5hcHBlbmRNYXRyaXgoc2NyYXRjaC5vd24pO1xuICAgIH1cbiAgICB2YXIgbSA9IHNjcmF0Y2gubWFzaztcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LnNldFRyYW5zZm9ybShtLmEsIG0uYiwgbS5jLCBtLmQsIG0udHggLSB4LCBtLnR5IC0geSk7XG4gICAgbWFzay5yZW5kZXIoY3R4KTtcbiAgICBjdHguZmlsbFN0eWxlID0gJyMwMDAnO1xuICAgIGN0eC5maWxsKCk7XG4gICAgdmFyIGhpdCA9IGdyb3VwLl90ZXN0SGl0KGN0eCk7XG4gICAgY3R4LnNldFRyYW5zZm9ybSgxLCAwLCAwLCAxLCAwLCAwKTtcbiAgICBjdHguY2xlYXJSZWN0KDAsIDAsIDIsIDIpO1xuICAgIHJldHVybiBoaXQ7XG59XG5mdW5jdGlvbiBoaXRCb3hDb250YWlucyhub2RlLCBtYXRyaXgsIHgsIHkpIHtcbiAgICB2YXIgaGl0Qm94ID0gbm9kZS5oaXRCb3g7XG4gICAgdmFyIGh4ID0gaGl0Qm94WzBdIHx8IDA7XG4gICAgdmFyIGh5ID0gaGl0Qm94WzFdIHx8IDA7XG4gICAgdmFyIGh3ID0gaGl0Qm94WzJdIHx8IDA7XG4gICAgdmFyIGhoID0gaGl0Qm94WzNdIHx8IDA7XG4gICAgdmFyIHR4ID0gbWF0cml4LmEgKiBoeCArIG1hdHJpeC5jICogaHkgKyBtYXRyaXgudHg7XG4gICAgdmFyIHR5ID0gbWF0cml4LmIgKiBoeCArIG1hdHJpeC5kICogaHkgKyBtYXRyaXgudHk7XG4gICAgdmFyIHhfYSA9IGh3ICogbWF0cml4LmE7XG4gICAgdmFyIHhfYiA9IGh3ICogbWF0cml4LmI7XG4gICAgdmFyIHlfYyA9IGhoICogbWF0cml4LmM7XG4gICAgdmFyIHlfZCA9IGhoICogbWF0cml4LmQ7XG4gICAgdmFyIG1pblggPSB0eDtcbiAgICB2YXIgbWF4WCA9IHR4O1xuICAgIHZhciBtaW5ZID0gdHk7XG4gICAgdmFyIG1heFkgPSB0eTtcbiAgICB2YXIgdmFsdWUgPSB4X2EgKyB0eDtcbiAgICBpZiAodmFsdWUgPCBtaW5YKSB7XG4gICAgICAgIG1pblggPSB2YWx1ZTtcbiAgICB9XG4gICAgZWxzZSBpZiAodmFsdWUgPiBtYXhYKSB7XG4gICAgICAgIG1heFggPSB2YWx1ZTtcbiAgICB9XG4gICAgdmFsdWUgPSB4X2EgKyB5X2MgKyB0eDtcbiAgICBpZiAodmFsdWUgPCBtaW5YKSB7XG4gICAgICAgIG1pblggPSB2YWx1ZTtcbiAgICB9XG4gICAgZWxzZSBpZiAodmFsdWUgPiBtYXhYKSB7XG4gICAgICAgIG1heFggPSB2YWx1ZTtcbiAgICB9XG4gICAgdmFsdWUgPSB5X2MgKyB0eDtcbiAgICBpZiAodmFsdWUgPCBtaW5YKSB7XG4gICAgICAgIG1pblggPSB2YWx1ZTtcbiAgICB9XG4gICAgZWxzZSBpZiAodmFsdWUgPiBtYXhYKSB7XG4gICAgICAgIG1heFggPSB2YWx1ZTtcbiAgICB9XG4gICAgdmFsdWUgPSB4X2IgKyB0eTtcbiAgICBpZiAodmFsdWUgPCBtaW5ZKSB7XG4gICAgICAgIG1pblkgPSB2YWx1ZTtcbiAgICB9XG4gICAgZWxzZSBpZiAodmFsdWUgPiBtYXhZKSB7XG4gICAgICAgIG1heFkgPSB2YWx1ZTtcbiAgICB9XG4gICAgdmFsdWUgPSB4X2IgKyB5X2QgKyB0eTtcbiAgICBpZiAodmFsdWUgPCBtaW5ZKSB7XG4gICAgICAgIG1pblkgPSB2YWx1ZTtcbiAgICB9XG4gICAgZWxzZSBpZiAodmFsdWUgPiBtYXhZKSB7XG4gICAgICAgIG1heFkgPSB2YWx1ZTtcbiAgICB9XG4gICAgdmFsdWUgPSB5X2QgKyB0eTtcbiAgICBpZiAodmFsdWUgPCBtaW5ZKSB7XG4gICAgICAgIG1pblkgPSB2YWx1ZTtcbiAgICB9XG4gICAgZWxzZSBpZiAodmFsdWUgPiBtYXhZKSB7XG4gICAgICAgIG1heFkgPSB2YWx1ZTtcbiAgICB9XG4gICAgaWYgKHggPCBtaW5YKVxuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHkgPCBtaW5ZKVxuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHggPiBtaW5YICsgKG1heFggLSBtaW5YKSlcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh5ID4gbWluWSArIChtYXhZIC0gbWluWSkpXG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICByZXR1cm4gdHJ1ZTtcbn1cbmZ1bmN0aW9uIGhpdFRlc3RDaGlsZHJlbihncm91cCwgeCwgeSwgaGl0Q3R4LCBncm91cE1hdHJpeCwgZ3JvdXBBbHBoYSwgc2NyYXRjaCwgZGVwdGgpIHtcbiAgICB2YXIgY2hpbGRyZW4gPSBncm91cC5jaGlsZHJlbjtcbiAgICBmb3IgKHZhciBpID0gY2hpbGRyZW4ubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgICAgdmFyIGNoaWxkID0gY2hpbGRyZW5baV07XG4gICAgICAgIGlmICghY2hpbGQuaXNWaXNpYmxlKCkgfHwgY2hpbGQuaWdub3JlSGl0KSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICB2YXIgbWFza0Jhc2UgPSBjaGlsZC5maXhlZCA/IG51bGwgOiBncm91cE1hdHJpeDtcbiAgICAgICAgaWYgKCF0ZXN0TWFza1dpdGhCYXNlKGdyb3VwLCBjaGlsZCwgbWFza0Jhc2UsIHgsIHksIGhpdEN0eCwgc2NyYXRjaCkpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIHZhciBpc0dyb3VwID0gY2hpbGQgaW5zdGFuY2VvZiBHcm91cDtcbiAgICAgICAgdmFyIGhpdEJveCA9IGNoaWxkLmhpdEJveDtcbiAgICAgICAgdmFyIGNoaWxkTWF0cml4ID0gdm9pZCAwO1xuICAgICAgICBpZiAoaXNHcm91cCkge1xuICAgICAgICAgICAgdmFyIHNsb3QgPSBzY3JhdGNoLm1hdHJpY2VzW2RlcHRoXTtcbiAgICAgICAgICAgIGlmICghc2xvdCkge1xuICAgICAgICAgICAgICAgIHNsb3QgPSBzY3JhdGNoLm1hdHJpY2VzW2RlcHRoXSA9IG5ldyBtYXRyaXgyZF8xLmRlZmF1bHQoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNoaWxkTWF0cml4ID0gY29tcHV0ZUNoaWxkRnVsbE1hdHJpeChjaGlsZCwgZ3JvdXBNYXRyaXgsIHNsb3QsIHNjcmF0Y2gub3duKTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIGlmICghaGl0Qm94ICYmICFoaXRDdHgpIHtcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNoaWxkTWF0cml4ID0gY29tcHV0ZUNoaWxkRnVsbE1hdHJpeChjaGlsZCwgZ3JvdXBNYXRyaXgsIHNjcmF0Y2gubGVhZiwgc2NyYXRjaC5vd24pO1xuICAgICAgICB9XG4gICAgICAgIGlmIChoaXRCb3ggJiYgIWhpdEJveENvbnRhaW5zKGNoaWxkLCBjaGlsZE1hdHJpeCwgeCwgeSkpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIHZhciBjaGlsZEFscGhhID0gZ3JvdXBBbHBoYSAqIGNoaWxkLmFscGhhO1xuICAgICAgICBpZiAoaXNHcm91cCkge1xuICAgICAgICAgICAgdmFyIHJlc3VsdCA9IGhpdFRlc3RDaGlsZHJlbihjaGlsZCwgeCwgeSwgaGl0Q3R4LCBjaGlsZE1hdHJpeCwgY2hpbGRBbHBoYSwgc2NyYXRjaCwgZGVwdGggKyAxKTtcbiAgICAgICAgICAgIGlmIChoaXRCb3gpIHtcbiAgICAgICAgICAgICAgICB2YXIgdGFyZ2V0ID0gcmVzdWx0IHx8IGNoaWxkO1xuICAgICAgICAgICAgICAgIHJldHVybiAhZ3JvdXAubW91c2VDaGlsZHJlbiA/IGdyb3VwIDogdGFyZ2V0O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHJlc3VsdCkge1xuICAgICAgICAgICAgICAgIHJldHVybiAhZ3JvdXAubW91c2VDaGlsZHJlbiA/IGdyb3VwIDogcmVzdWx0O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGhpdEJveCkge1xuICAgICAgICAgICAgcmV0dXJuICFncm91cC5tb3VzZUNoaWxkcmVuID8gZ3JvdXAgOiBjaGlsZDtcbiAgICAgICAgfVxuICAgICAgICB2YXIgY3R4ID0gaGl0Q3R4O1xuICAgICAgICBjdHguZ2xvYmFsQWxwaGEgPSBjaGlsZEFscGhhO1xuICAgICAgICBjdHguc2V0VHJhbnNmb3JtKGNoaWxkTWF0cml4LmEsIGNoaWxkTWF0cml4LmIsIGNoaWxkTWF0cml4LmMsIGNoaWxkTWF0cml4LmQsIGNoaWxkTWF0cml4LnR4IC0geCwgY2hpbGRNYXRyaXgudHkgLSB5KTtcbiAgICAgICAgY2hpbGQucmVuZGVyKGN0eCk7XG4gICAgICAgIHZhciBoaXQgPSBncm91cC5fdGVzdEhpdChjdHgpO1xuICAgICAgICBjdHguc2V0VHJhbnNmb3JtKDEsIDAsIDAsIDEsIDAsIDApO1xuICAgICAgICBjdHguY2xlYXJSZWN0KDAsIDAsIDIsIDIpO1xuICAgICAgICBpZiAoIWhpdCkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuICFncm91cC5tb3VzZUNoaWxkcmVuID8gZ3JvdXAgOiBjaGlsZDtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG59XG4iLCJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2ltcG9ydERlZmF1bHQgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0RGVmYXVsdCkgfHwgZnVuY3Rpb24gKG1vZCkge1xuICAgIHJldHVybiAobW9kICYmIG1vZC5fX2VzTW9kdWxlKSA/IG1vZCA6IHsgXCJkZWZhdWx0XCI6IG1vZCB9O1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbnZhciB1aWRfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi4vdXRpbHMvdWlkXCIpKTtcbnZhciBkaXNwbGF5UHJvcHNfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi4vZ2VvbS9kaXNwbGF5UHJvcHNcIikpO1xudmFyIHJlY3RhbmdsZV8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCIuLi9nZW9tL3JlY3RhbmdsZVwiKSk7XG52YXIgbWF0cml4MmRfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi4vZ2VvbS9tYXRyaXgyZFwiKSk7XG52YXIgX2V2ZW50TGlzdGVuZXJzID0gU3ltYm9sKCdldmVudExpc3RlbmVycycpO1xudmFyIF9jYXB0dXJlRXZlbnRMaXN0ZW5lcnMgPSBTeW1ib2woJ2NhcHR1cmVFdmVudExpc3RlbmVycycpO1xuZnVuY3Rpb24gcHJlcGVuZEZpeGVkQW5jZXN0b3JzKG5vZGUsIG10eCkge1xuICAgIHZhciBvID0gbm9kZTtcbiAgICB3aGlsZSAoKG8gPSBvLnBhcmVudCkpIHtcbiAgICAgICAgbXR4LnByZXBlbmRNYXRyaXgoby5nZXRNYXRyaXgoby5fcHJvcHMubWF0cml4KSk7XG4gICAgICAgIGlmIChvLmZpeGVkKVxuICAgICAgICAgICAgYnJlYWs7XG4gICAgfVxuICAgIHJldHVybiBtdHg7XG59XG52YXIgTm9kZSA9IC8qKiBAY2xhc3MgKi8gKGZ1bmN0aW9uICgpIHtcbiAgICBmdW5jdGlvbiBOb2RlKCkge1xuICAgICAgICB0aGlzW19ldmVudExpc3RlbmVyc10gPSB7fTtcbiAgICAgICAgdGhpc1tfY2FwdHVyZUV2ZW50TGlzdGVuZXJzXSA9IHt9O1xuICAgICAgICB0aGlzLnBhcmVudCA9IG51bGw7XG4gICAgICAgIHRoaXMuaWQgPSB1aWRfMS5kZWZhdWx0LmdldCgpO1xuICAgICAgICB0aGlzLnggPSAwO1xuICAgICAgICB0aGlzLnkgPSAwO1xuICAgICAgICB0aGlzLnNjYWxlID0gMTtcbiAgICAgICAgdGhpcy5zY2FsZVggPSAxO1xuICAgICAgICB0aGlzLnNjYWxlWSA9IDE7XG4gICAgICAgIHRoaXMucm90YXRpb24gPSAwO1xuICAgICAgICB0aGlzLnNrZXdYID0gMDtcbiAgICAgICAgdGhpcy5za2V3WSA9IDA7XG4gICAgICAgIHRoaXMucmVnWCA9IDA7XG4gICAgICAgIHRoaXMucmVnWSA9IDA7XG4gICAgICAgIHRoaXMuYWxwaGEgPSAxO1xuICAgICAgICB0aGlzLnZpc2libGUgPSB0cnVlO1xuICAgICAgICB0aGlzLnNoYWRvdyA9IG51bGw7XG4gICAgICAgIHRoaXMubWFzayA9IG51bGw7XG4gICAgICAgIHRoaXMuX3Byb3BzID0gbmV3IGRpc3BsYXlQcm9wc18xLmRlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5fcmVjdGFuZ2xlID0gbmV3IHJlY3RhbmdsZV8xLmRlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5fYm91bmRzID0gbnVsbDtcbiAgICAgICAgdGhpcy5jb21wb3NpdGVPcGVyYXRpb24gPSBudWxsO1xuICAgICAgICB0aGlzLmhpdEJveCA9IG51bGw7XG4gICAgICAgIHRoaXMuaWdub3JlSGl0ID0gZmFsc2U7XG4gICAgICAgIHRoaXMuZml4ZWQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5maWx0ZXIgPSBudWxsO1xuICAgIH1cbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoTm9kZS5wcm90b3R5cGUsIFwic3RhZ2VcIiwge1xuICAgICAgICBnZXQ6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIHZhciBvID0gdGhpcztcbiAgICAgICAgICAgIHdoaWxlIChvLnBhcmVudCkge1xuICAgICAgICAgICAgICAgIG8gPSBvLnBhcmVudDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChvLl9fX2luc3RhbmNlb2YgPT09ICdTdGFnZScpXG4gICAgICAgICAgICAgICAgcmV0dXJuIG87XG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfSxcbiAgICAgICAgZW51bWVyYWJsZTogZmFsc2UsXG4gICAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZVxuICAgIH0pO1xuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShOb2RlLnByb3RvdHlwZSwgXCJzY2FsZVwiLCB7XG4gICAgICAgIGdldDogZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuc2NhbGVYO1xuICAgICAgICB9LFxuICAgICAgICBzZXQ6IGZ1bmN0aW9uIChzY2FsZSkge1xuICAgICAgICAgICAgdGhpcy5zY2FsZVggPSB0aGlzLnNjYWxlWSA9IHNjYWxlO1xuICAgICAgICB9LFxuICAgICAgICBlbnVtZXJhYmxlOiBmYWxzZSxcbiAgICAgICAgY29uZmlndXJhYmxlOiB0cnVlXG4gICAgfSk7XG4gICAgTm9kZS5wcm90b3R5cGUuaXNWaXNpYmxlID0gZnVuY3Rpb24gKCkge1xuICAgICAgICByZXR1cm4gdGhpcy52aXNpYmxlICYmIHRoaXMuYWxwaGEgPiAwICYmIHRoaXMuc2NhbGVYICE9PSAwICYmIHRoaXMuc2NhbGVZICE9PSAwO1xuICAgIH07XG4gICAgTm9kZS5wcm90b3R5cGUuY2xpcCA9IGZ1bmN0aW9uIChncmFwaGljcykge1xuICAgICAgICB0aGlzLm1hc2sgPSBncmFwaGljcztcbiAgICB9O1xuICAgIE5vZGUucHJvdG90eXBlLnVuY2xpcCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdGhpcy5tYXNrID0gbnVsbDtcbiAgICB9O1xuICAgIE5vZGUucHJvdG90eXBlLnNldFRyYW5zZm9ybSA9IGZ1bmN0aW9uICh4LCB5LCBzY2FsZVgsIHNjYWxlWSwgcm90YXRpb24sIHNrZXdYLCBza2V3WSwgcmVnWCwgcmVnWSkge1xuICAgICAgICB0aGlzLnggPSB4IHx8IDA7XG4gICAgICAgIHRoaXMueSA9IHkgfHwgMDtcbiAgICAgICAgdGhpcy5zY2FsZVggPSBzY2FsZVggPT0gbnVsbCA/IDEgOiBzY2FsZVg7XG4gICAgICAgIHRoaXMuc2NhbGVZID0gc2NhbGVZID09IG51bGwgPyAxIDogc2NhbGVZO1xuICAgICAgICB0aGlzLnJvdGF0aW9uID0gcm90YXRpb24gfHwgMDtcbiAgICAgICAgdGhpcy5za2V3WCA9IHNrZXdYIHx8IDA7XG4gICAgICAgIHRoaXMuc2tld1kgPSBza2V3WSB8fCAwO1xuICAgICAgICB0aGlzLnJlZ1ggPSByZWdYIHx8IDA7XG4gICAgICAgIHRoaXMucmVnWSA9IHJlZ1kgfHwgMDtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfTtcbiAgICBOb2RlLnByb3RvdHlwZS5nZXRNYXRyaXggPSBmdW5jdGlvbiAobWF0cml4KSB7XG4gICAgICAgIHZhciBvID0gdGhpcztcbiAgICAgICAgdmFyIG10eCA9IG1hdHJpeCB8fCBuZXcgbWF0cml4MmRfMS5kZWZhdWx0KCk7XG4gICAgICAgIHJldHVybiAobXR4LmlkZW50aXR5KCkgJiZcbiAgICAgICAgICAgIG10eC5hcHBlbmRUcmFuc2Zvcm0oby54LCBvLnksIG8uc2NhbGVYLCBvLnNjYWxlWSwgby5yb3RhdGlvbiwgby5za2V3WCwgby5za2V3WSwgby5yZWdYLCBvLnJlZ1kpKTtcbiAgICB9O1xuICAgIE5vZGUucHJvdG90eXBlLmdldENvbmNhdGVuYXRlZE1hdHJpeCA9IGZ1bmN0aW9uIChtYXRyaXgpIHtcbiAgICAgICAgdmFyIG10eCA9IHRoaXMuZ2V0TWF0cml4KG1hdHJpeCk7XG4gICAgICAgIGlmICh0aGlzLmZpeGVkKVxuICAgICAgICAgICAgcmV0dXJuIG10eDtcbiAgICAgICAgcmV0dXJuIHByZXBlbmRGaXhlZEFuY2VzdG9ycyh0aGlzLCBtdHgpO1xuICAgIH07XG4gICAgTm9kZS5wcm90b3R5cGUuZ2V0Q29uY2F0ZW5hdGVkRGlzcGxheVByb3BzID0gZnVuY3Rpb24gKHByb3BzKSB7XG4gICAgICAgIHByb3BzID0gcHJvcHMgPyBwcm9wcy5pZGVudGl0eSgpIDogbmV3IGRpc3BsYXlQcm9wc18xLmRlZmF1bHQoKTtcbiAgICAgICAgdmFyIG8gPSB0aGlzO1xuICAgICAgICB2YXIgbXR4ID0gby5nZXRNYXRyaXgocHJvcHMubWF0cml4KTtcbiAgICAgICAgZG8ge1xuICAgICAgICAgICAgcHJvcHMucHJlcGVuZChvLnZpc2libGUsIG8uYWxwaGEsIG8uc2hhZG93LCBvLmNvbXBvc2l0ZU9wZXJhdGlvbik7XG4gICAgICAgIH0gd2hpbGUgKChvID0gby5wYXJlbnQpKTtcbiAgICAgICAgaWYgKCF0aGlzLmZpeGVkKSB7XG4gICAgICAgICAgICBwcmVwZW5kRml4ZWRBbmNlc3RvcnModGhpcywgbXR4KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcHJvcHM7XG4gICAgfTtcbiAgICBOb2RlLnByb3RvdHlwZS5nZXRCb3VuZHMgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIGlmICh0aGlzLl9ib3VuZHMpIHtcbiAgICAgICAgICAgIHJldHVybiB0aGlzLl9yZWN0YW5nbGUuY29weSh0aGlzLl9ib3VuZHMpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH07XG4gICAgTm9kZS5wcm90b3R5cGUuc2V0Qm91bmRzID0gZnVuY3Rpb24gKHgsIHksIHdpZHRoLCBoZWlnaHQpIHtcbiAgICAgICAgaWYgKHggPT09IG51bGwpIHtcbiAgICAgICAgICAgIHRoaXMuX2JvdW5kcyA9IHg7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5fYm91bmRzID0gKHRoaXMuX2JvdW5kcyB8fCBuZXcgcmVjdGFuZ2xlXzEuZGVmYXVsdCgpKS5zZXRWYWx1ZXMoeCwgeSwgd2lkdGgsIGhlaWdodCk7XG4gICAgfTtcbiAgICBOb2RlLnByb3RvdHlwZS5nZXRUcmFuc2Zvcm1lZEJvdW5kcyA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX2dldEJvdW5kcygpO1xuICAgIH07XG4gICAgTm9kZS5wcm90b3R5cGUuX2dldEJvdW5kcyA9IGZ1bmN0aW9uIChtYXRyaXgsIGlnbm9yZVRyYW5zZm9ybSkge1xuICAgICAgICByZXR1cm4gdGhpcy5fdHJhbnNmb3JtQm91bmRzKHRoaXMuZ2V0Qm91bmRzKCksIG1hdHJpeCwgaWdub3JlVHJhbnNmb3JtKTtcbiAgICB9O1xuICAgIE5vZGUucHJvdG90eXBlLl90cmFuc2Zvcm1Cb3VuZHMgPSBmdW5jdGlvbiAoYm91bmRzLCBtYXRyaXgsIGlnbm9yZVRyYW5zZm9ybSkge1xuICAgICAgICBpZiAoIWJvdW5kcykge1xuICAgICAgICAgICAgcmV0dXJuIGJvdW5kcztcbiAgICAgICAgfVxuICAgICAgICB2YXIgeCA9IGJvdW5kcy54LCB5ID0gYm91bmRzLnksIHdpZHRoID0gYm91bmRzLndpZHRoLCBoZWlnaHQgPSBib3VuZHMuaGVpZ2h0LCBtdHggPSBuZXcgbWF0cml4MmRfMS5kZWZhdWx0KCk7XG4gICAgICAgIG10eCA9IGlnbm9yZVRyYW5zZm9ybSA/IG10eC5pZGVudGl0eSgpIDogdGhpcy5nZXRNYXRyaXgobXR4KTtcbiAgICAgICAgaWYgKHggfHwgeSkge1xuICAgICAgICAgICAgbXR4LmFwcGVuZFRyYW5zZm9ybSgwLCAwLCAxLCAxLCAwLCAwLCAwLCAteCwgLXkpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChtYXRyaXgpIHtcbiAgICAgICAgICAgIG10eC5wcmVwZW5kTWF0cml4KG1hdHJpeCk7XG4gICAgICAgIH1cbiAgICAgICAgdmFyIHhfYSA9IHdpZHRoICogbXR4LmEsIHhfYiA9IHdpZHRoICogbXR4LmI7XG4gICAgICAgIHZhciB5X2MgPSBoZWlnaHQgKiBtdHguYywgeV9kID0gaGVpZ2h0ICogbXR4LmQ7XG4gICAgICAgIHZhciB0eCA9IG10eC50eCwgdHkgPSBtdHgudHk7XG4gICAgICAgIHZhciBtaW5YID0gdHgsIG1heFggPSB0eCwgbWluWSA9IHR5LCBtYXhZID0gdHk7XG4gICAgICAgIGlmICgoeCA9IHhfYSArIHR4KSA8IG1pblgpIHtcbiAgICAgICAgICAgIG1pblggPSB4O1xuICAgICAgICB9XG4gICAgICAgIGVsc2UgaWYgKHggPiBtYXhYKSB7XG4gICAgICAgICAgICBtYXhYID0geDtcbiAgICAgICAgfVxuICAgICAgICBpZiAoKHggPSB4X2EgKyB5X2MgKyB0eCkgPCBtaW5YKSB7XG4gICAgICAgICAgICBtaW5YID0geDtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIGlmICh4ID4gbWF4WCkge1xuICAgICAgICAgICAgbWF4WCA9IHg7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCh4ID0geV9jICsgdHgpIDwgbWluWCkge1xuICAgICAgICAgICAgbWluWCA9IHg7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSBpZiAoeCA+IG1heFgpIHtcbiAgICAgICAgICAgIG1heFggPSB4O1xuICAgICAgICB9XG4gICAgICAgIGlmICgoeSA9IHhfYiArIHR5KSA8IG1pblkpIHtcbiAgICAgICAgICAgIG1pblkgPSB5O1xuICAgICAgICB9XG4gICAgICAgIGVsc2UgaWYgKHkgPiBtYXhZKSB7XG4gICAgICAgICAgICBtYXhZID0geTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoKHkgPSB4X2IgKyB5X2QgKyB0eSkgPCBtaW5ZKSB7XG4gICAgICAgICAgICBtaW5ZID0geTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIGlmICh5ID4gbWF4WSkge1xuICAgICAgICAgICAgbWF4WSA9IHk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCh5ID0geV9kICsgdHkpIDwgbWluWSkge1xuICAgICAgICAgICAgbWluWSA9IHk7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSBpZiAoeSA+IG1heFkpIHtcbiAgICAgICAgICAgIG1heFkgPSB5O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBib3VuZHMuc2V0VmFsdWVzKG1pblgsIG1pblksIG1heFggLSBtaW5YLCBtYXhZIC0gbWluWSk7XG4gICAgfTtcbiAgICBOb2RlLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uICh0eXBlLCBsaXN0ZW5lciwgb3B0aW9ucykge1xuICAgICAgICB0aGlzLmFkZEV2ZW50TGlzdGVuZXIodHlwZSwgbGlzdGVuZXIsIG9wdGlvbnMpO1xuICAgIH07XG4gICAgTm9kZS5wcm90b3R5cGUub2ZmID0gZnVuY3Rpb24gKHR5cGUsIGxpc3RlbmVyLCBvcHRpb25zKSB7XG4gICAgICAgIHRoaXMucmVtb3ZlRXZlbnRMaXN0ZW5lcih0eXBlLCBsaXN0ZW5lciwgb3B0aW9ucyk7XG4gICAgfTtcbiAgICBOb2RlLnByb3RvdHlwZS5hZGRFdmVudExpc3RlbmVyID0gZnVuY3Rpb24gKHR5cGUsIGxpc3RlbmVyLCBvcHRpb25zKSB7XG4gICAgICAgIGlmICh0eXBlb2Ygb3B0aW9ucyA9PT0gJ2Jvb2xlYW4nKVxuICAgICAgICAgICAgb3B0aW9ucyA9IHsgY2FwdHVyZTogb3B0aW9ucyB9O1xuICAgICAgICB2YXIgX2EgPSBvcHRpb25zIHx8IHt9LCBjYXB0dXJlID0gX2EuY2FwdHVyZSwgb25jZSA9IF9hLm9uY2U7XG4gICAgICAgIHZhciBldmVudExpc3RlbmVycyA9IGNhcHR1cmUgPyBfY2FwdHVyZUV2ZW50TGlzdGVuZXJzIDogX2V2ZW50TGlzdGVuZXJzO1xuICAgICAgICB0aGlzW2V2ZW50TGlzdGVuZXJzXVt0eXBlXSA9IHRoaXNbZXZlbnRMaXN0ZW5lcnNdW3R5cGVdIHx8IFtdO1xuICAgICAgICB0aGlzW2V2ZW50TGlzdGVuZXJzXVt0eXBlXS5wdXNoKHsgbGlzdGVuZXI6IGxpc3RlbmVyLCBvbmNlOiBvbmNlIH0pO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9O1xuICAgIE5vZGUucHJvdG90eXBlLnJlbW92ZUV2ZW50TGlzdGVuZXIgPSBmdW5jdGlvbiAodHlwZSwgbGlzdGVuZXIsIG9wdGlvbnMpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBvcHRpb25zID09PSAnYm9vbGVhbicpXG4gICAgICAgICAgICBvcHRpb25zID0geyBjYXB0dXJlOiBvcHRpb25zIH07XG4gICAgICAgIHZhciBjYXB0dXJlID0gKG9wdGlvbnMgfHwge30pLmNhcHR1cmU7XG4gICAgICAgIHZhciBldmVudExpc3RlbmVycyA9IGNhcHR1cmUgPyBfY2FwdHVyZUV2ZW50TGlzdGVuZXJzIDogX2V2ZW50TGlzdGVuZXJzO1xuICAgICAgICBpZiAodGhpc1tldmVudExpc3RlbmVyc11bdHlwZV0pIHtcbiAgICAgICAgICAgIHZhciBsaXN0ZW5lcnMgPSB0aGlzW2V2ZW50TGlzdGVuZXJzXVt0eXBlXTtcbiAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgbGlzdGVuZXJzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICAgICAgdmFyIF9saXN0ZW5lciA9IGxpc3RlbmVyc1tpXS5saXN0ZW5lcjtcbiAgICAgICAgICAgICAgICBpZiAobGlzdGVuZXIgPT09IF9saXN0ZW5lcikge1xuICAgICAgICAgICAgICAgICAgICB0aGlzW2V2ZW50TGlzdGVuZXJzXVt0eXBlXS5zcGxpY2UoaSwgMSk7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9O1xuICAgIE5vZGUucHJvdG90eXBlLmRpc3BhdGNoRXZlbnQgPSBmdW5jdGlvbiAoZXZlbnQpIHtcbiAgICAgICAgZXZlbnQudGFyZ2V0ID0gdGhpcztcbiAgICAgICAgdmFyIHR5cGUgPSBldmVudC50eXBlO1xuICAgICAgICB2YXIgZWxlbWVudHMgPSBbdGhpc107XG4gICAgICAgIHZhciBwYXJlbnQgPSB0aGlzLnBhcmVudDtcbiAgICAgICAgd2hpbGUgKGV2ZW50LmJ1YmJsZXMgJiYgcGFyZW50KSB7XG4gICAgICAgICAgICBlbGVtZW50cy5wdXNoKHBhcmVudCk7XG4gICAgICAgICAgICBwYXJlbnQgPSBwYXJlbnQucGFyZW50O1xuICAgICAgICB9XG4gICAgICAgIGZvciAodmFyIGkgPSBlbGVtZW50cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgICAgICAgdmFyIGVsZW1lbnQgPSBlbGVtZW50c1tpXTtcbiAgICAgICAgICAgIHZhciBsaXN0ZW5lcnMgPSBlbGVtZW50W19jYXB0dXJlRXZlbnRMaXN0ZW5lcnNdICYmIGVsZW1lbnRbX2NhcHR1cmVFdmVudExpc3RlbmVyc11bdHlwZV07XG4gICAgICAgICAgICBpZiAobGlzdGVuZXJzICYmIGxpc3RlbmVycy5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICB2YXIgc25hcHNob3QgPSBsaXN0ZW5lcnMuc2xpY2UoMCk7XG4gICAgICAgICAgICAgICAgZm9yICh2YXIgaiA9IDA7IGogPCBzbmFwc2hvdC5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgICAgICAgICB2YXIgZW50cnkgPSBzbmFwc2hvdFtqXTtcbiAgICAgICAgICAgICAgICAgICAgZW50cnkubGlzdGVuZXIuY2FsbChlbGVtZW50LCBldmVudCk7XG4gICAgICAgICAgICAgICAgICAgIGlmIChlbnRyeS5vbmNlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB2YXIgaW5kZXggPSBsaXN0ZW5lcnMuaW5kZXhPZihlbnRyeSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoaW5kZXggPj0gMCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpc3RlbmVycy5zcGxpY2UoaW5kZXgsIDEpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKCFldmVudC5idWJibGVzICYmIGV2ZW50LmNhbmNlbEJ1YmJsZSlcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgICBpZiAoIWV2ZW50LmNhbmNlbEJ1YmJsZSkge1xuICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBlbGVtZW50cy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgICAgIHZhciBlbGVtZW50ID0gZWxlbWVudHNbaV07XG4gICAgICAgICAgICAgICAgdmFyIGxpc3RlbmVycyA9IGVsZW1lbnRbX2V2ZW50TGlzdGVuZXJzXSAmJiBlbGVtZW50W19ldmVudExpc3RlbmVyc11bdHlwZV07XG4gICAgICAgICAgICAgICAgaWYgKGxpc3RlbmVycyAmJiBsaXN0ZW5lcnMubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgICAgIHZhciBzbmFwc2hvdCA9IGxpc3RlbmVycy5zbGljZSgwKTtcbiAgICAgICAgICAgICAgICAgICAgZm9yICh2YXIgaiA9IDA7IGogPCBzbmFwc2hvdC5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGVudHJ5ID0gc25hcHNob3Rbal07XG4gICAgICAgICAgICAgICAgICAgICAgICBlbnRyeS5saXN0ZW5lci5jYWxsKGVsZW1lbnQsIGV2ZW50KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChlbnRyeS5vbmNlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGluZGV4ID0gbGlzdGVuZXJzLmluZGV4T2YoZW50cnkpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpbmRleCA+PSAwKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpc3RlbmVycy5zcGxpY2UoaW5kZXgsIDEpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZiAoIWV2ZW50LmJ1YmJsZXMgfHwgZXZlbnQuY2FuY2VsQnViYmxlKVxuICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH07XG4gICAgcmV0dXJuIE5vZGU7XG59KCkpO1xuZXhwb3J0cy5kZWZhdWx0ID0gTm9kZTtcbiIsIlwidXNlIHN0cmljdFwiO1xudmFyIF9fZXh0ZW5kcyA9ICh0aGlzICYmIHRoaXMuX19leHRlbmRzKSB8fCAoZnVuY3Rpb24gKCkge1xuICAgIHZhciBleHRlbmRTdGF0aWNzID0gZnVuY3Rpb24gKGQsIGIpIHtcbiAgICAgICAgZXh0ZW5kU3RhdGljcyA9IE9iamVjdC5zZXRQcm90b3R5cGVPZiB8fFxuICAgICAgICAgICAgKHsgX19wcm90b19fOiBbXSB9IGluc3RhbmNlb2YgQXJyYXkgJiYgZnVuY3Rpb24gKGQsIGIpIHsgZC5fX3Byb3RvX18gPSBiOyB9KSB8fFxuICAgICAgICAgICAgZnVuY3Rpb24gKGQsIGIpIHsgZm9yICh2YXIgcCBpbiBiKSBpZiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGIsIHApKSBkW3BdID0gYltwXTsgfTtcbiAgICAgICAgcmV0dXJuIGV4dGVuZFN0YXRpY3MoZCwgYik7XG4gICAgfTtcbiAgICByZXR1cm4gZnVuY3Rpb24gKGQsIGIpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBiICE9PSBcImZ1bmN0aW9uXCIgJiYgYiAhPT0gbnVsbClcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDbGFzcyBleHRlbmRzIHZhbHVlIFwiICsgU3RyaW5nKGIpICsgXCIgaXMgbm90IGEgY29uc3RydWN0b3Igb3IgbnVsbFwiKTtcbiAgICAgICAgZXh0ZW5kU3RhdGljcyhkLCBiKTtcbiAgICAgICAgZnVuY3Rpb24gX18oKSB7IHRoaXMuY29uc3RydWN0b3IgPSBkOyB9XG4gICAgICAgIGQucHJvdG90eXBlID0gYiA9PT0gbnVsbCA/IE9iamVjdC5jcmVhdGUoYikgOiAoX18ucHJvdG90eXBlID0gYi5wcm90b3R5cGUsIG5ldyBfXygpKTtcbiAgICB9O1xufSkoKTtcbnZhciBfX2ltcG9ydERlZmF1bHQgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0RGVmYXVsdCkgfHwgZnVuY3Rpb24gKG1vZCkge1xuICAgIHJldHVybiAobW9kICYmIG1vZC5fX2VzTW9kdWxlKSA/IG1vZCA6IHsgXCJkZWZhdWx0XCI6IG1vZCB9O1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbnZhciBzaGFwZV8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCIuL3NoYXBlXCIpKTtcbnZhciBBcnJvd1BhdGggPSAvKiogQGNsYXNzICovIChmdW5jdGlvbiAoX3N1cGVyKSB7XG4gICAgX19leHRlbmRzKEFycm93UGF0aCwgX3N1cGVyKTtcbiAgICBmdW5jdGlvbiBBcnJvd1BhdGgocGF0aCwgb3B0aW9uKSB7XG4gICAgICAgIHZhciBfdGhpcyA9IF9zdXBlci5jYWxsKHRoaXMpIHx8IHRoaXM7XG4gICAgICAgIF90aGlzLnBhdGggPSBwYXRoO1xuICAgICAgICBfdGhpcy5vcHRpb24gPSBPYmplY3QuYXNzaWduKHtcbiAgICAgICAgICAgIHN0cm9rZVN0eWxlOiAnYmxhY2snLFxuICAgICAgICAgICAgbGluZVdpZHRoOiAxLFxuICAgICAgICAgICAgaGVhZFNpemU6IDEwXG4gICAgICAgIH0sIG9wdGlvbik7XG4gICAgICAgIHJldHVybiBfdGhpcztcbiAgICB9XG4gICAgQXJyb3dQYXRoLnByb3RvdHlwZS5kcmF3ID0gZnVuY3Rpb24gKCkge1xuICAgICAgICB2YXIgcGF0aCA9IHRoaXMucGF0aDtcbiAgICAgICAgdmFyIGxlbiA9IHBhdGgubGVuZ3RoO1xuICAgICAgICBpZiAobGVuIDwgMikge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuYmVnaW5QYXRoKCk7XG4gICAgICAgIGlmIChsZW4gPT09IDIpIHtcbiAgICAgICAgICAgIHRoaXMuZHJhd0Fycm93KHBhdGhbMF0ueCwgcGF0aFswXS55LCBwYXRoWzFdLngsIHBhdGhbMV0ueSwgMzApO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5tb3ZlVG8ocGF0aFswXS54LCBwYXRoWzBdLnkpO1xuICAgICAgICAgICAgZm9yICh2YXIgaSA9IDE7IGkgPCBsZW4gLSAxOyBpKyspIHtcbiAgICAgICAgICAgICAgICB0aGlzLmxpbmVUbyhwYXRoW2ldLngsIHBhdGhbaV0ueSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLmRyYXdBcnJvdyhwYXRoW2xlbiAtIDJdLngsIHBhdGhbbGVuIC0gMl0ueSwgcGF0aFtsZW4gLSAxXS54LCBwYXRoW2xlbiAtIDFdLnksIDMwKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnN0cm9rZSgpO1xuICAgIH07XG4gICAgQXJyb3dQYXRoLnByb3RvdHlwZS5kcmF3QXJyb3cgPSBmdW5jdGlvbiAoZnJvbVgsIGZyb21ZLCB0b1gsIHRvWSwgdGhldGEpIHtcbiAgICAgICAgdmFyIGFuZ2xlID0gKE1hdGguYXRhbjIoZnJvbVkgLSB0b1ksIGZyb21YIC0gdG9YKSAqIDE4MCkgLyBNYXRoLlBJLCBhbmdsZTEgPSAoKGFuZ2xlICsgdGhldGEpICogTWF0aC5QSSkgLyAxODAsIGFuZ2xlMiA9ICgoYW5nbGUgLSB0aGV0YSkgKiBNYXRoLlBJKSAvIDE4MCwgaHMgPSB0aGlzLm9wdGlvbi5oZWFkU2l6ZSwgdG9wWCA9IGhzICogTWF0aC5jb3MoYW5nbGUxKSwgdG9wWSA9IGhzICogTWF0aC5zaW4oYW5nbGUxKSwgYm90WCA9IGhzICogTWF0aC5jb3MoYW5nbGUyKSwgYm90WSA9IGhzICogTWF0aC5zaW4oYW5nbGUyKTtcbiAgICAgICAgdmFyIGFycm93WCA9IGZyb21YIC0gdG9wWCwgYXJyb3dZID0gZnJvbVkgLSB0b3BZO1xuICAgICAgICB0aGlzLm1vdmVUbyhhcnJvd1gsIGFycm93WSk7XG4gICAgICAgIHRoaXMubW92ZVRvKGZyb21YLCBmcm9tWSk7XG4gICAgICAgIHRoaXMubGluZVRvKHRvWCwgdG9ZKTtcbiAgICAgICAgYXJyb3dYID0gdG9YICsgdG9wWDtcbiAgICAgICAgYXJyb3dZID0gdG9ZICsgdG9wWTtcbiAgICAgICAgdGhpcy5tb3ZlVG8oYXJyb3dYLCBhcnJvd1kpO1xuICAgICAgICB0aGlzLmxpbmVUbyh0b1gsIHRvWSk7XG4gICAgICAgIGFycm93WCA9IHRvWCArIGJvdFg7XG4gICAgICAgIGFycm93WSA9IHRvWSArIGJvdFk7XG4gICAgICAgIHRoaXMubGluZVRvKGFycm93WCwgYXJyb3dZKTtcbiAgICAgICAgdGhpcy5zdHJva2VTdHlsZSh0aGlzLm9wdGlvbi5zdHJva2VTdHlsZSk7XG4gICAgICAgIHRoaXMubGluZVdpZHRoKHRoaXMub3B0aW9uLmxpbmVXaWR0aCk7XG4gICAgfTtcbiAgICByZXR1cm4gQXJyb3dQYXRoO1xufShzaGFwZV8xLmRlZmF1bHQpKTtcbmV4cG9ydHMuZGVmYXVsdCA9IEFycm93UGF0aDtcbiIsIlwidXNlIHN0cmljdFwiO1xudmFyIF9fZXh0ZW5kcyA9ICh0aGlzICYmIHRoaXMuX19leHRlbmRzKSB8fCAoZnVuY3Rpb24gKCkge1xuICAgIHZhciBleHRlbmRTdGF0aWNzID0gZnVuY3Rpb24gKGQsIGIpIHtcbiAgICAgICAgZXh0ZW5kU3RhdGljcyA9IE9iamVjdC5zZXRQcm90b3R5cGVPZiB8fFxuICAgICAgICAgICAgKHsgX19wcm90b19fOiBbXSB9IGluc3RhbmNlb2YgQXJyYXkgJiYgZnVuY3Rpb24gKGQsIGIpIHsgZC5fX3Byb3RvX18gPSBiOyB9KSB8fFxuICAgICAgICAgICAgZnVuY3Rpb24gKGQsIGIpIHsgZm9yICh2YXIgcCBpbiBiKSBpZiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGIsIHApKSBkW3BdID0gYltwXTsgfTtcbiAgICAgICAgcmV0dXJuIGV4dGVuZFN0YXRpY3MoZCwgYik7XG4gICAgfTtcbiAgICByZXR1cm4gZnVuY3Rpb24gKGQsIGIpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBiICE9PSBcImZ1bmN0aW9uXCIgJiYgYiAhPT0gbnVsbClcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDbGFzcyBleHRlbmRzIHZhbHVlIFwiICsgU3RyaW5nKGIpICsgXCIgaXMgbm90IGEgY29uc3RydWN0b3Igb3IgbnVsbFwiKTtcbiAgICAgICAgZXh0ZW5kU3RhdGljcyhkLCBiKTtcbiAgICAgICAgZnVuY3Rpb24gX18oKSB7IHRoaXMuY29uc3RydWN0b3IgPSBkOyB9XG4gICAgICAgIGQucHJvdG90eXBlID0gYiA9PT0gbnVsbCA/IE9iamVjdC5jcmVhdGUoYikgOiAoX18ucHJvdG90eXBlID0gYi5wcm90b3R5cGUsIG5ldyBfXygpKTtcbiAgICB9O1xufSkoKTtcbnZhciBfX2ltcG9ydERlZmF1bHQgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0RGVmYXVsdCkgfHwgZnVuY3Rpb24gKG1vZCkge1xuICAgIHJldHVybiAobW9kICYmIG1vZC5fX2VzTW9kdWxlKSA/IG1vZCA6IHsgXCJkZWZhdWx0XCI6IG1vZCB9O1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbnZhciBzaGFwZV8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCIuL3NoYXBlXCIpKTtcbnZhciBDaXJjbGUgPSAvKiogQGNsYXNzICovIChmdW5jdGlvbiAoX3N1cGVyKSB7XG4gICAgX19leHRlbmRzKENpcmNsZSwgX3N1cGVyKTtcbiAgICBmdW5jdGlvbiBDaXJjbGUociwgb3B0aW9uKSB7XG4gICAgICAgIHZhciBfdGhpcyA9IF9zdXBlci5jYWxsKHRoaXMpIHx8IHRoaXM7XG4gICAgICAgIF90aGlzLm9wdGlvbiA9IG9wdGlvbiB8fCB7fTtcbiAgICAgICAgX3RoaXMuciA9IHI7XG4gICAgICAgIF90aGlzLl9kcCA9IE1hdGguUEkgKiAyO1xuICAgICAgICByZXR1cm4gX3RoaXM7XG4gICAgfVxuICAgIENpcmNsZS5wcm90b3R5cGUuZHJhdyA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdGhpcy5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy5hcmMoMCwgMCwgdGhpcy5yLCAwLCB0aGlzLl9kcCwgZmFsc2UpO1xuICAgICAgICBpZiAodGhpcy5vcHRpb24uc3Ryb2tlU3R5bGUpIHtcbiAgICAgICAgICAgIGlmICh0aGlzLm9wdGlvbi5saW5lV2lkdGggIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgIHRoaXMubGluZVdpZHRoKHRoaXMub3B0aW9uLmxpbmVXaWR0aCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLnN0cm9rZVN0eWxlKHRoaXMub3B0aW9uLnN0cm9rZVN0eWxlKTtcbiAgICAgICAgICAgIHRoaXMuc3Ryb2tlKCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMub3B0aW9uLmZpbGxTdHlsZSkge1xuICAgICAgICAgICAgdGhpcy5maWxsU3R5bGUodGhpcy5vcHRpb24uZmlsbFN0eWxlKTtcbiAgICAgICAgICAgIHRoaXMuZmlsbCgpO1xuICAgICAgICB9XG4gICAgfTtcbiAgICByZXR1cm4gQ2lyY2xlO1xufShzaGFwZV8xLmRlZmF1bHQpKTtcbmV4cG9ydHMuZGVmYXVsdCA9IENpcmNsZTtcbiIsIlwidXNlIHN0cmljdFwiO1xudmFyIF9fZXh0ZW5kcyA9ICh0aGlzICYmIHRoaXMuX19leHRlbmRzKSB8fCAoZnVuY3Rpb24gKCkge1xuICAgIHZhciBleHRlbmRTdGF0aWNzID0gZnVuY3Rpb24gKGQsIGIpIHtcbiAgICAgICAgZXh0ZW5kU3RhdGljcyA9IE9iamVjdC5zZXRQcm90b3R5cGVPZiB8fFxuICAgICAgICAgICAgKHsgX19wcm90b19fOiBbXSB9IGluc3RhbmNlb2YgQXJyYXkgJiYgZnVuY3Rpb24gKGQsIGIpIHsgZC5fX3Byb3RvX18gPSBiOyB9KSB8fFxuICAgICAgICAgICAgZnVuY3Rpb24gKGQsIGIpIHsgZm9yICh2YXIgcCBpbiBiKSBpZiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGIsIHApKSBkW3BdID0gYltwXTsgfTtcbiAgICAgICAgcmV0dXJuIGV4dGVuZFN0YXRpY3MoZCwgYik7XG4gICAgfTtcbiAgICByZXR1cm4gZnVuY3Rpb24gKGQsIGIpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBiICE9PSBcImZ1bmN0aW9uXCIgJiYgYiAhPT0gbnVsbClcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDbGFzcyBleHRlbmRzIHZhbHVlIFwiICsgU3RyaW5nKGIpICsgXCIgaXMgbm90IGEgY29uc3RydWN0b3Igb3IgbnVsbFwiKTtcbiAgICAgICAgZXh0ZW5kU3RhdGljcyhkLCBiKTtcbiAgICAgICAgZnVuY3Rpb24gX18oKSB7IHRoaXMuY29uc3RydWN0b3IgPSBkOyB9XG4gICAgICAgIGQucHJvdG90eXBlID0gYiA9PT0gbnVsbCA/IE9iamVjdC5jcmVhdGUoYikgOiAoX18ucHJvdG90eXBlID0gYi5wcm90b3R5cGUsIG5ldyBfXygpKTtcbiAgICB9O1xufSkoKTtcbnZhciBfX2ltcG9ydERlZmF1bHQgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0RGVmYXVsdCkgfHwgZnVuY3Rpb24gKG1vZCkge1xuICAgIHJldHVybiAobW9kICYmIG1vZC5fX2VzTW9kdWxlKSA/IG1vZCA6IHsgXCJkZWZhdWx0XCI6IG1vZCB9O1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbnZhciBzaGFwZV8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCIuL3NoYXBlXCIpKTtcbnZhciBFbGxpcHNlID0gLyoqIEBjbGFzcyAqLyAoZnVuY3Rpb24gKF9zdXBlcikge1xuICAgIF9fZXh0ZW5kcyhFbGxpcHNlLCBfc3VwZXIpO1xuICAgIGZ1bmN0aW9uIEVsbGlwc2Uod2lkdGgsIGhlaWdodCwgb3B0aW9uKSB7XG4gICAgICAgIHZhciBfdGhpcyA9IF9zdXBlci5jYWxsKHRoaXMpIHx8IHRoaXM7XG4gICAgICAgIF90aGlzLm9wdGlvbiA9IG9wdGlvbiB8fCB7fTtcbiAgICAgICAgX3RoaXMud2lkdGggPSB3aWR0aDtcbiAgICAgICAgX3RoaXMuaGVpZ2h0ID0gaGVpZ2h0O1xuICAgICAgICByZXR1cm4gX3RoaXM7XG4gICAgfVxuICAgIEVsbGlwc2UucHJvdG90eXBlLmRyYXcgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciB3ID0gdGhpcy53aWR0aDtcbiAgICAgICAgdmFyIGggPSB0aGlzLmhlaWdodDtcbiAgICAgICAgdmFyIGsgPSAwLjU1MjI4NDg7XG4gICAgICAgIHZhciBveCA9ICh3IC8gMikgKiBrO1xuICAgICAgICB2YXIgb3kgPSAoaCAvIDIpICogaztcbiAgICAgICAgdmFyIHhlID0gdztcbiAgICAgICAgdmFyIHllID0gaDtcbiAgICAgICAgdmFyIHhtID0gdyAvIDI7XG4gICAgICAgIHZhciB5bSA9IGggLyAyO1xuICAgICAgICB0aGlzLmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLm1vdmVUbygwLCB5bSk7XG4gICAgICAgIHRoaXMuYmV6aWVyQ3VydmVUbygwLCB5bSAtIG95LCB4bSAtIG94LCAwLCB4bSwgMCk7XG4gICAgICAgIHRoaXMuYmV6aWVyQ3VydmVUbyh4bSArIG94LCAwLCB4ZSwgeW0gLSBveSwgeGUsIHltKTtcbiAgICAgICAgdGhpcy5iZXppZXJDdXJ2ZVRvKHhlLCB5bSArIG95LCB4bSArIG94LCB5ZSwgeG0sIHllKTtcbiAgICAgICAgdGhpcy5iZXppZXJDdXJ2ZVRvKHhtIC0gb3gsIHllLCAwLCB5bSArIG95LCAwLCB5bSk7XG4gICAgICAgIGlmICh0aGlzLm9wdGlvbi5zdHJva2VTdHlsZSkge1xuICAgICAgICAgICAgaWYgKHRoaXMub3B0aW9uLmxpbmVXaWR0aCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5saW5lV2lkdGgodGhpcy5vcHRpb24ubGluZVdpZHRoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMuc3Ryb2tlU3R5bGUodGhpcy5vcHRpb24uc3Ryb2tlU3R5bGUpO1xuICAgICAgICAgICAgdGhpcy5zdHJva2UoKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5vcHRpb24uZmlsbFN0eWxlKSB7XG4gICAgICAgICAgICB0aGlzLmZpbGxTdHlsZSh0aGlzLm9wdGlvbi5maWxsU3R5bGUpO1xuICAgICAgICAgICAgdGhpcy5maWxsKCk7XG4gICAgICAgIH1cbiAgICB9O1xuICAgIHJldHVybiBFbGxpcHNlO1xufShzaGFwZV8xLmRlZmF1bHQpKTtcbmV4cG9ydHMuZGVmYXVsdCA9IEVsbGlwc2U7XG4iLCJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2V4dGVuZHMgPSAodGhpcyAmJiB0aGlzLl9fZXh0ZW5kcykgfHwgKGZ1bmN0aW9uICgpIHtcbiAgICB2YXIgZXh0ZW5kU3RhdGljcyA9IGZ1bmN0aW9uIChkLCBiKSB7XG4gICAgICAgIGV4dGVuZFN0YXRpY3MgPSBPYmplY3Quc2V0UHJvdG90eXBlT2YgfHxcbiAgICAgICAgICAgICh7IF9fcHJvdG9fXzogW10gfSBpbnN0YW5jZW9mIEFycmF5ICYmIGZ1bmN0aW9uIChkLCBiKSB7IGQuX19wcm90b19fID0gYjsgfSkgfHxcbiAgICAgICAgICAgIGZ1bmN0aW9uIChkLCBiKSB7IGZvciAodmFyIHAgaW4gYikgaWYgKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChiLCBwKSkgZFtwXSA9IGJbcF07IH07XG4gICAgICAgIHJldHVybiBleHRlbmRTdGF0aWNzKGQsIGIpO1xuICAgIH07XG4gICAgcmV0dXJuIGZ1bmN0aW9uIChkLCBiKSB7XG4gICAgICAgIGlmICh0eXBlb2YgYiAhPT0gXCJmdW5jdGlvblwiICYmIGIgIT09IG51bGwpXG4gICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ2xhc3MgZXh0ZW5kcyB2YWx1ZSBcIiArIFN0cmluZyhiKSArIFwiIGlzIG5vdCBhIGNvbnN0cnVjdG9yIG9yIG51bGxcIik7XG4gICAgICAgIGV4dGVuZFN0YXRpY3MoZCwgYik7XG4gICAgICAgIGZ1bmN0aW9uIF9fKCkgeyB0aGlzLmNvbnN0cnVjdG9yID0gZDsgfVxuICAgICAgICBkLnByb3RvdHlwZSA9IGIgPT09IG51bGwgPyBPYmplY3QuY3JlYXRlKGIpIDogKF9fLnByb3RvdHlwZSA9IGIucHJvdG90eXBlLCBuZXcgX18oKSk7XG4gICAgfTtcbn0pKCk7XG52YXIgX19pbXBvcnREZWZhdWx0ID0gKHRoaXMgJiYgdGhpcy5fX2ltcG9ydERlZmF1bHQpIHx8IGZ1bmN0aW9uIChtb2QpIHtcbiAgICByZXR1cm4gKG1vZCAmJiBtb2QuX19lc01vZHVsZSkgPyBtb2QgOiB7IFwiZGVmYXVsdFwiOiBtb2QgfTtcbn07XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG52YXIgc2hhcGVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9zaGFwZVwiKSk7XG52YXIgRXF1aWxhdGVyYWxQb2x5Z29uID0gLyoqIEBjbGFzcyAqLyAoZnVuY3Rpb24gKF9zdXBlcikge1xuICAgIF9fZXh0ZW5kcyhFcXVpbGF0ZXJhbFBvbHlnb24sIF9zdXBlcik7XG4gICAgZnVuY3Rpb24gRXF1aWxhdGVyYWxQb2x5Z29uKG51bSwgciwgb3B0aW9ucykge1xuICAgICAgICB2YXIgX3RoaXMgPSBfc3VwZXIuY2FsbCh0aGlzKSB8fCB0aGlzO1xuICAgICAgICBfdGhpcy5udW0gPSBudW07XG4gICAgICAgIF90aGlzLnIgPSByO1xuICAgICAgICBfdGhpcy5vcHRpb25zID0gb3B0aW9ucyB8fCB7fTtcbiAgICAgICAgX3RoaXMudmVydGV4ID0gW107XG4gICAgICAgIF90aGlzLmluaXRWZXJ0ZXgoKTtcbiAgICAgICAgcmV0dXJuIF90aGlzO1xuICAgIH1cbiAgICBFcXVpbGF0ZXJhbFBvbHlnb24ucHJvdG90eXBlLmluaXRWZXJ0ZXggPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHRoaXMudmVydGV4Lmxlbmd0aCA9IDA7XG4gICAgICAgIHZhciBudW0gPSB0aGlzLm51bTtcbiAgICAgICAgdmFyIHIgPSB0aGlzLnI7XG4gICAgICAgIGlmICh0eXBlb2YgbnVtICE9PSAnbnVtYmVyJyB8fCAhaXNGaW5pdGUobnVtKSB8fCBudW0gPCAzIHx8IG51bSAhPT0gTWF0aC5mbG9vcihudW0pKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdmFyIGksIHN0YXJ0WCwgc3RhcnRZLCBuZXdYLCBuZXdZO1xuICAgICAgICBpZiAobnVtICUgMiA9PT0gMCkge1xuICAgICAgICAgICAgc3RhcnRYID0gciAqIE1hdGguY29zKCgyICogTWF0aC5QSSAqIDApIC8gbnVtKTtcbiAgICAgICAgICAgIHN0YXJ0WSA9IHIgKiBNYXRoLnNpbigoMiAqIE1hdGguUEkgKiAwKSAvIG51bSk7XG4gICAgICAgICAgICB0aGlzLnZlcnRleC5wdXNoKFtzdGFydFgsIHN0YXJ0WV0pO1xuICAgICAgICAgICAgZm9yIChpID0gMTsgaSA8IG51bTsgaSsrKSB7XG4gICAgICAgICAgICAgICAgbmV3WCA9IHIgKiBNYXRoLmNvcygoMiAqIE1hdGguUEkgKiBpKSAvIG51bSk7XG4gICAgICAgICAgICAgICAgbmV3WSA9IHIgKiBNYXRoLnNpbigoMiAqIE1hdGguUEkgKiBpKSAvIG51bSk7XG4gICAgICAgICAgICAgICAgdGhpcy52ZXJ0ZXgucHVzaChbbmV3WCwgbmV3WV0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgc3RhcnRYID0gciAqIE1hdGguY29zKCgyICogTWF0aC5QSSAqIDApIC8gbnVtIC0gTWF0aC5QSSAvIDIpO1xuICAgICAgICAgICAgc3RhcnRZID0gciAqIE1hdGguc2luKCgyICogTWF0aC5QSSAqIDApIC8gbnVtIC0gTWF0aC5QSSAvIDIpO1xuICAgICAgICAgICAgdGhpcy52ZXJ0ZXgucHVzaChbc3RhcnRYLCBzdGFydFldKTtcbiAgICAgICAgICAgIGZvciAoaSA9IDE7IGkgPCBudW07IGkrKykge1xuICAgICAgICAgICAgICAgIG5ld1ggPSByICogTWF0aC5jb3MoKDIgKiBNYXRoLlBJICogaSkgLyBudW0gLSBNYXRoLlBJIC8gMik7XG4gICAgICAgICAgICAgICAgbmV3WSA9IHIgKiBNYXRoLnNpbigoMiAqIE1hdGguUEkgKiBpKSAvIG51bSAtIE1hdGguUEkgLyAyKTtcbiAgICAgICAgICAgICAgICB0aGlzLnZlcnRleC5wdXNoKFtuZXdYLCBuZXdZXSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9O1xuICAgIEVxdWlsYXRlcmFsUG9seWdvbi5wcm90b3R5cGUuZHJhdyA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgaWYgKCF0aGlzLnZlcnRleC5sZW5ndGgpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLm1vdmVUbyh0aGlzLnZlcnRleFswXVswXSwgdGhpcy52ZXJ0ZXhbMF1bMV0pO1xuICAgICAgICBmb3IgKHZhciBpID0gMSwgbGVuID0gdGhpcy52ZXJ0ZXgubGVuZ3RoOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgICAgICAgIHRoaXMubGluZVRvKHRoaXMudmVydGV4W2ldWzBdLCB0aGlzLnZlcnRleFtpXVsxXSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jbG9zZVBhdGgoKTtcbiAgICAgICAgaWYgKHRoaXMub3B0aW9ucy5maWxsU3R5bGUpIHtcbiAgICAgICAgICAgIHRoaXMuZmlsbFN0eWxlKHRoaXMub3B0aW9ucy5maWxsU3R5bGUpO1xuICAgICAgICAgICAgdGhpcy5maWxsKCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMub3B0aW9ucy5zdHJva2VTdHlsZSkge1xuICAgICAgICAgICAgdGhpcy5zdHJva2VTdHlsZSh0aGlzLm9wdGlvbnMuc3Ryb2tlU3R5bGUpO1xuICAgICAgICAgICAgaWYgKHR5cGVvZiB0aGlzLm9wdGlvbnMubGluZVdpZHRoID09PSAnbnVtYmVyJykge1xuICAgICAgICAgICAgICAgIHRoaXMubGluZVdpZHRoKHRoaXMub3B0aW9ucy5saW5lV2lkdGgpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5zdHJva2UoKTtcbiAgICAgICAgfVxuICAgIH07XG4gICAgcmV0dXJuIEVxdWlsYXRlcmFsUG9seWdvbjtcbn0oc2hhcGVfMS5kZWZhdWx0KSk7XG5leHBvcnRzLmRlZmF1bHQgPSBFcXVpbGF0ZXJhbFBvbHlnb247XG4iLCJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2V4dGVuZHMgPSAodGhpcyAmJiB0aGlzLl9fZXh0ZW5kcykgfHwgKGZ1bmN0aW9uICgpIHtcbiAgICB2YXIgZXh0ZW5kU3RhdGljcyA9IGZ1bmN0aW9uIChkLCBiKSB7XG4gICAgICAgIGV4dGVuZFN0YXRpY3MgPSBPYmplY3Quc2V0UHJvdG90eXBlT2YgfHxcbiAgICAgICAgICAgICh7IF9fcHJvdG9fXzogW10gfSBpbnN0YW5jZW9mIEFycmF5ICYmIGZ1bmN0aW9uIChkLCBiKSB7IGQuX19wcm90b19fID0gYjsgfSkgfHxcbiAgICAgICAgICAgIGZ1bmN0aW9uIChkLCBiKSB7IGZvciAodmFyIHAgaW4gYikgaWYgKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChiLCBwKSkgZFtwXSA9IGJbcF07IH07XG4gICAgICAgIHJldHVybiBleHRlbmRTdGF0aWNzKGQsIGIpO1xuICAgIH07XG4gICAgcmV0dXJuIGZ1bmN0aW9uIChkLCBiKSB7XG4gICAgICAgIGlmICh0eXBlb2YgYiAhPT0gXCJmdW5jdGlvblwiICYmIGIgIT09IG51bGwpXG4gICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ2xhc3MgZXh0ZW5kcyB2YWx1ZSBcIiArIFN0cmluZyhiKSArIFwiIGlzIG5vdCBhIGNvbnN0cnVjdG9yIG9yIG51bGxcIik7XG4gICAgICAgIGV4dGVuZFN0YXRpY3MoZCwgYik7XG4gICAgICAgIGZ1bmN0aW9uIF9fKCkgeyB0aGlzLmNvbnN0cnVjdG9yID0gZDsgfVxuICAgICAgICBkLnByb3RvdHlwZSA9IGIgPT09IG51bGwgPyBPYmplY3QuY3JlYXRlKGIpIDogKF9fLnByb3RvdHlwZSA9IGIucHJvdG90eXBlLCBuZXcgX18oKSk7XG4gICAgfTtcbn0pKCk7XG52YXIgX19pbXBvcnREZWZhdWx0ID0gKHRoaXMgJiYgdGhpcy5fX2ltcG9ydERlZmF1bHQpIHx8IGZ1bmN0aW9uIChtb2QpIHtcbiAgICByZXR1cm4gKG1vZCAmJiBtb2QuX19lc01vZHVsZSkgPyBtb2QgOiB7IFwiZGVmYXVsdFwiOiBtb2QgfTtcbn07XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG52YXIgc2hhcGVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9zaGFwZVwiKSk7XG52YXIgc3ZnUGF0aF8xID0gcmVxdWlyZShcIi4uLy4uL3V0aWxzL3N2Z1BhdGhcIik7XG52YXIgcGF0aENhY2hlID0gbmV3IFdlYWtNYXAoKTtcbnZhciBQYXRoID0gLyoqIEBjbGFzcyAqLyAoZnVuY3Rpb24gKF9zdXBlcikge1xuICAgIF9fZXh0ZW5kcyhQYXRoLCBfc3VwZXIpO1xuICAgIGZ1bmN0aW9uIFBhdGgocGF0aERhdGEsIG9wdGlvbikge1xuICAgICAgICB2YXIgX3RoaXMgPSBfc3VwZXIuY2FsbCh0aGlzKSB8fCB0aGlzO1xuICAgICAgICBfdGhpcy5wYXRoRGF0YSA9IHBhdGhEYXRhO1xuICAgICAgICBfdGhpcy5vcHRpb24gPSBvcHRpb24gfHwge307XG4gICAgICAgIHJldHVybiBfdGhpcztcbiAgICB9XG4gICAgUGF0aC5wcm90b3R5cGUuZHJhdyA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIGRhdGEgPSB0aGlzLnBhdGhEYXRhO1xuICAgICAgICB2YXIgY2FjaGVkID0gcGF0aENhY2hlLmdldCh0aGlzKTtcbiAgICAgICAgaWYgKCFjYWNoZWQgfHwgY2FjaGVkLmRhdGEgIT09IGRhdGEpIHtcbiAgICAgICAgICAgIGNhY2hlZCA9IHsgZGF0YTogZGF0YSwgY21kczogKDAsIHN2Z1BhdGhfMS5wYXJzZVN2Z1BhdGgpKGRhdGEpIH07XG4gICAgICAgICAgICBwYXRoQ2FjaGUuc2V0KHRoaXMsIGNhY2hlZCk7XG4gICAgICAgIH1cbiAgICAgICAgdmFyIGNtZHMgPSBjYWNoZWQuY21kcztcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBjbWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICB0aGlzLmNtZHMucHVzaChbY21kc1tpXVswXSwgY21kc1tpXVsxXV0pO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLm9wdGlvbi5maWxsU3R5bGUpIHtcbiAgICAgICAgICAgIHRoaXMuZmlsbFN0eWxlKHRoaXMub3B0aW9uLmZpbGxTdHlsZSk7XG4gICAgICAgICAgICB0aGlzLmZpbGwoKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5vcHRpb24uc3Ryb2tlU3R5bGUpIHtcbiAgICAgICAgICAgIHRoaXMuc3Ryb2tlU3R5bGUodGhpcy5vcHRpb24uc3Ryb2tlU3R5bGUpO1xuICAgICAgICAgICAgaWYgKHR5cGVvZiB0aGlzLm9wdGlvbi5saW5lV2lkdGggPT09ICdudW1iZXInKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5saW5lV2lkdGgodGhpcy5vcHRpb24ubGluZVdpZHRoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMuc3Ryb2tlKCk7XG4gICAgICAgIH1cbiAgICB9O1xuICAgIHJldHVybiBQYXRoO1xufShzaGFwZV8xLmRlZmF1bHQpKTtcbmV4cG9ydHMuZGVmYXVsdCA9IFBhdGg7XG4iLCJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2V4dGVuZHMgPSAodGhpcyAmJiB0aGlzLl9fZXh0ZW5kcykgfHwgKGZ1bmN0aW9uICgpIHtcbiAgICB2YXIgZXh0ZW5kU3RhdGljcyA9IGZ1bmN0aW9uIChkLCBiKSB7XG4gICAgICAgIGV4dGVuZFN0YXRpY3MgPSBPYmplY3Quc2V0UHJvdG90eXBlT2YgfHxcbiAgICAgICAgICAgICh7IF9fcHJvdG9fXzogW10gfSBpbnN0YW5jZW9mIEFycmF5ICYmIGZ1bmN0aW9uIChkLCBiKSB7IGQuX19wcm90b19fID0gYjsgfSkgfHxcbiAgICAgICAgICAgIGZ1bmN0aW9uIChkLCBiKSB7IGZvciAodmFyIHAgaW4gYikgaWYgKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChiLCBwKSkgZFtwXSA9IGJbcF07IH07XG4gICAgICAgIHJldHVybiBleHRlbmRTdGF0aWNzKGQsIGIpO1xuICAgIH07XG4gICAgcmV0dXJuIGZ1bmN0aW9uIChkLCBiKSB7XG4gICAgICAgIGlmICh0eXBlb2YgYiAhPT0gXCJmdW5jdGlvblwiICYmIGIgIT09IG51bGwpXG4gICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ2xhc3MgZXh0ZW5kcyB2YWx1ZSBcIiArIFN0cmluZyhiKSArIFwiIGlzIG5vdCBhIGNvbnN0cnVjdG9yIG9yIG51bGxcIik7XG4gICAgICAgIGV4dGVuZFN0YXRpY3MoZCwgYik7XG4gICAgICAgIGZ1bmN0aW9uIF9fKCkgeyB0aGlzLmNvbnN0cnVjdG9yID0gZDsgfVxuICAgICAgICBkLnByb3RvdHlwZSA9IGIgPT09IG51bGwgPyBPYmplY3QuY3JlYXRlKGIpIDogKF9fLnByb3RvdHlwZSA9IGIucHJvdG90eXBlLCBuZXcgX18oKSk7XG4gICAgfTtcbn0pKCk7XG52YXIgX19pbXBvcnREZWZhdWx0ID0gKHRoaXMgJiYgdGhpcy5fX2ltcG9ydERlZmF1bHQpIHx8IGZ1bmN0aW9uIChtb2QpIHtcbiAgICByZXR1cm4gKG1vZCAmJiBtb2QuX19lc01vZHVsZSkgPyBtb2QgOiB7IFwiZGVmYXVsdFwiOiBtb2QgfTtcbn07XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG52YXIgc2hhcGVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9zaGFwZVwiKSk7XG52YXIgUG9seWdvbiA9IC8qKiBAY2xhc3MgKi8gKGZ1bmN0aW9uIChfc3VwZXIpIHtcbiAgICBfX2V4dGVuZHMoUG9seWdvbiwgX3N1cGVyKTtcbiAgICBmdW5jdGlvbiBQb2x5Z29uKHZlcnRleCwgb3B0aW9ucykge1xuICAgICAgICB2YXIgX3RoaXMgPSBfc3VwZXIuY2FsbCh0aGlzKSB8fCB0aGlzO1xuICAgICAgICBfdGhpcy52ZXJ0ZXggPSB2ZXJ0ZXggfHwgW107XG4gICAgICAgIF90aGlzLm9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuICAgICAgICBfdGhpcy5zdHJva2VDb2xvciA9IF90aGlzLm9wdGlvbnMuc3Ryb2tlQ29sb3I7XG4gICAgICAgIF90aGlzLmZpbGxDb2xvciA9IF90aGlzLm9wdGlvbnMuZmlsbENvbG9yO1xuICAgICAgICByZXR1cm4gX3RoaXM7XG4gICAgfVxuICAgIFBvbHlnb24ucHJvdG90eXBlLmRyYXcgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIGlmICghdGhpcy52ZXJ0ZXgubGVuZ3RoKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jbGVhcigpLmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLnN0cm9rZVN0eWxlKHRoaXMuc3Ryb2tlQ29sb3IpO1xuICAgICAgICB0aGlzLm1vdmVUbyh0aGlzLnZlcnRleFswXVswXSwgdGhpcy52ZXJ0ZXhbMF1bMV0pO1xuICAgICAgICBmb3IgKHZhciBpID0gMSwgbGVuID0gdGhpcy52ZXJ0ZXgubGVuZ3RoOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgICAgICAgIHRoaXMubGluZVRvKHRoaXMudmVydGV4W2ldWzBdLCB0aGlzLnZlcnRleFtpXVsxXSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jbG9zZVBhdGgoKTtcbiAgICAgICAgaWYgKHRoaXMuc3Ryb2tlQ29sb3IpIHtcbiAgICAgICAgICAgIHRoaXMuc3Ryb2tlU3R5bGUodGhpcy5zdHJva2VDb2xvcik7XG4gICAgICAgICAgICB0aGlzLnN0cm9rZSgpO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmZpbGxDb2xvcikge1xuICAgICAgICAgICAgdGhpcy5maWxsU3R5bGUodGhpcy5maWxsQ29sb3IpO1xuICAgICAgICAgICAgdGhpcy5maWxsKCk7XG4gICAgICAgIH1cbiAgICB9O1xuICAgIHJldHVybiBQb2x5Z29uO1xufShzaGFwZV8xLmRlZmF1bHQpKTtcbmV4cG9ydHMuZGVmYXVsdCA9IFBvbHlnb247XG4iLCJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2V4dGVuZHMgPSAodGhpcyAmJiB0aGlzLl9fZXh0ZW5kcykgfHwgKGZ1bmN0aW9uICgpIHtcbiAgICB2YXIgZXh0ZW5kU3RhdGljcyA9IGZ1bmN0aW9uIChkLCBiKSB7XG4gICAgICAgIGV4dGVuZFN0YXRpY3MgPSBPYmplY3Quc2V0UHJvdG90eXBlT2YgfHxcbiAgICAgICAgICAgICh7IF9fcHJvdG9fXzogW10gfSBpbnN0YW5jZW9mIEFycmF5ICYmIGZ1bmN0aW9uIChkLCBiKSB7IGQuX19wcm90b19fID0gYjsgfSkgfHxcbiAgICAgICAgICAgIGZ1bmN0aW9uIChkLCBiKSB7IGZvciAodmFyIHAgaW4gYikgaWYgKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChiLCBwKSkgZFtwXSA9IGJbcF07IH07XG4gICAgICAgIHJldHVybiBleHRlbmRTdGF0aWNzKGQsIGIpO1xuICAgIH07XG4gICAgcmV0dXJuIGZ1bmN0aW9uIChkLCBiKSB7XG4gICAgICAgIGlmICh0eXBlb2YgYiAhPT0gXCJmdW5jdGlvblwiICYmIGIgIT09IG51bGwpXG4gICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ2xhc3MgZXh0ZW5kcyB2YWx1ZSBcIiArIFN0cmluZyhiKSArIFwiIGlzIG5vdCBhIGNvbnN0cnVjdG9yIG9yIG51bGxcIik7XG4gICAgICAgIGV4dGVuZFN0YXRpY3MoZCwgYik7XG4gICAgICAgIGZ1bmN0aW9uIF9fKCkgeyB0aGlzLmNvbnN0cnVjdG9yID0gZDsgfVxuICAgICAgICBkLnByb3RvdHlwZSA9IGIgPT09IG51bGwgPyBPYmplY3QuY3JlYXRlKGIpIDogKF9fLnByb3RvdHlwZSA9IGIucHJvdG90eXBlLCBuZXcgX18oKSk7XG4gICAgfTtcbn0pKCk7XG52YXIgX19pbXBvcnREZWZhdWx0ID0gKHRoaXMgJiYgdGhpcy5fX2ltcG9ydERlZmF1bHQpIHx8IGZ1bmN0aW9uIChtb2QpIHtcbiAgICByZXR1cm4gKG1vZCAmJiBtb2QuX19lc01vZHVsZSkgPyBtb2QgOiB7IFwiZGVmYXVsdFwiOiBtb2QgfTtcbn07XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG52YXIgc2hhcGVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9zaGFwZVwiKSk7XG52YXIgUmVjdCA9IC8qKiBAY2xhc3MgKi8gKGZ1bmN0aW9uIChfc3VwZXIpIHtcbiAgICBfX2V4dGVuZHMoUmVjdCwgX3N1cGVyKTtcbiAgICBmdW5jdGlvbiBSZWN0KHdpZHRoLCBoZWlnaHQsIG9wdGlvbikge1xuICAgICAgICB2YXIgX3RoaXMgPSBfc3VwZXIuY2FsbCh0aGlzKSB8fCB0aGlzO1xuICAgICAgICBfdGhpcy53aWR0aCA9IHdpZHRoO1xuICAgICAgICBfdGhpcy5oZWlnaHQgPSBoZWlnaHQ7XG4gICAgICAgIF90aGlzLm9wdGlvbiA9IG9wdGlvbiB8fCB7fTtcbiAgICAgICAgcmV0dXJuIF90aGlzO1xuICAgIH1cbiAgICBSZWN0LnByb3RvdHlwZS5kcmF3ID0gZnVuY3Rpb24gKCkge1xuICAgICAgICBpZiAodGhpcy5vcHRpb24uZmlsbFN0eWxlKSB7XG4gICAgICAgICAgICB0aGlzLmZpbGxTdHlsZSh0aGlzLm9wdGlvbi5maWxsU3R5bGUpO1xuICAgICAgICAgICAgdGhpcy5maWxsUmVjdCgwLCAwLCB0aGlzLndpZHRoLCB0aGlzLmhlaWdodCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMub3B0aW9uLnN0cm9rZVN0eWxlKSB7XG4gICAgICAgICAgICB0aGlzLnN0cm9rZVN0eWxlKHRoaXMub3B0aW9uLnN0cm9rZVN0eWxlKTtcbiAgICAgICAgICAgIGlmICh0eXBlb2YgdGhpcy5vcHRpb24ubGluZVdpZHRoID09PSAnbnVtYmVyJykge1xuICAgICAgICAgICAgICAgIHRoaXMubGluZVdpZHRoKHRoaXMub3B0aW9uLmxpbmVXaWR0aCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLnN0cm9rZVJlY3QoMCwgMCwgdGhpcy53aWR0aCwgdGhpcy5oZWlnaHQpO1xuICAgICAgICB9XG4gICAgfTtcbiAgICByZXR1cm4gUmVjdDtcbn0oc2hhcGVfMS5kZWZhdWx0KSk7XG5leHBvcnRzLmRlZmF1bHQgPSBSZWN0O1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19leHRlbmRzID0gKHRoaXMgJiYgdGhpcy5fX2V4dGVuZHMpIHx8IChmdW5jdGlvbiAoKSB7XG4gICAgdmFyIGV4dGVuZFN0YXRpY3MgPSBmdW5jdGlvbiAoZCwgYikge1xuICAgICAgICBleHRlbmRTdGF0aWNzID0gT2JqZWN0LnNldFByb3RvdHlwZU9mIHx8XG4gICAgICAgICAgICAoeyBfX3Byb3RvX186IFtdIH0gaW5zdGFuY2VvZiBBcnJheSAmJiBmdW5jdGlvbiAoZCwgYikgeyBkLl9fcHJvdG9fXyA9IGI7IH0pIHx8XG4gICAgICAgICAgICBmdW5jdGlvbiAoZCwgYikgeyBmb3IgKHZhciBwIGluIGIpIGlmIChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwoYiwgcCkpIGRbcF0gPSBiW3BdOyB9O1xuICAgICAgICByZXR1cm4gZXh0ZW5kU3RhdGljcyhkLCBiKTtcbiAgICB9O1xuICAgIHJldHVybiBmdW5jdGlvbiAoZCwgYikge1xuICAgICAgICBpZiAodHlwZW9mIGIgIT09IFwiZnVuY3Rpb25cIiAmJiBiICE9PSBudWxsKVxuICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNsYXNzIGV4dGVuZHMgdmFsdWUgXCIgKyBTdHJpbmcoYikgKyBcIiBpcyBub3QgYSBjb25zdHJ1Y3RvciBvciBudWxsXCIpO1xuICAgICAgICBleHRlbmRTdGF0aWNzKGQsIGIpO1xuICAgICAgICBmdW5jdGlvbiBfXygpIHsgdGhpcy5jb25zdHJ1Y3RvciA9IGQ7IH1cbiAgICAgICAgZC5wcm90b3R5cGUgPSBiID09PSBudWxsID8gT2JqZWN0LmNyZWF0ZShiKSA6IChfXy5wcm90b3R5cGUgPSBiLnByb3RvdHlwZSwgbmV3IF9fKCkpO1xuICAgIH07XG59KSgpO1xudmFyIF9faW1wb3J0RGVmYXVsdCA9ICh0aGlzICYmIHRoaXMuX19pbXBvcnREZWZhdWx0KSB8fCBmdW5jdGlvbiAobW9kKSB7XG4gICAgcmV0dXJuIChtb2QgJiYgbW9kLl9fZXNNb2R1bGUpID8gbW9kIDogeyBcImRlZmF1bHRcIjogbW9kIH07XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xudmFyIHNoYXBlXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcIi4vc2hhcGVcIikpO1xudmFyIFJvdW5kZWRSZWN0ID0gLyoqIEBjbGFzcyAqLyAoZnVuY3Rpb24gKF9zdXBlcikge1xuICAgIF9fZXh0ZW5kcyhSb3VuZGVkUmVjdCwgX3N1cGVyKTtcbiAgICBmdW5jdGlvbiBSb3VuZGVkUmVjdCh3aWR0aCwgaGVpZ2h0LCByLCBvcHRpb24pIHtcbiAgICAgICAgdmFyIF90aGlzID0gX3N1cGVyLmNhbGwodGhpcykgfHwgdGhpcztcbiAgICAgICAgX3RoaXMub3B0aW9uID0gT2JqZWN0LmFzc2lnbih7XG4gICAgICAgICAgICBsaW5lV2lkdGg6IDEsXG4gICAgICAgICAgICBsdDogdHJ1ZSxcbiAgICAgICAgICAgIHJ0OiB0cnVlLFxuICAgICAgICAgICAgbGI6IHRydWUsXG4gICAgICAgICAgICByYjogdHJ1ZVxuICAgICAgICB9LCBvcHRpb24pO1xuICAgICAgICBfdGhpcy5yID0gciB8fCAwO1xuICAgICAgICBfdGhpcy53aWR0aCA9IHdpZHRoO1xuICAgICAgICBfdGhpcy5oZWlnaHQgPSBoZWlnaHQ7XG4gICAgICAgIHJldHVybiBfdGhpcztcbiAgICB9XG4gICAgUm91bmRlZFJlY3QucHJvdG90eXBlLmRyYXcgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciB3aWR0aCA9IHRoaXMud2lkdGgsIGhlaWdodCA9IHRoaXMuaGVpZ2h0LCByID0gdGhpcy5yO1xuICAgICAgICB2YXIgYXggPSByLCBheSA9IDAsIGJ4ID0gd2lkdGgsIGJ5ID0gMCwgY3ggPSB3aWR0aCwgY3kgPSBoZWlnaHQsIGR4ID0gMCwgZHkgPSBoZWlnaHQsIGV4ID0gMCwgZXkgPSAwO1xuICAgICAgICB0aGlzLmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLm1vdmVUbyhheCwgYXkpO1xuICAgICAgICBpZiAodGhpcy5vcHRpb24ucnQpIHtcbiAgICAgICAgICAgIHRoaXMuYXJjVG8oYngsIGJ5LCBjeCwgY3ksIHIpO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5saW5lVG8oYngsIGJ5KTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5vcHRpb24ucmIpIHtcbiAgICAgICAgICAgIHRoaXMuYXJjVG8oY3gsIGN5LCBkeCwgZHksIHIpO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5saW5lVG8oY3gsIGN5KTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5vcHRpb24ubGIpIHtcbiAgICAgICAgICAgIHRoaXMuYXJjVG8oZHgsIGR5LCBleCwgZXksIHIpO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5saW5lVG8oZHgsIGR5KTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5vcHRpb24ubHQpIHtcbiAgICAgICAgICAgIHRoaXMuYXJjVG8oZXgsIGV5LCBheCwgYXksIHIpO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5saW5lVG8oZXgsIGV5KTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmNsb3NlUGF0aCgpO1xuICAgICAgICBpZiAodGhpcy5vcHRpb24uZmlsbFN0eWxlKSB7XG4gICAgICAgICAgICB0aGlzLmZpbGxTdHlsZSh0aGlzLm9wdGlvbi5maWxsU3R5bGUpO1xuICAgICAgICAgICAgdGhpcy5maWxsKCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMub3B0aW9uLnN0cm9rZVN0eWxlKSB7XG4gICAgICAgICAgICB0aGlzLmxpbmVXaWR0aCh0aGlzLm9wdGlvbi5saW5lV2lkdGgpO1xuICAgICAgICAgICAgdGhpcy5zdHJva2VTdHlsZSh0aGlzLm9wdGlvbi5zdHJva2VTdHlsZSk7XG4gICAgICAgICAgICB0aGlzLnN0cm9rZSgpO1xuICAgICAgICB9XG4gICAgfTtcbiAgICByZXR1cm4gUm91bmRlZFJlY3Q7XG59KHNoYXBlXzEuZGVmYXVsdCkpO1xuZXhwb3J0cy5kZWZhdWx0ID0gUm91bmRlZFJlY3Q7XG4iLCJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2V4dGVuZHMgPSAodGhpcyAmJiB0aGlzLl9fZXh0ZW5kcykgfHwgKGZ1bmN0aW9uICgpIHtcbiAgICB2YXIgZXh0ZW5kU3RhdGljcyA9IGZ1bmN0aW9uIChkLCBiKSB7XG4gICAgICAgIGV4dGVuZFN0YXRpY3MgPSBPYmplY3Quc2V0UHJvdG90eXBlT2YgfHxcbiAgICAgICAgICAgICh7IF9fcHJvdG9fXzogW10gfSBpbnN0YW5jZW9mIEFycmF5ICYmIGZ1bmN0aW9uIChkLCBiKSB7IGQuX19wcm90b19fID0gYjsgfSkgfHxcbiAgICAgICAgICAgIGZ1bmN0aW9uIChkLCBiKSB7IGZvciAodmFyIHAgaW4gYikgaWYgKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChiLCBwKSkgZFtwXSA9IGJbcF07IH07XG4gICAgICAgIHJldHVybiBleHRlbmRTdGF0aWNzKGQsIGIpO1xuICAgIH07XG4gICAgcmV0dXJuIGZ1bmN0aW9uIChkLCBiKSB7XG4gICAgICAgIGlmICh0eXBlb2YgYiAhPT0gXCJmdW5jdGlvblwiICYmIGIgIT09IG51bGwpXG4gICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ2xhc3MgZXh0ZW5kcyB2YWx1ZSBcIiArIFN0cmluZyhiKSArIFwiIGlzIG5vdCBhIGNvbnN0cnVjdG9yIG9yIG51bGxcIik7XG4gICAgICAgIGV4dGVuZFN0YXRpY3MoZCwgYik7XG4gICAgICAgIGZ1bmN0aW9uIF9fKCkgeyB0aGlzLmNvbnN0cnVjdG9yID0gZDsgfVxuICAgICAgICBkLnByb3RvdHlwZSA9IGIgPT09IG51bGwgPyBPYmplY3QuY3JlYXRlKGIpIDogKF9fLnByb3RvdHlwZSA9IGIucHJvdG90eXBlLCBuZXcgX18oKSk7XG4gICAgfTtcbn0pKCk7XG52YXIgX19pbXBvcnREZWZhdWx0ID0gKHRoaXMgJiYgdGhpcy5fX2ltcG9ydERlZmF1bHQpIHx8IGZ1bmN0aW9uIChtb2QpIHtcbiAgICByZXR1cm4gKG1vZCAmJiBtb2QuX19lc01vZHVsZSkgPyBtb2QgOiB7IFwiZGVmYXVsdFwiOiBtb2QgfTtcbn07XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG52YXIgc2hhcGVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9zaGFwZVwiKSk7XG52YXIgU2VjdG9yID0gLyoqIEBjbGFzcyAqLyAoZnVuY3Rpb24gKF9zdXBlcikge1xuICAgIF9fZXh0ZW5kcyhTZWN0b3IsIF9zdXBlcik7XG4gICAgZnVuY3Rpb24gU2VjdG9yKHIsIGZyb20sIHRvLCBvcHRpb24pIHtcbiAgICAgICAgdmFyIF90aGlzID0gX3N1cGVyLmNhbGwodGhpcykgfHwgdGhpcztcbiAgICAgICAgX3RoaXMub3B0aW9uID0gb3B0aW9uIHx8IHt9O1xuICAgICAgICBfdGhpcy5yID0gcjtcbiAgICAgICAgX3RoaXMuZnJvbSA9IGZyb207XG4gICAgICAgIF90aGlzLnRvID0gdG87XG4gICAgICAgIHJldHVybiBfdGhpcztcbiAgICB9XG4gICAgU2VjdG9yLnByb3RvdHlwZS5kcmF3ID0gZnVuY3Rpb24gKCkge1xuICAgICAgICB0aGlzLmJlZ2luUGF0aCgpXG4gICAgICAgICAgICAubW92ZVRvKDAsIDApXG4gICAgICAgICAgICAuYXJjKDAsIDAsIHRoaXMuciwgdGhpcy5mcm9tLCB0aGlzLnRvKVxuICAgICAgICAgICAgLmNsb3NlUGF0aCgpO1xuICAgICAgICBpZiAodGhpcy5vcHRpb24uZmlsbFN0eWxlKSB7XG4gICAgICAgICAgICB0aGlzLmZpbGxTdHlsZSh0aGlzLm9wdGlvbi5maWxsU3R5bGUpO1xuICAgICAgICAgICAgdGhpcy5maWxsKCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMub3B0aW9uLnN0cm9rZVN0eWxlKSB7XG4gICAgICAgICAgICB0aGlzLnN0cm9rZVN0eWxlKHRoaXMub3B0aW9uLnN0cm9rZVN0eWxlKTtcbiAgICAgICAgICAgIGlmICh0eXBlb2YgdGhpcy5vcHRpb24ubGluZVdpZHRoID09PSAnbnVtYmVyJykge1xuICAgICAgICAgICAgICAgIHRoaXMubGluZVdpZHRoKHRoaXMub3B0aW9uLmxpbmVXaWR0aCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLnN0cm9rZSgpO1xuICAgICAgICB9XG4gICAgfTtcbiAgICByZXR1cm4gU2VjdG9yO1xufShzaGFwZV8xLmRlZmF1bHQpKTtcbmV4cG9ydHMuZGVmYXVsdCA9IFNlY3RvcjtcbiIsIlwidXNlIHN0cmljdFwiO1xudmFyIF9fZXh0ZW5kcyA9ICh0aGlzICYmIHRoaXMuX19leHRlbmRzKSB8fCAoZnVuY3Rpb24gKCkge1xuICAgIHZhciBleHRlbmRTdGF0aWNzID0gZnVuY3Rpb24gKGQsIGIpIHtcbiAgICAgICAgZXh0ZW5kU3RhdGljcyA9IE9iamVjdC5zZXRQcm90b3R5cGVPZiB8fFxuICAgICAgICAgICAgKHsgX19wcm90b19fOiBbXSB9IGluc3RhbmNlb2YgQXJyYXkgJiYgZnVuY3Rpb24gKGQsIGIpIHsgZC5fX3Byb3RvX18gPSBiOyB9KSB8fFxuICAgICAgICAgICAgZnVuY3Rpb24gKGQsIGIpIHsgZm9yICh2YXIgcCBpbiBiKSBpZiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGIsIHApKSBkW3BdID0gYltwXTsgfTtcbiAgICAgICAgcmV0dXJuIGV4dGVuZFN0YXRpY3MoZCwgYik7XG4gICAgfTtcbiAgICByZXR1cm4gZnVuY3Rpb24gKGQsIGIpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBiICE9PSBcImZ1bmN0aW9uXCIgJiYgYiAhPT0gbnVsbClcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDbGFzcyBleHRlbmRzIHZhbHVlIFwiICsgU3RyaW5nKGIpICsgXCIgaXMgbm90IGEgY29uc3RydWN0b3Igb3IgbnVsbFwiKTtcbiAgICAgICAgZXh0ZW5kU3RhdGljcyhkLCBiKTtcbiAgICAgICAgZnVuY3Rpb24gX18oKSB7IHRoaXMuY29uc3RydWN0b3IgPSBkOyB9XG4gICAgICAgIGQucHJvdG90eXBlID0gYiA9PT0gbnVsbCA/IE9iamVjdC5jcmVhdGUoYikgOiAoX18ucHJvdG90eXBlID0gYi5wcm90b3R5cGUsIG5ldyBfXygpKTtcbiAgICB9O1xufSkoKTtcbnZhciBfX2ltcG9ydERlZmF1bHQgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0RGVmYXVsdCkgfHwgZnVuY3Rpb24gKG1vZCkge1xuICAgIHJldHVybiAobW9kICYmIG1vZC5fX2VzTW9kdWxlKSA/IG1vZCA6IHsgXCJkZWZhdWx0XCI6IG1vZCB9O1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbnZhciBncmFwaGljc18xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCIuLi9ncmFwaGljc1wiKSk7XG52YXIgU2hhcGUgPSAvKiogQGNsYXNzICovIChmdW5jdGlvbiAoX3N1cGVyKSB7XG4gICAgX19leHRlbmRzKFNoYXBlLCBfc3VwZXIpO1xuICAgIGZ1bmN0aW9uIFNoYXBlKCkge1xuICAgICAgICByZXR1cm4gX3N1cGVyICE9PSBudWxsICYmIF9zdXBlci5hcHBseSh0aGlzLCBhcmd1bWVudHMpIHx8IHRoaXM7XG4gICAgfVxuICAgIFNoYXBlLnByb3RvdHlwZS5kcmF3ID0gZnVuY3Rpb24gKCkgeyB9O1xuICAgIFNoYXBlLnByb3RvdHlwZS5yZW5kZXIgPSBmdW5jdGlvbiAoY3R4KSB7XG4gICAgICAgIHRoaXMuY2xlYXIoKTtcbiAgICAgICAgdGhpcy5kcmF3KCk7XG4gICAgICAgIF9zdXBlci5wcm90b3R5cGUucmVuZGVyLmNhbGwodGhpcywgY3R4KTtcbiAgICB9O1xuICAgIHJldHVybiBTaGFwZTtcbn0oZ3JhcGhpY3NfMS5kZWZhdWx0KSk7XG5leHBvcnRzLmRlZmF1bHQgPSBTaGFwZTtcbiIsIlwidXNlIHN0cmljdFwiO1xudmFyIF9fZXh0ZW5kcyA9ICh0aGlzICYmIHRoaXMuX19leHRlbmRzKSB8fCAoZnVuY3Rpb24gKCkge1xuICAgIHZhciBleHRlbmRTdGF0aWNzID0gZnVuY3Rpb24gKGQsIGIpIHtcbiAgICAgICAgZXh0ZW5kU3RhdGljcyA9IE9iamVjdC5zZXRQcm90b3R5cGVPZiB8fFxuICAgICAgICAgICAgKHsgX19wcm90b19fOiBbXSB9IGluc3RhbmNlb2YgQXJyYXkgJiYgZnVuY3Rpb24gKGQsIGIpIHsgZC5fX3Byb3RvX18gPSBiOyB9KSB8fFxuICAgICAgICAgICAgZnVuY3Rpb24gKGQsIGIpIHsgZm9yICh2YXIgcCBpbiBiKSBpZiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGIsIHApKSBkW3BdID0gYltwXTsgfTtcbiAgICAgICAgcmV0dXJuIGV4dGVuZFN0YXRpY3MoZCwgYik7XG4gICAgfTtcbiAgICByZXR1cm4gZnVuY3Rpb24gKGQsIGIpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBiICE9PSBcImZ1bmN0aW9uXCIgJiYgYiAhPT0gbnVsbClcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDbGFzcyBleHRlbmRzIHZhbHVlIFwiICsgU3RyaW5nKGIpICsgXCIgaXMgbm90IGEgY29uc3RydWN0b3Igb3IgbnVsbFwiKTtcbiAgICAgICAgZXh0ZW5kU3RhdGljcyhkLCBiKTtcbiAgICAgICAgZnVuY3Rpb24gX18oKSB7IHRoaXMuY29uc3RydWN0b3IgPSBkOyB9XG4gICAgICAgIGQucHJvdG90eXBlID0gYiA9PT0gbnVsbCA/IE9iamVjdC5jcmVhdGUoYikgOiAoX18ucHJvdG90eXBlID0gYi5wcm90b3R5cGUsIG5ldyBfXygpKTtcbiAgICB9O1xufSkoKTtcbnZhciBfX2ltcG9ydERlZmF1bHQgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0RGVmYXVsdCkgfHwgZnVuY3Rpb24gKG1vZCkge1xuICAgIHJldHVybiAobW9kICYmIG1vZC5fX2VzTW9kdWxlKSA/IG1vZCA6IHsgXCJkZWZhdWx0XCI6IG1vZCB9O1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbnZhciBiaXRtYXBfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9iaXRtYXBcIikpO1xudmFyIFNwcml0ZSA9IC8qKiBAY2xhc3MgKi8gKGZ1bmN0aW9uIChfc3VwZXIpIHtcbiAgICBfX2V4dGVuZHMoU3ByaXRlLCBfc3VwZXIpO1xuICAgIGZ1bmN0aW9uIFNwcml0ZShmcmFtZXMsIG9wdGlvbnMpIHtcbiAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgaWYgKGZyYW1lcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcignU3ByaXRlIHJlcXVpcmVzIGF0IGxlYXN0IG9uZSBmcmFtZScpO1xuICAgICAgICB9XG4gICAgICAgIG9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuICAgICAgICB2YXIgZnJhbWVSYXRlID0gb3B0aW9ucy5mcmFtZVJhdGUgPT09IHVuZGVmaW5lZCA/IDEyIDogb3B0aW9ucy5mcmFtZVJhdGU7XG4gICAgICAgIGlmICghKGZyYW1lUmF0ZSA+IDApIHx8ICFpc0Zpbml0ZShmcmFtZVJhdGUpKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ1Nwcml0ZSBmcmFtZVJhdGUgbXVzdCBiZSBwb3NpdGl2ZScpO1xuICAgICAgICB9XG4gICAgICAgIHZhciBsb29wID0gb3B0aW9ucy5sb29wID09PSB1bmRlZmluZWQgPyB0cnVlIDogb3B0aW9ucy5sb29wO1xuICAgICAgICBfdGhpcyA9IF9zdXBlci5jYWxsKHRoaXMsIGZyYW1lc1swXSkgfHwgdGhpcztcbiAgICAgICAgX3RoaXMuZnJhbWVzID0gZnJhbWVzO1xuICAgICAgICBfdGhpcy5mcmFtZVJhdGUgPSBmcmFtZVJhdGU7XG4gICAgICAgIF90aGlzLmxvb3AgPSBsb29wO1xuICAgICAgICBfdGhpcy5jdXJyZW50RnJhbWUgPSAwO1xuICAgICAgICBfdGhpcy5wbGF5aW5nID0gZmFsc2U7XG4gICAgICAgIF90aGlzLl9lbGFwc2VkID0gMDtcbiAgICAgICAgcmV0dXJuIF90aGlzO1xuICAgIH1cbiAgICBTcHJpdGUucHJvdG90eXBlLnBsYXkgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHRoaXMucGxheWluZyA9IHRydWU7XG4gICAgfTtcbiAgICBTcHJpdGUucHJvdG90eXBlLnBhdXNlID0gZnVuY3Rpb24gKCkge1xuICAgICAgICB0aGlzLnBsYXlpbmcgPSBmYWxzZTtcbiAgICB9O1xuICAgIFNwcml0ZS5wcm90b3R5cGUuc3RvcCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdGhpcy5wbGF5aW5nID0gZmFsc2U7XG4gICAgICAgIHRoaXMuY3VycmVudEZyYW1lID0gMDtcbiAgICAgICAgdGhpcy5fZWxhcHNlZCA9IDA7XG4gICAgICAgIHRoaXMuX2FwcGx5RnJhbWUoKTtcbiAgICB9O1xuICAgIFNwcml0ZS5wcm90b3R5cGUuZ290b0FuZFN0b3AgPSBmdW5jdGlvbiAoaW5kZXgpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBpbmRleCAhPT0gJ251bWJlcicgfHxcbiAgICAgICAgICAgICFpc0Zpbml0ZShpbmRleCkgfHxcbiAgICAgICAgICAgIE1hdGguZmxvb3IoaW5kZXgpICE9PSBpbmRleCB8fFxuICAgICAgICAgICAgaW5kZXggPCAwIHx8XG4gICAgICAgICAgICBpbmRleCA+PSB0aGlzLmZyYW1lcy5sZW5ndGgpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcignU3ByaXRlIGZyYW1lIGluZGV4IG91dCBvZiByYW5nZScpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucGxheWluZyA9IGZhbHNlO1xuICAgICAgICB0aGlzLmN1cnJlbnRGcmFtZSA9IGluZGV4O1xuICAgICAgICB0aGlzLl9lbGFwc2VkID0gMDtcbiAgICAgICAgdGhpcy5fYXBwbHlGcmFtZSgpO1xuICAgIH07XG4gICAgU3ByaXRlLnByb3RvdHlwZS51cGRhdGUgPSBmdW5jdGlvbiAoZHQpIHtcbiAgICAgICAgaWYgKCF0aGlzLnBsYXlpbmcgfHwgIShkdCA+IDApKVxuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB2YXIgdG90YWwgPSB0aGlzLl9lbGFwc2VkICsgZHQ7XG4gICAgICAgIHZhciBmcmFtZUR1cmF0aW9uID0gMTAwMCAvIHRoaXMuZnJhbWVSYXRlO1xuICAgICAgICB2YXIgc3RlcHMgPSBNYXRoLmZsb29yKHRvdGFsIC8gZnJhbWVEdXJhdGlvbik7XG4gICAgICAgIHZhciBlbGFwc2VkID0gdG90YWwgLSBzdGVwcyAqIGZyYW1lRHVyYXRpb247XG4gICAgICAgIHZhciBsYXN0RnJhbWUgPSB0aGlzLmZyYW1lcy5sZW5ndGggLSAxO1xuICAgICAgICB2YXIgcHJldmlvdXNGcmFtZSA9IHRoaXMuY3VycmVudEZyYW1lO1xuICAgICAgICBpZiAodGhpcy5sb29wKSB7XG4gICAgICAgICAgICB0aGlzLl9lbGFwc2VkID0gZWxhcHNlZDtcbiAgICAgICAgICAgIHRoaXMuY3VycmVudEZyYW1lID0gKHRoaXMuY3VycmVudEZyYW1lICsgc3RlcHMpICUgdGhpcy5mcmFtZXMubGVuZ3RoO1xuICAgICAgICB9XG4gICAgICAgIGVsc2UgaWYgKHN0ZXBzID49IHRoaXMuZnJhbWVzLmxlbmd0aCAtIHRoaXMuY3VycmVudEZyYW1lKSB7XG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRGcmFtZSA9IGxhc3RGcmFtZTtcbiAgICAgICAgICAgIHRoaXMuX2VsYXBzZWQgPSAwO1xuICAgICAgICAgICAgdGhpcy5wbGF5aW5nID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICB0aGlzLl9lbGFwc2VkID0gZWxhcHNlZDtcbiAgICAgICAgICAgIHRoaXMuY3VycmVudEZyYW1lICs9IHN0ZXBzO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmN1cnJlbnRGcmFtZSAhPT0gcHJldmlvdXNGcmFtZSkge1xuICAgICAgICAgICAgdGhpcy5fYXBwbHlGcmFtZSgpO1xuICAgICAgICB9XG4gICAgfTtcbiAgICBTcHJpdGUucHJvdG90eXBlLl9hcHBseUZyYW1lID0gZnVuY3Rpb24gKCkge1xuICAgICAgICB2YXIgZnJhbWUgPSB0aGlzLmZyYW1lc1t0aGlzLmN1cnJlbnRGcmFtZV07XG4gICAgICAgIHRoaXMuaW1nID0gZnJhbWU7XG4gICAgICAgIGlmICh0aGlzLnJlY3QpIHtcbiAgICAgICAgICAgIHRoaXMucmVjdFswXSA9IDA7XG4gICAgICAgICAgICB0aGlzLnJlY3RbMV0gPSAwO1xuICAgICAgICAgICAgdGhpcy5yZWN0WzJdID0gZnJhbWUud2lkdGg7XG4gICAgICAgICAgICB0aGlzLnJlY3RbM10gPSBmcmFtZS5oZWlnaHQ7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnJlY3QgPSBbMCwgMCwgZnJhbWUud2lkdGgsIGZyYW1lLmhlaWdodF07XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy53aWR0aCA9IGZyYW1lLndpZHRoO1xuICAgICAgICB0aGlzLmhlaWdodCA9IGZyYW1lLmhlaWdodDtcbiAgICB9O1xuICAgIHJldHVybiBTcHJpdGU7XG59KGJpdG1hcF8xLmRlZmF1bHQpKTtcbmV4cG9ydHMuZGVmYXVsdCA9IFNwcml0ZTtcbiIsIlwidXNlIHN0cmljdFwiO1xudmFyIF9fZXh0ZW5kcyA9ICh0aGlzICYmIHRoaXMuX19leHRlbmRzKSB8fCAoZnVuY3Rpb24gKCkge1xuICAgIHZhciBleHRlbmRTdGF0aWNzID0gZnVuY3Rpb24gKGQsIGIpIHtcbiAgICAgICAgZXh0ZW5kU3RhdGljcyA9IE9iamVjdC5zZXRQcm90b3R5cGVPZiB8fFxuICAgICAgICAgICAgKHsgX19wcm90b19fOiBbXSB9IGluc3RhbmNlb2YgQXJyYXkgJiYgZnVuY3Rpb24gKGQsIGIpIHsgZC5fX3Byb3RvX18gPSBiOyB9KSB8fFxuICAgICAgICAgICAgZnVuY3Rpb24gKGQsIGIpIHsgZm9yICh2YXIgcCBpbiBiKSBpZiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGIsIHApKSBkW3BdID0gYltwXTsgfTtcbiAgICAgICAgcmV0dXJuIGV4dGVuZFN0YXRpY3MoZCwgYik7XG4gICAgfTtcbiAgICByZXR1cm4gZnVuY3Rpb24gKGQsIGIpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBiICE9PSBcImZ1bmN0aW9uXCIgJiYgYiAhPT0gbnVsbClcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDbGFzcyBleHRlbmRzIHZhbHVlIFwiICsgU3RyaW5nKGIpICsgXCIgaXMgbm90IGEgY29uc3RydWN0b3Igb3IgbnVsbFwiKTtcbiAgICAgICAgZXh0ZW5kU3RhdGljcyhkLCBiKTtcbiAgICAgICAgZnVuY3Rpb24gX18oKSB7IHRoaXMuY29uc3RydWN0b3IgPSBkOyB9XG4gICAgICAgIGQucHJvdG90eXBlID0gYiA9PT0gbnVsbCA/IE9iamVjdC5jcmVhdGUoYikgOiAoX18ucHJvdG90eXBlID0gYi5wcm90b3R5cGUsIG5ldyBfXygpKTtcbiAgICB9O1xufSkoKTtcbnZhciBfX2ltcG9ydERlZmF1bHQgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0RGVmYXVsdCkgfHwgZnVuY3Rpb24gKG1vZCkge1xuICAgIHJldHVybiAobW9kICYmIG1vZC5fX2VzTW9kdWxlKSA/IG1vZCA6IHsgXCJkZWZhdWx0XCI6IG1vZCB9O1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbnZhciBncm91cF8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCIuL2dyb3VwXCIpKTtcbnZhciBzcHJpdGVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9zcHJpdGVcIikpO1xudmFyIGluZGV4XzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcIi4uL3JlbmRlci9pbmRleFwiKSk7XG52YXIgZXZlbnRfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi4vZXZlbnQvZXZlbnRcIikpO1xudmFyIGVudl8xID0gcmVxdWlyZShcIi4uL3V0aWxzL2VudlwiKTtcbnZhciBjYW5jZWxTb3VyY2VzID0gW107XG5mdW5jdGlvbiB1cGRhdGVQbGF5aW5nU3ByaXRlcyhub2RlLCBkdCkge1xuICAgIGlmIChub2RlIGluc3RhbmNlb2Ygc3ByaXRlXzEuZGVmYXVsdCAmJiBub2RlLnBsYXlpbmcpIHtcbiAgICAgICAgbm9kZS51cGRhdGUoZHQpO1xuICAgIH1cbiAgICB2YXIgY2hpbGRyZW4gPSBub2RlLmNoaWxkcmVuO1xuICAgIGlmIChjaGlsZHJlbikge1xuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGNoaWxkcmVuLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICB1cGRhdGVQbGF5aW5nU3ByaXRlcyhjaGlsZHJlbltpXSwgZHQpO1xuICAgICAgICB9XG4gICAgfVxufVxudmFyIFN0YWdlID0gLyoqIEBjbGFzcyAqLyAoZnVuY3Rpb24gKF9zdXBlcikge1xuICAgIF9fZXh0ZW5kcyhTdGFnZSwgX3N1cGVyKTtcbiAgICBmdW5jdGlvbiBTdGFnZShjb250YWluZXIsIHdpZHRoLCBoZWlnaHQpIHtcbiAgICAgICAgdmFyIF90aGlzID0gX3N1cGVyLmNhbGwodGhpcykgfHwgdGhpcztcbiAgICAgICAgX3RoaXMuY29udGFpbmVyID0gY29udGFpbmVyO1xuICAgICAgICBfdGhpcy53aWR0aCA9IHdpZHRoO1xuICAgICAgICBfdGhpcy5oZWlnaHQgPSBoZWlnaHQ7XG4gICAgICAgIHZhciBjdHggPSBjb250YWluZXIuZ2V0Q29udGV4dCgnMmQnKTtcbiAgICAgICAgdmFyIGRwciA9ICgwLCBlbnZfMS5nZXREZXZpY2VQaXhlbFJhdGlvKSgpO1xuICAgICAgICBjb250YWluZXIud2lkdGggPSB3aWR0aCAqIGRwcjtcbiAgICAgICAgY29udGFpbmVyLmhlaWdodCA9IGhlaWdodCAqIGRwcjtcbiAgICAgICAgY3R4LnNjYWxlKGRwciwgZHByKTtcbiAgICAgICAgX3RoaXMuZHByID0gZHByO1xuICAgICAgICBfdGhpcy5jdHggPSBjdHg7XG4gICAgICAgIF90aGlzLnJlbmRlciA9IG5ldyBpbmRleF8xLmRlZmF1bHQoY3R4LCBjb250YWluZXIud2lkdGgsIGNvbnRhaW5lci5oZWlnaHQpO1xuICAgICAgICBfdGhpcy5oaXRDdHggPSBudWxsO1xuICAgICAgICBfdGhpcy50b3VjaE9iamVjdCA9IG51bGw7XG4gICAgICAgIF90aGlzLl9fX2luc3RhbmNlb2YgPSAnU3RhZ2UnO1xuICAgICAgICBfdGhpcy5fcmFmSWQgPSBudWxsO1xuICAgICAgICBfdGhpcy5fbGFzdFRpbWUgPSBudWxsO1xuICAgICAgICBfdGhpcy5oaXRDdHggPSAoMCwgZW52XzEuY3JlYXRlT2Zmc2NyZWVuSGl0Q29udGV4dCkod2lkdGgsIGhlaWdodCk7XG4gICAgICAgIHJldHVybiBfdGhpcztcbiAgICB9XG4gICAgU3RhZ2UucHJvdG90eXBlLnVwZGF0ZSA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdGhpcy5yZW5kZXIudXBkYXRlKHRoaXMpO1xuICAgIH07XG4gICAgU3RhZ2UucHJvdG90eXBlLnNldEhpdENhbnZhcyA9IGZ1bmN0aW9uIChoaXRDYW52YXMpIHtcbiAgICAgICAgdmFyIGhpdEN0eCA9IGhpdENhbnZhcy5nZXRDb250ZXh0KCcyZCcpO1xuICAgICAgICBoaXRDYW52YXMud2lkdGggPSB0aGlzLndpZHRoO1xuICAgICAgICBoaXRDYW52YXMuaGVpZ2h0ID0gdGhpcy5oZWlnaHQ7XG4gICAgICAgIHRoaXMuaGl0Q3R4ID0gaGl0Q3R4O1xuICAgIH07XG4gICAgU3RhZ2UucHJvdG90eXBlLmdldFRleHRXaWR0aCA9IGZ1bmN0aW9uICh0ZXh0LCBmb250KSB7XG4gICAgICAgIHRoaXMuY3R4LmZvbnQgPSBmb250O1xuICAgICAgICByZXR1cm4gdGhpcy5jdHgubWVhc3VyZVRleHQodGV4dCkud2lkdGg7XG4gICAgfTtcbiAgICBTdGFnZS5wcm90b3R5cGUubG9hZEltYWdlID0gZnVuY3Rpb24gKHVybCkge1xuICAgICAgICB2YXIgY2FudmFzID0gdGhpcy5jb250YWluZXI7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgICB2YXIgaW1hZ2UgPSAoMCwgZW52XzEuY3JlYXRlQ2FudmFzSW1hZ2UpKGNhbnZhcyk7XG4gICAgICAgICAgICBpbWFnZS5vbmxvYWQgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgcmVzb2x2ZShpbWFnZSk7XG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgaW1hZ2Uub25lcnJvciA9IGZ1bmN0aW9uIChlcnJvcikge1xuICAgICAgICAgICAgICAgIHJlamVjdChlcnJvcik7XG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgaW1hZ2Uuc3JjID0gdXJsO1xuICAgICAgICB9KTtcbiAgICB9O1xuICAgIFN0YWdlLnByb3RvdHlwZS50b3VjaFN0YXJ0SGFuZGxlciA9IGZ1bmN0aW9uIChldnQpIHtcbiAgICAgICAgdmFyIHAxID0gKDAsIGVudl8xLmdldFRvdWNoUG9zaXRpb24pKGV2dC50b3VjaGVzWzBdLCB0aGlzLmNvbnRhaW5lcik7XG4gICAgICAgIGV2dC5zdGFnZVggPSBNYXRoLnJvdW5kKHAxLngpO1xuICAgICAgICBldnQuc3RhZ2VZID0gTWF0aC5yb3VuZChwMS55KTtcbiAgICAgICAgdmFyIG9iaiA9IHRoaXMuZ2V0T2JqZWN0VW5kZXJQb2ludChldnQpO1xuICAgICAgICB0aGlzLnRvdWNoT2JqZWN0ID0gb2JqO1xuICAgICAgICB0aGlzLl9tb3VzZURvd25YID0gZXZ0LnN0YWdlWDtcbiAgICAgICAgdGhpcy5fbW91c2VEb3duWSA9IGV2dC5zdGFnZVk7XG4gICAgICAgIHRoaXMucHJlU3RhZ2VYID0gZXZ0LnN0YWdlWDtcbiAgICAgICAgdGhpcy5wcmVTdGFnZVkgPSBldnQuc3RhZ2VZO1xuICAgICAgICB0aGlzLl9fZGlzcGF0Y2hFdmVudChvYmosIGV2dCk7XG4gICAgfTtcbiAgICBTdGFnZS5wcm90b3R5cGUudG91Y2hNb3ZlSGFuZGxlciA9IGZ1bmN0aW9uIChldnQpIHtcbiAgICAgICAgdmFyIHAxID0gKDAsIGVudl8xLmdldFRvdWNoUG9zaXRpb24pKGV2dC50b3VjaGVzWzBdLCB0aGlzLmNvbnRhaW5lcik7XG4gICAgICAgIHZhciB0b3VjaGVzTGVuZ3RoID0gZXZ0LnRvdWNoZXMubGVuZ3RoO1xuICAgICAgICBldnQuc3RhZ2VYID0gTWF0aC5yb3VuZChwMS54KTtcbiAgICAgICAgZXZ0LnN0YWdlWSA9IE1hdGgucm91bmQocDEueSk7XG4gICAgICAgIHZhciBtb2NrRXZ0ID0gbmV3IGV2ZW50XzEuZGVmYXVsdCgpO1xuICAgICAgICBtb2NrRXZ0LnN0YWdlWCA9IGV2dC5zdGFnZVg7XG4gICAgICAgIG1vY2tFdnQuc3RhZ2VZID0gZXZ0LnN0YWdlWTtcbiAgICAgICAgbW9ja0V2dC5vcmlnaW5hbEV2ZW50ID0gZXZ0O1xuICAgICAgICBpZiAodGhpcy50b3VjaE9iamVjdCAmJiB0b3VjaGVzTGVuZ3RoID09PSAxKSB7XG4gICAgICAgICAgICBtb2NrRXZ0LnR5cGUgPSAnZHJhZyc7XG4gICAgICAgICAgICBtb2NrRXZ0LmR4ID0gbW9ja0V2dC5zdGFnZVggLSB0aGlzLnByZVN0YWdlWDtcbiAgICAgICAgICAgIG1vY2tFdnQuZHkgPSBtb2NrRXZ0LnN0YWdlWSAtIHRoaXMucHJlU3RhZ2VZO1xuICAgICAgICAgICAgdGhpcy5wcmVTdGFnZVggPSBtb2NrRXZ0LnN0YWdlWDtcbiAgICAgICAgICAgIHRoaXMucHJlU3RhZ2VZID0gbW9ja0V2dC5zdGFnZVk7XG4gICAgICAgICAgICB0aGlzLnRvdWNoT2JqZWN0LmRpc3BhdGNoRXZlbnQobW9ja0V2dCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5fX2Rpc3BhdGNoRXZlbnQodGhpcy50b3VjaE9iamVjdCwgZXZ0KTtcbiAgICB9O1xuICAgIFN0YWdlLnByb3RvdHlwZS50b3VjaEVuZEhhbmRsZXIgPSBmdW5jdGlvbiAoZXZ0KSB7XG4gICAgICAgIHZhciBwMSA9ICgwLCBlbnZfMS5nZXRUb3VjaFBvc2l0aW9uKShldnQuY2hhbmdlZFRvdWNoZXNbMF0sIHRoaXMuY29udGFpbmVyKTtcbiAgICAgICAgZXZ0LnN0YWdlWCA9IE1hdGgucm91bmQocDEueCk7XG4gICAgICAgIGV2dC5zdGFnZVkgPSBNYXRoLnJvdW5kKHAxLnkpO1xuICAgICAgICB2YXIgb2JqID0gdGhpcy5nZXRPYmplY3RVbmRlclBvaW50KGV2dCk7XG4gICAgICAgIHRoaXMuX21vdXNlVXBYID0gZXZ0LnN0YWdlWDtcbiAgICAgICAgdGhpcy5fbW91c2VVcFkgPSBldnQuc3RhZ2VZO1xuICAgICAgICB0aGlzLl9fZGlzcGF0Y2hFdmVudCh0aGlzLnRvdWNoT2JqZWN0LCBldnQpO1xuICAgICAgICB0aGlzLnRvdWNoT2JqZWN0ID0gbnVsbDtcbiAgICAgICAgdGhpcy5wcmVTdGFnZVggPSBudWxsO1xuICAgICAgICB0aGlzLnByZVN0YWdlWSA9IG51bGw7XG4gICAgICAgIGlmIChvYmogJiZcbiAgICAgICAgICAgIE1hdGguYWJzKHRoaXMuX21vdXNlRG93blggLSB0aGlzLl9tb3VzZVVwWCkgPCAxMCAmJlxuICAgICAgICAgICAgTWF0aC5hYnModGhpcy5fbW91c2VEb3duWSAtIHRoaXMuX21vdXNlVXBZKSA8IDEwKSB7XG4gICAgICAgICAgICB2YXIgbW9ja0V2dCA9IG5ldyBldmVudF8xLmRlZmF1bHQoKTtcbiAgICAgICAgICAgIG1vY2tFdnQuc3RhZ2VYID0gZXZ0LnN0YWdlWDtcbiAgICAgICAgICAgIG1vY2tFdnQuc3RhZ2VZID0gZXZ0LnN0YWdlWTtcbiAgICAgICAgICAgIG1vY2tFdnQub3JpZ2luYWxFdmVudCA9IGV2dDtcbiAgICAgICAgICAgIG1vY2tFdnQudHlwZSA9ICd0YXAnO1xuICAgICAgICAgICAgb2JqLmRpc3BhdGNoRXZlbnQobW9ja0V2dCk7XG4gICAgICAgIH1cbiAgICB9O1xuICAgIFN0YWdlLnByb3RvdHlwZS5nZXRPYmplY3RVbmRlclBvaW50ID0gZnVuY3Rpb24gKGV2dCkge1xuICAgICAgICB2YXIgeCA9IGV2dC5zdGFnZVg7XG4gICAgICAgIHZhciB5ID0gZXZ0LnN0YWdlWTtcbiAgICAgICAgcmV0dXJuIHRoaXMuX2dldE9iamVjdHNVbmRlclBvaW50KHgsIHksIHRoaXMuaGl0Q3R4KSB8fCB0aGlzO1xuICAgIH07XG4gICAgU3RhZ2UucHJvdG90eXBlLl9fZGlzcGF0Y2hFdmVudCA9IGZ1bmN0aW9uIChvYmosIGV2dCkge1xuICAgICAgICBpZiAoIW9iailcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgdmFyIG1vY2tFdnQgPSBuZXcgZXZlbnRfMS5kZWZhdWx0KCk7XG4gICAgICAgIG1vY2tFdnQuc3RhZ2VYID0gZXZ0LnN0YWdlWDtcbiAgICAgICAgbW9ja0V2dC5zdGFnZVkgPSBldnQuc3RhZ2VZO1xuICAgICAgICBtb2NrRXZ0Lm9yaWdpbmFsRXZlbnQgPSBldnQ7XG4gICAgICAgIG1vY2tFdnQudHlwZSA9IGV2dC50eXBlO1xuICAgICAgICBvYmouZGlzcGF0Y2hFdmVudChtb2NrRXZ0KTtcbiAgICB9O1xuICAgIFN0YWdlLnByb3RvdHlwZS5zdGFydCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgaWYgKHRoaXMuX3JhZklkICE9PSBudWxsKVxuICAgICAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgICAgIHZhciBsb29wU291cmNlID0gKDAsIGVudl8xLnJlc29sdmVGcmFtZUxvb3ApKHRoaXMuY29udGFpbmVyKTtcbiAgICAgICAgaWYgKCFsb29wU291cmNlKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ1N0YWdlLnN0YXJ0IHJlcXVpcmVzIGNvbnRhaW5lci5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUgYW5kIGNvbnRhaW5lci5jYW5jZWxBbmltYXRpb25GcmFtZSAob3IgZ2xvYmFsIHJlcXVlc3RBbmltYXRpb25GcmFtZSBhbmQgY2FuY2VsQW5pbWF0aW9uRnJhbWUpJyk7XG4gICAgICAgIH1cbiAgICAgICAgZm9yICh2YXIgaSA9IGNhbmNlbFNvdXJjZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgICAgICAgIGlmIChjYW5jZWxTb3VyY2VzW2ldLnN0YWdlID09PSB0aGlzKVxuICAgICAgICAgICAgICAgIGNhbmNlbFNvdXJjZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICB9XG4gICAgICAgIGNhbmNlbFNvdXJjZXMucHVzaCh7IHN0YWdlOiB0aGlzLCBjYW5jZWw6IGxvb3BTb3VyY2UuY2FuY2VsIH0pO1xuICAgICAgICB0aGlzLl9sYXN0VGltZSA9IG51bGw7XG4gICAgICAgIHZhciBsb29wID0gZnVuY3Rpb24gKHRpbWVzdGFtcCkge1xuICAgICAgICAgICAgdmFyIGN1cnJlbnRJZCA9IF90aGlzLl9yYWZJZDtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgdmFyIG5vdyA9IHR5cGVvZiB0aW1lc3RhbXAgPT09ICdudW1iZXInID8gdGltZXN0YW1wIDogRGF0ZS5ub3coKTtcbiAgICAgICAgICAgICAgICB2YXIgZHQgPSAwO1xuICAgICAgICAgICAgICAgIGlmIChfdGhpcy5fbGFzdFRpbWUgIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICAgICAgZHQgPSBub3cgLSBfdGhpcy5fbGFzdFRpbWU7XG4gICAgICAgICAgICAgICAgICAgIGlmIChkdCA+IDEwMClcbiAgICAgICAgICAgICAgICAgICAgICAgIGR0ID0gMTAwO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBfdGhpcy5fbGFzdFRpbWUgPSBub3c7XG4gICAgICAgICAgICAgICAgaWYgKGR0ID4gMCkge1xuICAgICAgICAgICAgICAgICAgICB1cGRhdGVQbGF5aW5nU3ByaXRlcyhfdGhpcywgZHQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBfdGhpcy51cGRhdGUoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGZpbmFsbHkge1xuICAgICAgICAgICAgICAgIGlmIChfdGhpcy5fcmFmSWQgPT09IGN1cnJlbnRJZCkge1xuICAgICAgICAgICAgICAgICAgICBfdGhpcy5fcmFmSWQgPSBsb29wU291cmNlLnJlcXVlc3QobG9vcCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9O1xuICAgICAgICB0aGlzLl9yYWZJZCA9IGxvb3BTb3VyY2UucmVxdWVzdChsb29wKTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfTtcbiAgICBTdGFnZS5wcm90b3R5cGUuc3RvcCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgaWYgKHRoaXMuX3JhZklkICE9PSBudWxsKSB7XG4gICAgICAgICAgICB2YXIgaWQgPSB0aGlzLl9yYWZJZDtcbiAgICAgICAgICAgIHZhciBjYW5jZWwgPSBudWxsO1xuICAgICAgICAgICAgdmFyIGluZGV4ID0gLTE7XG4gICAgICAgICAgICBmb3IgKHZhciBpID0gY2FuY2VsU291cmNlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgICAgICAgICAgIGlmIChjYW5jZWxTb3VyY2VzW2ldLnN0YWdlID09PSB0aGlzKSB7XG4gICAgICAgICAgICAgICAgICAgIGNhbmNlbCA9IGNhbmNlbFNvdXJjZXNbaV0uY2FuY2VsO1xuICAgICAgICAgICAgICAgICAgICBpbmRleCA9IGk7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjYW5jZWwpIHtcbiAgICAgICAgICAgICAgICBjYW5jZWwoaWQpO1xuICAgICAgICAgICAgICAgIGNhbmNlbFNvdXJjZXMuc3BsaWNlKGluZGV4LCAxKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgIHZhciBsb29wU291cmNlID0gKDAsIGVudl8xLnJlc29sdmVGcmFtZUxvb3ApKHRoaXMuY29udGFpbmVyKTtcbiAgICAgICAgICAgICAgICBpZiAobG9vcFNvdXJjZSlcbiAgICAgICAgICAgICAgICAgICAgbG9vcFNvdXJjZS5jYW5jZWwoaWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5fcmFmSWQgPSBudWxsO1xuICAgICAgICAgICAgdGhpcy5fbGFzdFRpbWUgPSBudWxsO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH07XG4gICAgU3RhZ2UucHJvdG90eXBlLmRlc3Ryb3kgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHRoaXMuc3RvcCgpO1xuICAgICAgICB0aGlzLmhpdEN0eCA9IG51bGw7XG4gICAgICAgIF9zdXBlci5wcm90b3R5cGUuZGVzdHJveS5jYWxsKHRoaXMpO1xuICAgIH07XG4gICAgcmV0dXJuIFN0YWdlO1xufShncm91cF8xLmRlZmF1bHQpKTtcbmV4cG9ydHMuZGVmYXVsdCA9IFN0YWdlO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19leHRlbmRzID0gKHRoaXMgJiYgdGhpcy5fX2V4dGVuZHMpIHx8IChmdW5jdGlvbiAoKSB7XG4gICAgdmFyIGV4dGVuZFN0YXRpY3MgPSBmdW5jdGlvbiAoZCwgYikge1xuICAgICAgICBleHRlbmRTdGF0aWNzID0gT2JqZWN0LnNldFByb3RvdHlwZU9mIHx8XG4gICAgICAgICAgICAoeyBfX3Byb3RvX186IFtdIH0gaW5zdGFuY2VvZiBBcnJheSAmJiBmdW5jdGlvbiAoZCwgYikgeyBkLl9fcHJvdG9fXyA9IGI7IH0pIHx8XG4gICAgICAgICAgICBmdW5jdGlvbiAoZCwgYikgeyBmb3IgKHZhciBwIGluIGIpIGlmIChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwoYiwgcCkpIGRbcF0gPSBiW3BdOyB9O1xuICAgICAgICByZXR1cm4gZXh0ZW5kU3RhdGljcyhkLCBiKTtcbiAgICB9O1xuICAgIHJldHVybiBmdW5jdGlvbiAoZCwgYikge1xuICAgICAgICBpZiAodHlwZW9mIGIgIT09IFwiZnVuY3Rpb25cIiAmJiBiICE9PSBudWxsKVxuICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNsYXNzIGV4dGVuZHMgdmFsdWUgXCIgKyBTdHJpbmcoYikgKyBcIiBpcyBub3QgYSBjb25zdHJ1Y3RvciBvciBudWxsXCIpO1xuICAgICAgICBleHRlbmRTdGF0aWNzKGQsIGIpO1xuICAgICAgICBmdW5jdGlvbiBfXygpIHsgdGhpcy5jb25zdHJ1Y3RvciA9IGQ7IH1cbiAgICAgICAgZC5wcm90b3R5cGUgPSBiID09PSBudWxsID8gT2JqZWN0LmNyZWF0ZShiKSA6IChfXy5wcm90b3R5cGUgPSBiLnByb3RvdHlwZSwgbmV3IF9fKCkpO1xuICAgIH07XG59KSgpO1xudmFyIF9faW1wb3J0RGVmYXVsdCA9ICh0aGlzICYmIHRoaXMuX19pbXBvcnREZWZhdWx0KSB8fCBmdW5jdGlvbiAobW9kKSB7XG4gICAgcmV0dXJuIChtb2QgJiYgbW9kLl9fZXNNb2R1bGUpID8gbW9kIDogeyBcImRlZmF1bHRcIjogbW9kIH07XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xudmFyIG5vZGVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiLi9ub2RlXCIpKTtcbnZhciBUZXh0ID0gLyoqIEBjbGFzcyAqLyAoZnVuY3Rpb24gKF9zdXBlcikge1xuICAgIF9fZXh0ZW5kcyhUZXh0LCBfc3VwZXIpO1xuICAgIGZ1bmN0aW9uIFRleHQodGV4dCwgb3B0aW9uKSB7XG4gICAgICAgIHZhciBfdGhpcyA9IF9zdXBlci5jYWxsKHRoaXMpIHx8IHRoaXM7XG4gICAgICAgIF90aGlzLnRleHQgPSB0ZXh0O1xuICAgICAgICBvcHRpb24gPSBvcHRpb24gfHwge307XG4gICAgICAgIF90aGlzLmZvbnQgPSBvcHRpb24uZm9udCB8fCAnMTBweCBzYW5zLXNlcmlmJztcbiAgICAgICAgX3RoaXMuY29sb3IgPSBvcHRpb24uY29sb3IgfHwgJ2JsYWNrJztcbiAgICAgICAgX3RoaXMudGV4dEFsaWduID0gb3B0aW9uLnRleHRBbGlnbiB8fCAnbGVmdCc7XG4gICAgICAgIF90aGlzLmJhc2VsaW5lID0gb3B0aW9uLmJhc2VsaW5lIHx8ICd0b3AnO1xuICAgICAgICByZXR1cm4gX3RoaXM7XG4gICAgfVxuICAgIFRleHQucHJvdG90eXBlLnJlbmRlciA9IGZ1bmN0aW9uIChjdHgpIHtcbiAgICAgICAgY3R4LmZvbnQgPSB0aGlzLmZvbnQ7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSB0aGlzLmNvbG9yO1xuICAgICAgICBjdHgudGV4dEFsaWduID0gdGhpcy50ZXh0QWxpZ247XG4gICAgICAgIGN0eC50ZXh0QmFzZWxpbmUgPSB0aGlzLmJhc2VsaW5lO1xuICAgICAgICBjdHguZmlsbFRleHQodGhpcy50ZXh0LCAwLCAwKTtcbiAgICB9O1xuICAgIHJldHVybiBUZXh0O1xufShub2RlXzEuZGVmYXVsdCkpO1xuZXhwb3J0cy5kZWZhdWx0ID0gVGV4dDtcbiIsIlwidXNlIHN0cmljdFwiO1xudmFyIF9faW1wb3J0RGVmYXVsdCA9ICh0aGlzICYmIHRoaXMuX19pbXBvcnREZWZhdWx0KSB8fCBmdW5jdGlvbiAobW9kKSB7XG4gICAgcmV0dXJuIChtb2QgJiYgbW9kLl9fZXNNb2R1bGUpID8gbW9kIDogeyBcImRlZmF1bHRcIjogbW9kIH07XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xudmFyIGdyb3VwXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcIi4uL25vZGUvZ3JvdXBcIikpO1xudmFyIG1hdHJpeDJkXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcIi4uL2dlb20vbWF0cml4MmRcIikpO1xudmFyIFJlbmRlciA9IC8qKiBAY2xhc3MgKi8gKGZ1bmN0aW9uICgpIHtcbiAgICBmdW5jdGlvbiBSZW5kZXIoY3R4LCB3aWR0aCwgaGVpZ2h0KSB7XG4gICAgICAgIHRoaXMuY3R4ID0gY3R4O1xuICAgICAgICB0aGlzLndpZHRoID0gd2lkdGg7XG4gICAgICAgIHRoaXMuaGVpZ2h0ID0gaGVpZ2h0O1xuICAgIH1cbiAgICBSZW5kZXIucHJvdG90eXBlLnVwZGF0ZSA9IGZ1bmN0aW9uIChzdGFnZSkge1xuICAgICAgICB0aGlzLmNsZWFyKHRoaXMuY3R4LCB0aGlzLndpZHRoLCB0aGlzLmhlaWdodCk7XG4gICAgICAgIHRoaXMucmVuZGVyKHRoaXMuY3R4LCBzdGFnZSk7XG4gICAgfTtcbiAgICBSZW5kZXIucHJvdG90eXBlLmNsZWFyID0gZnVuY3Rpb24gKGN0eCwgd2lkdGgsIGhlaWdodCkge1xuICAgICAgICBjdHguY2xlYXJSZWN0KDAsIDAsIHdpZHRoLCBoZWlnaHQpO1xuICAgIH07XG4gICAgUmVuZGVyLnByb3RvdHlwZS5yZW5kZXIgPSBmdW5jdGlvbiAoY3R4LCBvKSB7XG4gICAgICAgIHZhciBtdHggPSBvLl9wcm9wcy5tYXRyaXg7XG4gICAgICAgIG8uZ2V0TWF0cml4KG10eCk7XG4gICAgICAgIGlmIChvLmNoaWxkcmVuKSB7XG4gICAgICAgICAgICB2YXIgbGlzdCA9IG8uY2hpbGRyZW4uc2xpY2UoMCk7XG4gICAgICAgICAgICB2YXIgbCA9IGxpc3QubGVuZ3RoO1xuICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBsOyBpKyspIHtcbiAgICAgICAgICAgICAgICB2YXIgY2hpbGQgPSBsaXN0W2ldO1xuICAgICAgICAgICAgICAgIGlmICghY2hpbGQuaXNWaXNpYmxlKCkpIHtcbiAgICAgICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgICAgICAgICAgdGhpcy5fcmVuZGVyKGN0eCwgY2hpbGQsIG10eCk7XG4gICAgICAgICAgICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuX3JlbmRlcihjdHgsIG8sIG10eCk7XG4gICAgICAgIH1cbiAgICB9O1xuICAgIFJlbmRlci5wcm90b3R5cGUuX3JlbmRlciA9IGZ1bmN0aW9uIChjdHgsIG8sIG10eCkge1xuICAgICAgICB2YXIgbWFzayA9IG8ubWFzaztcbiAgICAgICAgaWYgKG10eCkge1xuICAgICAgICAgICAgY3R4LnRyYW5zZm9ybShtdHguYSwgbXR4LmIsIG10eC5jLCBtdHguZCwgbXR4LnR4LCBtdHgudHkpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChvLmZpeGVkKSB7XG4gICAgICAgICAgICB2YXIgcGFyZW50TXR4ID0gby5wYXJlbnQgPyBvLnBhcmVudC5nZXRDb25jYXRlbmF0ZWRNYXRyaXgobmV3IG1hdHJpeDJkXzEuZGVmYXVsdCgpKSA6IG51bGw7XG4gICAgICAgICAgICBpZiAocGFyZW50TXR4ICYmICFwYXJlbnRNdHguaXNJZGVudGl0eSgpKSB7XG4gICAgICAgICAgICAgICAgcGFyZW50TXR4LmludmVydCgpO1xuICAgICAgICAgICAgICAgIGN0eC50cmFuc2Zvcm0ocGFyZW50TXR4LmEsIHBhcmVudE10eC5iLCBwYXJlbnRNdHguYywgcGFyZW50TXR4LmQsIHBhcmVudE10eC50eCwgcGFyZW50TXR4LnR5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBtdHggPSBvLl9wcm9wcy5tYXRyaXg7XG4gICAgICAgIGlmIChtYXNrKSB7XG4gICAgICAgICAgICBtYXNrLmdldE1hdHJpeChtdHgpO1xuICAgICAgICAgICAgY3R4LnRyYW5zZm9ybShtdHguYSwgbXR4LmIsIG10eC5jLCBtdHguZCwgbXR4LnR4LCBtdHgudHkpO1xuICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgICAgbWFzay5yZW5kZXIoY3R4KTtcbiAgICAgICAgICAgIGN0eC5jbGlwKCk7XG4gICAgICAgICAgICBtdHguaW52ZXJ0KCk7XG4gICAgICAgICAgICBjdHgudHJhbnNmb3JtKG10eC5hLCBtdHguYiwgbXR4LmMsIG10eC5kLCBtdHgudHgsIG10eC50eSk7XG4gICAgICAgIH1cbiAgICAgICAgby5nZXRNYXRyaXgobXR4KTtcbiAgICAgICAgY3R4LnRyYW5zZm9ybShtdHguYSwgbXR4LmIsIG10eC5jLCBtdHguZCwgbXR4LnR4LCBtdHgudHkpO1xuICAgICAgICBjdHguZ2xvYmFsQWxwaGEgKj0gby5hbHBoYTtcbiAgICAgICAgaWYgKG8uY29tcG9zaXRlT3BlcmF0aW9uKSB7XG4gICAgICAgICAgICBjdHguZ2xvYmFsQ29tcG9zaXRlT3BlcmF0aW9uID0gby5jb21wb3NpdGVPcGVyYXRpb247XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG8uc2hhZG93KSB7XG4gICAgICAgICAgICB0aGlzLl9hcHBseVNoYWRvdyhjdHgsIG8uc2hhZG93KTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoby5maWx0ZXIpIHtcbiAgICAgICAgICAgIGN0eC5maWx0ZXIgPSBvLmZpbHRlcjtcbiAgICAgICAgfVxuICAgICAgICBpZiAobyBpbnN0YW5jZW9mIGdyb3VwXzEuZGVmYXVsdCkge1xuICAgICAgICAgICAgdmFyIGxpc3QgPSBvLmNoaWxkcmVuLnNsaWNlKDApO1xuICAgICAgICAgICAgdmFyIGwgPSBsaXN0Lmxlbmd0aDtcbiAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgbDsgaSsrKSB7XG4gICAgICAgICAgICAgICAgdmFyIGNoaWxkID0gbGlzdFtpXTtcbiAgICAgICAgICAgICAgICBpZiAoIWNoaWxkLmlzVmlzaWJsZSgpKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjdHguc2F2ZSgpO1xuICAgICAgICAgICAgICAgIHRoaXMuX3JlbmRlcihjdHgsIGNoaWxkKTtcbiAgICAgICAgICAgICAgICBjdHgucmVzdG9yZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgby5yZW5kZXIoY3R4KTtcbiAgICAgICAgfVxuICAgIH07XG4gICAgUmVuZGVyLnByb3RvdHlwZS5fYXBwbHlTaGFkb3cgPSBmdW5jdGlvbiAoY3R4LCBzaGFkb3cpIHtcbiAgICAgICAgc2hhZG93ID0gc2hhZG93O1xuICAgICAgICBjdHguc2hhZG93Q29sb3IgPSBzaGFkb3cuY29sb3I7XG4gICAgICAgIGN0eC5zaGFkb3dPZmZzZXRYID0gc2hhZG93Lm9mZnNldFg7XG4gICAgICAgIGN0eC5zaGFkb3dPZmZzZXRZID0gc2hhZG93Lm9mZnNldFk7XG4gICAgICAgIGN0eC5zaGFkb3dCbHVyID0gc2hhZG93LmJsdXI7XG4gICAgfTtcbiAgICByZXR1cm4gUmVuZGVyO1xufSgpKTtcbmV4cG9ydHMuZGVmYXVsdCA9IFJlbmRlcjtcbiIsIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5nZXREZXZpY2VQaXhlbFJhdGlvID0gZ2V0RGV2aWNlUGl4ZWxSYXRpbztcbmV4cG9ydHMuY3JlYXRlQ2FudmFzSW1hZ2UgPSBjcmVhdGVDYW52YXNJbWFnZTtcbmV4cG9ydHMuY3JlYXRlT2Zmc2NyZWVuSGl0Q29udGV4dCA9IGNyZWF0ZU9mZnNjcmVlbkhpdENvbnRleHQ7XG5leHBvcnRzLnJlc29sdmVGcmFtZUxvb3AgPSByZXNvbHZlRnJhbWVMb29wO1xuZXhwb3J0cy5nZXRUb3VjaFBvc2l0aW9uID0gZ2V0VG91Y2hQb3NpdGlvbjtcbmZ1bmN0aW9uIGdldERldmljZVBpeGVsUmF0aW8oKSB7XG4gICAgaWYgKHR5cGVvZiB3eCAhPT0gJ3VuZGVmaW5lZCcgJiYgdHlwZW9mIHd4LmdldFN5c3RlbUluZm9TeW5jID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiB3eC5nZXRTeXN0ZW1JbmZvU3luYygpLnBpeGVsUmF0aW87XG4gICAgfVxuICAgIGlmICh0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJiB3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbykge1xuICAgICAgICByZXR1cm4gd2luZG93LmRldmljZVBpeGVsUmF0aW87XG4gICAgfVxuICAgIHJldHVybiAxO1xufVxuZnVuY3Rpb24gY3JlYXRlQ2FudmFzSW1hZ2UoY2FudmFzKSB7XG4gICAgaWYgKHR5cGVvZiBjYW52YXMuY3JlYXRlSW1hZ2UgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNhbnZhcy5jcmVhdGVJbWFnZSgpO1xuICAgIH1cbiAgICBpZiAodHlwZW9mIEltYWdlID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBuZXcgSW1hZ2UoKTtcbiAgICB9XG4gICAgdGhyb3cgbmV3IEVycm9yKCdjcmVhdGVJbWFnZSByZXF1aXJlcyBjYW52YXMuY3JlYXRlSW1hZ2UoKSBvciBhIGdsb2JhbCBJbWFnZSBjb25zdHJ1Y3RvcicpO1xufVxuZnVuY3Rpb24gY3JlYXRlT2Zmc2NyZWVuSGl0Q29udGV4dCh3aWR0aCwgaGVpZ2h0KSB7XG4gICAgaWYgKHR5cGVvZiB3eCA9PT0gJ3VuZGVmaW5lZCcgfHwgdHlwZW9mIHd4LmNyZWF0ZU9mZnNjcmVlbkNhbnZhcyAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgdmFyIGNhbnZhcyA9IHd4LmNyZWF0ZU9mZnNjcmVlbkNhbnZhcyh7IHR5cGU6ICcyZCcsIHdpZHRoOiB3aWR0aCwgaGVpZ2h0OiBoZWlnaHQgfSk7XG4gICAgICAgIGlmICghY2FudmFzIHx8IHR5cGVvZiBjYW52YXMgIT09ICdvYmplY3QnIHx8IHR5cGVvZiBjYW52YXMuZ2V0Q29udGV4dCAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgIH1cbiAgICAgICAgdmFyIGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KCcyZCcpO1xuICAgICAgICByZXR1cm4gY3R4ICYmIHR5cGVvZiBjdHggPT09ICdvYmplY3QnID8gY3R4IDogbnVsbDtcbiAgICB9XG4gICAgY2F0Y2ggKF9hKSB7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbn1cbmZ1bmN0aW9uIHJlc29sdmVGcmFtZUxvb3AoY2FudmFzKSB7XG4gICAgdmFyIGNvbnRhaW5lclJlcXVlc3QgPSBjYW52YXMucmVxdWVzdEFuaW1hdGlvbkZyYW1lO1xuICAgIHZhciBjb250YWluZXJDYW5jZWwgPSBjYW52YXMuY2FuY2VsQW5pbWF0aW9uRnJhbWU7XG4gICAgaWYgKHR5cGVvZiBjb250YWluZXJSZXF1ZXN0ID09PSAnZnVuY3Rpb24nICYmIHR5cGVvZiBjb250YWluZXJDYW5jZWwgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHJlcXVlc3Q6IGZ1bmN0aW9uIChjYWxsYmFjaykge1xuICAgICAgICAgICAgICAgIHJldHVybiBjb250YWluZXJSZXF1ZXN0LmNhbGwoY2FudmFzLCBjYWxsYmFjayk7XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgY2FuY2VsOiBmdW5jdGlvbiAocmVxdWVzdElEKSB7XG4gICAgICAgICAgICAgICAgY29udGFpbmVyQ2FuY2VsLmNhbGwoY2FudmFzLCByZXF1ZXN0SUQpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9O1xuICAgIH1cbiAgICBpZiAodHlwZW9mIHJlcXVlc3RBbmltYXRpb25GcmFtZSA9PT0gJ2Z1bmN0aW9uJyAmJiB0eXBlb2YgY2FuY2VsQW5pbWF0aW9uRnJhbWUgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHJlcXVlc3Q6IGZ1bmN0aW9uIChjYWxsYmFjaykge1xuICAgICAgICAgICAgICAgIHJldHVybiByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoY2FsbGJhY2spO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGNhbmNlbDogZnVuY3Rpb24gKHJlcXVlc3RJRCkge1xuICAgICAgICAgICAgICAgIGNhbmNlbEFuaW1hdGlvbkZyYW1lKHJlcXVlc3RJRCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xufVxuZnVuY3Rpb24gZ2V0VG91Y2hQb3NpdGlvbihwb2ludCwgY2FudmFzKSB7XG4gICAgaWYgKHR5cGVvZiBwb2ludC54ID09PSAnbnVtYmVyJyAmJiB0eXBlb2YgcG9pbnQueSA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgcmV0dXJuIHsgeDogcG9pbnQueCwgeTogcG9pbnQueSB9O1xuICAgIH1cbiAgICBpZiAodHlwZW9mIHBvaW50LmNsaWVudFggPT09ICdudW1iZXInICYmIHR5cGVvZiBwb2ludC5jbGllbnRZID09PSAnbnVtYmVyJykge1xuICAgICAgICB2YXIgZ2V0UmVjdCA9IGNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3Q7XG4gICAgICAgIGlmICh0eXBlb2YgZ2V0UmVjdCA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgdmFyIHJlY3QgPSBnZXRSZWN0LmNhbGwoY2FudmFzKTtcbiAgICAgICAgICAgIHJldHVybiB7IHg6IHBvaW50LmNsaWVudFggLSByZWN0LmxlZnQsIHk6IHBvaW50LmNsaWVudFkgLSByZWN0LnRvcCB9O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB7IHg6IHBvaW50LmNsaWVudFgsIHk6IHBvaW50LmNsaWVudFkgfTtcbiAgICB9XG4gICAgcmV0dXJuIHBvaW50O1xufVxuIiwiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLnBhcnNlU3ZnUGF0aCA9IHBhcnNlU3ZnUGF0aDtcbnZhciBUT0tFTl9SRSA9IC9bYS16QS1aXXxbLStdPyg/OlxcZCpcXC5cXGQrfFxcZCtcXC4/XFxkKikoPzpbZUVdWy0rXT9cXGQrKT8vZztcbnZhciBBUklUWSA9IHtcbiAgICBNOiAyLFxuICAgIEw6IDIsXG4gICAgSDogMSxcbiAgICBWOiAxLFxuICAgIEM6IDYsXG4gICAgUzogNCxcbiAgICBROiA0LFxuICAgIFQ6IDIsXG4gICAgQTogNyxcbiAgICBaOiAwXG59O1xuZnVuY3Rpb24gdG9rZW5pemUoZCkge1xuICAgIHZhciBzb3VyY2UgPSBTdHJpbmcoZCA9PSBudWxsID8gJycgOiBkKTtcbiAgICB2YXIgdG9rZW5zID0gW107XG4gICAgdmFyIHBvcyA9IDA7XG4gICAgd2hpbGUgKHBvcyA8IHNvdXJjZS5sZW5ndGgpIHtcbiAgICAgICAgdmFyIGNoID0gc291cmNlW3Bvc107XG4gICAgICAgIGlmIChjaCA9PT0gJyAnIHx8IGNoID09PSAnXFx0JyB8fCBjaCA9PT0gJ1xcbicgfHwgY2ggPT09ICdcXHInIHx8IGNoID09PSAnLCcpIHtcbiAgICAgICAgICAgIHBvcysrO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgVE9LRU5fUkUubGFzdEluZGV4ID0gcG9zO1xuICAgICAgICB2YXIgbWF0Y2ggPSBUT0tFTl9SRS5leGVjKHNvdXJjZSk7XG4gICAgICAgIGlmICghbWF0Y2ggfHwgbWF0Y2guaW5kZXggIT09IHBvcylcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICBpZiAoL15bYS16QS1aXSQvLnRlc3QobWF0Y2hbMF0pKVxuICAgICAgICAgICAgdG9rZW5zLnB1c2goeyBjbWQ6IG1hdGNoWzBdIH0pO1xuICAgICAgICBlbHNlXG4gICAgICAgICAgICB0b2tlbnMucHVzaCh7IG51bTogTnVtYmVyKG1hdGNoWzBdKSB9KTtcbiAgICAgICAgcG9zID0gVE9LRU5fUkUubGFzdEluZGV4O1xuICAgIH1cbiAgICByZXR1cm4gdG9rZW5zO1xufVxuZnVuY3Rpb24gYXBwZW5kQXJjKGNtZHMsIHgxLCB5MSwgcngsIHJ5LCByb3RhdGlvbkRlZywgbGFyZ2VBcmMsIHN3ZWVwLCB4MiwgeTIpIHtcbiAgICBpZiAoeDEgPT09IHgyICYmIHkxID09PSB5MilcbiAgICAgICAgcmV0dXJuO1xuICAgIHJ4ID0gTWF0aC5hYnMocngpO1xuICAgIHJ5ID0gTWF0aC5hYnMocnkpO1xuICAgIGlmIChyeCA9PT0gMCB8fCByeSA9PT0gMCkge1xuICAgICAgICBjbWRzLnB1c2goWydsaW5lVG8nLCBbeDIsIHkyXV0pO1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIHZhciBwaGkgPSAocm90YXRpb25EZWcgKiBNYXRoLlBJKSAvIDE4MDtcbiAgICB2YXIgY29zUGhpID0gTWF0aC5jb3MocGhpKTtcbiAgICB2YXIgc2luUGhpID0gTWF0aC5zaW4ocGhpKTtcbiAgICB2YXIgZHggPSAoeDEgLSB4MikgLyAyO1xuICAgIHZhciBkeSA9ICh5MSAtIHkyKSAvIDI7XG4gICAgdmFyIHgxcCA9IGNvc1BoaSAqIGR4ICsgc2luUGhpICogZHk7XG4gICAgdmFyIHkxcCA9IC1zaW5QaGkgKiBkeCArIGNvc1BoaSAqIGR5O1xuICAgIHZhciBsYW1iZGEgPSAoeDFwICogeDFwKSAvIChyeCAqIHJ4KSArICh5MXAgKiB5MXApIC8gKHJ5ICogcnkpO1xuICAgIGlmIChsYW1iZGEgPiAxKSB7XG4gICAgICAgIHZhciBzY2FsZSA9IE1hdGguc3FydChsYW1iZGEpO1xuICAgICAgICByeCAqPSBzY2FsZTtcbiAgICAgICAgcnkgKj0gc2NhbGU7XG4gICAgfVxuICAgIHZhciBkZW5vbSA9IHJ4ICogcnggKiB5MXAgKiB5MXAgKyByeSAqIHJ5ICogeDFwICogeDFwO1xuICAgIHZhciByYXRpbyA9IE1hdGgubWF4KDAsIChyeCAqIHJ4ICogcnkgKiByeSAtIHJ4ICogcnggKiB5MXAgKiB5MXAgLSByeSAqIHJ5ICogeDFwICogeDFwKSAvIGRlbm9tKTtcbiAgICB2YXIgY29lZiA9IChsYXJnZUFyYyA9PT0gc3dlZXAgPyAtMSA6IDEpICogTWF0aC5zcXJ0KHJhdGlvKTtcbiAgICB2YXIgY3hwID0gY29lZiAqICgocnggKiB5MXApIC8gcnkpO1xuICAgIHZhciBjeXAgPSBjb2VmICogKCgtcnkgKiB4MXApIC8gcngpO1xuICAgIHZhciBjeCA9IGNvc1BoaSAqIGN4cCAtIHNpblBoaSAqIGN5cCArICh4MSArIHgyKSAvIDI7XG4gICAgdmFyIGN5ID0gc2luUGhpICogY3hwICsgY29zUGhpICogY3lwICsgKHkxICsgeTIpIC8gMjtcbiAgICB2YXIgdXggPSAoeDFwIC0gY3hwKSAvIHJ4O1xuICAgIHZhciB1eSA9ICh5MXAgLSBjeXApIC8gcnk7XG4gICAgdmFyIHZ4ID0gKC14MXAgLSBjeHApIC8gcng7XG4gICAgdmFyIHZ5ID0gKC15MXAgLSBjeXApIC8gcnk7XG4gICAgdmFyIGRvdCA9IE1hdGgubWF4KC0xLCBNYXRoLm1pbigxLCB1eCAqIHZ4ICsgdXkgKiB2eSkpO1xuICAgIHZhciBkZWx0YSA9IE1hdGguYWNvcyhkb3QpO1xuICAgIGlmICh1eCAqIHZ5IC0gdXkgKiB2eCA8IDApXG4gICAgICAgIGRlbHRhID0gLWRlbHRhO1xuICAgIGlmICghc3dlZXAgJiYgZGVsdGEgPiAwKVxuICAgICAgICBkZWx0YSAtPSAyICogTWF0aC5QSTtcbiAgICBpZiAoc3dlZXAgJiYgZGVsdGEgPCAwKVxuICAgICAgICBkZWx0YSArPSAyICogTWF0aC5QSTtcbiAgICB2YXIgc3RhcnRBbmdsZSA9IE1hdGguYXRhbjIodXksIHV4KSArIHBoaTtcbiAgICBjbWRzLnB1c2goWydhcmMnLCBbY3gsIGN5LCByeCwgc3RhcnRBbmdsZSwgc3RhcnRBbmdsZSArIGRlbHRhLCAhc3dlZXBdXSk7XG59XG5mdW5jdGlvbiBwYXJzZVN2Z1BhdGgoZCkge1xuICAgIHZhciB0b2tlbnMgPSB0b2tlbml6ZShkKTtcbiAgICB2YXIgY21kcyA9IFtdO1xuICAgIHZhciBpbmRleCA9IDA7XG4gICAgdmFyIHggPSAwO1xuICAgIHZhciB5ID0gMDtcbiAgICB2YXIgc3RhcnRYID0gMDtcbiAgICB2YXIgc3RhcnRZID0gMDtcbiAgICB2YXIgcHJldkNtZCA9ICcnO1xuICAgIHZhciBjdWJpY0N0cmwgPSBudWxsO1xuICAgIHZhciBxdWFkQ3RybCA9IG51bGw7XG4gICAgdmFyIHBlZWtOdW1iZXIgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciB0b2sgPSB0b2tlbnNbaW5kZXhdO1xuICAgICAgICByZXR1cm4gdG9rICYmICdudW0nIGluIHRvayA/IHRvay5udW0gOiBudWxsO1xuICAgIH07XG4gICAgdmFyIHRha2VOdW1iZXIgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBuID0gcGVla051bWJlcigpO1xuICAgICAgICBpZiAobiAhPT0gbnVsbClcbiAgICAgICAgICAgIGluZGV4Kys7XG4gICAgICAgIHJldHVybiBuO1xuICAgIH07XG4gICAgd2hpbGUgKGluZGV4IDwgdG9rZW5zLmxlbmd0aCkge1xuICAgICAgICB2YXIgdG9rID0gdG9rZW5zW2luZGV4XTtcbiAgICAgICAgaWYgKCEoJ2NtZCcgaW4gdG9rKSlcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB2YXIgbGV0dGVyID0gdG9rLmNtZDtcbiAgICAgICAgdmFyIHVwcGVyID0gbGV0dGVyLnRvVXBwZXJDYXNlKCk7XG4gICAgICAgIGlmICghKHVwcGVyIGluIEFSSVRZKSlcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICBpbmRleCsrO1xuICAgICAgICB2YXIgcmVsYXRpdmUgPSBsZXR0ZXIgIT09IHVwcGVyO1xuICAgICAgICB2YXIgYWN0aXZlID0gdXBwZXI7XG4gICAgICAgIHZhciBmaXJzdCA9IHRydWU7XG4gICAgICAgIHdoaWxlICh0cnVlKSB7XG4gICAgICAgICAgICB2YXIgYXJpdHkgPSBBUklUWVthY3RpdmVdO1xuICAgICAgICAgICAgaWYgKGFyaXR5ID09PSAwKSB7XG4gICAgICAgICAgICAgICAgY21kcy5wdXNoKFsnY2xvc2VQYXRoJywgW11dKTtcbiAgICAgICAgICAgICAgICB4ID0gc3RhcnRYO1xuICAgICAgICAgICAgICAgIHkgPSBzdGFydFk7XG4gICAgICAgICAgICAgICAgY3ViaWNDdHJsID0gbnVsbDtcbiAgICAgICAgICAgICAgICBxdWFkQ3RybCA9IG51bGw7XG4gICAgICAgICAgICAgICAgcHJldkNtZCA9ICdaJztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHZhciBudW1zID0gW107XG4gICAgICAgICAgICB2YXIgY29tcGxldGUgPSB0cnVlO1xuICAgICAgICAgICAgZm9yICh2YXIgayA9IDA7IGsgPCBhcml0eTsgaysrKSB7XG4gICAgICAgICAgICAgICAgdmFyIG4gPSB0YWtlTnVtYmVyKCk7XG4gICAgICAgICAgICAgICAgaWYgKG4gPT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICAgICAgY29tcGxldGUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIG51bXMucHVzaChuKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICghY29tcGxldGUpXG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB2YXIgbnggPSAwO1xuICAgICAgICAgICAgdmFyIG55ID0gMDtcbiAgICAgICAgICAgIHN3aXRjaCAoYWN0aXZlKSB7XG4gICAgICAgICAgICAgICAgY2FzZSAnTSc6XG4gICAgICAgICAgICAgICAgY2FzZSAnTCc6XG4gICAgICAgICAgICAgICAgICAgIG54ID0gcmVsYXRpdmUgPyB4ICsgbnVtc1swXSA6IG51bXNbMF07XG4gICAgICAgICAgICAgICAgICAgIG55ID0gcmVsYXRpdmUgPyB5ICsgbnVtc1sxXSA6IG51bXNbMV07XG4gICAgICAgICAgICAgICAgICAgIGNtZHMucHVzaChbYWN0aXZlID09PSAnTScgPyAnbW92ZVRvJyA6ICdsaW5lVG8nLCBbbngsIG55XV0pO1xuICAgICAgICAgICAgICAgICAgICBpZiAoYWN0aXZlID09PSAnTScpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHN0YXJ0WCA9IG54O1xuICAgICAgICAgICAgICAgICAgICAgICAgc3RhcnRZID0gbnk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgeCA9IG54O1xuICAgICAgICAgICAgICAgICAgICB5ID0gbnk7XG4gICAgICAgICAgICAgICAgICAgIGN1YmljQ3RybCA9IG51bGw7XG4gICAgICAgICAgICAgICAgICAgIHF1YWRDdHJsID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgY2FzZSAnSCc6XG4gICAgICAgICAgICAgICAgICAgIG54ID0gcmVsYXRpdmUgPyB4ICsgbnVtc1swXSA6IG51bXNbMF07XG4gICAgICAgICAgICAgICAgICAgIGNtZHMucHVzaChbJ2xpbmVUbycsIFtueCwgeV1dKTtcbiAgICAgICAgICAgICAgICAgICAgeCA9IG54O1xuICAgICAgICAgICAgICAgICAgICBjdWJpY0N0cmwgPSBudWxsO1xuICAgICAgICAgICAgICAgICAgICBxdWFkQ3RybCA9IG51bGw7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIGNhc2UgJ1YnOlxuICAgICAgICAgICAgICAgICAgICBueSA9IHJlbGF0aXZlID8geSArIG51bXNbMF0gOiBudW1zWzBdO1xuICAgICAgICAgICAgICAgICAgICBjbWRzLnB1c2goWydsaW5lVG8nLCBbeCwgbnldXSk7XG4gICAgICAgICAgICAgICAgICAgIHkgPSBueTtcbiAgICAgICAgICAgICAgICAgICAgY3ViaWNDdHJsID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgcXVhZEN0cmwgPSBudWxsO1xuICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICBjYXNlICdDJzoge1xuICAgICAgICAgICAgICAgICAgICB2YXIgYzF4ID0gcmVsYXRpdmUgPyB4ICsgbnVtc1swXSA6IG51bXNbMF07XG4gICAgICAgICAgICAgICAgICAgIHZhciBjMXkgPSByZWxhdGl2ZSA/IHkgKyBudW1zWzFdIDogbnVtc1sxXTtcbiAgICAgICAgICAgICAgICAgICAgdmFyIGMyeCA9IHJlbGF0aXZlID8geCArIG51bXNbMl0gOiBudW1zWzJdO1xuICAgICAgICAgICAgICAgICAgICB2YXIgYzJ5ID0gcmVsYXRpdmUgPyB5ICsgbnVtc1szXSA6IG51bXNbM107XG4gICAgICAgICAgICAgICAgICAgIG54ID0gcmVsYXRpdmUgPyB4ICsgbnVtc1s0XSA6IG51bXNbNF07XG4gICAgICAgICAgICAgICAgICAgIG55ID0gcmVsYXRpdmUgPyB5ICsgbnVtc1s1XSA6IG51bXNbNV07XG4gICAgICAgICAgICAgICAgICAgIGNtZHMucHVzaChbJ2JlemllckN1cnZlVG8nLCBbYzF4LCBjMXksIGMyeCwgYzJ5LCBueCwgbnldXSk7XG4gICAgICAgICAgICAgICAgICAgIGN1YmljQ3RybCA9IFtjMngsIGMyeV07XG4gICAgICAgICAgICAgICAgICAgIHF1YWRDdHJsID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgeCA9IG54O1xuICAgICAgICAgICAgICAgICAgICB5ID0gbnk7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjYXNlICdTJzoge1xuICAgICAgICAgICAgICAgICAgICB2YXIgY3ViaWMgPSBwcmV2Q21kID09PSAnQycgfHwgcHJldkNtZCA9PT0gJ1MnID8gY3ViaWNDdHJsIDogbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgdmFyIGMxeCA9IGN1YmljID8gMiAqIHggLSBjdWJpY1swXSA6IHg7XG4gICAgICAgICAgICAgICAgICAgIHZhciBjMXkgPSBjdWJpYyA/IDIgKiB5IC0gY3ViaWNbMV0gOiB5O1xuICAgICAgICAgICAgICAgICAgICB2YXIgYzJ4ID0gcmVsYXRpdmUgPyB4ICsgbnVtc1swXSA6IG51bXNbMF07XG4gICAgICAgICAgICAgICAgICAgIHZhciBjMnkgPSByZWxhdGl2ZSA/IHkgKyBudW1zWzFdIDogbnVtc1sxXTtcbiAgICAgICAgICAgICAgICAgICAgbnggPSByZWxhdGl2ZSA/IHggKyBudW1zWzJdIDogbnVtc1syXTtcbiAgICAgICAgICAgICAgICAgICAgbnkgPSByZWxhdGl2ZSA/IHkgKyBudW1zWzNdIDogbnVtc1szXTtcbiAgICAgICAgICAgICAgICAgICAgY21kcy5wdXNoKFsnYmV6aWVyQ3VydmVUbycsIFtjMXgsIGMxeSwgYzJ4LCBjMnksIG54LCBueV1dKTtcbiAgICAgICAgICAgICAgICAgICAgY3ViaWNDdHJsID0gW2MyeCwgYzJ5XTtcbiAgICAgICAgICAgICAgICAgICAgcXVhZEN0cmwgPSBudWxsO1xuICAgICAgICAgICAgICAgICAgICB4ID0gbng7XG4gICAgICAgICAgICAgICAgICAgIHkgPSBueTtcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGNhc2UgJ1EnOiB7XG4gICAgICAgICAgICAgICAgICAgIHZhciBjcHggPSByZWxhdGl2ZSA/IHggKyBudW1zWzBdIDogbnVtc1swXTtcbiAgICAgICAgICAgICAgICAgICAgdmFyIGNweSA9IHJlbGF0aXZlID8geSArIG51bXNbMV0gOiBudW1zWzFdO1xuICAgICAgICAgICAgICAgICAgICBueCA9IHJlbGF0aXZlID8geCArIG51bXNbMl0gOiBudW1zWzJdO1xuICAgICAgICAgICAgICAgICAgICBueSA9IHJlbGF0aXZlID8geSArIG51bXNbM10gOiBudW1zWzNdO1xuICAgICAgICAgICAgICAgICAgICBjbWRzLnB1c2goWydxdWFkcmF0aWNDdXJ2ZVRvJywgW2NweCwgY3B5LCBueCwgbnldXSk7XG4gICAgICAgICAgICAgICAgICAgIHF1YWRDdHJsID0gW2NweCwgY3B5XTtcbiAgICAgICAgICAgICAgICAgICAgY3ViaWNDdHJsID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgeCA9IG54O1xuICAgICAgICAgICAgICAgICAgICB5ID0gbnk7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjYXNlICdUJzoge1xuICAgICAgICAgICAgICAgICAgICB2YXIgcXVhZCA9IHByZXZDbWQgPT09ICdRJyB8fCBwcmV2Q21kID09PSAnVCcgPyBxdWFkQ3RybCA6IG51bGw7XG4gICAgICAgICAgICAgICAgICAgIHZhciBjcHggPSBxdWFkID8gMiAqIHggLSBxdWFkWzBdIDogeDtcbiAgICAgICAgICAgICAgICAgICAgdmFyIGNweSA9IHF1YWQgPyAyICogeSAtIHF1YWRbMV0gOiB5O1xuICAgICAgICAgICAgICAgICAgICBueCA9IHJlbGF0aXZlID8geCArIG51bXNbMF0gOiBudW1zWzBdO1xuICAgICAgICAgICAgICAgICAgICBueSA9IHJlbGF0aXZlID8geSArIG51bXNbMV0gOiBudW1zWzFdO1xuICAgICAgICAgICAgICAgICAgICBjbWRzLnB1c2goWydxdWFkcmF0aWNDdXJ2ZVRvJywgW2NweCwgY3B5LCBueCwgbnldXSk7XG4gICAgICAgICAgICAgICAgICAgIHF1YWRDdHJsID0gW2NweCwgY3B5XTtcbiAgICAgICAgICAgICAgICAgICAgY3ViaWNDdHJsID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgeCA9IG54O1xuICAgICAgICAgICAgICAgICAgICB5ID0gbnk7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjYXNlICdBJzoge1xuICAgICAgICAgICAgICAgICAgICBueCA9IHJlbGF0aXZlID8geCArIG51bXNbNV0gOiBudW1zWzVdO1xuICAgICAgICAgICAgICAgICAgICBueSA9IHJlbGF0aXZlID8geSArIG51bXNbNl0gOiBudW1zWzZdO1xuICAgICAgICAgICAgICAgICAgICBhcHBlbmRBcmMoY21kcywgeCwgeSwgbnVtc1swXSwgbnVtc1sxXSwgbnVtc1syXSwgbnVtc1szXSAhPT0gMCwgbnVtc1s0XSAhPT0gMCwgbngsIG55KTtcbiAgICAgICAgICAgICAgICAgICAgeCA9IG54O1xuICAgICAgICAgICAgICAgICAgICB5ID0gbnk7XG4gICAgICAgICAgICAgICAgICAgIGN1YmljQ3RybCA9IG51bGw7XG4gICAgICAgICAgICAgICAgICAgIHF1YWRDdHJsID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcHJldkNtZCA9IGFjdGl2ZS50b1VwcGVyQ2FzZSgpO1xuICAgICAgICAgICAgaWYgKGZpcnN0ICYmIGFjdGl2ZSA9PT0gJ00nKSB7XG4gICAgICAgICAgICAgICAgYWN0aXZlID0gcmVsYXRpdmUgPyAnbCcgOiAnTCc7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBmaXJzdCA9IGZhbHNlO1xuICAgICAgICAgICAgaWYgKHBlZWtOdW1iZXIoKSA9PT0gbnVsbClcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gY21kcztcbn1cbmV4cG9ydHMuZGVmYXVsdCA9IHBhcnNlU3ZnUGF0aDtcbiIsIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xudmFyIFVJRCA9IHtcbiAgICBfbmV4dElEOiAwLFxuICAgIGdldDogZnVuY3Rpb24gKCkge1xuICAgICAgICByZXR1cm4gVUlELl9uZXh0SUQrKztcbiAgICB9XG59O1xuZXhwb3J0cy5kZWZhdWx0ID0gVUlEO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLmxvYWRJbWFnZSA9IGxvYWRJbWFnZTtcbnZhciBlbnZfMSA9IHJlcXVpcmUoXCIuL2VudlwiKTtcbmZ1bmN0aW9uIGxvYWRJbWFnZSh1cmwsIGNhbnZhcykge1xuICAgIHJldHVybiBuZXcgUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgIHZhciBpbWFnZSA9ICgwLCBlbnZfMS5jcmVhdGVDYW52YXNJbWFnZSkoY2FudmFzKTtcbiAgICAgICAgaW1hZ2Uub25sb2FkID0gZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgcmVzb2x2ZShpbWFnZSk7XG4gICAgICAgIH07XG4gICAgICAgIGltYWdlLm9uZXJyb3IgPSBmdW5jdGlvbiAoZXJyb3IpIHtcbiAgICAgICAgICAgIHJlamVjdChlcnJvcik7XG4gICAgICAgIH07XG4gICAgICAgIGltYWdlLnNyYyA9IHVybDtcbiAgICB9KTtcbn1cbiIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0aWYgKCEobW9kdWxlSWQgaW4gX193ZWJwYWNrX21vZHVsZXNfXykpIHtcblx0XHRkZWxldGUgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0XHR2YXIgZSA9IG5ldyBFcnJvcihcIkNhbm5vdCBmaW5kIG1vZHVsZSAnXCIgKyBtb2R1bGVJZCArIFwiJ1wiKTtcblx0XHRlLmNvZGUgPSAnTU9EVUxFX05PVF9GT1VORCc7XG5cdFx0dGhyb3cgZTtcblx0fVxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIiIsIi8vIHN0YXJ0dXBcbi8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuLy8gVGhpcyBlbnRyeSBtb2R1bGUgaXMgcmVmZXJlbmNlZCBieSBvdGhlciBtb2R1bGVzIHNvIGl0IGNhbid0IGJlIGlubGluZWRcbmxldCBfX3dlYnBhY2tfZXhwb3J0c19fID0gX193ZWJwYWNrX3JlcXVpcmVfXyhcIi4vc3JjL2luZGV4LnRzXCIpO1xuIiwiIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9