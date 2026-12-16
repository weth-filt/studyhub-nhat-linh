import { describe, it, expect } from 'vitest';
import { handbookChapters } from '../src/features/handbook/data';
import { searchHandbook, normalizeTheory } from '../src/features/handbook/search';
import { initialHandbook, initialState, parseState } from '../src/core';
// @ts-expect-error The shared validator runs unchanged in Node and Vitest.
import { validateHandbook } from '../scripts/handbook-quality.mjs';

describe('Independent grammar handbook', () => {
  it('validates every section, translated example, table, summary and 12 tense forms', () => {
    expect(validateHandbook(handbookChapters).chapters).toBe(25);
  });
  it('searches accented Vietnamese, examples, exceptions, formulas and table content', () => {
    expect(normalizeTheory('ĐỘNG TỪ')).toBe('dong tu');
    for (const query of [
      'danh tu',
      'cau dieu kien',
      'advice',
      'in the east',
      'since',
      'V3',
      'written',
    ])
      expect(searchHandbook(handbookChapters, query).length, query).toBeGreaterThan(0);
    expect(
      searchHandbook(handbookChapters, 'advice', 'nouns').every((v) => v.chapter.id === 'nouns'),
    ).toBe(true);
    expect(searchHandbook(handbookChapters, 'xyz-no-such-knowledge')).toEqual([]);
  });
  it('keeps old backups valid and round trips handbook without replacing learning records', () => {
    expect(parseState(initialState)).toEqual(initialState);
    const state = {
      ...initialState,
      handbook: {
        ...initialHandbook,
        openChapters: ['conditionals'],
        bookmarks: ['tenses/present-simple'],
        scrollTop: 812,
      },
      records: { old: { attempts: 2, correct: 1, wrong: 1, last: 4, answer: 0, subject: 'hsk1' } },
    };
    expect(parseState(JSON.parse(JSON.stringify(state)))).toEqual(state);
  });
});
