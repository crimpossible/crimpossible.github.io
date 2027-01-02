// Shared by the three videos: serves the game read-only plus this folder at /tk/, opens a page whose clock only moves when told to.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const SCALE = 3, ROOT = path.join(__dirname, '..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
exports.open = async () => {
  const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = u.startsWith('/tk/') ? path.join(__dirname, u.slice(4)) : path.join(ROOT, u === '/' ? 'index.html' : u); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); if (b && f.endsWith('/gym.js')) { b = b.toString().replace('Math.min(devicePixelRatio||1,2)', () => { hit = 1; return 'devicePixelRatio'; }); if (!hit) throw Error('gym.js has changed: pixel ratio not found'); } /* a video frame needs 3 real pixels to one of the page's */ r.end(b || ''); }); }).listen(0); let hit = 0;
  const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--force-color-profile=srgb', '--font-render-hinting=none'] });
  const c = await br.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, hasTouch: true }), p = await c.newPage();
  p.on('pageerror', e => console.error('PAGE', e.message)); p.on('console', m => m.type() === 'error' && console.error('CON', m.text().slice(0, 300)));
  await p.route('**/config.js*', r => r.fulfill({ contentType: 'text/javascript', body: "'use strict';const API='';" })); // never talks to the real Worker
  await p.route(/sw\.js/, r => r.abort());
  return { p, c, br, U: `http://127.0.0.1:${srv.address().port}`, done: async () => { await br.close(); srv.close(); } };
};

// Steps the page one frame at a time and writes what it sees. step(dt) is the page's own; it returns false when the video is over.
exports.film = async ({ p, c }, out, { fps = 60, only, every = 1, span } = {}) => {
  const cdp = await c.newCDPSession(p), ff = only ? null : spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps / every), '-c:v', 'png', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '15', '-profile:v', 'high', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const shots = only ? [...only] : null; let n = 0, t0 = Date.now();
  for (;; n++) {
    const t = n / fps, want = shots ? shots.length && t >= shots[0] - 1e-6 : n % every === 0 && (!span || n >= span[0]), more = await p.evaluate(([dt, d]) => step(dt, d), [n ? 1 / fps : 0, want]); if (more === false) break; if (span && n >= span[1]) break; // a frame nobody will see isn't drawn
    if (want) { const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true, clip: { x: 0, y: 0, width: 360, height: 640, scale: SCALE } }), b = Buffer.from(data, 'base64'); if (b.readUInt32BE(16) !== 1080 || b.readUInt32BE(20) !== 1920) throw Error('frame is ' + b.readUInt32BE(16) + ' x ' + b.readUInt32BE(20)); if (shots) fs.writeFileSync(`${out}-${shots.shift().toFixed(2).padStart(5, '0')}.png`, b); else if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r)); }
    if (shots && !shots.length) break; if (n % 120 === 119) console.log(`${t.toFixed(1)} s of film, ${((Date.now() - t0) / n).toFixed(0)} ms a frame`);
  }
  if (ff) { ff.stdin.end(); await new Promise(r => ff.on('close', r)); } console.log(await p.evaluate(() => typeof LOG === 'undefined' ? '' : LOG.join('\n'))); const cues = await p.evaluate(() => SOUND); if (!only) fs.writeFileSync(out.replace(/\.mp4$/, '.json'), JSON.stringify({ frames: Math.ceil(n / every), secs: n / fps, cues })); return n / fps;
};
