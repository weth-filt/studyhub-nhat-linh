import { AlertTriangle, Lightbulb, ArrowUpRight } from 'lucide-react';
import type { GrammarChapter } from './types';
import { chapterFormulas, quickByChapter, tenseCues } from './quick';
import { FormulaList } from './FormulaList';
import type { RecallProps } from './FormulaList';
import { TheoryTable } from './SectionContent';

export function QuickContent({
  chapter,
  mode,
  onDetailed,
  ...memory
}: RecallProps & { chapter: GrammarChapter; mode: 'cram' | 'formulas'; onDetailed: () => void }) {
  const q = quickByChapter[chapter.id];
  const formulas = chapterFormulas(chapter, mode === 'cram');
  return (
    <div className={`quick-review-content ${mode}`}>
      <p className="quick-focus">{q.focus}</p>
      <h4>Công thức cần nhớ</h4>
      {chapter.id === 'tenses' && mode === 'cram' ? (
        <div
          className="theory-table-wrap tense-cheat"
          role="region"
          tabIndex={0}
          aria-label="Bảng ôn nhanh đủ 12 thì"
        >
          <table>
            <thead>
              <tr>
                <th scope="col">Thì & công thức</th>
                <th scope="col">Dùng khi nào · nhận diện · bẫy</th>
              </tr>
            </thead>
            <tbody>
              {formulas
                .filter((e) => !memory.unrememberedOnly || !memory.recall[e.id])
                .map((e) => {
                  const s = chapter.sections.find((s) => s.id === e.sectionId)!;
                  const cue = tenseCues[s.id];
                  return (
                    <tr key={e.id}>
                      <td>
                        <strong>{s.titleEn}</strong>
                        <FormulaList entries={[e]} {...memory} />
                      </td>
                      <td>
                        <p>{cue.use}</p>
                        <p>
                          <strong>Dấu hiệu:</strong> {cue.signal}
                        </p>
                        <p className="quick-trap">
                          <AlertTriangle size={14} />
                          {cue.trap}
                        </p>
                        <p lang="en">{s.examples[0].en}</p>
                        <p className="translation">{s.examples[0].vi}</p>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
          {!formulas.some((e) => !memory.unrememberedOnly || !memory.recall[e.id]) && (
            <p role="status">Đã nhớ đủ 12 công thức thì. Bỏ bộ lọc để xem lại.</p>
          )}
        </div>
      ) : (
        <FormulaList entries={formulas} {...memory} />
      )}
      {mode === 'cram' && (
        <>
          <h4>
            <Lightbulb size={16} />
            Mẹo nhận diện & loại trừ
          </h4>
          <ul>
            {q.tips.map((tip) => (
              <li className="quick-tip" key={tip}>
                {tip}
              </li>
            ))}
          </ul>
          <h4>
            <AlertTriangle size={16} />
            Bẫy thường gặp
          </h4>
          <ul className="quick-traps">
            {q.traps.map((trap) => (
              <li className="quick-trap" key={trap}>
                {trap}
              </li>
            ))}
          </ul>
          {q.tables.map((table) => (
            <div className="quick-table" key={table.title}>
              <h4>{table.title}</h4>
              <TheoryTable table={table} />
            </div>
          ))}
          <h4>Ví dụ ngắn</h4>
          <div className="theory-examples">
            {q.exampleRefs.map(([id, index]) => {
              const e = chapter.sections.find((s) => s.id === id)!.examples[index];
              return (
                <div className="quick-example" key={`${id}-${index}`}>
                  <p lang="en">{e.en}</p>
                  <p className="translation">{e.vi}</p>
                </div>
              );
            })}
          </div>
        </>
      )}
      <button className="text-link quick-full-link" onClick={onDetailed}>
        <ArrowUpRight size={15} />
        Xem lý thuyết đầy đủ
      </button>
    </div>
  );
}
