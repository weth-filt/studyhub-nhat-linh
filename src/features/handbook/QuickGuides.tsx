import { Lightbulb, AlertTriangle } from 'lucide-react';
import { examSteps, recognitionRows, priorityTraps } from './quick/strategy';
import { handbookChapters } from './data';
import { TheoryTable } from './SectionContent';

const extraTraps = [
  ['verb-patterns', 'object-patterns'],
  ['pronouns', 'personal-possessive'],
  ['comparisons', 'degree-change'],
  ['passive', 'passive-basics'],
  ['relatives', 'defining-nondefining'],
  ['questions', 'indirect-questions'],
].map(([chapter, section]) => {
  const m = handbookChapters.find((c) => c.id === chapter)!.sections.find((s) => s.id === section)!
    .mistakes[0];
  return [m.wrong, m.right, m.why];
});
export function QuickGuides({ scope }: { scope: string }) {
  return (
    <div className="quick-guides">
      <details id={`${scope}-guide-recognition`}>
        <summary>
          <Lightbulb size={17} />
          <span>
            Mẹo nhận diện đáp án<small>6 bước đọc đề và loại trừ</small>
          </span>
        </summary>
        <ol>
          {examSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <TheoryTable
          table={{
            headers: ['Dấu hiệu', 'Nghĩ đến', 'Giải thích / giới hạn'],
            rows: recognitionRows,
          }}
        />
        <p>
          Không đoán theo độ dài đáp án, vị trí A/B/C/D hoặc tần suất. Luôn kiểm tra cấu trúc và
          nghĩa.
        </p>
      </details>
      <details id={`${scope}-guide-traps`}>
        <summary>
          <AlertTriangle size={17} />
          <span>
            Bẫy đề thi cần nhớ<small>Sai → đúng → vì sao</small>
          </span>
        </summary>
        <TheoryTable
          table={{
            headers: ['Sai trong ngữ cảnh này', 'Đúng', 'Vì sao'],
            rows: [...priorityTraps, ...extraTraps],
          }}
        />
      </details>
    </div>
  );
}
