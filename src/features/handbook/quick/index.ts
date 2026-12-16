import type { GrammarChapter } from '../types';
import { quickFoundations } from './foundations';
import { quickVerbs, tenseCues } from './verbs';
import { quickClauses } from './clauses';
export { tenseCues } from './verbs';
export const quickReviews = [...quickFoundations, ...quickVerbs, ...quickClauses];
export const quickByChapter = Object.fromEntries(quickReviews.map((r) => [r.chapterId, r]));
export const reviewGroups = [
  {
    id: 'A',
    title: 'Kiến thức ưu tiên ôn',
    chapters: [
      'verb-patterns',
      'nouns',
      'quantifiers',
      'adjectives',
      'adverbs',
      'word-classes',
      'word-formation',
      'tenses',
      'agreement',
      'articles',
      'determiners',
    ],
  },
  {
    id: 'B',
    title: 'Cấu trúc dễ nhầm',
    chapters: [
      'pronouns',
      'prepositions',
      'conjunctions',
      'comparisons',
      'modals',
      'phrasal-verbs',
      'transformations',
    ],
  },
  {
    id: 'C',
    title: 'Kiến thức bổ sung',
    chapters: [
      'passive',
      'conditionals',
      'relatives',
      'reported',
      'questions',
      'wishes',
      'sentence-structure',
    ],
  },
];
export interface FormulaEntry {
  id: string;
  sectionId: string;
  label: string;
  text: string;
}
export function chapterFormulas(chapter: GrammarChapter, highlighted = false): FormulaEntry[] {
  const picks = quickByChapter[chapter.id].picks;
  return chapter.sections.flatMap((s) =>
    s.formulas.flatMap((text, index) =>
      !highlighted || picks[s.id]?.includes(index)
        ? [
            {
              id: `${chapter.id}/${s.id}/formula-${index}`,
              sectionId: s.id,
              label: s.titleVi,
              text,
            },
          ]
        : [],
    ),
  );
}
export function quickText(chapter: GrammarChapter) {
  const q = quickByChapter[chapter.id];
  const tenseText =
    chapter.id === 'tenses'
      ? Object.entries(tenseCues).flatMap(([id, c]) => [id, c.use, c.signal, c.trap])
      : [];
  return [
    q.focus,
    ...chapterFormulas(chapter, true).flatMap((f) => [f.label, f.text]),
    ...q.exampleRefs.flatMap(([id, index]) => {
      const e = chapter.sections.find((s) => s.id === id)!.examples[index];
      return [e.en, e.vi];
    }),
    ...q.tips,
    ...q.traps,
    ...q.keywords,
    ...q.tables.flatMap((t) => [t.title, ...t.headers, ...t.rows.flat()]),
    ...tenseText,
  ].join(' · ');
}
