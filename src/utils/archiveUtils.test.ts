import test from 'node:test';
import assert from 'node:assert/strict';
import { POEMS } from '../data/literaryData';
import {
  ALL_COLLECTIONS_FILTER,
  clampFontSize,
  filterPoems,
  getAdjacentPoems,
  getUniqueCollections,
  MAX_READER_FONT_SIZE,
  MIN_READER_FONT_SIZE,
} from './archiveUtils';

test('getUniqueCollections returns unique collection names in order', () => {
  const collections = getUniqueCollections(POEMS);
  assert.deepEqual(collections, [
    'রূপসী বাংলা',
    'বনলতা সেন',
    'ধূসর পাণ্ডুলিপি',
    'মহাপৃথিবী',
  ]);
});

test('filterPoems returns all poems for empty query and all filter', () => {
  const result = filterPoems(POEMS, '', ALL_COLLECTIONS_FILTER);
  assert.equal(result.length, POEMS.length);
});

test('filterPoems filters by Bengali collection name', () => {
  const result = filterPoems(POEMS, '', 'রূপসী বাংলা');
  assert.equal(result.length, 2);
  assert.deepEqual(
    result.map((p) => p.slug),
    ['abar-asibo-phire', 'banglar-mukh']
  );
});

test('filterPoems searches across poem title and verse text', () => {
  const byTitle = filterPoems(POEMS, 'হায় চিল', ALL_COLLECTIONS_FILTER);
  assert.equal(byTitle.length, 1);
  assert.equal(byTitle[0].slug, 'hay-chil');

  const byVerse = filterPoems(POEMS, 'নাটোরের', ALL_COLLECTIONS_FILTER);
  assert.equal(byVerse.length, 1);
  assert.equal(byVerse[0].slug, 'bonolota-sen');
});

test('getAdjacentPoems handles first, middle, last, and missing slugs', () => {
  const first = getAdjacentPoems(POEMS, POEMS[0].slug);
  assert.equal(first.prev, null);
  assert.equal(first.next?.slug, POEMS[1].slug);

  const middle = getAdjacentPoems(POEMS, POEMS[1].slug);
  assert.equal(middle.prev?.slug, POEMS[0].slug);
  assert.equal(middle.next?.slug, POEMS[2].slug);

  const last = getAdjacentPoems(POEMS, POEMS[POEMS.length - 1].slug);
  assert.equal(last.prev?.slug, POEMS[POEMS.length - 2].slug);
  assert.equal(last.next, null);

  const missing = getAdjacentPoems(POEMS, 'unknown-slug');
  assert.equal(missing.prev, null);
  assert.equal(missing.next, null);
});

test('clampFontSize bounds font size within readable range', () => {
  assert.equal(clampFontSize(10), MIN_READER_FONT_SIZE);
  assert.equal(clampFontSize(40), MAX_READER_FONT_SIZE);
  assert.equal(clampFontSize(22), 22);
  assert.equal(clampFontSize(Number.NaN), 20);
});
