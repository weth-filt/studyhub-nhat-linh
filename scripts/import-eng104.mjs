import fs from 'node:fs';
import crypto from 'node:crypto';
import ts from 'typescript';

// Parse data literals only. Never execute the attached HTML or its scripts.
const source = fs.readFileSync('sources/eng104.html', 'utf8');
const script = source.match(/<script\b[^>]*>([\s\S]*?)<\/script>/i)?.[1];
if (!script) throw new Error('Missing ENG 104 data script.');
const ast = ts.createSourceFile(
  'eng104.js',
  script,
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.JS,
);
let initializer;
function visit(node) {
  if (ts.isVariableDeclaration(node) && node.name.getText(ast) === 'topics')
    initializer = node.initializer;
  ts.forEachChild(node, visit);
}
visit(ast);
function literal(node) {
  if (node && ts.isStringLiteral(node)) return node.text;
  if (node && ts.isArrayLiteralExpression(node)) return node.elements.map(literal);
  throw new Error('ENG 104 topics must contain only string and array literals.');
}
const raw = literal(initializer);
const explanations = JSON.parse(fs.readFileSync('src/data/eng104-explanations.json', 'utf8'));
const topics = raw.map((topic, i) => {
  if (
    topic.length !== 5 ||
    topic.slice(0, 4).some((v) => typeof v !== 'string') ||
    !Array.isArray(topic[4])
  )
    throw new Error(`Invalid topic ${i}.`);
  return {
    id: String(i + 1),
    title: topic[0],
    theory: topic[1],
    example: topic[2],
    hint: topic[3],
    questionCount: topic[4].length,
  };
});
const questions = raw.flatMap((topic, i) =>
  topic[4].map((row, j) => {
    if (
      row.length !== 6 ||
      row.some((v) => typeof v !== 'string') ||
      new Set(row.slice(1, 5)).size !== 4
    )
      throw new Error(`Invalid question ${i}-${j}.`);
    const id = `eng104-${i}-${j}`;
    if (
      !Array.isArray(explanations[id]) ||
      explanations[id].length !== 3 ||
      explanations[id].some((s) => typeof s !== 'string' || !s.trim())
    )
      throw new Error(`Missing distractor explanations: ${id}`);
    const reasons = [row[5], ...explanations[id]];
    // Stable rotation avoids every source answer appearing in position A.
    const order = Array.from({ length: 4 }, (_, n) => (n + i + j) % 4);
    return {
      id,
      subject: 'eng104',
      unit: String(i + 1),
      category: topic[0],
      text: row[0],
      options: order.map((n) => row[n + 1]),
      answer: order.indexOf(0),
      explanation: row[5],
      optionExplanations: order.map((n) => reasons[n]),
      hint: topic[3],
      theory: topic[1],
      translation: '',
      audio: '',
      context: '',
    };
  }),
);
const result = {
  title: 'Basic English Grammar',
  code: 'ENG 104',
  notice:
    'Học liệu tự biên soạn theo các dạng bài trong ảnh giáo trình; không phải đề thi chính thức.',
  sourceSha256: crypto.createHash('sha256').update(source).digest('hex'),
  topics,
  questions,
};
fs.writeFileSync('src/data/eng104.json', JSON.stringify(result, null, 2) + '\n');
console.log(
  `Imported ENG 104: ${topics.length} topics, ${questions.length} questions. SHA256 ${result.sourceSha256}`,
);
