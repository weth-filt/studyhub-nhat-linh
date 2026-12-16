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

export function validateQuickReview(
  chapters,
  reviews,
  groups,
  tenseCues,
  recognitionRows,
  priorityTraps,
) {
  assert.equal(reviews.length, 25);
  assert.equal(new Set(reviews.map((q) => q.chapterId)).size, 25);
  const ordered = groups.flatMap((g) => g.chapters);
  assert.equal(ordered.length, 25);
  assert.equal(new Set(ordered).size, 25);
  const stats = {
    chapters: 25,
    highlightedFormulas: 0,
    tips: 0,
    traps: 0,
    comparisonTables: 0,
    tableRows: 0,
  };
  for (const c of chapters) {
    assert.ok(ordered.includes(c.id), `${c.id} missing group`);
    const q = reviews.find((q) => q.chapterId === c.id);
    assert.ok(
      q && q.focus && q.tips.length >= 2 && q.traps.length >= 2 && q.tables.length >= 1,
      `${c.id} incomplete quick review`,
    );
    assert.ok(q.exampleRefs.length >= 2, `${c.id} quick examples`);
    for (const [id, indices] of Object.entries(q.picks)) {
      const s = c.sections.find((s) => s.id === id);
      assert.ok(s && indices.length > 0, `${c.id}/${id} missing formula source`);
      for (const index of indices)
        assert.ok(s.formulas[index], `${c.id}/${id}/${index} invalid reference`);
      assert.equal(new Set(indices).size, indices.length);
      stats.highlightedFormulas += indices.length;
    }
    for (const [id, index] of q.exampleRefs)
      assert.ok(c.sections.find((s) => s.id === id)?.examples[index], `${c.id} missing example`);
    for (const table of q.tables) {
      assert.ok(table.title && table.rows.length);
      for (const row of table.rows) {
        assert.equal(row.length, table.headers.length);
        assert.ok(row.every((v) => typeof v === 'string' && v.trim()));
      }
      stats.comparisonTables++;
      stats.tableRows += table.rows.length;
    }
    assert.ok(!/TODO|TBD|lorem ipsum|đang biên soạn|sẽ bổ sung/i.test(JSON.stringify(q)));
    stats.tips += q.tips.length;
    stats.traps += q.traps.length;
  }
  assert.equal(Object.keys(tenseCues).length, 12);
  for (const [id, cue] of Object.entries(tenseCues)) {
    assert.ok(chapters.find((c) => c.id === 'tenses').sections.some((s) => s.id === id));
    assert.ok(cue.use && cue.signal && cue.trap, `${id} quick cues`);
  }
  assert.equal(recognitionRows.length, 14);
  assert.equal(priorityTraps.length, 12);
  return stats;
}
