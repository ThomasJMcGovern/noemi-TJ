import test from 'node:test';
import assert from 'node:assert/strict';
import { chapters, chapterById, publicDiscoveries, sceneArtwork } from '../src/journey.js';

test('the complete route has thirteen stable, unique chapters and ends with the letter', () => {
  assert.equal(chapters.length, 13);
  assert.equal(new Set(chapters.map(c => c.id)).size, 13);
  assert.equal(chapters[0].id, 'two-paths');
  assert.equal(chapters.at(-1).id, 'our-christmases');
  assert.equal(chapters.at(-1).main.at(-1), 'Love, TJ');
  const discoveryIds = chapters.flatMap(c => c.discoveries.map(d => d.id));
  assert.equal(discoveryIds.length, new Set(discoveryIds).size);
});
test('uncertain events retain broad labels, while known dates stay correct', () => {
  assert.equal(chapterById.get('noho-diner').date, '2026-01-15');
  assert.equal(chapterById.get('february').date, '2026-02-14');
  for (const id of ['her-birthday', 'places', 'soundtrack']) assert.equal(chapterById.get(id).date, undefined);
  assert.ok(chapterById.get('two-paths').main.join(' ').includes('Pasadena'));
  assert.ok(!chapterById.get('two-paths').main.join(' ').includes('same town'));
});
test('unreviewed external music is excluded from displayed discoveries', () => {
  const chapter = chapterById.get('soundtrack');
  assert.ok(chapter.discoveries.some(d => d.requiresReview));
  assert.ok(publicDiscoveries(chapter).every(d => !d.sourceUrl));
});
test('only the first artwork exists before the visual checkpoint', () => {
  assert.deepEqual(Object.keys(sceneArtwork), ['noho-diner']);
  assert.equal(sceneArtwork['noho-diner'].status, 'awaiting-visual-review');
  for (const c of chapters) { assert.ok(c.main.length); assert.ok(c.dateLabel); assert.ok(c.scene); }
});
