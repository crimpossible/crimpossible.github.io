// Keeps sitemap.xml in step with the real pages. Any page that names itself with a canonical link is in; a noindex page never is.
// Each entry remembers a fingerprint of its page, so the date only moves when the page really changes. node tools/build-pages.cjs runs this, and tests/engine.test.cjs checks it.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), ROOT = path.resolve(__dirname, '..'), at = f => path.join(ROOT, f), SITE = 'https://crimpossible.github.io/';
const SKIP = new Set(['.git', 'preview', 'node_modules']);
const files = () => fs.readdirSync(ROOT, { withFileTypes: true }).flatMap(e => e.isDirectory() ? (!SKIP.has(e.name) && fs.existsSync(at(e.name + '/index.html')) ? [e.name + '/index.html'] : []) : e.name.endsWith('.html') ? [e.name] : []);
const pages = () => files().map(f => ({ f, url: SITE + f.replace(/(^|\/)index\.html$/, '$1'), html: fs.readFileSync(at(f), 'utf8') })).filter(p => /<link rel="canonical"/.test(p.html) && !/noindex/.test(p.html)).map(p => ({ ...p, print: crypto.createHash('sha256').update(p.html).digest('hex').slice(0, 12) })).sort((a, b) => a.url < b.url ? -1 : 1);
const saved = () => { try { return [...fs.readFileSync(at('sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc><lastmod>(.*?)<\/lastmod><\/url><!-- (\w+) -->/g)].map(m => ({ url: m[1], date: m[2], print: m[3] })); } catch (e) { return []; } };
function write() {
  const old = saved(), today = new Date().toISOString().slice(0, 10), date = p => { const o = old.find(o => o.url === p.url); return o && o.print === p.print ? o.date : today; };
  fs.writeFileSync(at('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages().map(p => `<url><loc>${p.url}</loc><lastmod>${date(p)}</lastmod></url><!-- ${p.print} -->\n`).join('')}</urlset>\n`);
}
module.exports = { SITE, files, pages, saved, write };
