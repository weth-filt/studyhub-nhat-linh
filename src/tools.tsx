import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Timer,
  CalendarDays,
  NotebookPen,
  Download,
  Upload,
  Check,
  Trash2,
  RotateCcw,
  Play,
  Pause,
} from 'lucide-react';
import { Heading, Empty } from './ui';
import { useStore } from './store';
import { formatTime, remaining } from './core';
import { config } from './config';
import { subjects } from './data';
export function Tools() {
  const { state, update } = useStore();
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(1500);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [notice, setNotice] = useState('');
  useEffect(() => {
    if (!deadline) return;
    const tick = () => {
      const s = remaining(deadline);
      setSeconds(s);
      if (!s) {
        setDeadline(null);
        setNotice('Đã hoàn thành phiên tập trung. Nghỉ ngơi một chút nhé!');
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadline]);
  const days = state.examDate
    ? Math.ceil((new Date(state.examDate + 'T00:00:00+07:00').getTime() - Date.now()) / 86400000)
    : null;
  return (
    <>
      <Heading
        title="Thêm tập trung, bớt xao nhãng"
        description="Những công cụ nhỏ giúp ngày học của bạn nhẹ nhàng hơn."
      />
      <div className="tools-grid">
        <section className="panel pomodoro">
          <div className="eyebrow">
            <Timer size={17} /> POMODORO
          </div>
          <h2>Khoảng thời gian cho tri thức</h2>
          <div
            className="pomo-ring"
            style={{
              background: `conic-gradient(var(--primary) ${(seconds / (minutes * 60)) * 100}%,var(--border) 0)`,
            }}
          >
            <div>
              <strong>{formatTime(seconds)}</strong>
              <span>{deadline ? 'Đang tập trung' : 'Sẵn sàng khi bạn muốn'}</span>
            </div>
          </div>
          <label>
            Độ dài phiên (phút)
            <input
              type="number"
              min={1}
              max={120}
              disabled={!!deadline}
              value={minutes}
              onChange={(e) => {
                const n = Math.max(1, Math.min(120, Number(e.target.value)));
                setMinutes(n);
                setSeconds(n * 60);
              }}
            />
          </label>
          <div className="learning-controls centered">
            <button
              className="btn"
              onClick={() => {
                setNotice('');
                if (deadline) {
                  setSeconds(remaining(deadline));
                  setDeadline(null);
                } else setDeadline(Date.now() + seconds * 1000);
              }}
            >
              {deadline ? <Pause size={17} /> : <Play size={17} />}{' '}
              {deadline ? 'Tạm dừng' : 'Bắt đầu / Tiếp tục'}
            </button>
            <button
              className="btn secondary"
              onClick={() => {
                setDeadline(null);
                setSeconds(minutes * 60);
                setNotice('');
              }}
            >
              <RotateCcw size={17} />
              Đặt lại
            </button>
          </div>
          <p role="status">{notice}</p>
        </section>
        <div className="tool-side">
          <section className="panel">
            <div className="eyebrow">
              <CalendarDays size={17} /> LỊCH HỌC
            </div>
            <h2>Học có kế hoạch</h2>
            <p>{state.plans.filter((p) => !p.done).length} kế hoạch chưa hoàn thành.</p>
            <Link className="btn secondary" to="/planner">
              Mở lịch học
            </Link>
          </section>
          <section className="panel">
            <h2>Đếm ngược ngày thi</h2>
            <label>
              Ngày thi của bạn
              <input
                aria-label="Ngày thi"
                type="date"
                value={state.examDate}
                onChange={(e) => update((s) => ({ ...s, examDate: e.target.value }))}
              />
            </label>
            {days !== null && (
              <p className="countdown">
                {days > 0
                  ? `Còn ${days} ngày`
                  : days === 0
                    ? 'Chúc bạn thi thật tốt hôm nay!'
                    : 'Ngày thi đã qua.'}
              </p>
            )}
          </section>
        </div>
        <section className="panel notes">
          <div className="eyebrow">
            <NotebookPen size={17} /> GHI CHÚ CÁ NHÂN
          </div>
          <h2>Giữ lại những điều vừa học</h2>
          <textarea
            aria-label="Ghi chú học tập"
            placeholder="Một từ mới, một ý tưởng, một điều cần nhớ…"
            value={state.notes}
            onChange={(e) => update((s) => ({ ...s, notes: e.target.value }))}
          />
          <small>Ghi chú tự động lưu trên thiết bị này.</small>
        </section>
      </div>
    </>
  );
}
export function Planner() {
  const { state, update } = useStore();
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(() =>
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date()),
  );
  const [subject, setSubject] = useState('hsk1');
  const [filter, setFilter] = useState('all');
  return (
    <>
      <Heading
        title="Dành chỗ cho việc học"
        description="Lên một kế hoạch vừa sức, rồi hoàn thành từng điều nhỏ."
      />
      <form
        className="panel plan-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          update((s) => ({
            ...s,
            plans: [
              ...s.plans,
              { id: crypto.randomUUID(), title: title.trim(), date, subject, done: false },
            ],
          }));
          setTitle('');
        }}
      >
        <label>
          Nội dung học
          <input
            required
            maxLength={200}
            value={title}
            placeholder="Ví dụ: Ôn từ vựng bài 1"
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label>
          Ngày học
          <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>
          Môn học
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            {subjects.map((s) => (
              <option value={s.id} key={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <button className="btn" type="submit">
          Thêm kế hoạch
        </button>
      </form>
      <div className="toolbar">
        <h2>Kế hoạch của bạn</h2>
        <select
          aria-label="Lọc kế hoạch"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">Tất cả</option>
          <option value="todo">Chưa hoàn thành</option>
          <option value="done">Đã hoàn thành</option>
        </select>
      </div>
      {state.plans.length ? (
        <div>
          {state.plans
            .filter((p) => filter === 'all' || (filter === 'done' ? p.done : !p.done))
            .sort((a, b) => a.date.localeCompare(b.date))
            .map((p) => (
              <div className={`unit-row plan ${p.done ? 'done' : ''}`} key={p.id}>
                <button
                  className="icon-btn"
                  aria-label={p.done ? 'Đánh dấu chưa hoàn thành' : 'Đánh dấu hoàn thành'}
                  aria-pressed={p.done}
                  onClick={() =>
                    update((s) => ({
                      ...s,
                      plans: s.plans.map((item) =>
                        item.id === p.id ? { ...item, done: !item.done } : item,
                      ),
                    }))
                  }
                >
                  {p.done ? <Check /> : <span className="check-square" />}
                </button>
                <div>
                  <h3>{p.title}</h3>
                  <p>
                    {p.date.split('-').reverse().join('/')} ·{' '}
                    {subjects.find((s) => s.id === p.subject)?.name}
                  </p>
                </div>
                <button
                  className="icon-btn"
                  aria-label="Xóa kế hoạch"
                  onClick={() =>
                    update((s) => ({ ...s, plans: s.plans.filter((item) => item.id !== p.id) }))
                  }
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
        </div>
      ) : (
        <Empty title="Một lịch học còn rộng mở">Thêm buổi học đầu tiên để bắt đầu.</Empty>
      )}
    </>
  );
}
export function Preferences() {
  const { state, update, importData, exportData } = useStore();
  const file = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  return (
    <>
      <Heading
        title="Không gian theo cách của bạn"
        description="Tùy chỉnh mục tiêu và giữ an toàn cho hành trình học tập."
      />
      <div className="settings-grid">
        <section className="panel">
          <h2>Hồ sơ học tập</h2>
          <div className="profile">
            <span className="avatar">NL</span>
            <div>
              <h3>{config.name}</h3>
              <p>Không gian học tập cá nhân</p>
            </div>
          </div>
          <label>
            Mục tiêu số câu mỗi ngày
            <input
              type="number"
              min={1}
              max={500}
              value={state.goal}
              onChange={(e) =>
                update((s) => ({ ...s, goal: Math.min(500, Math.max(1, Number(e.target.value))) }))
              }
            />
          </label>
          <p>Mỗi mục tiêu nhỏ đều là một bước tiến trên hành trình học tập.</p>
        </section>
        <section className="panel">
          <h2>Sao lưu & khôi phục</h2>
          <p>
            Dữ liệu được lưu trong trình duyệt này. Xuất bản sao để chuyển thiết bị hoặc lưu trữ lâu
            dài.
          </p>
          <div className="learning-controls">
            <button className="btn" onClick={exportData}>
              <Download size={17} />
              Xuất dữ liệu
            </button>
            <button className="btn secondary" onClick={() => file.current?.click()}>
              <Upload size={17} />
              Nhập bản sao
            </button>
          </div>
          <input
            type="file"
            accept="application/json,.json"
            ref={file}
            hidden
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                if (f.size > 10 * 1024 * 1024) throw new Error('File quá lớn (tối đa 10 MB).');
                const value = JSON.parse(await f.text());
                importData(value);
                setMessage('Đã khôi phục dữ liệu từ bản sao.');
              } catch (err) {
                setMessage(
                  err instanceof Error && err.message.includes('File quá lớn')
                    ? err.message
                    : 'File không đúng định dạng StudyHub. Dữ liệu hiện tại được giữ nguyên.',
                );
              }
              e.target.value = '';
            }}
          />
          <p className="info-note">
            Nhập bản sao sẽ thay thế dữ liệu học tập hiện tại. Hãy xuất dữ liệu trước khi khôi phục.
          </p>
          <p role="status">{message}</p>
        </section>
      </div>
    </>
  );
}
