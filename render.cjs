// Birim Bulut Reels — kare-kusursuz MP4 render (1080x1920, 30 FPS, 900 kare + ses)
// Gereksinim: Node 18+, `npm i playwright` (+ `npx playwright install chromium`), ffmpeg (PATH'te)
// Kullanım:  node render.cjs [çıktı.mp4]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

(async () => {
  const out = path.resolve(process.argv[2] || 'birim-bulut-reels.mp4');
  const wav = path.join(os.tmpdir(), `birim-bulut-audio-${Date.now()}.wav`);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
  page.on('pageerror', e => console.error('Sayfa hatası:', e.message));
  await page.goto('file://' + path.resolve(__dirname, 'birim-bulut-reels.html'));
  await page.evaluate(() => window.BB.ready);
  const { TOTAL, FPS } = await page.evaluate(() => ({ TOTAL: window.BB.TOTAL, FPS: window.BB.FPS }));

  console.log('Ses oluşturuluyor (OfflineAudioContext)…');
  fs.writeFileSync(wav, Buffer.from(await page.evaluate(() => window.BB.renderAudioBase64()), 'base64'));

  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error',
    '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-i', wav,
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS),
    '-profile:v', 'high', '-level', '4.2',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', out],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((res, rej) => ff.on('close', c => (c === 0 ? res() : rej(new Error('ffmpeg çıkış kodu ' + c)))));

  for (let f = 0; f < TOTAL; f++) {
    const url = await page.evaluate(f => window.BB.frameDataURL(f, 'image/jpeg', 0.96), f);
    if (!ff.stdin.write(Buffer.from(url.slice(url.indexOf(',') + 1), 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 90 === 0) process.stdout.write(`\rKare ${f}/${TOTAL}`);
  }
  ff.stdin.end();
  await done;
  await browser.close();
  fs.unlinkSync(wav);
  console.log(`\rTamamlandı → ${out}`);
})().catch(e => { console.error(e); process.exit(1); });
