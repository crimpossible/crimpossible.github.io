// Works offline: fresh files when there's a connection, saved ones when there isn't.
// CORE is what it takes to play. It's saved all together or not at all, and stays as it was saved, so it's always one matching set. ART is the 3D gym: each file is saved by itself, once the game says this device can draw it, so a missing picture never stops the rest.
const PREFIX = 'crimpossible-', CACHE = PREFIX + '1.13.2', V = CACHE.slice(PREFIX.length);
const CORE = ['./', 'index.html', 'styles.css', 'prompts.js', 'bank.js', 'engine.js', 'glossary.js', 'art.js', 'wardrobe.js', 'config.js', 'game.js', 'how-to-play.html', 'privacy.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'fonts/londrina-solid-latin-900-normal.woff2', 'fonts/figtree-latin-wght-normal.woff2'];
const ART = ['gym.js', ...['climber.bin', 'kit.bin', 'hall.bin', 'folk.bin', 'think.js', 'wait.webp', 'fig.webp', 'fig_n.webp', 'fig_s.webp', 'mop.webp', 'mop_s.webp', 'wall.webp', 'wall_s.webp', 'hall.webp', 'folk.webp', 'rack.webp'].map(f => 'gym/files/' + f)];
const full = f => new URL(f, self.registration.scope).href;
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(a => new Request(a, { cache: 'no-cache' })))).then(() => self.skipWaiting()))); // no-cache checks with the server but reuses what the page has just downloaded
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(PREFIX) && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'art') e.waitUntil(caches.open(CACHE).then(c => Promise.all(ART.map(async f => { if (!await c.match(full(f))) await c.add(new Request(f, { cache: 'no-cache' })).catch(() => {}); })))); }); // any that fail are asked for again on the next visit
const old = new Set(); // pages opened from the saved copy: the rest of their files come from there too
// The page asks for its files by version (?v=). This version's come from the saved set. Another version's only ever come from the server, because the saved ones wouldn't match that page.
let stuck = false; // a newer page couldn't get all its files: the next visit opens the saved copy instead
const newer = q => Promise.race([fetch(q, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(no, 8000, Error('slow')))]).then(r => { if (!r.ok) throw Error(r.status); return r; }).catch(x => { stuck = true; throw x; });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || /stats\.html|bank\.json/.test(u.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), key = u.origin + u.pathname, saved = await c.match(key), core = CORE.some(f => full(f) === key); v = core && u.searchParams.get('v'); if (v && v !== V) return newer(e.request); if (saved && core && (v || old.has(e.clientId))) return saved;
    const mine = () => { if (e.request.mode === 'navigate') old.add(e.resultingClientId); return saved; }; if (stuck && saved && e.request.mode === 'navigate') { stuck = false; return mine(); }
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok && !core) c.put(key, r.clone()); if (!r.ok && saved) throw Error(r.status); return r; }); // a server in trouble is the same as no server
    if (!saved) return net; let t; // on a very slow connection, play from the saved copy after 3 seconds
    try { return await Promise.race([net, new Promise(r => { t = setTimeout(() => r(), 3000); }).then(mine)]); } catch (x) { return mine(); } finally { clearTimeout(t); }
  })());
});
