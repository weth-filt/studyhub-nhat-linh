import fs from 'node:fs';
import ts from 'typescript';
import { validateHandbook, validateQuickReview } from './handbook-quality.mjs';

const base = new URL('../src/features/handbook/', import.meta.url);
const encode = (code) => `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
const compile = (file) =>
  ts.transpileModule(fs.readFileSync(new URL(file, base), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
const types = encode(compile('types.ts'));
const chapters = [];
for (const name of ['foundations', 'verbs', 'clauses']) {
  const code = compile(`data/${name}.ts`).replace(/from ['"]\.\.\/types['"]/g, `from '${types}'`);
  const data = await import(encode(code));
  chapters.push(...data[name]);
}
console.log('Handbook quality:', JSON.stringify(validateHandbook(chapters)));
const quickTypes = encode(compile('quick/types.ts'));
const quickModules = {};
const reviews = [];
for (const [file, name] of [
  ['foundations', 'quickFoundations'],
  ['verbs', 'quickVerbs'],
  ['clauses', 'quickClauses'],
]) {
  const code = compile(`quick/${file}.ts`).replace(
    /from ['"]\.\/types['"]/g,
    `from '${quickTypes}'`,
  );
  quickModules[file] = encode(code);
  const data = await import(quickModules[file]);
  reviews.push(...data[name]);
}
let index = compile('quick/index.ts');
for (const [name, url] of Object.entries(quickModules))
  index = index.replaceAll(`'./${name}'`, `'${url}'`).replaceAll(`"./${name}"`, `'${url}'`);
const { reviewGroups, tenseCues } = await import(encode(index));
const { recognitionRows, priorityTraps } = await import(encode(compile('quick/strategy.ts')));
console.log(
  'Quick review quality:',
  JSON.stringify(
    validateQuickReview(chapters, reviews, reviewGroups, tenseCues, recognitionRows, priorityTraps),
  ),
);
