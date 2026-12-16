import { z } from 'zod';
export function shuffle<T>(items: readonly T[], random = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
export function sample<T>(items: readonly T[], count: number): T[] {
  return shuffle(items).slice(0, Math.max(0, Math.min(count, items.length)));
}
export function score(items: { id: string; answer: number }[], answers: Record<string, number>) {
  const correct = items.filter((q) => answers[q.id] === q.answer).length;
  const answered = items.filter((q) => answers[q.id] !== undefined).length;
  return {
    correct,
    wrong: answered - correct,
    blank: items.length - answered,
    total: items.length,
    mark: items.length ? (correct / items.length) * 10 : 0,
  };
}
export const remaining = (deadline: number, now = Date.now()) =>
  Math.max(0, Math.ceil((deadline - now) / 1000));
export const formatTime = (s: number) =>
  `${Math.floor(s / 60)
    .toString()
    .padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
const record = z.object({
  attempts: z.number().int().nonnegative(),
  correct: z.number().int().nonnegative(),
  wrong: z.number().int().nonnegative(),
  last: z.number(),
  answer: z.number().int(),
  subject: z.string(),
});
const exam = z.object({
  id: z.string(),
  subject: z.string(),
  ids: z.array(z.string()),
  answers: z.record(z.string(), z.number().int()),
  deadline: z.number(),
  started: z.number(),
  flags: z.array(z.string()),
  index: z.number().int().nonnegative(),
  shuffleAnswers: z.boolean().optional(),
});
const result = exam.extend({ finished: z.number() });
export const handbookSchema = z.object({
  collapsed: z.boolean(),
  navigatorCollapsed: z.boolean(),
  mode: z.enum(['detailed', 'quick', 'cram', 'formulas']),
  openChapters: z.array(z.string()),
  openSections: z.array(z.string()),
  bookmarks: z.array(z.string()),
  recent: z.array(z.string()),
  completed: z.array(z.string()),
  scrollTop: z.number().nonnegative(),
  quickReviewVersion: z.literal(1).optional(),
  recall: z.record(z.string(), z.boolean()).optional(),
});
export type HandbookPreferences = z.infer<typeof handbookSchema>;
export const initialHandbook: HandbookPreferences = {
  collapsed: false,
  navigatorCollapsed: false,
  mode: 'cram',
  openChapters: [],
  openSections: [],
  bookmarks: [],
  recent: [],
  completed: [],
  scrollTop: 0,
  quickReviewVersion: 1,
  recall: {},
};
export function upgradeHandbook(value?: HandbookPreferences): HandbookPreferences {
  return {
    ...initialHandbook,
    ...value,
    mode: !value?.quickReviewVersion || value.mode === 'quick' ? 'cram' : value.mode,
    quickReviewVersion: 1,
    recall: { ...value?.recall },
  };
}
export const stateSchema = z.object({
  version: z.literal(1),
  records: z.record(z.string(), record),
  bookmarks: z.array(z.string()),
  known: z.array(z.string()),
  results: z.array(result),
  active: exam.nullable(),
  last: z.object({ subject: z.string(), unit: z.string(), question: z.string() }).nullable(),
  plans: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      date: z.string(),
      subject: z.string(),
      done: z.boolean(),
    }),
  ),
  notes: z.string(),
  examDate: z.string(),
  goal: z.number().int().min(1).max(500),
  handbook: handbookSchema.optional(),
});
export type StudyState = z.infer<typeof stateSchema>;
export type Exam = z.infer<typeof exam>;
export const initialState: StudyState = {
  version: 1,
  records: {},
  bookmarks: [],
  known: [],
  results: [],
  active: null,
  last: null,
  plans: [],
  notes: '',
  examDate: '',
  goal: 20,
};
export function parseState(value: unknown): StudyState {
  return stateSchema.parse(value);
}
export function loadState(): { state: StudyState; error: string } {
  try {
    const raw = localStorage.getItem('studyhub.state');
    return { state: raw ? parseState(JSON.parse(raw)) : structuredClone(initialState), error: '' };
  } catch {
    return {
      state: structuredClone(initialState),
      error:
        'Không thể đọc dữ liệu đã lưu. Bản lưu cũ được giữ nguyên; hãy xuất bản sao trước khi nhập dữ liệu mới.',
    };
  }
}
export const progress = (ids: string[], records: StudyState['records']) =>
  ids.length ? Math.round((ids.filter((id) => records[id]).length / ids.length) * 100) : 0;
export function optionOrder(length: number, seed: string) {
  let hash = 2166136261;
  for (const char of seed) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return shuffle(
    Array.from({ length }, (_, i) => i),
    () => {
      hash = (Math.imul(1664525, hash) + 1013904223) | 0;
      return (hash >>> 0) / 4294967296;
    },
  );
}
