import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import crypto from 'node:crypto';
import ts from 'typescript';
import eng104 from '../src/data/eng104.json';
import { questions, subjects } from '../src/data';
import { parseState, initialState } from '../src/core';

describe('ENG 104 source fidelity and integration', () => {
  it('preserves every source question, correct answer, rule and hint', () => {
    const source = fs.readFileSync('sources/eng104.html', 'utf8');
    expect(crypto.createHash('sha256').update(source).digest('hex')).toBe(eng104.sourceSha256);
    const ast = ts.createSourceFile(
      'attached.js',
      source.match(/<script>([\s\S]*?)<\/script>/)![1],
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.JS,
    );
    let topicNodes: ts.NodeArray<ts.Expression> | undefined;
    function find(node: ts.Node) {
      if (
        ts.isVariableDeclaration(node) &&
        node.name.getText(ast) === 'topics' &&
        node.initializer &&
        ts.isArrayLiteralExpression(node.initializer)
      )
        topicNodes = node.initializer.elements;
      ts.forEachChild(node, find);
    }
    find(ast);
    expect(topicNodes).toHaveLength(14);
    let count = 0;
    topicNodes!.forEach((node, i) => {
      if (!ts.isArrayLiteralExpression(node)) throw new Error('Invalid source topic');
      const rows = node.elements[4];
      if (!ts.isArrayLiteralExpression(rows)) throw new Error('Invalid source questions');
      rows.elements.forEach((row, j) => {
        if (!ts.isArrayLiteralExpression(row)) throw new Error('Invalid source question');
        const strings = row.elements.map((s) => {
          if (!ts.isStringLiteral(s)) throw new Error('Not a literal');
          return s.text;
        });
        const imported = eng104.questions.find((q) => q.id === `eng104-${i}-${j}`)!;
        expect(imported.text).toBe(strings[0]);
        expect(imported.options[imported.answer]).toBe(strings[1]);
        expect(imported.explanation).toBe(strings[5]);
        expect(new Set(imported.options)).toEqual(new Set(strings.slice(1, 5)));
        count++;
      });
    });
    expect(count).toBe(72);
  });
  it('provides an explanation for all four choices and avoids an all-A answer key', () => {
    for (const q of eng104.questions) {
      expect(q.hint.length).toBeGreaterThan(10);
      expect(q.theory.length).toBeGreaterThan(30);
      expect(q.optionExplanations).toHaveLength(4);
      expect(q.optionExplanations.every((reason) => reason.length > 10)).toBe(true);
      expect(q.optionExplanations[q.answer]).toBe(q.explanation);
    }
    expect(new Set(eng104.questions.map((q) => q.answer)).size).toBe(4);
  });
  it('registers a separate subject without changing existing banks or saved progress', () => {
    expect(subjects.map((s) => s.id)).toEqual(['hsk1', 'english', 'eng104']);
    expect(questions.filter((q) => q.subject === 'eng104')).toHaveLength(72);
    expect(questions.filter((q) => q.subject !== 'eng104')).toHaveLength(317);
    expect(new Set(questions.map((q) => q.id)).size).toBe(389);
    const old = {
      ...initialState,
      records: {
        'english-u1_q0': {
          attempts: 2,
          correct: 1,
          wrong: 1,
          last: 100,
          answer: 0,
          subject: 'english',
        },
      },
    };
    expect(parseState(JSON.parse(JSON.stringify(old)))).toEqual(old);
  });
});
