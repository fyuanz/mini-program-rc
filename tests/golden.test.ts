import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import mprc from '../src/index';
import { scenes } from './golden-scenes';
import { formatJson } from './helpers/fakeCanvas';

const GOLDEN_DIR = path.join(__dirname, 'golden');
const requireFromProject = createRequire(path.join(process.cwd(), 'package.json'));
const distEntry = requireFromProject('./dist/main.js');
const minDistEntry = requireFromProject('./dist/main.min.js');

test('golden directory contains exactly the expected snapshots', () => {
  const files = fs
    .readdirSync(GOLDEN_DIR)
    .filter(name => name.endsWith('.json'))
    .sort();
  const expected = scenes.map(scene => scene.name + '.json').sort();
  assert.deepEqual(files, expected);
});

test('artifacts retain upstream CreateJS MIT notice', () => {
  const lines = [
    'Copyright (c) 2010 gskinner.com, inc.',
    'Permission is hereby granted, free of charge, to any person',
    'The above copyright notice and this permission notice shall be'
  ];
  for (const rel of ['dist/main.js', 'dist/main.min.js', 'weapp/lib/main.js']) {
    const content = fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
    for (const line of lines) {
      assert.ok(content.includes(line), rel + ' missing ' + line);
    }
  }
});

for (const scene of scenes) {
  const file = path.join(GOLDEN_DIR, scene.name + '.json');
  const expected = fs.readFileSync(file, 'utf8');
  test(`golden snapshot (src): ${scene.name}`, () => {
    assert.equal(formatJson(scene.build(mprc)), expected);
  });
  test(`golden snapshot (dist): ${scene.name}`, () => {
    assert.equal(formatJson(scene.build(distEntry.default)), expected);
  });
  test(`golden snapshot (dist.min): ${scene.name}`, () => {
    assert.equal(formatJson(scene.build(minDistEntry.default)), expected);
  });
}
