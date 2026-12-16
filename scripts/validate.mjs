import fs from 'node:fs';
const data = JSON.parse(fs.readFileSync('src/data/content.json', 'utf8'));
const ids = new Set();
for (const q of data.questions) {
  if (ids.has(q.id)) throw Error(`Duplicate: ${q.id}`);
  ids.add(q.id);
  if (
    !q.text ||
    q.options.length < 2 ||
    !Number.isInteger(q.answer) ||
    q.answer < 0 ||
    q.answer >= q.options.length
  )
    throw Error(`Invalid question: ${q.id}`);
}
for (const v of data.vocab) {
  if (!v.front || !v.back || ids.has(v.id)) throw Error(`Invalid vocabulary: ${v.id}`);
  ids.add(v.id);
}
console.log(
  `Validated ${data.questions.length} questions and ${data.vocab.length} vocabulary entries; all IDs unique and answer indices valid.`,
);
