import { lazy, Suspense, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  Volume2,
  Check,
  X,
  RotateCcw,
  Shuffle,
  Layers,
  Gamepad2,
  Lightbulb,
} from 'lucide-react';
import { questions, subjectById, subjects, vocabulary } from './data';
import type { Question } from './data';
import { useStore } from './store';
import { Empty, Heading, Progress } from './ui';
import { sample, shuffle } from './core';
import ReviewBoundary from './features/handbook/ReviewBoundary';
const HandbookWorkspace = lazy(() => import('./features/handbook/Workspace'));
function ReviewLayout({
  enabled,
  progressLabel,
  children,
}: {
  enabled: boolean;
  progressLabel: string;
  children: ReactNode;
}) {
  return enabled ? (
    <ReviewBoundary fallback={children}>
      <Suspense
        fallback={
          <div className="panel" role="status">
            Đang tải không gian ôn tập và sổ tay ngữ pháp…
          </div>
        }
      >
        <HandbookWorkspace progressLabel={progressLabel}>{children}</HandbookWorkspace>
      </Suspense>
    </ReviewBoundary>
  ) : (
    <div className="learning-layout">{children}</div>
  );
}
const matchingVocabulary = vocabulary.filter(
  (v, i, all) =>
    all.findIndex((item) => item.front === v.front) === i &&
    all.findIndex((item) => item.back === v.back) === i,
);
export function speak(text: string, lang = 'zh-CN') {
  if (!('speechSynthesis' in window)) return false;
  window.speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = lang;
  speech.rate = 0.8;
  window.speechSynthesis.speak(speech);
  return true;
}
export function QuestionView({
  q,
  selected,
  onSelect,
  reveal = false,
  showHints = false,
}: {
  q: Question;
  selected?: number;
  onSelect: (n: number) => void;
  reveal?: boolean;
  showHints?: boolean;
}) {
  const { state, update } = useStore();
  const [message, setMessage] = useState('');
  const [hintOpen, setHintOpen] = useState(false);
  useEffect(() => {
    setHintOpen(false);
    setMessage('');
  }, [q.id]);
  const bookmarked = state.bookmarks.includes(q.id);
  return (
    <div className="question-panel panel">
      <div className="question-top">
        <span className="badge">{q.category.replace('lesson.', '')}</span>
        <div>
          {q.audio && (
            <button
              className="icon-btn"
              aria-label="Nghe câu hỏi"
              onClick={() => {
                if (!speak(q.audio)) setMessage('Trình duyệt chưa hỗ trợ phát âm.');
              }}
            >
              <Volume2 size={20} />
            </button>
          )}
          <button
            aria-label={bookmarked ? 'Bỏ đánh dấu' : 'Đánh dấu câu hỏi'}
            aria-pressed={bookmarked}
            className={`icon-btn ${bookmarked ? 'saved' : ''}`}
            onClick={() =>
              update((s) => ({
                ...s,
                bookmarks: bookmarked
                  ? s.bookmarks.filter((id) => id !== q.id)
                  : [...s.bookmarks, q.id],
              }))
            }
          >
            <Bookmark size={20} fill={bookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
      <h2 className="question-text">{q.text}</h2>
      {q.translation && <p>{q.translation}</p>}
      {q.context && (
        <details className="reading-context">
          <summary>Xem bài khóa / ngữ cảnh gốc</summary>
          <p>{q.context}</p>
        </details>
      )}
      {showHints && q.hint && (
        <div className="question-hint">
          <button
            className="btn secondary"
            aria-expanded={hintOpen}
            onClick={() => setHintOpen((v) => !v)}
          >
            <Lightbulb size={17} />
            {hintOpen ? 'Ẩn gợi ý' : 'Xem gợi ý'}
          </button>
          {hintOpen && (
            <p className="hint-content" role="note">
              {q.hint}
            </p>
          )}
        </div>
      )}
      <div className="options">
        {q.options.map((o, n) => (
          <button
            className={`option ${selected === n ? 'chosen' : ''} ${reveal && n === q.answer ? 'correct' : ''} ${reveal && selected === n && n !== q.answer ? 'wrong' : ''}`}
            key={n}
            disabled={reveal}
            onClick={() => onSelect(n)}
          >
            <span className="option-letter">{String.fromCharCode(65 + n)}</span>
            <span>{o}</span>
            {reveal && n === q.answer ? (
              <Check size={20} />
            ) : reveal && selected === n ? (
              <X size={20} />
            ) : null}
          </button>
        ))}
      </div>
      {reveal && (
        <div
          className={`answer-feedback ${selected === q.answer ? 'correct' : 'wrong'}`}
          role="status"
        >
          <strong>
            {selected === q.answer
              ? '✓ Chính xác!'
              : `Đáp án đúng: ${String.fromCharCode(65 + q.answer)}`}
          </strong>
          <p>{q.explanation || 'Nguồn gốc không cung cấp lời giải bổ sung cho câu này.'}</p>
        </div>
      )}
      {reveal && q.optionExplanations && (
        <section className="option-explanations" aria-label="Giải thích từng đáp án">
          <h3>Hiểu từng lựa chọn</h3>
          <ul>
            {q.options.map((option, n) => (
              <li key={n} className={n === q.answer ? 'is-correct' : ''}>
                <strong>
                  {String.fromCharCode(65 + n)}. {option}
                  {n === q.answer ? ' · Đáp án đúng' : n === selected ? ' · Bạn đã chọn' : ''}
                </strong>
                <p>{q.optionExplanations?.[n]}</p>
              </li>
            ))}
          </ul>
          {q.theory && (
            <div className="grammar-recap">
              <strong>Quy tắc cần nhớ</strong>
              <p>{q.theory}</p>
            </div>
          )}
        </section>
      )}
      {message && <p role="status">{message}</p>}
    </div>
  );
}
export function Review({ mode = 'review' }: { mode?: 'review' | 'mistakes' | 'bookmarks' }) {
  const { subjectId = 'hsk1' } = useParams();
  const [params, setParams] = useSearchParams();
  const { state, update } = useStore();
  const s = subjectById(subjectId);
  const [selected, setSelected] = useState<number>();
  const [revealed, setRevealed] = useState(false);
  const [randomIds, setRandomIds] = useState<string[] | null>(null);
  const [query, setQuery] = useState('');
  const unit = params.get('unit') || 'all';
  const filtered = questions.filter(
    (q) =>
      q.subject === subjectId &&
      (unit === 'all' || q.unit === unit) &&
      (mode !== 'mistakes' || (state.records[q.id]?.wrong || 0) > 0) &&
      (mode !== 'bookmarks' || state.bookmarks.includes(q.id)) &&
      q.text.toLowerCase().includes(query.toLowerCase()),
  );
  const list = randomIds
    ? randomIds.map((id) => filtered.find((q) => q.id === id)).filter((q): q is Question => !!q)
    : filtered;
  const requested = list.findIndex((q) => q.id === params.get('q'));
  const index = requested < 0 ? 0 : requested;
  const q = list[index];
  useEffect(() => {
    setSelected(undefined);
    setRevealed(false);
  }, [q?.id]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLElement &&
        (['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON'].includes(e.target.tagName) ||
          e.target.closest('.handbook, .workspace-modal'))
      )
        return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = list[index + 1];
        if (next)
          setParams((p) => {
            p.set('q', next.id);
            return p;
          });
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = list[index - 1];
        if (prev)
          setParams((p) => {
            p.set('q', prev.id);
            return p;
          });
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [index, list, setParams]);
  const move = (offset: number) => {
    const next = list[index + offset];
    if (next)
      setParams((p) => {
        p.set('q', next.id);
        return p;
      });
  };
  const check = (answer = selected) => {
    if (answer === undefined || !q || revealed) return;
    setRevealed(true);
    update((s) => {
      const old = s.records[q.id] || {
        attempts: 0,
        correct: 0,
        wrong: 0,
        last: 0,
        answer: 0,
        subject: subjectId,
      };
      const correct = answer === q.answer;
      return {
        ...s,
        records: {
          ...s.records,
          [q.id]: {
            ...old,
            attempts: old.attempts + 1,
            correct: old.correct + Number(correct),
            wrong: old.wrong + Number(!correct),
            last: Date.now(),
            answer,
          },
        },
        last: { subject: subjectId, unit: q.unit, question: q.id },
      };
    });
  };
  if (!s) return <Empty title="Không tìm thấy môn học" />;
  return (
    <>
      <Link className="breadcrumb" to={`/subjects/${s.id}`}>
        {s.name} /{' '}
        {mode === 'mistakes' ? 'Sổ câu sai' : mode === 'bookmarks' ? 'Đã đánh dấu' : 'Đề cương'}
      </Link>
      <Heading
        title={
          mode === 'mistakes'
            ? 'Biến câu sai thành kiến thức'
            : mode === 'bookmarks'
              ? 'Những câu hỏi đã lưu'
              : `Cùng ôn tập ${s.name.toLowerCase()}`
        }
        description={
          mode === 'mistakes'
            ? 'Lịch sử sai được giữ lại để bạn chủ động ôn tập.'
            : 'Đọc kỹ, suy nghĩ và khám phá lời giải theo nhịp của bạn.'
        }
      />
      <div className="toolbar">
        <select
          aria-label="Chọn bài học"
          value={unit}
          onChange={(e) => {
            setRandomIds(null);
            setParams({ unit: e.target.value });
          }}
        >
          <option value="all">Tất cả bài học</option>
          {s.units.map((u) => (
            <option key={u.id} value={u.id}>
              {u.title}
            </option>
          ))}
        </select>
        <input
          aria-label="Tìm câu hỏi"
          placeholder="Tìm câu hỏi…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          className="btn secondary"
          onClick={() => setRandomIds(shuffle(filtered.map((q) => q.id)))}
        >
          <Shuffle size={16} />
          Xáo trộn
        </button>
      </div>
      {q ? (
        <ReviewLayout
          enabled={s.id === 'eng104'}
          progressLabel={`Câu ${index + 1} / ${list.length}`}
        >
          <section>
            <div className="learning-counter">
              <span>
                Câu {index + 1} / {list.length}
              </span>
              <span>{s.units.find((u) => u.id === q.unit)?.title}</span>
            </div>
            <Progress value={((index + 1) / list.length) * 100} />
            {s.reviewFeedback === 'immediate' && !revealed && (
              <p className="review-instruction">
                Chọn một đáp án để xem kết quả và giải thích từng lựa chọn.
              </p>
            )}
            <QuestionView
              q={q}
              selected={selected}
              onSelect={(answer) => {
                setSelected(answer);
                if (s.reviewFeedback === 'immediate') check(answer);
              }}
              reveal={revealed}
              showHints
            />
            {mode === 'mistakes' && (
              <p className="muted">
                Đã sai {state.records[q.id]?.wrong || 0} lần · Đúng{' '}
                {state.records[q.id]?.correct || 0} lần
              </p>
            )}
            <div className="learning-controls">
              <button className="btn secondary" disabled={index === 0} onClick={() => move(-1)}>
                Câu trước
              </button>
              {!revealed && s.reviewFeedback !== 'immediate' ? (
                <button className="btn" disabled={selected === undefined} onClick={() => check()}>
                  Kiểm tra đáp án
                </button>
              ) : revealed ? (
                <button
                  className="btn secondary"
                  onClick={() => {
                    setSelected(undefined);
                    setRevealed(false);
                  }}
                >
                  Luyện lại câu này
                </button>
              ) : null}
              <button className="btn" disabled={index === list.length - 1} onClick={() => move(1)}>
                Câu tiếp theo
              </button>
            </div>
          </section>
          <aside className="panel question-nav">
            <h3>Danh sách câu hỏi</h3>
            {s.id === 'eng104' && (
              <p className="question-navigator-progress">
                {list.filter((item) => state.records[item.id]).length}/{list.length} câu đã luyện
              </p>
            )}
            <div>
              {list.map((item, i) => (
                <button
                  aria-label={`Câu ${i + 1}`}
                  className={`${i === index ? 'active' : ''} ${state.records[item.id] ? 'answered' : ''} ${s.id === 'eng104' && state.records[item.id] ? (state.records[item.id].answer === item.answer ? 'nav-correct' : 'nav-incorrect') : ''} ${state.bookmarks.includes(item.id) ? 'nav-bookmarked' : ''}`}
                  aria-current={i === index ? 'step' : undefined}
                  title={`Câu ${i + 1} · ${state.records[item.id] ? (state.records[item.id].answer === item.answer ? 'Đã trả lời đúng' : 'Cần ôn lại') : 'Chưa làm'}${state.bookmarks.includes(item.id) ? ' · Đã đánh dấu' : ''}`}
                  key={item.id}
                  onClick={() =>
                    setParams((p) => {
                      p.set('q', item.id);
                      return p;
                    })
                  }
                >
                  {i + 1}
                </button>
              ))}
            </div>
            {s.id === 'eng104' && (
              <ul className="question-nav-legend">
                <li>
                  <span className="legend-dot correct" />
                  Đã trả lời đúng
                </li>
                <li>
                  <span className="legend-dot incorrect" />
                  Cần ôn lại
                </li>
                <li>
                  <span className="legend-dot" />
                  Chưa làm
                </li>
                <li>
                  <span>★</span>Đã đánh dấu
                </li>
              </ul>
            )}
          </aside>
        </ReviewLayout>
      ) : (
        <Empty
          title={
            mode === 'mistakes'
              ? 'Chưa có câu trả lời sai'
              : mode === 'bookmarks'
                ? 'Chưa có câu hỏi được lưu'
                : 'Không có câu hỏi phù hợp'
          }
        >
          Chọn bài học khác hoặc bắt đầu ôn tập.
          <br />
          <Link className="text-link" to={`/subjects/${s.id}/review`}>
            Mở đề cương
          </Link>
        </Empty>
      )}
    </>
  );
}
export function Flashcards() {
  const { subjectId = 'hsk1' } = useParams();
  const [params] = useSearchParams();
  const { state, update } = useStore();
  const [unit, setUnit] = useState('all');
  const [onlyUnknown, setOnlyUnknown] = useState(false);
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      vocabulary.findIndex((v) => v.id === params.get('card')),
    ),
  );
  const [flipped, setFlipped] = useState(false);
  const [message, setMessage] = useState('');
  const cards = vocabulary.filter(
    (v) => (unit === 'all' || v.unit === unit) && (!onlyUnknown || !state.known.includes(v.id)),
  );
  const card = cards[Math.min(index, cards.length - 1)];
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        setFlipped((f) => !f);
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  if (subjectId !== 'hsk1') return <Empty title="Môn học chưa có bộ từ vựng gốc" />;
  const next = (n: number) => {
    setIndex((i) => Math.max(0, Math.min(cards.length - 1, i + n)));
    setFlipped(false);
  };
  const mark = (known: boolean) => {
    if (!card) return;
    update((s) => ({
      ...s,
      known: known
        ? Array.from(new Set([...s.known, card.id]))
        : s.known.filter((id) => id !== card.id),
    }));
    if (known && onlyUnknown) {
      setFlipped(false);
    } else next(1);
  };
  return (
    <>
      <Heading
        eyebrow="GHI NHỚ TỪNG CHÚT MỘT"
        title="Một từ mới, một kết nối mới"
        description="Lật thẻ để khám phá nghĩa. Nhấn Space hoặc chạm vào thẻ."
      />
      <div className="toolbar">
        <select
          value={unit}
          aria-label="Chọn bộ thẻ"
          onChange={(e) => {
            setUnit(e.target.value);
            setIndex(0);
            setFlipped(false);
          }}
        >
          <option value="all">Tất cả từ vựng</option>
          {subjectById('hsk1')!
            .units.filter((u) => u.id !== 'mock')
            .map((u) => (
              <option value={u.id} key={u.id}>
                {u.title}
              </option>
            ))}
        </select>
        <label className="checkbox">
          <input
            type="checkbox"
            checked={onlyUnknown}
            onChange={(e) => {
              setOnlyUnknown(e.target.checked);
              setIndex(0);
            }}
          />
          Chỉ học thẻ chưa thuộc
        </label>
        <span>
          {state.known.length}/{vocabulary.length} đã thuộc
        </span>
      </div>
      {card ? (
        <div className="flash-workspace">
          <div className="learning-counter">
            <span>
              Thẻ {Math.min(index + 1, cards.length)} / {cards.length}
            </span>
            <span>{state.known.includes(card.id) ? '✓ Đã thuộc' : 'Cùng ghi nhớ nhé'}</span>
          </div>
          <Progress value={((index + 1) / cards.length) * 100} />
          <button
            className={`flashcard ${flipped ? 'flipped' : ''}`}
            aria-label="Lật thẻ từ vựng"
            onClick={() => setFlipped(!flipped)}
          >
            <span className="flash-inner">
              <span className="flash-front">
                <small>HÁN TỰ</small>
                <strong lang="zh-CN">{card.front}</strong>
                <span>{card.pinyin}</span>
                <small>Chạm để xem nghĩa</small>
              </span>
              <span className="flash-back">
                <small>Ý NGHĨA</small>
                <strong>{card.back}</strong>
                <span>{card.example}</span>
                <small>{card.translation}</small>
              </span>
            </span>
          </button>
          <div className="learning-controls">
            <button className="btn secondary" onClick={() => next(-1)} disabled={index === 0}>
              Thẻ trước
            </button>
            <button
              className="icon-btn"
              aria-label="Phát âm từ vựng"
              onClick={() => {
                if (!speak(card.front)) setMessage('Trình duyệt chưa hỗ trợ phát âm.');
              }}
            >
              <Volume2 />
            </button>
            <button className="btn secondary" onClick={() => setFlipped(!flipped)}>
              <RotateCcw size={16} />
              Lật thẻ
            </button>
            <button
              className="btn secondary"
              onClick={() => next(1)}
              disabled={index >= cards.length - 1}
            >
              Thẻ tiếp
            </button>
          </div>
          <div className="learning-controls centered">
            <button className="btn secondary" onClick={() => mark(false)}>
              Cần ôn lại
            </button>
            <button className="btn" onClick={() => mark(true)}>
              <Check size={17} />
              Đã thuộc
            </button>
          </div>
          {message && <p role="status">{message}</p>}
        </div>
      ) : (
        <Empty title="Bạn đã thuộc hết các thẻ trong bộ này">
          Bỏ chọn bộ lọc để học lại từ đầu.
        </Empty>
      )}
    </>
  );
}
export function Games() {
  const [params] = useSearchParams();
  const [subject, setSubject] = useState(params.get('subject') || 'hsk1');
  const [mode, setMode] = useState('');
  const [pairs, setPairs] = useState(() => sample(matchingVocabulary, 6));
  const [right, setRight] = useState(() => shuffle(pairs));
  const [first, setFirst] = useState('');
  const [matched, setMatched] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [started, setStarted] = useState(Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [quiz, setQuiz] = useState(() =>
    sample(
      questions.filter((q) => q.subject === subject),
      10,
    ),
  );
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<number>();
  const [points, setPoints] = useState(0);
  useEffect(() => {
    if (!mode || matched.length === pairs.length) return;
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1000)), 1000);
    return () => clearInterval(id);
  }, [mode, started, matched.length, pairs.length]);
  function start(value: string) {
    setMode(value);
    setMatched([]);
    setFirst('');
    setMessage('');
    setStarted(Date.now());
    setElapsed(0);
    const next = sample(matchingVocabulary, 6);
    setPairs(next);
    setRight(shuffle(next));
    setQuiz(
      sample(
        questions.filter((q) => q.subject === subject),
        10,
      ),
    );
    setIndex(0);
    setPoints(0);
    setAnswer(undefined);
  }
  return (
    <>
      <Heading
        title="Học bằng một cách khác"
        description="Những thử thách ngắn giúp kiến thức ở lại lâu hơn."
        action={
          mode ? (
            <button className="btn secondary" onClick={() => setMode('')}>
              Chọn trò chơi khác
            </button>
          ) : undefined
        }
      />
      {!mode ? (
        <>
          <div className="toolbar">
            <select
              aria-label="Chọn môn cho trò chơi"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div className="game-grid">
            {subject === 'hsk1' && (
              <article className="panel game-card">
                <Layers size={36} />
                <h2>Ghép cặp từ vựng</h2>
                <p>Kết nối chữ Hán với nghĩa tiếng Việt. Một cách ôn từ thật tự nhiên.</p>
                <button className="btn" onClick={() => start('matching')}>
                  Bắt đầu ghép cặp
                </button>
              </article>
            )}
            <article className="panel game-card">
              <Gamepad2 size={36} />
              <h2>Thử thách 10 câu</h2>
              <p>Một lượt luyện ngắn với câu hỏi lấy từ ngân hàng môn học.</p>
              <button className="btn" onClick={() => start('quiz')}>
                Bắt đầu thử thách
              </button>
            </article>
          </div>
        </>
      ) : mode === 'matching' ? (
        <section className="panel matching">
          <div className="section-heading">
            <h2>{matched.length}/6 cặp chính xác</h2>
            <span>{elapsed} giây</span>
          </div>
          <div className="matching-grid">
            <div>
              {pairs.map((v) => (
                <button
                  key={v.id}
                  disabled={matched.includes(v.id)}
                  className={`match-tile ${first === v.id ? 'chosen' : ''}`}
                  onClick={() => setFirst(v.id)}
                >
                  {v.front}
                </button>
              ))}
            </div>
            <div>
              {right.map((v) => (
                <button
                  key={v.id}
                  disabled={matched.includes(v.id)}
                  className="match-tile"
                  onClick={() => {
                    if (!first) {
                      setMessage('Chọn một từ tiếng Trung trước nhé.');
                      return;
                    }
                    if (first === v.id) {
                      setMatched((m) => [...m, v.id]);
                      setMessage('✓ Ghép chính xác!');
                    } else setMessage('Chưa khớp. Thử lại nhé.');
                    setFirst('');
                  }}
                >
                  {v.back}
                </button>
              ))}
            </div>
          </div>
          <p role="status">{message}</p>
          {matched.length === 6 && (
            <div className="answer-feedback correct">
              <h2>Hoàn thành! Bạn đã ghép đúng 6 cặp.</h2>
              <p>Thời gian: {elapsed} giây.</p>
              <button className="btn" onClick={() => start('matching')}>
                Chơi lượt mới
              </button>
            </div>
          )}
        </section>
      ) : index < quiz.length ? (
        <div className="flash-workspace">
          <p>
            Câu {index + 1}/{quiz.length} · Điểm {points}
          </p>
          <QuestionView
            q={quiz[index]}
            selected={answer}
            reveal={answer !== undefined}
            onSelect={(n) => {
              setAnswer(n);
              if (n === quiz[index].answer) setPoints((p) => p + 1);
            }}
          />
          <button
            className="btn"
            disabled={answer === undefined}
            onClick={() => {
              setIndex((i) => i + 1);
              setAnswer(undefined);
            }}
          >
            Tiếp tục
          </button>
        </div>
      ) : (
        <div className="panel result-summary">
          <h2>Bạn đã hoàn thành thử thách!</h2>
          <strong className="big-score">
            {points}/{quiz.length}
          </strong>
          <p>Số câu trả lời chính xác trong lượt này.</p>
          <button className="btn" onClick={() => start('quiz')}>
            Chơi lượt mới
          </button>
        </div>
      )}
    </>
  );
}
