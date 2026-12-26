/* lib.js — small helpers shared by the animation templates (easing, timing, drawing, number formatting). */
(function (G) {
  const L = {};
  L.clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  L.lerp = (a, b, k) => a + (b - a) * k;
  // progress of t through [start, start+dur], 0..1
  L.prog = (t, start, dur) => L.clamp((t - start) / Math.max(1e-6, dur));
  L.ease = {
    linear: k => k,
    inOut: k => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
    out: k => 1 - Math.pow(1 - k, 3),
    outQuint: k => 1 - Math.pow(1 - k, 5),
    outExpo: k => k >= 1 ? 1 : 1 - Math.pow(2, -10 * k),
    outBack: k => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); },
    in: k => k * k * k,
    spring: k => k >= 1 ? 1 : 1 - Math.exp(-6 * k) * Math.cos(10 * k),
  };
  // eased progress shorthand
  L.ep = (t, start, dur, fn = 'out') => L.ease[fn](L.prog(t, start, dur));

  L.seeded = seed => { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };

  // 1234567 -> "1.2M", 243000 -> "243K"
  L.compact = (v, digits) => {
    const a = Math.abs(v);
    const fmt = (x, u) => {
      const d = digits !== undefined ? digits : (x < 10 ? 1 : 0);
      let s = x.toFixed(d);
      if (s.includes('.')) s = s.replace(/\.0+$/, '');
      return s + u;
    };
    if (a >= 1e9) return fmt(v / 1e9, 'B');
    if (a >= 1e6) return fmt(v / 1e6, 'M');
    if (a >= 1e4) return fmt(v / 1e3, 'K');
    return L.group(Math.round(v));
  };
  L.group = (v, sep = ',') => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  L.fmt = (v, style, opts = {}) => {
    const p = opts.prefix || '', s = opts.suffix || '';
    if (style === 'compact') return p + L.compact(v) + s;
    if (style === 'decimal') return p + v.toFixed(opts.decimals ?? 1) + s;
    if (style === 'percent') return p + v.toFixed(opts.decimals ?? 0) + '%' + s;
    return p + L.group(v, opts.sep || ',') + s;
  };

  L.roundRect = (ctx, x, y, w, h, r) => {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  // Wrap text to a max width; returns lines
  L.wrap = (ctx, text, maxW) => {
    const out = [];
    for (const para of String(text).split('\n')) {
      const words = para.split(' ');
      let line = '';
      for (const w of words) {
        const test = line ? line + ' ' + w : w;
        if (ctx.measureText(test).width > maxW && line) { out.push(line); line = w; } else line = test;
      }
      out.push(line);
    }
    return out;
  };

  // Shrink font size until the text fits maxW on maxLines lines
  L.fitFont = (ctx, text, weight, family, size, maxW, maxLines = 2, min = 24) => {
    let s = size;
    while (s > min) {
      ctx.font = `${weight} ${s}px ${family}`;
      if (L.wrap(ctx, text, maxW).length <= maxLines) break;
      s -= 2;
    }
    ctx.font = `${weight} ${s}px ${family}`;
    return s;
  };

  // Text that rises and fades in word by word
  L.riseWords = (ctx, lines, cx, y, lineH, t, start, opts = {}) => {
    const stagger = opts.stagger ?? 0.06, dur = opts.dur ?? 0.5, rise = opts.rise ?? 40;
    let i = 0;
    lines.forEach((line, li) => {
      const words = line.split(' ');
      const widths = words.map(w => ctx.measureText(w).width);
      const space = ctx.measureText(' ').width;
      const total = widths.reduce((a, b) => a + b, 0) + space * (words.length - 1);
      let x = opts.align === 'left' ? cx : cx - total / 2;
      words.forEach((w, wi) => {
        const k = L.ep(t, start + i * stagger, dur, 'outQuint');
        ctx.save();
        ctx.globalAlpha *= k;
        ctx.textAlign = 'left';
        ctx.fillText(w, x, y + li * lineH + (1 - k) * rise);
        ctx.restore();
        x += widths[wi] + space;
        i++;
      });
    });
    return i;
  };

  L.loadImage = src => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('image failed: ' + src)); im.src = src; });

  // Load the fonts a template uses (covers Latin + Greek glyphs).
  L.loadFonts = async (faces = ['500 40px Inter', '600 40px Inter', '700 40px Inter', '800 40px Inter', '900 40px Inter']) => {
    const sample = 'AaZz09 ÀÉçőĞ ΑαΩω€%';
    await Promise.all(faces.map(f => document.fonts.load(f, sample).catch(() => null)));
    await document.fonts.ready;
  };

  // Set up a full-frame canvas and return its 2D context
  L.setupCanvas = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${h}px`;
    document.body.appendChild(c);
    return c.getContext('2d');
  };

  // When opened in a normal browser (not rendering), play the animation on a loop for previewing.
  L.autoplay = (duration) => {
    if (window.__RENDERING__) return;
    const t0 = performance.now();
    const loop = () => { const t = ((performance.now() - t0) / 1000) % (duration + 1); window.renderFrame(Math.min(t, duration)); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  };

  G.L = L;
})(window);
