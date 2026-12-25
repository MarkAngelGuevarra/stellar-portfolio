// Writes the finished page into dist/index.html, so it reads without JavaScript.
import { readFile, writeFile, rm } from 'node:fs/promises';

const { render } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url));
const file = new URL('../dist/index.html', import.meta.url);
const html = await readFile(file, 'utf8');
const mark = '<div id="root"></div>';
if (!html.includes(mark)) throw new Error('prerender: #root not found in dist/index.html');
await writeFile(file, html.replace(mark, () => `<div id="root">${render()}</div>`));
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true });
console.log('prerendered dist/index.html');
