import { foundations } from './foundations';
import { verbs } from './verbs';
import { clauses } from './clauses';
export const handbookChapters = [...foundations, ...verbs, ...clauses];
export const handbookScope =
  'Tài liệu ngữ pháp bổ trợ do StudyHub biên soạn. Phạm vi mở rộng ngoài ngân hàng câu hỏi; chưa xác nhận toàn bộ là chương trình ENG 104 chính thức.';
export const handbookSymbols = [
  ['S', 'Subject · chủ ngữ'],
  ['V', 'Verb · động từ'],
  ['O', 'Object · tân ngữ'],
  ['C', 'Complement · bổ ngữ'],
  ['N / NP', 'Noun / noun phrase · danh từ / cụm danh từ'],
  ['Adj / Adv', 'Adjective / adverb · tính từ / trạng từ'],
  ['V1 / V2 / V3', 'Nguyên mẫu / quá khứ / quá khứ phân từ'],
  ['V-ing', 'Dạng -ing'],
  ['Ø', 'Không dùng mạo từ'],
];
export const handbookReferences = [
  {
    title: 'Cambridge English Grammar Today · Articles',
    url: 'https://dictionary.cambridge.org/grammar/british-grammar/articles',
  },
  {
    title: 'British Council · Present perfect',
    url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect',
  },
  {
    title: 'Cambridge · Future perfect continuous',
    url: 'https://dictionary.cambridge.org/grammar/british-grammar/future-perfect-continuous',
  },
  {
    title: 'British Council · Conditionals',
    url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second',
  },
  {
    title: 'Cambridge · Must and have to',
    url: 'https://dictionary.cambridge.org/grammar/british-grammar/have-to-and-must',
  },
  {
    title: 'Cambridge · Verb patterns',
    url: 'https://dictionary.cambridge.org/grammar/british-grammar/verb-patterns-verb-infinitive-or-verb-ing',
  },
  {
    title: 'Cambridge · Reported speech',
    url: 'https://dictionary.cambridge.org/grammar/british-grammar/reported-speech-indirect-speech',
  },
  {
    title: 'British Council · Reporting verbs',
    url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/c1/patterns-reporting-verbs',
  },
];
