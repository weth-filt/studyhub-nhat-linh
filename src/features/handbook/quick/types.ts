import type { GrammarTable } from '../types';

export interface QuickReview {
  chapterId: string;
  focus: string;
  // Indices reference the unchanged full handbook: a formula has one source.
  picks: Record<string, number[]>;
  tips: string[];
  traps: string[];
  tables: (GrammarTable & { title: string })[];
  exampleRefs: [string, number][];
  keywords: string[];
}
export const q = (
  chapterId: string,
  focus: string,
  picks: QuickReview['picks'],
  tips: string[],
  traps: string[],
  tables: QuickReview['tables'],
  exampleRefs: QuickReview['exampleRefs'],
  keywords: string[] = [],
): QuickReview => ({ chapterId, focus, picks, tips, traps, tables, exampleRefs, keywords });
export const t = (title: string, headers: string[], rows: string[][]) => ({ title, headers, rows });
