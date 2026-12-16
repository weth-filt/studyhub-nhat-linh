export interface GrammarExample {
  en: string;
  vi: string;
  focus?: string;
  note?: string;
}
export interface GrammarMistake {
  wrong: string;
  right: string;
  why: string;
}
export interface GrammarTable {
  headers: string[];
  rows: string[][];
}
export interface GrammarSection {
  id: string;
  titleEn: string;
  titleVi: string;
  definition: string;
  formulas: string[];
  usage: string[];
  examples: GrammarExample[];
  notes: string[];
  mistakes: GrammarMistake[];
  signals?: string[];
  table?: GrammarTable;
  vocabulary?: { term: string; meaning: string; example?: string }[];
  keywords?: string[];
}
export interface GrammarChapter {
  id: string;
  titleEn: string;
  titleVi: string;
  sections: GrammarSection[];
  summary: GrammarTable;
}
export function section(
  id: string,
  titleEn: string,
  titleVi: string,
  definition: string,
  formulas: string[],
  usage: string[],
  examples: GrammarExample[],
  notes: string[],
  mistakes: GrammarMistake[],
  extra: Partial<Pick<GrammarSection, 'signals' | 'table' | 'vocabulary' | 'keywords'>> = {},
): GrammarSection {
  return { id, titleEn, titleVi, definition, formulas, usage, examples, notes, mistakes, ...extra };
}
export function chapter(
  id: string,
  titleEn: string,
  titleVi: string,
  sections: GrammarSection[],
): GrammarChapter {
  return {
    id,
    titleEn,
    titleVi,
    sections,
    summary: {
      headers: ['Mục kiến thức', 'Công thức / quy tắc tra cứu'],
      rows: sections.map((s) => [`${s.titleEn} · ${s.titleVi}`, s.formulas.join('\n')]),
    },
  };
}
export const ex = (en: string, vi: string, focus?: string, note?: string): GrammarExample => ({
  en,
  vi,
  focus,
  note,
});
export const err = (wrong: string, right: string, why: string): GrammarMistake => ({
  wrong,
  right,
  why,
});
