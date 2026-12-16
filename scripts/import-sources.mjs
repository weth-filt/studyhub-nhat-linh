import fs from 'node:fs';
import vm from 'node:vm';
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of fs.readdirSync('sources').filter((x) => /^data-.*\.js$/.test(x)))
  vm.runInContext(fs.readFileSync(`sources/${f}`, 'utf8'), ctx, { timeout: 1000 });
const raw = ctx.window;
const english = JSON.parse(
  fs.readFileSync('sources/english.html', 'utf8').match(/const QUIZ_DATA = (\[.*?\]);/s)[1],
);
const lessons = Object.entries(raw)
  .filter(([k]) => k.includes('LESSONS'))
  .flatMap(([, v]) => v)
  .sort((a, b) => a.id - b.id);
const questions = [];
function collect(node, unit, path, context = '') {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node.opts) && Number.isInteger(node.ans)) {
    questions.push({
      id: `hsk1-${unit}-${path}`,
      subject: 'hsk1',
      unit: String(unit),
      category: path.split('.').slice(0, -1).join(' · '),
      text: node.q || node.question || node.sentence || node.prompt || 'Chọn đáp án đúng',
      options: node.opts.map((o) =>
        typeof o === 'string' ? o : [o.zh, o.py, o.vi].filter(Boolean).join(' · '),
      ),
      answer: node.ans,
      explanation: node.explain || node.exp || node.fullZh || '',
      translation: node.vi || '',
      audio: node.audioText || '',
      context: node.passage || context,
    });
    return;
  }
  for (const [key, value] of Object.entries(node))
    if (value && typeof value === 'object') collect(value, unit, `${path}.${key}`, context);
}
for (const l of lessons)
  collect(
    l,
    l.id,
    'lesson',
    l.dialogues
      ?.map(
        (d) =>
          `${d.title}\n${d.lines?.map((x) => `${x.sp}: ${x.zh}\n${x.py}\n${x.vi}`).join('\n')}`,
      )
      .join('\n\n') || '',
  );
for (const q of questions) {
  if (!q.category.includes('listeningMcq')) continue;
  const lesson = lessons.find((l) => String(l.id) === q.unit);
  const source = lesson?.listeningMcq[Number(q.id.split('.').at(-1))];
  const dialogue = lesson?.dialogues[source?.dialogueIdx];
  q.audio = dialogue?.lines?.map((line) => line.zh).join('。') || '';
}
for (const [key, value] of Object.entries(raw))
  if (!key.includes('LESSONS')) collect(value, key.includes('MOCK') ? 'mock' : 'pdf', key);
for (const key of ['part2Matching', 'part3FillBank']) {
  const part = raw.HSK1_MOCK_EXAM[key];
  for (const q of part.questions) {
    const answer = part.bank.findIndex((o) => o.key === q.ans);
    if (answer < 0) throw new Error('Unresolved bank answer');
    questions.push({
      id: `hsk1-mock-${key}-${q.num}`,
      subject: 'hsk1',
      unit: 'mock',
      category: key,
      text: q.zh,
      options: part.bank.map((o) => `${o.zh} · ${o.py} · ${o.vi}`),
      answer,
      explanation: q.explain || q.fullZh || '',
      translation: q.vi || '',
      audio: '',
      context: '',
    });
  }
}
for (const u of english)
  u.questions.forEach((q, i) =>
    questions.push({
      id: `english-u${u.unit}_q${i}`,
      subject: 'english',
      unit: String(u.unit),
      category: q.cat,
      text: q.q,
      options: q.opts,
      answer: q.ans,
      explanation: q.exp,
      translation: '',
      audio: '',
      context: '',
    }),
  );
const vocab = lessons.flatMap((l) =>
  l.vocab.map((v, i) => ({
    id: `hsk1-v-${l.id}-${i}`,
    unit: String(l.id),
    front: v.hz,
    back: v.vi,
    pinyin: v.py,
    example: v.exZh,
    translation: v.exVi,
  })),
);
const categories = {
  grammarMcq: 'Ngữ pháp',
  fillMcq: 'Điền từ',
  readingMcq: 'Đọc hiểu',
  listeningMcq: 'Nghe hiểu',
  pdfMcq: 'Chuyên đề ôn tập',
  part1Listening: 'Nghe hiểu',
  part2Matching: 'Nối câu',
  part3FillBank: 'Điền từ',
  part4Reading: 'Đọc hiểu',
};
for (const q of questions)
  q.category =
    Object.entries(categories).find(([key]) => q.category.includes(key))?.[1] || q.category;
const pdf = raw.HSK1_PDF_SPECIAL;
for (const [i, v] of (pdf.extraVocab || []).entries())
  vocab.push({
    id: `hsk1-v-pdf-${i}`,
    unit: 'pdf',
    front: v.hz,
    back: v.vi,
    pinyin: v.py,
    example: v.exZh,
    translation: v.exVi,
  });
fs.writeFileSync(
  'src/data/content.json',
  JSON.stringify(
    { questions, vocab, lessons, english, special: pdf, mock: raw.HSK1_MOCK_EXAM },
    null,
    2,
  ),
);
fs.writeFileSync(
  'src/data/catalog.json',
  JSON.stringify({
    questions: questions.map((q) => ({
      ...q,
      context: q.context ? Array.from(new Set(q.context.split('\n\n'))).join('\n\n') : '',
    })),
    vocab,
    lessons: lessons.map(({ id, code, titleVi, titleZh }) => ({ id, code, titleVi, titleZh })),
    english: english.map(({ unit, title, subtitle }) => ({ unit, title, subtitle })),
  }),
);
console.log(
  `Imported ${questions.length} questions, ${vocab.length} vocabulary entries, ${lessons.length} HSK lessons, ${english.length} English units.`,
);
