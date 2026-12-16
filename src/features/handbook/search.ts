import type { GrammarChapter, GrammarSection } from './types';
import { quickText } from './quick';
import { examSteps, recognitionRows, priorityTraps } from './quick/strategy';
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
export function searchReview(chapters: GrammarChapter[], query: string, filter = 'all') {
  const needle = normalizeTheory(query.trim());
  const tokens = needle.split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  const matches = (text: string) => tokens.every((token) => normalizeTheory(text).includes(token));
  const snippet = (text: string) => {
    const normalized = normalizeTheory(text);
    const index = Math.max(
      0,
      normalized.indexOf(needle) < 0 ? normalized.indexOf(tokens[0]) : normalized.indexOf(needle),
    );
    return `${index > 35 ? '…' : ''}${text.slice(Math.max(0, index - 35), index + 145)}…`;
  };
  const quick = chapters
    .filter((c) => filter === 'all' || c.id === filter)
    .flatMap((chapter) => {
      const text = `${chapter.titleEn} · ${chapter.titleVi} · ${quickText(chapter)}`;
      return matches(text)
        ? [
            {
              kind: 'quick' as const,
              key: `${chapter.id}/quick-review`,
              chapter,
              section: undefined,
              title: chapter.titleVi,
              subtitle: `Ôn cấp tốc · ${chapter.titleEn}`,
              snippet: snippet(text),
            },
          ]
        : [];
    });
  const detailed = searchHandbook(chapters, query, filter).map((r) => ({
    ...r,
    kind: 'section' as const,
    title: r.section.titleVi,
    subtitle: `Lý thuyết đầy đủ · ${r.chapter.titleEn}`,
  }));
  const guides =
    filter === 'all'
      ? [
          {
            id: 'recognition',
            title: 'Mẹo nhận diện đáp án',
            text: [...examSteps, ...recognitionRows.flat()].join(' · '),
          },
          { id: 'traps', title: 'Bẫy đề thi cần nhớ', text: priorityTraps.flat().join(' · ') },
        ]
          .filter((g) => matches(`${g.title} · ${g.text}`))
          .map((g) => ({
            kind: 'guide' as const,
            key: `guide-${g.id}`,
            chapter: undefined,
            section: undefined,
            title: g.title,
            subtitle: 'Tra cứu chung',
            snippet: snippet(g.text),
          }))
      : [];
  return [...quick, ...guides, ...detailed];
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
