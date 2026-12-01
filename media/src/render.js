// Render the README media from the example lesson (examples/light) and the art sources here.
//   NODE_PATH=<dir with playwright> node media/src/render.js
// Needs Playwright (with Chromium) and ffmpeg. Writes media/*.png and media/demo.gif.
'use strict';
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const root = path.resolve(__dirname, '../..'), out = path.join(root, 'media');
const lesson = 'file://' + path.join(root, 'examples/light/index.html');

// The GIF: these scenes, between these seconds, at 1.5x speed.
const CLIPS = [['young', 12, 22], ['photo', 9, 17], ['single', 14, 24], ['split', 9, 17]];
const FPS = 10, SPEED = 1.5;

(async () => {
  const b = await chromium.launch(), errs = [];
  const p = await b.newPage({ viewport: { width: 960, height: 600 } });
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(lesson); await p.evaluate(() => document.fonts.ready);
  // A clean 960x540 canvas with an optional caption band, drawn by the lesson's own SC[id](ctx,t).
  await p.evaluate(() => {
    const k = document.createElement('canvas'); k.width = 960; k.height = 600; window.__k = k;
    window.__frame = (id, t, cap) => {
      const g = k.getContext('2d'), u = U.find(u => u.id === id); window.TK = 1;
      g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#061817'; g.fillRect(0, 0, 960, 600);
      g.save(); SC[id](g, t); g.restore();
      if (cap) { let c = u.caps[0][1]; u.caps.forEach(x => { if (t >= x[0]) c = x[1] });
        g.fillStyle = '#0E2726'; g.fillRect(0, 540, 960, 60); g.fillStyle = '#23403E'; g.fillRect(0, 540, 960, 1);
        g.font = "500 22px Fraunces, Georgia, serif"; g.fillStyle = '#E4F4F0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(c, 480, 571); }
      return (cap ? k : (() => { const s = document.createElement('canvas'); s.width = 960; s.height = 540; s.getContext('2d').drawImage(k, 0, 0); return s })()).toDataURL('image/png');
    };
  });
  const png = async (file, id, t, cap) => fs.writeFileSync(file, Buffer.from((await p.evaluate(([i, tt, c]) => __frame(i, tt, c), [id, t, cap])).split(',')[1], 'base64'));

  // Hero still, and a contact sheet of every unit at its last frame.
  await png(path.join(out, 'frame-hero.png'), 'single', 24, false);
  const ids = await p.evaluate(() => U.map(u => u.id)), tiles = [], tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ol-media-'));
  for (const id of ids) { const f = path.join(tmp, `end-${id}.png`); const d = await p.evaluate(i => U.find(u => u.id === i).dur, id); await png(f, id, d - .1, true); tiles.push(f); }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...tiles.flatMap(f => ['-i', f]), '-filter_complex',
    tiles.map((_, i) => `[${i}]scale=640:400,pad=648:408:4:4:#262d37[v${i}]`).join(';') + ';' + tiles.map((_, i) => `[v${i}]`).join('') +
    `xstack=inputs=6:layout=0_0|w0_0|w0+w1_0|0_h0|w0_h0|w0+w1_h0`, path.join(out, 'scenes.png')]);

  // The animated demo.
  let n = 0;
  for (const [id, a, z] of CLIPS) for (let t = a; t <= z; t += SPEED / FPS)
    await png(path.join(tmp, `f${String(n++).padStart(4, '0')}.png`), id, t, true);
  const pal = path.join(tmp, 'pal.png'), scale = 'fps=' + FPS + ',scale=640:-1:flags=lanczos';
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.png'), '-vf', scale + ',palettegen=max_colors=96:stats_mode=diff', pal]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.png'), '-i', pal, '-lavfi', scale + '[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle', path.join(out, 'demo.gif')]);

  // Comic, hero and logos.
  for (const [src, file, w, h] of [['comic.html', 'comic.png', 1760, 700], ['hero.html', 'hero.png', 1760, 990], ['logo.html', 'logo.png', 620, 720], ['logo.html#dark', 'logo-dark.png', 620, 720]]) {
    const q = await b.newPage({ viewport: { width: w, height: h } });
    q.on('pageerror', e => errs.push(e.message));
    await q.goto('file://' + path.join(__dirname, src)); await q.evaluate(() => document.fonts.ready); await q.waitForTimeout(300);
    await q.screenshot({ path: path.join(out, file) }); await q.close();
  }
  await b.close();
  if (errs.length) { console.error('page errors:', errs); process.exit(1); }
  console.log(`rendered ${n} GIF frames; media in ${out}`);
})();
