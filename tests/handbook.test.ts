import { describe, it, expect } from 'vitest';
import { handbookChapters } from '../src/features/handbook/data';
import { searchHandbook, normalizeTheory } from '../src/features/handbook/search';
import { initialHandbook, initialState, parseState, upgradeHandbook } from '../src/core';
import {
  chapterFormulas,
  quickReviews,
  reviewGroups,
  tenseCues,
} from '../src/features/handbook/quick';
import { recognitionRows, priorityTraps } from '../src/features/handbook/quick/strategy';
import { searchReview } from '../src/features/handbook/search';
// @ts-expect-error The shared validator runs unchanged in Node and Vitest.
import { validateHandbook, validateQuickReview } from '../scripts/handbook-quality.mjs';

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

describe('Exam quick review', () => {
  it('has authored quick content for all 25 chapters and valid canonical formula references', () => {
    expect(
      validateQuickReview(
        handbookChapters,
        quickReviews,
        reviewGroups,
        tenseCues,
        recognitionRows,
        priorityTraps,
      ).chapters,
    ).toBe(25);
    const formulas = handbookChapters.flatMap((c) => chapterFormulas(c));
    expect(formulas.length).toBe(295);
    expect(new Set(formulas.map((f) => f.id)).size).toBe(295);
    for (const c of handbookChapters)
      for (const f of chapterFormulas(c)) {
        const index = Number(f.id.split('formula-')[1]);
        expect(f.text).toBe(c.sections.find((s) => s.id === f.sectionId)!.formulas[index]);
      }
  });
  it('finds quick tables, hints, traps and full theory without accents', () => {
    for (const [query, chapter] of [
      ['decide', 'verb-patterns'],
      ['advice', 'nouns'],
      ['hardly', 'adverbs'],
      ['in the east', 'articles'],
      ['since', 'tenses'],
      ['despite', 'conjunctions'],
      ['danh tu', 'nouns'],
    ]) {
      expect(
        searchReview(handbookChapters, query).some(
          (r) => r.kind === 'quick' && r.chapter?.id === chapter,
        ),
        query,
      ).toBe(true);
    }
    expect(searchReview(handbookChapters, 'did').some((r) => r.kind === 'guide')).toBe(true);
    expect(searchReview(handbookChapters, 'xyz-no-such-knowledge')).toEqual([]);
  });
  it('upgrades a copy of old preferences and preserves records, bookmarks, reading position and backup validity', () => {
    const legacy = {
      ...initialHandbook,
      mode: 'quick' as const,
      quickReviewVersion: undefined,
      recall: undefined,
      scrollTop: 730,
      openChapters: ['tenses'],
      completed: ['tenses/present-simple'],
      bookmarks: ['nouns/countability'],
    };
    const backup = {
      ...initialState,
      handbook: legacy,
      records: { q: { attempts: 3, correct: 1, wrong: 2, answer: 1, last: 2, subject: 'eng104' } },
    };
    const parsed = parseState(JSON.parse(JSON.stringify(backup)));
    const upgraded = { ...parsed, handbook: upgradeHandbook(parsed.handbook) };
    expect(legacy.mode).toBe('quick');
    expect(upgraded.records).toEqual(backup.records);
    expect(upgraded.handbook).toMatchObject({
      mode: 'cram',
      quickReviewVersion: 1,
      scrollTop: 730,
      openChapters: ['tenses'],
      completed: legacy.completed,
      bookmarks: legacy.bookmarks,
    });
    expect(parseState(JSON.parse(JSON.stringify(upgraded)))).toEqual(upgraded);
    expect(
      upgradeHandbook({
        ...upgraded.handbook,
        mode: 'formulas',
        recall: { 'tenses/present-simple/formula-0': true },
      }),
    ).toMatchObject({ mode: 'formulas', recall: { 'tenses/present-simple/formula-0': true } });
  });
});
