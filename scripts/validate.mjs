import fs from 'node:fs';
const data = JSON.parse(fs.readFileSync('src/data/content.json', 'utf8'));
const eng104 = JSON.parse(fs.readFileSync('src/data/eng104.json', 'utf8'));
data.questions.push(...eng104.questions);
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
  if (
    q.subject === 'eng104' &&
    (!q.hint ||
      !q.theory ||
      q.optionExplanations?.length !== q.options.length ||
      q.optionExplanations.some((v) => typeof v !== 'string' || !v.trim()))
  )
    throw Error(`Missing ENG 104 learning support: ${q.id}`);
}
for (const v of data.vocab) {
  if (!v.front || !v.back || ids.has(v.id)) throw Error(`Invalid vocabulary: ${v.id}`);
  ids.add(v.id);
}
console.log(
  `Validated ${data.questions.length} questions and ${data.vocab.length} vocabulary entries; all IDs unique and answer indices valid.`,
);
