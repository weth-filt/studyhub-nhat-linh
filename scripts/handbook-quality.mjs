import assert from 'node:assert/strict';

// This validates editorial completeness and structural consistency. Grammar
// accuracy still requires reading the material against the cited references.
export function validateHandbook(chapters) {
  assert.equal(chapters.length, 25, 'Expected 25 chapters');
  const ids = new Set();
  const definitions = new Set();
  const stats = {
    chapters: chapters.length,
    sections: 0,
    formulas: 0,
    examples: 0,
    tables: 0,
    mistakes: 0,
  };
  const table = (t) => {
    assert.ok(t.headers.length >= 2 && t.rows.length > 0);
    for (const row of t.rows) {
      assert.equal(row.length, t.headers.length, 'Table column count');
      assert.ok(row.every((cell) => typeof cell === 'string' && cell.trim()));
    }
    stats.tables++;
  };
  for (const c of chapters) {
    assert.ok(!ids.has(c.id), `Duplicate chapter ${c.id}`);
    ids.add(c.id);
    assert.ok(c.titleEn && c.titleVi && c.sections.length >= 2, c.id);
    assert.equal(c.summary.rows.length, c.sections.length, `${c.id} summary`);
    table(c.summary);
    for (const [index, s] of c.sections.entries()) {
      const key = `${c.id}/${s.id}`;
      assert.ok(!ids.has(key), `Duplicate section ${key}`);
      ids.add(key);
      assert.ok(s.titleEn && s.titleVi && s.definition.length > 50, `${key} definition`);
      assert.ok(!definitions.has(s.definition), `${key} repeated definition`);
      definitions.add(s.definition);
      for (const field of ['formulas', 'usage', 'notes', 'mistakes'])
        assert.ok(s[field].length > 0, `${key} missing ${field}`);
      assert.ok(s.examples.length >= 2, `${key} translated examples`);
      for (const e of s.examples) {
        assert.ok(e.en.trim() && e.vi.trim(), `${key} example translation`);
        if (e.focus) assert.ok(e.en.includes(e.focus), `${key} highlight ${e.focus}`);
      }
      for (const m of s.mistakes)
        assert.ok(m.wrong && m.right && m.why && m.wrong !== m.right, key);
      assert.equal(c.summary.rows[index][1], s.formulas.join('\n'), `${key} summary consistency`);
      assert.ok(
        !/TODO|TBD|lorem ipsum|đang biên soạn|sẽ bổ sung/i.test(JSON.stringify(s)),
        `${key} placeholder`,
      );
      if (s.table) table(s.table);
      stats.sections++;
      stats.formulas += s.formulas.length;
      stats.examples += s.examples.length;
      stats.mistakes += s.mistakes.length;
    }
  }
  const tenses = chapters.find((c) => c.id === 'tenses');
  for (const time of ['present', 'past', 'future'])
    for (const aspect of ['simple', 'continuous', 'perfect', 'perfect-continuous']) {
      const s = tenses.sections.find((v) => v.id === `${time}-${aspect}`);
      assert.ok(s, `${time}-${aspect} missing`);
      for (const label of ['(+)', '(−)', '(?)'])
        assert.ok(
          s.formulas.some((f) => f.startsWith(label)),
          `${s.id} ${label} missing`,
        );
    }
  return stats;
}
