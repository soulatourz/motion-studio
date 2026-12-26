// Films a still of every example and one short video, in the real browser.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(path.join(tmpdir(), 'motion-studio-'));
after(() => rmSync(tmp, { recursive: true, force: true }));
const studio = (...args) => spawnSync(process.execPath, [path.join(root, 'studio.mjs'), ...args], { encoding: 'utf8' });
const probe = file => JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration:stream=codec_type,width,height', '-of', 'json', file]));

for (const kind of readdirSync(path.join(root, 'examples'))) {
  for (const name of readdirSync(path.join(root, 'examples', kind))) {
    test(`${kind}/${name} draws a picture, with no page errors`, () => {
      const spec = path.join(root, 'examples', kind, name), dir = path.join(tmp, kind, name);
      const run = studio(kind, spec, '--stills', '2.5', '--out-dir', dir);
      assert.equal(run.status, 0, run.stderr);
      assert.doesNotMatch(run.stderr, /\[page error\]/);
      const file = path.join(dir, 'still_2.50s.jpg'), { streams: [s] } = probe(file);
      const half = JSON.parse(readFileSync(spec, 'utf8')).layout === 'half';
      assert.deepEqual([s.width, s.height], [1080, half ? 960 : 1920]);
      assert.ok(statSync(file).size > 25_000, 'the picture is nearly empty');
    });
  }
}

test('a video has the length asked for', () => {
  const out = path.join(tmp, "a chart's video.mp4");   // (a space and an apostrophe in the name, on purpose)
  const run = studio('chart', path.join(root, 'examples/chart/coffee-half.json'), out, '--seconds', '1.5', '--fps', '10');
  assert.equal(run.status, 0, run.stderr);
  assert.ok(Math.abs(Number(probe(out).format.duration) - 1.5) < 0.15);
});

test('a simulation makes its own sound', () => {
  const out = path.join(tmp, 'ring.mp4');
  const run = studio('simulation', path.join(root, 'examples/simulation/ring-split-half.json'), out, '--seconds', '1.5', '--fps', '10');
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(probe(out).streams.map(s => s.codec_type).sort(), ['audio', 'video']);
});

test('mistakes are explained', () => {
  assert.match(studio('nothing', 'x.json').stderr, /There is no "nothing" template/);
  assert.match(studio('chart', 'missing.json').stderr, /Can't find missing\.json/);
});
