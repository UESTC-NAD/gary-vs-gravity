import { build } from 'esbuild'
import fs from 'fs'
const o = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, write: false, format: 'iife', target: 'es2022', legalComments: 'none', loader: { '.jpg': 'dataurl' }, preserveSymlinks: true })
const h = fs.readFileSync('src/index.html', 'utf8').replace('/*BUNDLE*/', () => o.outputFiles[0].text.replace(/<\/script/g, '<\\/script'))
fs.writeFileSync('index.html', h); console.log(Math.round(h.length / 1024) + ' KB')
