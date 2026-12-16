import { useState } from 'react';
import { Check, Copy, Info, CheckCircle2, XCircle } from 'lucide-react';
import type { GrammarSection, GrammarTable } from './types';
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
  mode,
}: {
  section: GrammarSection;
  mode: 'detailed' | 'quick';
}) {
  const [copied, setCopied] = useState('');
  const [error, setError] = useState('');
  const copy = async (formula: string) => {
    try {
      await navigator.clipboard.writeText(formula);
      setCopied(formula);
      setError('');
    } catch {
      setError('Không thể sao chép tự động. Bạn có thể chọn và sao chép công thức trực tiếp.');
    }
  };
  return (
    <div className="theory-section-content">
      {mode === 'detailed' && (
        <>
          <h4>Khái niệm</h4>
          <p>{section.definition}</p>
        </>
      )}
      <h4>Công thức & cấu trúc</h4>
      <div className="theory-formulas">
        {section.formulas.map((formula) => (
          <div key={formula}>
            <code>{formula}</code>
            <button
              className="icon-btn"
              aria-label={`Sao chép công thức ${formula}`}
              onClick={() => copy(formula)}
            >
              {copied === formula ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        ))}
      </div>
      {error && <p role="status">{error}</p>}
      {copied && (
        <span role="status" className="sr-only">
          Đã sao chép công thức.
        </span>
      )}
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
      {mode === 'detailed' && (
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
      )}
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
      {mode === 'detailed' && (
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
      )}
    </div>
  );
}
