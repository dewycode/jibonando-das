import test from 'node:test';
import assert from 'node:assert/strict';
import { POEMS } from '../data/literaryData';
import { buildPath, parseLocation } from './navigation';

const validSlugs = new Set(POEMS.map((poem) => poem.slug));

test('buildPath produces clean paths for sections and poem reader', () => {
  assert.equal(buildPath('home'), '/');
  assert.equal(buildPath('poems'), '/poems');
  assert.equal(buildPath('poems', 'bonolota-sen'), '/poems/bonolota-sen');
  assert.equal(buildPath('biography'), '/biography');
  assert.equal(buildPath('essays'), '/essays');
  assert.equal(buildPath('about'), '/about');
  assert.equal(buildPath('project'), '/about');
});

test('parseLocation maps pathnames and poem slugs accurately', () => {
  assert.deepEqual(parseLocation('/', '', validSlugs), {
    section: 'home',
    poemSlug: null,
  });
  assert.deepEqual(parseLocation('/poems/', '', validSlugs), {
    section: 'poems',
    poemSlug: null,
  });
  assert.deepEqual(parseLocation('/poems/bonolota-sen', '', validSlugs), {
    section: 'poems',
    poemSlug: 'bonolota-sen',
  });
  assert.deepEqual(parseLocation('/poems/non-existent-poem', '', validSlugs), {
    section: 'poems',
    poemSlug: null,
  });
  assert.deepEqual(parseLocation('/biography', '', validSlugs), {
    section: 'biography',
    poemSlug: null,
  });
  assert.deepEqual(parseLocation('/essays', '', validSlugs), {
    section: 'essays',
    poemSlug: null,
  });
  assert.deepEqual(parseLocation('/about', '', validSlugs), {
    section: 'about',
    poemSlug: null,
  });
});

test('parseLocation supports hash section links and falls back safely', () => {
  assert.deepEqual(parseLocation('/', '#poems-section', validSlugs), {
    section: 'poems',
    poemSlug: null,
  });
  assert.deepEqual(parseLocation('/unknown/route', '', validSlugs), {
    section: 'home',
    poemSlug: null,
  });
});
