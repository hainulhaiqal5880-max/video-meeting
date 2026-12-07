// Render the HTML film to MP4 frame by frame (deterministic).
// Usage:
//   node scripts/render.mjs                      -> out/ai-video-training-9x16.mp4
//   node scripts/render.mjs --stills 2,6,10      -> out/stills/t2.png ...
//   node scripts/render.mjs --from 8 --to 12     -> partial render
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, arr) => {
  if (v.startsWith('--')) a.push([v.slice(2), arr[i + 1] && !arr[i + 1].startsWith('--') ? arr[i + 1] : true]);
  return a;
}, []));

const outDir = path.join(root, 'out');
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
page.on('console', m => { if (m.type() === 'error') console.error('[page]', m.text()); });
page.on('pageerror', e => console.error('[pageerror]', e.message));
await page.goto(pathToFileURL(path.join(root, 'index.html')).href + '?render=1');
await page.evaluate(() => document.fonts.ready);
const { DURATION, FPS } = await page.evaluate(() => ({ DURATION: window.FILM.DURATION, FPS: window.FILM.FPS }));
const stage = await page.$('#stage');

if (args.stills) {
  mkdirSync(path.join(outDir, 'stills'), { recursive: true });
  for (const t of String(args.stills).split(',').map(Number)) {
    await page.evaluate(t => window.FILM.renderAndWait(t), t);
    await stage.screenshot({ path: path.join(outDir, 'stills', `t${t}.png`) });
    console.log('still', t);
  }
  await browser.close();
  process.exit(0);
}

const from = Number(args.from ?? 0), to = Math.min(Number(args.to ?? DURATION), DURATION);
const out = args.out ?? path.join(outDir, from === 0 && to === DURATION ? 'ai-video-training-9x16.mp4' : `part_${from}-${to}.mp4`);
const music = path.join(root, 'assets/audio/music.mp3');
const ff = spawn('ffmpeg', [
  '-v', 'error', '-y',
  '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
  '-ss', String(from), '-t', String(to - from), '-i', music,
  '-map', '0:v', '-map', '1:a',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
  '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out,
], { stdio: ['pipe', 'inherit', 'inherit'] });

const total = Math.round((to - from) * FPS);
const t0 = Date.now();
for (let f = 0; f < total; f++) {
  const t = from + f / FPS;
  await page.evaluate(t => window.FILM.renderAndWait(t), t);
  const buf = await stage.screenshot({ type: 'jpeg', quality: 95 });
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  if (f % 60 === 0) console.log(`frame ${f}/${total}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
ff.stdin.end();
await new Promise(r => ff.on('close', r));
await browser.close();
console.log('done ->', out);
