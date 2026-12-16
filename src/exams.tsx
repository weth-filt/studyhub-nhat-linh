import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ClipboardCheck, Clock3, Flag } from 'lucide-react';
import { questions, subjects, subjectById } from './data';
import type { Question } from './data';
import { useStore } from './store';
import { formatTime, remaining, score, shuffle, optionOrder } from './core';
import type { Exam } from './core';
import { Dialog, Empty, Heading, Progress } from './ui';
import { QuestionView } from './learning';
export function Exams() {
  const { state, update } = useStore();
  const [params, setParams] = useSearchParams();
  const [subject, setSubject] = useState(params.get('subject') || 'hsk1');
  const [unit, setUnit] = useState(params.get('unit') || 'all');
  const [count, setCount] = useState(10);
  const [minutes, setMinutes] = useState(10);
  const [random, setRandom] = useState(true);
  const [prioritize, setPrioritize] = useState(false);
  const [mixAnswers, setMixAnswers] = useState(false);
  const [confirm, setConfirm] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [review, setReview] = useState(false);
  const finishRef = useRef(false);
  const active = state.active;
  const saved = state.results.find((r) => r.id === params.get('result'));
  const bank = questions.filter(
    (q) => q.subject === subject && (unit === 'all' || q.unit === unit),
  );
  const finish = () => {
    if (!active || finishRef.current) return;
    finishRef.current = true;
    const result = { ...active, finished: Date.now() };
    update((s) => {
      if (s.results.some((r) => r.id === active.id)) return { ...s, active: null };
      const records = { ...s.records };
      for (const id of active.ids) {
        const q = questions.find((q) => q.id === id);
        const answer = active.answers[id];
        if (!q || answer === undefined) continue;
        const old = records[id] || {
          attempts: 0,
          correct: 0,
          wrong: 0,
          last: 0,
          answer: 0,
          subject: active.subject,
        };
        records[id] = {
          ...old,
          attempts: old.attempts + 1,
          correct: old.correct + Number(answer === q.answer),
          wrong: old.wrong + Number(answer !== q.answer),
          last: Date.now(),
          answer,
        };
      }
      return { ...s, active: null, records, results: [...s.results, result] };
    });
    setParams({ result: active.id });
    setConfirm('');
  };
  useEffect(() => {
    finishRef.current = false;
  }, [active?.id]);
  useEffect(() => {
    if (!active) return;
    const tick = () => {
      const value = remaining(active.deadline);
      setSeconds(value);
      if (!value) finish();
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }); // Deadline remains the source of truth after reload.
  function start(same?: Exam) {
    const chosen = same
      ? same.ids.map((id) => questions.find((q) => q.id === id)).filter((q): q is Question => !!q)
      : (() => {
          const pool = prioritize
            ? [
                ...bank.filter((q) => (state.records[q.id]?.wrong || 0) > 0),
                ...bank.filter((q) => !(state.records[q.id]?.wrong || 0)),
              ]
            : random
              ? shuffle(bank)
              : bank;
          return pool.slice(0, Math.min(count, bank.length));
        })();
    if (!chosen.length) return;
    const started = Date.now();
    const exam: Exam = {
      id: crypto.randomUUID(),
      subject: same?.subject || subject,
      ids: chosen.map((q) => q.id),
      answers: {},
      deadline: started + (same ? Math.max(60000, same.deadline - same.started) : minutes * 60000),
      started,
      flags: [],
      index: 0,
      shuffleAnswers: same?.shuffleAnswers ?? mixAnswers,
    };
    update((s) => ({ ...s, active: exam }));
    setParams({});
    setReview(false);
  }
  if (active) {
    const items = active.ids
      .map((id) => questions.find((q) => q.id === id))
      .filter((q): q is Question => !!q);
    const index = Math.min(active.index, items.length - 1);
    const q = items[index];
    if (!q) return <Empty title="Không tìm thấy dữ liệu đề thi" />;
    const order = active.shuffleAnswers
      ? optionOrder(q.options.length, active.id + q.id)
      : q.options.map((_, i) => i);
    const displayQuestion = {
      ...q,
      options: order.map((i) => q.options[i]),
      answer: order.indexOf(q.answer),
    };
    return (
      <>
        <Heading
          eyebrow="CHẾ ĐỘ TẬP TRUNG"
          title={`Kiểm tra ${subjectById(active.subject)?.name}`}
          action={
            <div className={`timer ${seconds < 60 ? 'danger' : ''}`}>
              <Clock3 size={20} />
              {formatTime(seconds)}
            </div>
          }
        />
        <div className="exam-status">
          <span>
            {Object.keys(active.answers).length}/{items.length} câu đã làm
          </span>
          <button className="btn secondary" onClick={() => setConfirm('exit')}>
            Thoát bài thi
          </button>
          <button className="btn" onClick={() => setConfirm('submit')}>
            Nộp bài
          </button>
        </div>
        <Progress value={(Object.keys(active.answers).length / items.length) * 100} />
        <div className="learning-layout">
          <section>
            <p>
              Câu {index + 1} / {items.length}
            </p>
            <QuestionView
              q={displayQuestion}
              selected={
                active.answers[q.id] === undefined ? undefined : order.indexOf(active.answers[q.id])
              }
              onSelect={(answer) =>
                update((s) =>
                  s.active
                    ? {
                        ...s,
                        active: {
                          ...s.active,
                          answers: { ...s.active.answers, [q.id]: order[answer] },
                        },
                      }
                    : s,
                )
              }
            />
            <div className="learning-controls">
              <button
                className="btn secondary"
                disabled={index === 0}
                onClick={() =>
                  update((s) =>
                    s.active ? { ...s, active: { ...s.active, index: index - 1 } } : s,
                  )
                }
              >
                Câu trước
              </button>
              <button
                className="btn secondary"
                aria-pressed={active.flags.includes(q.id)}
                onClick={() =>
                  update((s) =>
                    s.active
                      ? {
                          ...s,
                          active: {
                            ...s.active,
                            flags: s.active.flags.includes(q.id)
                              ? s.active.flags.filter((id) => id !== q.id)
                              : [...s.active.flags, q.id],
                          },
                        }
                      : s,
                  )
                }
              >
                <Flag size={16} />
                {active.flags.includes(q.id) ? 'Đã đánh dấu' : 'Xem lại sau'}
              </button>
              <button
                className="btn"
                disabled={index === items.length - 1}
                onClick={() =>
                  update((s) =>
                    s.active ? { ...s, active: { ...s.active, index: index + 1 } } : s,
                  )
                }
              >
                Câu tiếp
              </button>
            </div>
          </section>
          <aside className="panel question-nav">
            <h3>Điều hướng câu hỏi</h3>
            <div>
              {items.map((q, i) => (
                <button
                  aria-label={`Câu ${i + 1}${active.flags.includes(q.id) ? ', đánh dấu xem lại' : ''}`}
                  className={`${i === index ? 'active' : ''} ${active.answers[q.id] !== undefined ? 'answered' : ''} ${active.flags.includes(q.id) ? 'flagged' : ''}`}
                  key={q.id}
                  onClick={() =>
                    update((s) => (s.active ? { ...s, active: { ...s.active, index: i } } : s))
                  }
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <p>Viền cam: câu cần xem lại.</p>
          </aside>
        </div>
        {confirm && (
          <Dialog
            title={confirm === 'submit' ? 'Nộp bài kiểm tra?' : 'Thoát bài kiểm tra?'}
            onClose={() => setConfirm('')}
          >
            <p>
              {confirm === 'submit'
                ? `Bạn còn ${items.length - Object.keys(active.answers).length} câu chưa trả lời. Sau khi nộp, bạn có thể xem đáp án và lời giải.`
                : 'Bài đang làm được lưu tự động. Bạn có thể quay lại tiếp tục, đồng hồ vẫn chạy.'}
            </p>
            <div className="dialog-actions">
              <button className="btn secondary" onClick={() => setConfirm('')}>
                Tiếp tục làm bài
              </button>
              {confirm === 'submit' ? (
                <button className="btn" onClick={finish}>
                  Xác nhận nộp bài
                </button>
              ) : (
                <Link to="/" className="btn">
                  Về dashboard
                </Link>
              )}
            </div>
          </Dialog>
        )}
      </>
    );
  }
  if (saved) {
    const items = saved.ids
      .map((id) => questions.find((q) => q.id === id))
      .filter((q): q is Question => !!q);
    const result = score(items, saved.answers);
    return (
      <>
        <Heading
          title="Một cột mốc trên hành trình"
          description={`${subjectById(saved.subject)?.name} · ${new Date(saved.finished).toLocaleString('vi-VN')}`}
        />
        <section className="panel result-summary">
          <div
            className="score-ring"
            style={{
              background: `conic-gradient(var(--primary) ${result.mark * 10}%,var(--border) 0)`,
            }}
          >
            <div>
              <strong>{result.mark.toFixed(1)}</strong>
              <span>trên 10 điểm</span>
            </div>
          </div>
          <h2>
            {result.mark >= 8 ? 'Bạn đã làm rất tốt!' : 'Mỗi lần luyện tập, bạn lại hiểu thêm.'}
          </h2>
          <div className="result-stats">
            <span>
              <strong>{result.correct}</strong>Câu đúng
            </span>
            <span>
              <strong>{result.wrong}</strong>Câu sai
            </span>
            <span>
              <strong>{result.blank}</strong>Bỏ trống
            </span>
            <span>
              <strong>
                {formatTime(
                  Math.floor((Math.min(saved.finished, saved.deadline) - saved.started) / 1000),
                )}
              </strong>
              Thời gian
            </span>
          </div>
          <div className="learning-controls centered">
            <button className="btn" onClick={() => setReview((v) => !v)}>
              {review ? 'Ẩn lời giải' : 'Xem đáp án & lời giải'}
            </button>
            <button className="btn secondary" onClick={() => start(saved)}>
              Làm lại cùng đề
            </button>
            <button
              className="btn secondary"
              onClick={() => {
                setParams({});
                setSubject(saved.subject);
                setReview(false);
              }}
            >
              Tạo đề mới
            </button>
            <Link className="btn secondary" to={`/subjects/${saved.subject}/mistakes`}>
              Ôn lại câu sai
            </Link>
          </div>
        </section>
        {review &&
          items.map((q, i) => (
            <section className="section" key={q.id}>
              <h3>Câu {i + 1}</h3>
              <QuestionView q={q} selected={saved.answers[q.id]} onSelect={() => {}} reveal />
            </section>
          ))}
      </>
    );
  }
  return (
    <>
      <Heading
        eyebrow="SẴN SÀNG CHO BƯỚC TIẾP THEO"
        title="Thử sức, hiểu mình hơn"
        description="Một bài kiểm tra nhỏ để biết bạn đã đi được bao xa."
      />
      <div className="exam-setup">
        <section className="panel">
          <div className="preset-row">
            {[
              ['Kiểm tra nhanh', 10, 10],
              ['Ôn tập tổng hợp', 30, 30],
              ['Thi thử', 40, 45],
            ].map(([name, n, m]) => (
              <button
                key={name}
                className={count === n ? 'active' : ''}
                onClick={() => {
                  setCount(Number(n));
                  setMinutes(Number(m));
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="form-grid">
            <label>
              Môn học
              <select
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setUnit('all');
                }}
              >
                {subjects.map((s) => (
                  <option value={s.id} key={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Phạm vi
              <select value={unit} onChange={(e) => setUnit(e.target.value)}>
                <option value="all">Tất cả bài học</option>
                {subjectById(subject)?.units.map((u) => (
                  <option value={u.id} key={u.id}>
                    {u.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Số câu hỏi
              <input
                type="number"
                min={1}
                max={bank.length}
                value={Math.min(count, bank.length)}
                onChange={(e) =>
                  setCount(Math.max(1, Math.min(bank.length, Number(e.target.value))))
                }
              />
            </label>
            <label>
              Thời gian (phút)
              <input
                type="number"
                min={1}
                max={180}
                value={minutes}
                onChange={(e) => setMinutes(Math.min(180, Math.max(1, Number(e.target.value))))}
              />
            </label>
          </div>
          <label className="checkbox">
            <input type="checkbox" checked={random} onChange={(e) => setRandom(e.target.checked)} />
            Xáo trộn câu hỏi
          </label>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={mixAnswers}
              onChange={(e) => setMixAnswers(e.target.checked)}
            />
            Xáo trộn đáp án
          </label>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={prioritize}
              onChange={(e) => setPrioritize(e.target.checked)}
            />
            Ưu tiên câu từng trả lời sai
          </label>
        </section>
        <aside className="panel exam-summary">
          <ClipboardCheck size={32} />
          <h2>Bài kiểm tra của bạn</h2>
          <p>{subjectById(subject)?.name}</p>
          <div>
            <span>Câu hỏi</span>
            <strong>{Math.min(count, bank.length)}</strong>
          </div>
          <div>
            <span>Thời gian</span>
            <strong>{minutes} phút</strong>
          </div>
          <div>
            <span>Ngân hàng hợp lệ</span>
            <strong>{bank.length} câu</strong>
          </div>
          <button className="btn" disabled={!bank.length} onClick={() => start()}>
            Bắt đầu kiểm tra
          </button>
          <small>Bài làm được lưu tự động trên thiết bị này.</small>
        </aside>
      </div>
    </>
  );
}
