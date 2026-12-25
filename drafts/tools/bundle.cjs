// bundle.cjs <entry> <out> [global name]: one file a page can load
const fs = require('fs'), KIT = require('os').tmpdir() + '/crimpossible-kit', es = require(KIT + '/node_modules/esbuild'), [,, entry, out, name = 'GYM'] = process.argv;
es.build({ entryPoints: [entry], bundle: true, minify: true, format: 'iife', globalName: name, target: 'es2020', nodePaths: [KIT + '/node_modules'], outfile: out, logLevel: 'warning' }).then(() => console.log(out, fs.statSync(out).size >> 10, 'KB'));
