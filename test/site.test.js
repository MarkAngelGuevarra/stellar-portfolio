import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { parse, complete } from '../src/console/parser.js';
import { tree } from '../src/console/commands.js';
import { projects } from '../src/data/site.js';
import { labGroups, labCount } from '../src/data/labs.js';
import { certGroups } from '../src/data/certs.js';

const pathOf = (s) => parse(tree, s).path?.join(' ');

test('short IOS commands resolve like a real router', () => {
  assert.equal(pathOf('sh ip int br'), 'show ip interface brief');
  assert.equal(pathOf('show ver'), 'show version');
  assert.equal(pathOf('sh run'), 'show running-config');
  assert.equal(pathOf('conf t'), 'configure terminal');
  assert.equal(pathOf('SHOW LABS SEC'), 'show labs security');
});
test('mistakes give the right error', () => {
  assert.equal(parse(tree, 'sh c').error, 'ambiguous');
  assert.equal(parse(tree, 'show').error, 'incomplete');
  assert.deepEqual(parse(tree, 'show pizza'), { error: 'invalid', at: 5 });
  assert.equal(parse(tree, 'sudo').error, 'invalid');
});
test('question mark and tab help', () => {
  assert.ok(parse(tree, 'show ?').help.length > 10);
  assert.deepEqual(parse(tree, 'show pro?').help.map((h) => h[0]), ['projects']);
  assert.equal(complete(tree, 'sh ver'), 'sh version ');
  assert.equal(complete(tree, 'sh c'), 'sh c');
});
test('every command runs', async () => {
  const sh = new Proxy({}, { get: (_, k) => (k === 'history' ? () => [] : k === 'print' ? () => ({ textContent: '' }) : k === 'wait' ? async () => {} : () => {}) });
  globalThis.open = () => {};
  globalThis.fetch = async () => ({});
  const walk = async (n) => { if (n.run) await n.run(sh, []); for (const s of Object.values(n.sub || {})) await walk(s); };
  await walk(tree);
});
test('content matches what the site says', () => {
  assert.equal(labCount, 61);
  assert.equal(labGroups.flatMap((g) => g.labs).filter((l) => l[2] === 'up').length, 48);
  for (const p of projects) if (p.img) assert.ok(existsSync('public' + p.img[0]), p.img[0]);
  for (const c of certGroups.flatMap((g) => g.certs)) if (c.img) assert.ok(existsSync('public' + c.img), c.img);
});
