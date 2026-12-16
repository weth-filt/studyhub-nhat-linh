import type { GrammarChapter, GrammarSection } from './types';
export const normalizeTheory = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
export const sectionKey = (chapter: string, section: string) => `${chapter}/${section}`;
export function sectionText(chapter: GrammarChapter, section: GrammarSection) {
  return [
    chapter.titleEn,
    chapter.titleVi,
    section.titleEn,
    section.titleVi,
    section.definition,
    ...section.formulas,
    ...section.usage,
    ...section.notes,
    ...(section.signals || []),
    ...(section.keywords || []),
    ...section.examples.flatMap((e) => [e.en, e.vi, e.note || '']),
    ...section.mistakes.flatMap((m) => [m.wrong, m.right, m.why]),
    ...(section.table?.rows.flat() || []),
    ...(section.vocabulary || []).flatMap((v) => [v.term, v.meaning, v.example || '']),
  ].join(' · ');
}
export function searchHandbook(chapters: GrammarChapter[], query: string, filter = 'all') {
  const tokens = normalizeTheory(query.trim()).split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  return chapters
    .filter((c) => filter === 'all' || c.id === filter)
    .flatMap((chapter) =>
      chapter.sections.flatMap((section) => {
        const text = sectionText(chapter, section);
        const normalized = normalizeTheory(text);
        if (!tokens.every((t) => normalized.includes(t))) return [];
        const index = normalized.indexOf(normalizeTheory(query.trim()));
        const first = index < 0 ? normalized.indexOf(tokens[0]) : index;
        return [
          {
            chapter,
            section,
            key: sectionKey(chapter.id, section.id),
            snippet: `${first > 45 ? '…' : ''}${text.slice(Math.max(0, first - 45), first + 140)}${first + 140 < text.length ? '…' : ''}`,
          },
        ];
      }),
    );
}
