import fs from 'node:fs';
import ts from 'typescript';
import { validateHandbook } from './handbook-quality.mjs';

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
