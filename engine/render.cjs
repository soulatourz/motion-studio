#!/usr/bin/env node
/*
  render.cjs — films an HTML scene into an MP4 by stepping its clock one frame at a time.

  Usage:
    node render.cjs --template ../templates/chart.html --spec my-spec.json --out out.mp4
    node render.cjs --template ... --spec ... --stills 0.5,3,7.5 --out-dir stills/   (check frames, no video)
  Options:
    --fps 30          frames per second (default: spec.fps or 30)
    --music song.mp3  optional soundtrack, faded out at the end
    --quality 92      JPEG quality of each frame
    --seconds 4.2     play the whole animation in this many seconds (to fit the words it goes on); --stills times stay scene times
  Spec: "layout": "half" renders 1080 x 960 (the top half of a split-screen reel) instead of 1080 x 1920.
    --music-volume 0.35  music level when the scene also makes its own sound events
    --under clip.mp4  draw the scene ON TOP of this video (the page must have a transparent background);
                      the video is cropped to fill the frame, its sound is kept, and the length defaults to the video's

  Page contract (the template must provide):
    window.SPEC                    is injected before the page loads (the JSON spec)
    window.sceneReady              a Promise resolving to {width, height, duration, fps?} once fonts/assets are loaded
    window.renderFrame(t)          draws the scene at time t seconds (may return a Promise)
  Optional:
    window.getAudioEvents()        after the last frame, returns sound events [{t, type, freq, gain, dur}] that are
                                   synthesised into a soundtrack (types: pluck, bell, tick, pop, whoosh, boom, riser, click)
*/
const fs = require('fs');
const path = require('path');
const { spawn, execSync, execFileSync } = require('child_process');

function loadPlaywright() {
  const tries = ['playwright', 'playwright-core'];
  try { tries.push(path.join(execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(), 'playwright')); } catch (e) {}
  for (const t of tries) { try { return require(t); } catch (e) {} }
  console.error('Playwright not found. Install it with:  npm i -g playwright && npx playwright install chromium');
  process.exit(2);
}

function parseArgs(argv) {
  const a = {};
  for (let i = 2; i < argv.length; i++) {
    const k = argv[i];
    if (!k.startsWith('--')) continue;
    const key = k.slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) a[key] = true; else { a[key] = next; i++; }
  }
  return a;
}

// ---------- tiny synthesiser for scene sound events ----------
function synthEvents(events, duration, file) {
  const sr = 44100, N = Math.ceil((duration + 1.5) * sr), buf = new Float32Array(N);
  let seed = 12345; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
  const TAU = Math.PI * 2;
  // limit density: at most 6 events start within 25 ms
  events = events.filter(e => e && isFinite(e.t) && e.t >= 0 && e.t < duration + 0.5).sort((a, b) => a.t - b.t);
  const kept = []; for (const e of events) { let n = 0; for (let j = kept.length - 1; j >= 0 && e.t - kept[j].t < 0.025; j--) n++; if (n < 6) kept.push(e); }
  for (const e of kept) {
    const s0 = Math.floor(e.t * sr), g = e.gain ?? 0.5, f = e.freq || 440, dur = e.dur || 0.6;
    const add = (i, v) => { const k = s0 + i; if (k >= 0 && k < N) buf[k] += v; };
    switch (e.type) {
      case 'pluck': { const L = Math.floor(1.2 * sr); for (let i = 0; i < L; i++) { const t = i / sr, a = Math.min(1, t / 0.003);
        add(i, g * a * (Math.sin(TAU * f * t) * Math.exp(-t * 4.5) + 0.45 * Math.sin(TAU * 2 * f * t) * Math.exp(-t * 8) + 0.2 * Math.sin(TAU * 3 * f * t) * Math.exp(-t * 13))); } break; }
      case 'bell': { const P = [[1, 1, 2.2], [2.76, 0.5, 3.5], [5.4, 0.28, 5], [8.93, 0.15, 7]]; const L = Math.floor(2.2 * sr);
        for (let i = 0; i < L; i++) { const t = i / sr, a = Math.min(1, t / 0.002); let v = 0; for (const [m, amp, d] of P) v += amp * Math.sin(TAU * f * m * t) * Math.exp(-t * d); add(i, g * a * v * 0.6); } break; }
      case 'tick': case 'click': { const L = Math.floor(0.03 * sr); for (let i = 0; i < L; i++) { const t = i / sr; add(i, g * (0.6 * rnd() * Math.exp(-t * 400) + 0.5 * Math.sin(TAU * (e.freq || 2400) * t) * Math.exp(-t * 250))); } break; }
      case 'pop': { const L = Math.floor(0.12 * sr); let ph = 0; for (let i = 0; i < L; i++) { const t = i / sr, fr = 300 + 700 * Math.exp(-t * 40); ph += TAU * fr / sr; add(i, g * Math.sin(ph) * Math.exp(-t * 30)); } break; }
      case 'whoosh': { const L = Math.floor(dur * sr); let lp = 0; for (let i = 0; i < L; i++) { const u = i / L, env = Math.sin(Math.PI * Math.pow(u, 0.7)) ** 2, c = 0.02 + 0.25 * env; lp += c * (rnd() - lp); add(i, g * 1.6 * lp * env); } break; }
      case 'riser': { const L = Math.floor(dur * sr); let lp = 0, ph = 0; for (let i = 0; i < L; i++) { const u = i / L, c = 0.03 + 0.3 * u; lp += c * (rnd() - lp); ph += TAU * (200 + 900 * u * u) / sr; add(i, g * u * u * (0.9 * lp + 0.25 * Math.sin(ph))); } break; }
      case 'boom': { const L = Math.floor(1.6 * sr); let ph = 0, lp = 0; for (let i = 0; i < L; i++) { const t = i / sr, fr = 38 + 40 * Math.exp(-t * 6); ph += TAU * fr / sr; lp += 0.04 * (rnd() - lp); add(i, g * (Math.sin(ph) * Math.exp(-t * 2.2) + 1.2 * lp * Math.exp(-t * 6))); } break; }
      default: { const L = Math.floor(0.4 * sr); for (let i = 0; i < L; i++) { const t = i / sr; add(i, g * Math.sin(TAU * f * t) * Math.exp(-t * 8)); } }
    }
  }
  // soft limiter + 16-bit WAV
  let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(buf[i]));
  const pre = peak > 0.9 ? 1.4 / peak : 1;
  const out = Buffer.alloc(44 + N * 2);
  out.write('RIFF', 0); out.writeUInt32LE(36 + N * 2, 4); out.write('WAVE', 8); out.write('fmt ', 12); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(1, 22);
  out.writeUInt32LE(sr, 24); out.writeUInt32LE(sr * 2, 28); out.writeUInt16LE(2, 32); out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(N * 2, 40);
  for (let i = 0; i < N; i++) out.writeInt16LE(Math.round(Math.tanh(buf[i] * pre) * 0.9 * 32767), 44 + i * 2);
  fs.writeFileSync(file, out);
  return kept.length;
}

