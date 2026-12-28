import fs from 'node:fs';
import path from 'node:path';
import mprc from '../src/index';
import { scenes } from './golden-scenes';
import { formatJson } from './helpers/fakeCanvas';

const GOLDEN_DIR = path.join(__dirname, 'golden');
fs.mkdirSync(GOLDEN_DIR, { recursive: true });

for (const scene of scenes) {
  const file = path.join(GOLDEN_DIR, scene.name + '.json');
  fs.writeFileSync(file, formatJson(scene.build(mprc)), 'utf8');
  console.log('wrote ' + path.relative(process.cwd(), file));
}
