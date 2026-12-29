export type SvgPathCommand = [string, any[]];

type Token = { cmd: string } | { num: number };

const TOKEN_RE = /[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?/g;
const ARITY: Record<string, number> = {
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

function tokenize(d: string): Token[] {
  const source = String(d == null ? '' : d);
  const tokens: Token[] = [];
  let pos = 0;
  while (pos < source.length) {
    const ch = source[pos];
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r' || ch === ',') {
      pos++;
      continue;
    }
    TOKEN_RE.lastIndex = pos;
    const match = TOKEN_RE.exec(source);
    if (!match || match.index !== pos) break;
    if (/^[a-zA-Z]$/.test(match[0])) tokens.push({ cmd: match[0] });
    else tokens.push({ num: Number(match[0]) });
    pos = TOKEN_RE.lastIndex;
  }
  return tokens;
}

function appendArc(
  cmds: SvgPathCommand[],
  x1: number,
  y1: number,
  rx: number,
  ry: number,
  rotationDeg: number,
  largeArc: boolean,
  sweep: boolean,
  x2: number,
  y2: number
): void {
  if (x1 === x2 && y1 === y2) return;
  rx = Math.abs(rx);
  ry = Math.abs(ry);
  if (rx === 0 || ry === 0) {
    cmds.push(['lineTo', [x2, y2]]);
    return;
  }
  const phi = (rotationDeg * Math.PI) / 180;
  const cosPhi = Math.cos(phi);
  const sinPhi = Math.sin(phi);
  const dx = (x1 - x2) / 2;
  const dy = (y1 - y2) / 2;
  const x1p = cosPhi * dx + sinPhi * dy;
  const y1p = -sinPhi * dx + cosPhi * dy;
  const lambda = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (lambda > 1) {
    const scale = Math.sqrt(lambda);
    rx *= scale;
    ry *= scale;
  }
  const denom = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
  const ratio = Math.max(
    0,
    (rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p) / denom
  );
  const coef = (largeArc === sweep ? -1 : 1) * Math.sqrt(ratio);
  const cxp = coef * ((rx * y1p) / ry);
  const cyp = coef * ((-ry * x1p) / rx);
  const cx = cosPhi * cxp - sinPhi * cyp + (x1 + x2) / 2;
  const cy = sinPhi * cxp + cosPhi * cyp + (y1 + y2) / 2;
  const ux = (x1p - cxp) / rx;
  const uy = (y1p - cyp) / ry;
  const vx = (-x1p - cxp) / rx;
  const vy = (-y1p - cyp) / ry;
  const dot = Math.max(-1, Math.min(1, ux * vx + uy * vy));
  let delta = Math.acos(dot);
  if (ux * vy - uy * vx < 0) delta = -delta;
  if (!sweep && delta > 0) delta -= 2 * Math.PI;
  if (sweep && delta < 0) delta += 2 * Math.PI;
  const startAngle = Math.atan2(uy, ux) + phi;
  cmds.push(['arc', [cx, cy, rx, startAngle, startAngle + delta, !sweep]]);
}

export function parseSvgPath(d: string): SvgPathCommand[] {
  const tokens = tokenize(d);
  const cmds: SvgPathCommand[] = [];
  let index = 0;
  let x = 0;
  let y = 0;
  let startX = 0;
  let startY = 0;
  let prevCmd = '';
  let cubicCtrl: [number, number] | null = null;
  let quadCtrl: [number, number] | null = null;

  const peekNumber = (): number | null => {
    const tok = tokens[index];
    return tok && 'num' in tok ? tok.num : null;
  };
  const takeNumber = (): number | null => {
    const n = peekNumber();
    if (n !== null) index++;
    return n;
  };

  while (index < tokens.length) {
    const tok = tokens[index];
    if (!('cmd' in tok)) break;
    const letter = tok.cmd;
    const upper = letter.toUpperCase();
    if (!(upper in ARITY)) break;
    index++;
    const relative = letter !== upper;
    let active = upper;
    let first = true;
    while (true) {
      const arity = ARITY[active];
      if (arity === 0) {
        cmds.push(['closePath', []]);
        x = startX;
        y = startY;
        cubicCtrl = null;
        quadCtrl = null;
        prevCmd = 'Z';
        break;
      }
      const nums: number[] = [];
      let complete = true;
      for (let k = 0; k < arity; k++) {
        const n = takeNumber();
        if (n === null) {
          complete = false;
          break;
        }
        nums.push(n);
      }
      if (!complete) break;
      let nx = 0;
      let ny = 0;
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
          const c1x = relative ? x + nums[0] : nums[0];
          const c1y = relative ? y + nums[1] : nums[1];
          const c2x = relative ? x + nums[2] : nums[2];
          const c2y = relative ? y + nums[3] : nums[3];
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
          const reflected: boolean = (prevCmd === 'C' || prevCmd === 'S') && cubicCtrl !== null;
          const c1x = reflected ? 2 * x - cubicCtrl![0] : x;
          const c1y = reflected ? 2 * y - cubicCtrl![1] : y;
          const c2x = relative ? x + nums[0] : nums[0];
          const c2y = relative ? y + nums[1] : nums[1];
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
          const cpx = relative ? x + nums[0] : nums[0];
          const cpy = relative ? y + nums[1] : nums[1];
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
          const reflected: boolean = (prevCmd === 'Q' || prevCmd === 'T') && quadCtrl !== null;
          const cpx: number = reflected ? 2 * x - quadCtrl![0] : x;
          const cpy: number = reflected ? 2 * y - quadCtrl![1] : y;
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
      if (peekNumber() === null) break;
    }
  }
  return cmds;
}

export default parseSvgPath;
