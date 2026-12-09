import { build } from 'vite';
import tailwindcss from '@tailwindcss/postcss';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile, cp, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');
const config = JSON.parse(await readFile(join(root, 'site.json'), 'utf8'));
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const shared = { root, configFile: false, publicDir: false, define: { 'process.env.NODE_ENV': '"production"' } };

await build({
  ...shared,
  css: { postcss: { plugins: [tailwindcss()] } },
  build: {
    outDir: out,
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: { entry: join(root, 'src/main.tsx'), name: 'LisaPortfolio', formats: ['iife'], fileName: () => 'app.js', cssFileName: 'styles' },
    sourcemap: false,
  },
});

await build({
  ...shared,
  build: {
    outDir: join(root, '.build'),
    emptyOutDir: true,
    ssr: join(root, 'src/App.tsx'),
    rollupOptions: { output: { entryFileNames: 'App.mjs' } },
  },
});

const { default: App } = await import(pathToFileURL(join(root, '.build/App.mjs')).href);
const markup = renderToString(createElement(App));
await cp(join(root, 'public'), out, { recursive: true });

let fontsCss = await readFile(join(root, 'public/fonts/fonts.css'), 'utf8');
for (const file of await readdir(join(root, 'public/fonts'))) {
  if (!file.endsWith('.woff2')) continue;
  const data = await readFile(join(root, 'public/fonts', file));
  fontsCss = fontsCss.replaceAll(`./${file}`, `data:font/woff2;base64,${data.toString('base64')}`);
}
const cssPath = join(out, 'styles.css');
await writeFile(cssPath, fontsCss + '\n' + await readFile(cssPath, 'utf8'));

let canonical = '';
let imageUrl = './og.png';
if (config.publicUrl) {
  const url = new URL(config.publicUrl);
  if (!['https:', 'http:'].includes(url.protocol)) throw new Error('publicUrl must use http or https');
  if (url.search || url.hash) throw new Error('publicUrl must not have a query or fragment');
  if (!url.pathname.endsWith('/')) url.pathname += '/';
  canonical = `<link rel="canonical" href="${escape(url.href)}">\n<meta property="og:url" content="${escape(url.href)}">`;
  imageUrl = new URL('og.png', url).href;
}

await writeFile(join(out, 'index.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(config.title)}</title>
<meta name="description" content="${escape(config.description)}">
<meta name="theme-color" content="#17162b">
<link rel="icon" href="./favicon.svg" type="image/svg+xml">
${canonical}
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(config.socialTitle)}">
<meta property="og:description" content="${escape(config.socialDescription)}">
<meta property="og:image" content="${escape(imageUrl)}">
<meta property="og:image:alt" content="${escape(config.socialImageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(config.socialTitle)}">
<meta name="twitter:description" content="${escape(config.socialDescription)}">
<meta name="twitter:image" content="${escape(imageUrl)}">
<link rel="stylesheet" href="./styles.css">
<noscript><style>.job-body{grid-template-rows:1fr;opacity:1;padding-top:12px;padding-bottom:30px;pointer-events:auto}.quote-controls,.mode-tabs,.mobile-menu-toggle{display:none}</style></noscript>
</head>
<body class="antialiased">
<div id="root">${markup}</div>
<script defer src="./app.js"></script>
</body>
</html>\n`);
await writeFile(join(out, '.nojekyll'), '');
console.log('Static GitHub Pages build created in dist/.');
