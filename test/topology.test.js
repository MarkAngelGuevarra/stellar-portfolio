import test from 'node:test';
import assert from 'node:assert/strict';
import { shortestPath, routeLine } from '../src/lib-topology.js';

test('takes the cheapest path when every cable works', () => {
  const p = shortestPath([]);
  assert.deepEqual(p.nodes, ['R1', 'R2', 'R4']);
  assert.equal(p.cost, 20);
});

test('reroutes when a cable on the path is cut', () => {
  assert.deepEqual(shortestPath(['r2r4']).nodes, ['R1', 'R3', 'R4']);
  assert.deepEqual(shortestPath(['r1r2']).nodes, ['R1', 'R3', 'R2', 'R4']);
});

test('reports no route when Mark is cut off', () => {
  assert.equal(shortestPath(['r2r4', 'r3r4']), null);
  assert.equal(shortestPath(['r1r2', 'r1r3']), null);
  assert.match(routeLine(null), /not in table/);
});

test('prints the next hop on the chosen cable', () => {
  assert.equal(routeLine(shortestPath([])), 'O  10.4.0.0/24 [110/21] via 10.0.12.2');
});
