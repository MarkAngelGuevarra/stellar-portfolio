// Writes the finished Professional page into dist, so recruiters, search engines and
// slow phones can read it before any JavaScript arrives.
import { readFile, writeFile, rm } from 'node:fs/promises';

const { render } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url));
const file = new URL('../dist/professional/index.html', import.meta.url);
const html = await readFile(file, 'utf8');
const mark = '<div id="root"></div>';
if (!html.includes(mark)) throw new Error('prerender: #root not found in dist/professional/index.html');
await writeFile(file, html.replace(mark, () => `<div id="root">${render()}</div>`));
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true });
console.log('prerendered dist/professional/index.html');
