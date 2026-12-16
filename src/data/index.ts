import content from './catalog.json';
import eng104 from './eng104.json';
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
  hint?: string;
  theory?: string;
  optionExplanations?: string[];
}
export const questions: Question[] = [...content.questions, ...eng104.questions];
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
    lessonCount: 15,
    coverTag: '语言学习 · LANGUAGE',
    coverLabel: 'HÀNH TRÌNH HÁN NGỮ',
    coverCaption: '汉语教程 · 第一册',
    reviewFeedback: 'manual',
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
    lessonCount: content.english.length,
    coverTag: 'READ. WRITE. REFLECT.',
    coverLabel: 'A WORLD OF WORDS',
    coverCaption: 'Reflect / Level 1',
    reviewFeedback: 'manual',
    units: content.english.map((u) => ({
      id: String(u.unit),
      title: u.title,
      subtitle: u.subtitle,
    })),
  },
  {
    id: 'eng104',
    name: 'Ngữ pháp tiếng Anh',
    subtitle: 'ENG 104 · Basic English Grammar',
    code: 'ENG 104',
    description: 'Nắm chắc cấu trúc. Tự tin trong từng câu trả lời.',
    symbol: 'S+V',
    color: 'emerald',
    lessonCount: eng104.topics.length,
    coverTag: 'UNDERSTAND. PRACTISE. MASTER.',
    coverLabel: 'NỀN TẢNG NGỮ PHÁP',
    coverCaption: 'Basic English Grammar / ENG 104',
    reviewFeedback: 'immediate',
    units: eng104.topics.map((t) => ({ id: t.id, title: t.title, subtitle: t.example })),
  },
];
export const subjectById = (id: string) => subjects.find((s) => s.id === id);
