// Packs gym/ and the three.js drawing library into gym.js, which the game loads, and gym/think.js into gym/files/think.js, which works out the climber's moves on a thread of its own. The models and pictures beside it come from tools/art/. The first run fetches the two tools it needs into a temporary folder.
const fs = require('fs'), os = require('os'), path = require('path'), { execSync } = require('child_process'), ROOT = path.resolve(__dirname, '..'), KIT = process.argv[2] || path.join(os.tmpdir(), 'crimpossible-kit');
if (!fs.existsSync(path.join(KIT, 'node_modules/esbuild'))) { fs.mkdirSync(KIT, { recursive: true }); execSync('npm init -y && npm i --no-audit --no-fund three@0.188.0 esbuild@0.28.2', { cwd: KIT, stdio: 'ignore' }); }
process.env.NODE_PATH = path.join(KIT, 'node_modules');
for (const [from, to, globalName] of [['gym/scene.js', 'gym.js', 'GYM'], ['gym/think.js', 'gym/files/think.js', 'THINK']]) {
  require(path.join(KIT, 'node_modules/esbuild')).buildSync({ entryPoints: [path.join(ROOT, from)], bundle: true, minify: true, format: 'iife', globalName, target: 'es2020', nodePaths: [path.join(KIT, 'node_modules')], outfile: path.join(ROOT, to), logLevel: 'warning' });
  const js = fs.readFileSync(path.join(ROOT, to)); console.log(`${to}: ${js.length >> 10} KB, ${require('zlib').gzipSync(js).length >> 10} KB to download`);
}