async function launch(chromium) {
  const args = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
    '--disable-web-security', '--allow-file-access-from-files', '--font-render-hinting=none'];
  try { return await chromium.launch({ args }); }
  catch (e) {
    for (const exe of ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']) {
      if (fs.existsSync(exe)) return chromium.launch({ args, executablePath: exe });
    }
    throw e;
  }
}

(async () => {
  const args = parseArgs(process.argv);
  if (!args.template || !args.spec) {
    console.error('Need --template <html> and --spec <json>. See the header of this file.');
    process.exit(1);
  }
  const templatePath = path.resolve(args.template);
  const spec = JSON.parse(fs.readFileSync(path.resolve(args.spec), 'utf8'));
  // Asset paths inside the spec (images, music) are relative to the spec file.
  spec.__specDir = 'file://' + path.dirname(path.resolve(args.spec)) + '/';
  // "layout": "half" = the top half of a split-screen reel (1080 x 960)
  const width = spec.width || 1080, height = spec.height || (spec.layout === 'half' ? 960 : 1920);
  const under = args.under ? path.resolve(args.under) : null;
  let underHasAudio = false;
  if (under) {
    const probe = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration:stream=codec_type', '-of', 'json', under]).toString());
    if (!spec.duration) spec.duration = Number(probe.format.duration);
    underHasAudio = (probe.streams || []).some(st => st.codec_type === 'audio');
  }

  const { chromium } = loadPlaywright();
  const browser = await launch(chromium);
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('[page error]', e.message));
  page.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !m.text().includes('GL Driver Message')) console.error('[page ' + m.type() + ']', m.text()); });
  await page.addInitScript(s => { window.SPEC = s; window.__RENDERING__ = true; }, spec);
  await page.goto('file://' + templatePath, { waitUntil: 'load' });
  const info = await page.evaluate(async () => {
    if (!window.sceneReady) throw new Error('template has no window.sceneReady');
    const r = await window.sceneReady;
    await document.fonts.ready;
    return r;
  });
  const fps = Number(args.fps || spec.fps || info.fps || 30);
  const sceneDur = Number(info.duration);
  // --seconds N (or "seconds" in the spec): the whole animation plays in N seconds - faster or slower - so it lasts
  // exactly as long as the words it goes on. Not with --under (the video sets the pace).
  const fitS = under ? 0 : Number(args.seconds || spec.seconds || 0);
  const duration = fitS > 0 ? fitS : sceneDur;
  const pace = sceneDur / duration;
  const quality = Number(args.quality || 92);
  const total = Math.round(duration * fps);

  const grab = under
    ? async () => page.screenshot({ type: 'png', omitBackground: true, clip: { x: 0, y: 0, width, height } })
    : async () => page.screenshot({ type: 'jpeg', quality, clip: { x: 0, y: 0, width, height } });

  if (args.stills) {
    const outDir = path.resolve(args['out-dir'] || 'stills');
    fs.mkdirSync(outDir, { recursive: true });
    const times = String(args.stills).split(',').map(Number);
    for (const t of times) {
      await page.evaluate(tt => window.renderFrame(tt), t);
      const buf = await grab();
      const f = path.join(outDir, `still_${t.toFixed(2)}s.jpg`);
      if (under) {
        const tmp = f.replace(/\.jpg$/, '.overlay.png'); fs.writeFileSync(tmp, buf);
        execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(t), '-i', under, '-i', tmp, '-filter_complex', `[0:v]scale=${width}:${height}:force_original_aspect_ratio=increase,crop=${width}:${height}[b];[b][1:v]overlay=0:0`, '-frames:v', '1', '-q:v', '3', f]);
        fs.unlinkSync(tmp);
      } else fs.writeFileSync(f, buf);
      console.log(f);
    }
    await browser.close();
    return;
  }

  const out = path.resolve(args.out || 'out.mp4');
  const hasEvents = !under && await page.evaluate(() => typeof window.getAudioEvents === 'function');
  const videoOut = hasEvents ? out.replace(/\.mp4$/, '') + '.silent.mp4' : out;
  let ff;
  if (under) {
    ff = ['-y', '-loglevel', 'error', '-i', under, '-f', 'image2pipe', '-c:v', 'png', '-framerate', String(fps), '-i', '-',
      '-filter_complex', `[0:v]scale=${width}:${height}:force_original_aspect_ratio=increase,crop=${width}:${height},setsar=1,fps=${fps}[b];[b][1:v]overlay=0:0:eof_action=pass[v]`,
      '-map', '[v]'];
    if (underHasAudio) ff.push('-map', '0:a', '-c:a', 'aac', '-b:a', '192k');
    ff.push('-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-t', String(duration), '-movflags', '+faststart', out);
  } else {
    ff = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-'];
    const music = hasEvents ? null : (args.music || (spec.music ? path.resolve(path.dirname(path.resolve(args.spec)), spec.music) : null));
    if (music) ff.push('-i', music);
    ff.push('-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps));
    if (music) ff.push('-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-b:a', '160k',
      '-af', `afade=t=in:st=0:d=0.3,afade=t=out:st=${Math.max(0, duration - 1.2)}:d=1.2`, '-t', String(duration));
    ff.push('-movflags', '+faststart', videoOut);
  }
  const proc = spawn('ffmpeg', ff, { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((res, rej) => proc.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg exited ' + c))));

  const t0 = Date.now();
  for (let i = 0; i < total; i++) {
    await page.evaluate(tt => window.renderFrame(tt), i / fps * pace);
    const buf = await grab();
    if (!proc.stdin.write(buf)) await new Promise(r => proc.stdin.once('drain', r));
    if (i % Math.max(1, Math.round(fps * 2)) === 0) process.stderr.write(`\rframe ${i + 1}/${total}`);
  }
  proc.stdin.end();
  await done;
  if (hasEvents) {
    const events = (await page.evaluate(() => window.getAudioEvents()) || []).map(e => Object.assign({}, e, { t: e.t / pace }));
    const wav = out.replace(/\.mp4$/, '') + '.sfx.wav';
    const n = synthEvents(events, duration, wav);
    const music = args.music || (spec.music ? path.resolve(path.dirname(path.resolve(args.spec)), spec.music) : null);
    const mv = Number(args['music-volume'] || spec.musicVolume || 0.35);
    const mx = ['-y', '-loglevel', 'error', '-i', videoOut, '-i', wav];
    if (music) mx.push('-stream_loop', '-1', '-i', music, '-filter_complex', `[2:a]volume=${mv},afade=t=out:st=${Math.max(0, duration - 1.2)}:d=1.2[m];[1:a][m]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]`, '-map', '0:v', '-map', '[a]');
    else mx.push('-map', '0:v', '-map', '1:a');
    mx.push('-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', String(duration), '-movflags', '+faststart', out);
    execFileSync('ffmpeg', mx);
    fs.unlinkSync(videoOut); fs.unlinkSync(wav);
    process.stderr.write(`sound: ${n} events\n`);
  }
  await browser.close();
  process.stderr.write(`\rrendered ${total} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s\n`);
  console.log(out);
})().catch(e => { console.error(e); process.exit(1); });
