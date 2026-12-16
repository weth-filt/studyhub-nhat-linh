import { Info, CheckCircle2, XCircle } from 'lucide-react';
import type { GrammarSection, GrammarTable } from './types';
import { FormulaList } from './FormulaList';
import type { RecallProps } from './FormulaList';
export function TheoryTable({ table }: { table: GrammarTable }) {
  return (
    <div
      className="theory-table-wrap"
      tabIndex={0}
      role="region"
      aria-label="Bảng kiến thức có thể cuộn ngang"
    >
      <table>
        <thead>
          <tr>
            {table.headers.map((h, i) => (
              <th key={i} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function ExampleText({ text, focus }: { text: string; focus?: string }) {
  const index = focus ? text.indexOf(focus) : -1;
  return index < 0 ? (
    <>{text}</>
  ) : (
    <>
      {text.slice(0, index)}
      <mark>{focus}</mark>
      {text.slice(index + focus!.length)}
    </>
  );
}
export function SectionContent({
  section,
  chapterId,
  ...memory
}: RecallProps & {
  section: GrammarSection;
  chapterId: string;
}) {
  return (
    <div className="theory-section-content">
      {
        <>
          <h4>Khái niệm</h4>
          <p>{section.definition}</p>
        </>
      }
      <h4>Công thức & cấu trúc</h4>
      <FormulaList
        entries={section.formulas.map((text, index) => ({
          id: `${chapterId}/${section.id}/formula-${index}`,
          sectionId: section.id,
          label: section.titleVi,
          text,
        }))}
        {...memory}
      />
      <h4>Cách sử dụng</h4>
      <ul>
        {section.usage.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
      {section.signals && (
        <div className="theory-signals">
          <h4>Dấu hiệu tham khảo</h4>
          <p>{section.signals.join(' · ')}</p>
          <small>Dấu hiệu chỉ hỗ trợ; luôn phân tích ngữ cảnh và mốc thời gian.</small>
        </div>
      )}
      {section.table && <TheoryTable table={section.table} />}
      {section.vocabulary && (
        <TheoryTable
          table={{
            headers: ['Từ/cấu trúc', 'Nghĩa', 'Ví dụ'],
            rows: section.vocabulary.map((v) => [v.term, v.meaning, v.example || '']),
          }}
        />
      )}
      {
        <>
          <h4>Ví dụ có bản dịch</h4>
          <div className="theory-examples">
            {section.examples.map((example, i) => (
              <div key={i}>
                <p lang="en">
                  <ExampleText text={example.en} focus={example.focus} />
                </p>
                <p className="translation">{example.vi}</p>
                {example.note && <small>{example.note}</small>}
              </div>
            ))}
          </div>
        </>
      }
      <div className="theory-exceptions">
        <h4>
          <Info size={16} />
          Quy tắc, ngoại lệ & phân biệt
        </h4>
        <ul>
          {section.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
      {
        <>
          <h4>Lỗi thường gặp</h4>
          {section.mistakes.map((mistake, i) => (
            <div className="theory-mistake" key={i}>
              <p className="incorrect">
                <XCircle size={15} />
                <span>
                  <strong>Sai trong ngữ cảnh này:</strong> {mistake.wrong}
                </span>
              </p>
              <p className="correct">
                <CheckCircle2 size={15} />
                <span>
                  <strong>Đúng:</strong> {mistake.right}
                </span>
              </p>
              <p>{mistake.why}</p>
            </div>
          ))}
        </>
      }
    </div>
  );
}
