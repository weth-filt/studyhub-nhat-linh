import content from './catalog.json';
export interface Question {
  id: string;
  subject: string;
  unit: string;
  category: string;
  text: string;
  options: string[];
  answer: number;
  explanation: string;
  translation: string;
  audio: string;
  context: string;
}
export const questions: Question[] = content.questions;
export const vocabulary = content.vocab;
export const lessons = content.lessons;
export const subjects = [
  {
    id: 'hsk1',
    name: 'Tiếng Trung',
    subtitle: 'HSK 1 · Hán ngữ sơ cấp',
    code: 'CHI 101 K',
    description: 'Từng nét chữ, mở ra một thế giới mới.',
    symbol: '中文',
    color: 'lavender',
    units: lessons
      .map((l) => ({ id: String(l.id), title: `${l.code}: ${l.titleVi}`, subtitle: l.titleZh }))
      .concat([
        { id: 'pdf', title: 'Chuyên đề PDF', subtitle: 'Bài khóa 3 mở rộng' },
        { id: 'mock', title: 'Đề thi thử cuối kỳ', subtitle: 'Ôn tập tổng hợp' },
      ]),
  },
  {
    id: 'english',
    name: 'Tiếng Anh',
    subtitle: 'Reflect · Reading & Writing 1',
    code: 'REFLECT RW1',
    description: 'Đọc để khám phá. Viết để kết nối.',
    symbol: 'Aa',
    color: 'blue',
    units: content.english.map((u) => ({
      id: String(u.unit),
      title: u.title,
      subtitle: u.subtitle,
    })),
  },
];
export const subjectById = (id: string) => subjects.find((s) => s.id === id);
