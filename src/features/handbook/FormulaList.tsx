import { useState } from 'react';
import { Check, Copy, CircleCheck } from 'lucide-react';
import type { FormulaEntry } from './quick';

export interface RecallProps {
  recall: Record<string, boolean>;
  onRecall: (id: string, remembered: boolean) => void;
  unrememberedOnly?: boolean;
}
export function FormulaList({
  entries,
  recall,
  onRecall,
  unrememberedOnly = false,
}: RecallProps & { entries: FormulaEntry[] }) {
  const [copied, setCopied] = useState('');
  const [error, setError] = useState('');
  const visible = entries.filter((e) => !unrememberedOnly || !recall[e.id]);
  const copy = async (entry: FormulaEntry) => {
    try {
      await navigator.clipboard.writeText(entry.text);
      setCopied(entry.id);
      setError('');
    } catch {
      setError('Không thể sao chép tự động. Bạn có thể chọn và sao chép công thức trực tiếp.');
    }
  };
  return (
    <>
      <div className="theory-formulas">
        {visible.map((e) => (
          <div
            className={`formula-entry ${recall[e.id] ? 'memorized' : ''}`}
            key={e.id}
            data-formula-id={e.id}
            data-section-id={e.sectionId}
          >
            <div className="formula-body">
              <div>
                <small>{e.label}</small>
                <code>{e.text}</code>
              </div>
              <button
                className="icon-btn"
                aria-label={`Sao chép công thức ${e.text}`}
                onClick={() => copy(e)}
              >
                {copied === e.id ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
            <button
              className="recall-toggle"
              aria-pressed={!!recall[e.id]}
              aria-label={`${recall[e.id] ? 'Đã nhớ' : 'Chưa nhớ'}: ${e.text}`}
              onClick={() => onRecall(e.id, !recall[e.id])}
            >
              <CircleCheck size={14} />
              {recall[e.id] ? 'Đã nhớ' : 'Chưa nhớ'}
            </button>
          </div>
        ))}
      </div>
      {!visible.length && (
        <p className="recall-empty" role="status">
          Bạn đã nhớ các công thức trong mục này. Bỏ lọc “Chỉ công thức chưa nhớ” để xem lại.
        </p>
      )}
      {error && <p role="status">{error}</p>}
      {copied && (
        <span role="status" className="sr-only">
          Đã sao chép công thức.
        </span>
      )}
    </>
  );
}
