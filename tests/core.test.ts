import { describe, it, expect } from 'vitest';
import {
  shuffle,
  sample,
  score,
  remaining,
  initialState,
  parseState,
  progress,
  optionOrder,
} from '../src/core';
describe('Quiz engine', () => {
  it('shuffles a copy without mutating the source or losing items', () => {
    const input = [1, 2, 3, 4, 5];
    const result = shuffle(input, () => 0.1);
    expect(input).toEqual([1, 2, 3, 4, 5]);
    expect(result).not.toEqual(input);
    expect([...result].sort()).toEqual(input);
  });
  it('caps sampling and never repeats a question', () => {
    expect(sample([1, 2, 3], 10).length).toBe(3);
    expect(new Set(sample([1, 2, 3], 3)).size).toBe(3);
    expect(sample([1], -1)).toEqual([]);
  });
  it('counts correct, wrong, unanswered and ignores unrelated answers', () => {
    const result = score(
      [
        { id: 'a', answer: 0 },
        { id: 'b', answer: 1 },
        { id: 'c', answer: 2 },
      ],
      { a: 0, b: 0, z: 2 },
    );
    expect(result).toMatchObject({ correct: 1, wrong: 1, blank: 1, total: 3 });
    expect(result.mark).toBeCloseTo(10 / 3);
  });
  it('handles an empty exam safely', () => expect(score([], {}).mark).toBe(0));
  it('restores the same option order from exam and question IDs', () => {
    const a = optionOrder(4, 'exam1-question1');
    expect(optionOrder(4, 'exam1-question1')).toEqual(a);
    expect([...a].sort()).toEqual([0, 1, 2, 3]);
    expect(a[a.indexOf(2)]).toBe(2);
  });
  it('restores the timer from a deadline and clamps expired time', () => {
    expect(remaining(10000, 8001)).toBe(2);
    expect(remaining(10000, 12000)).toBe(0);
  });
  it('counts unique practiced questions and handles empty progress', () => {
    const r = { attempts: 3, correct: 2, wrong: 1, last: 0, answer: 1, subject: 'hsk1' };
    expect(progress(['a', 'b'], { a: r })).toBe(50);
    expect(progress([], { a: r })).toBe(0);
  });
});
describe('Storage and backup validation', () => {
  it('round trips every field including the active exam', () => {
    const state = {
      ...initialState,
      active: {
        id: 'test',
        subject: 'hsk1',
        ids: ['q1'],
        answers: { q1: 0 },
        deadline: 1000,
        started: 0,
        flags: ['q1'],
        index: 0,
      },
    };
    expect(parseState(JSON.parse(JSON.stringify(state)))).toEqual(state);
  });
  it('rejects unknown versions and malformed backup without silently resetting', () => {
    expect(() => parseState({ ...initialState, version: 100 })).toThrow();
    expect(() => parseState({ version: 1 })).toThrow();
    expect(() => parseState({ ...initialState, goal: -1 })).toThrow();
  });
});
