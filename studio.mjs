#!/usr/bin/env node
// The command line: node studio.mjs <kind> <spec.json> [out.mp4] [options]
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const kinds = readdirSync(path.join(root, 'templates')).filter(f => f.endsWith('.html')).map(f => f.slice(0, -5));

function fail(message) {
  console.error(`${message}

Usage:
  node studio.mjs <kind> <spec.json> [out.mp4]       make a video
  node studio.mjs <kind> <spec.json> --stills 1,3,5  save pictures of those seconds instead

Kinds: ${kinds.join(', ')}
Options: --seconds 6 (fit the animation into 6 s), --fps 30, --music song.mp3, --out-dir folder`);
  process.exit(1);
}

const [kind, specFile, ...rest] = process.argv.slice(2);
if (!kind || !specFile) fail('Say which kind of video to make, and from which file.');
if (!kinds.includes(kind)) fail(`There is no "${kind}" template.`);
if (!existsSync(specFile)) fail(`Can't find ${specFile}.`);
try { JSON.parse(readFileSync(specFile, 'utf8')); } catch (e) { fail(`${specFile} isn't valid JSON: ${e.message}`); }

const options = [...rest];
if (!options.includes('--stills') && !options.includes('--out')) {
  const named = options[0] && !options[0].startsWith('--') ? options.shift() : path.join('out', path.basename(specFile, '.json') + '.mp4');
  mkdirSync(path.dirname(path.resolve(named)), { recursive: true });
  options.push('--out', named);
}
const run = spawnSync(process.execPath, [path.join(root, 'engine/render.cjs'), '--template', path.join(root, 'templates', kind + '.html'), '--spec', specFile, ...options], { stdio: 'inherit' });
process.exit(run.status ?? 1);
