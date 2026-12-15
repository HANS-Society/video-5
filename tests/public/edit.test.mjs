import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { checkFilm } from '../../site/film.mjs';

const read = (path) => JSON.parse(readFileSync(path, 'utf8'));

test('The cut contains only the numbered scenes, with motion and timed captions and sound', () => {
  const source = read('source/edit.json');
  const paths = source.scenes.map((s, i) => (i + 1) + '.json');
  assert.deepEqual(readdirSync('film').sort(), [...paths].sort());
  checkFilm(paths.map((name) => read('film/' + name)), source);
});
