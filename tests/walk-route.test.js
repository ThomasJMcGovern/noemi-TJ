import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { streets, anchors, landmarkNames, clamp, streetAt, nextStop, nearestStop, depthAt } from '../src/walk-route.js';
import { chapters } from '../src/journey.js';
test('every story stop is reachable with forward and backward navigation', () => {
  let p = 0; const visited = [p];
  for (let i = 0; i < 12; i++) { p = nextStop(p); visited.push(p); }
  assert.deepEqual(visited, chapters.map((_, i) => i));
  assert.equal(nextStop(12), 12);
  for (let i = 0; i < 12; i++) p = nextStop(p, -1);
  assert.equal(p, 0); assert.equal(nextStop(0, -1), 0);
  assert.equal(nextStop(4.35), 5); assert.equal(nextStop(4.35, -1), 4);
});
test('route crosses all four streets and finishes at the night workshop', () => {
  assert.equal(streetAt(0).index, 0); assert.equal(streetAt(3).index, 1);
  assert.equal(streetAt(6).index, 2); assert.equal(streetAt(10).index, 3);
  assert.deepEqual(streetAt(12), { index: 3, local: 1, blend: 0 });
  for (let p = 0; p <= 12; p += .01) { const s = streetAt(p); assert.ok(s.local >= 0 && s.local <= 1); assert.ok(s.blend >= 0 && s.blend <= 1); assert.ok(chapters[nearestStop(p)]); }
  assert.ok(streetAt(2.8).blend > 0);
  for (const s of streets) assert.ok(existsSync(`public${s.src}`));
});
test('every chapter has a valid scenic landmark and a safe depth surface', () => {
  assert.equal(anchors.length, chapters.length); assert.equal(landmarkNames.length, chapters.length);
  for (const [u,v] of anchors) { assert.ok(u >= 0 && u <= 1 && v >= 0 && v <= 1); assert.ok(depthAt(u,v) > 4); }
  for (let u=0;u<=1;u+=.05) for(let v=0;v<=1;v+=.05) assert.ok(Number.isFinite(depthAt(u,v)) && depthAt(u,v) > 3.4);
  assert.equal(clamp(NaN),0); assert.equal(clamp(-100),0); assert.equal(clamp(100),12);
});
