import { Link } from 'react-router-dom';
import { BookOpen, Lightbulb, ClipboardCheck } from 'lucide-react';
import eng104 from '../../data/eng104.json';

export function Eng104TopicContent({ id }: { id: string }) {
  const topic = eng104.topics.find((t) => t.id === id);
  if (!topic) return <p>Không tìm thấy chuyên đề.</p>;
  return (
    <div className="grammar-theory">
      <section>
        <h3>
          <BookOpen size={18} />
          Quy tắc & cấu trúc
        </h3>
        <p>{topic.theory}</p>
      </section>
      <div className="grammar-example">
        <span className="eyebrow">VÍ DỤ ÁP DỤNG</span>
        <p lang="en">{topic.example}</p>
      </div>
      <div className="grammar-tip">
        <Lightbulb size={19} />
        <div>
          <strong>Cách nhận diện</strong>
          <p>{topic.hint}</p>
        </div>
      </div>
      <div className="learning-controls">
        <Link className="btn" to={`/subjects/eng104/review?unit=${id}`}>
          <BookOpen size={17} />
          Luyện {topic.questionCount} câu
        </Link>
        <Link className="btn secondary" to={`/exams?subject=eng104&unit=${id}`}>
          <ClipboardCheck size={17} />
          Kiểm tra chuyên đề
        </Link>
      </div>
    </div>
  );
}
export const eng104Notice = eng104.notice;
