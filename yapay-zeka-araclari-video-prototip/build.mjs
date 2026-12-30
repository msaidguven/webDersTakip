import { build } from '../node_modules/esbuild/lib/main.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

await build({
  entryPoints: [path.join(__dirname, 'src', 'main.tsx')],
  bundle: true,
  outfile: path.join(__dirname, 'dist', 'bundle.js'),
  format: 'iife',
  target: ['es2020'],
  jsx: 'automatic',
  minify: false,
  sourcemap: true,
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  loader: {
    '.css': 'css',
  },
});

console.log('Build complete: dist/bundle.js & dist/bundle.css');
