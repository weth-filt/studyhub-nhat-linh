import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  ClipboardCheck,
  Layers,
  Gamepad2,
  Bookmark,
  CalendarDays,
  Clock3,
  Plus,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Flame,
  Sparkles,
  Check,
  FileText,
  Target,
} from 'lucide-react';
import { subjects, questions, subjectById } from './data';
import { config } from './config';
import { useStore } from './store';
import { progress, score } from './core';
import { Dialog, Empty, Heading, Progress } from './ui';
import { Eng104TopicContent, eng104Notice } from './features/eng104/TopicContent';
const quick = [
  ['Đề cương', BookOpen, 'review'],
  ['Kiểm tra nhanh', ClipboardCheck, 'exam'],
  ['Flashcard', Layers, 'flashcards'],
  ['Trò chơi ôn tập', Gamepad2, 'games'],
  ['Sổ câu sai', Bookmark, 'mistakes'],
  ['Lịch học', CalendarDays, 'planner'],
] as const;
export function Dashboard() {
  const { state } = useStore();
  const [selector, setSelector] = useState('');
  const records = Object.values(state.records);
  const attempts = records.reduce((s, r) => s + r.attempts, 0);
  const correct = records.reduce((s, r) => s + r.correct, 0);
  const last = state.last && subjectById(state.last.subject);
  const today = new Intl.DateTimeFormat('vi-VN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date());
  const todayCount = records.filter(
    (r) =>
      new Date(r.last).toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }) ===
      new Date().toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
  ).length;
  return (
    <>
      <Heading
        eyebrow="MỖI NGÀY MỘT CHÚT TIẾN BỘ"
        title={`Xin chào ${config.name}!`}
        description="Đây là không gian học tập của bạn. Cùng khám phá những điều mới hôm nay."
        action={
          <Link to="/planner" className="date-pill">
            <CalendarDays size={17} />
            {today}
          </Link>
        }
      />
      <div className="quick-actions">
        {quick.map(([label, Icon, action]) =>
          action === 'planner' ? (
            <Link key={action} to="/planner">
              <Icon size={20} />
              {label}
            </Link>
          ) : (
            <button key={action} onClick={() => setSelector(action)}>
              <Icon size={20} />
              {label}
            </button>
          ),
        )}
      </div>
      <section className="welcome-banner">
        <div>
          <div className="banner-eyebrow">
            <span /> KHÔNG GIAN CỦA RIÊNG BẠN
          </div>
          <h2>{last ? 'Tiếp nối hành trình của bạn.' : 'Một khởi đầu nhỏ. Một bước tiến xa.'}</h2>
          <p>
            {last
              ? `${last.name} · ${last.units.find((u) => u.id === state.last?.unit)?.title || 'Ôn tập kiến thức'}`
              : 'Không cần vội vàng. Chọn một môn học và bắt đầu theo nhịp của bạn.'}
          </p>
          <Link
            className="btn banner-btn"
            to={last ? `/subjects/${last.id}/review?q=${state.last?.question}` : '/subjects'}
          >
            <BookOpen size={17} />
            {last ? 'Tiếp tục học' : 'Bắt đầu học ngay'}
          </Link>
        </div>
        <div className="banner-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="floating-card back-card">
            <span>学</span>
          </div>
          <div className="floating-card front-card">
            <BookOpen size={42} />
            <i />
            <i />
            <i />
          </div>
          <span className="art-spark">✦</span>
          <span className="art-dot" />
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <div>
            <h2>
              Môn học của bạn <span className="count">{subjects.length}</span>
            </h2>
            <p>Mọi kiến thức bạn cần, trong một không gian.</p>
          </div>
          <Link className="text-link" to="/subjects">
            Xem tất cả môn học
          </Link>
        </div>
        <div className="dashboard-subjects">
          <div className="subject-grid">
            {subjects.map((s) => (
              <SubjectCard key={s.id} id={s.id} />
            ))}
          </div>
          <aside className="daily-goal">
            <div className="eyebrow">
              <Target size={15} /> MỤC TIÊU HÔM NAY
            </div>
            <div
              className="goal-ring"
              style={{
                background: `conic-gradient(var(--primary) ${Math.min(100, (todayCount / state.goal) * 100)}%,var(--border) 0)`,
              }}
            >
              <div>
                <strong>
                  {todayCount}
                  <small>/{state.goal}</small>
                </strong>
                <span>câu đã luyện</span>
              </div>
            </div>
            <h3>Dành chút thời gian cho mình</h3>
            <p>Tích lũy kiến thức từ những bước nhỏ mỗi ngày.</p>
            <Link to="/settings" className="text-link">
              Điều chỉnh mục tiêu
            </Link>
          </aside>
        </div>
      </section>
      <div className="dashboard-bottom">
        <section>
          <div className="section-heading">
            <h2>Hoạt động gần đây</h2>
            <Clock3 size={18} />
          </div>
          {records.length ? (
            <div className="activity-list">
              {Object.entries(state.records)
                .sort((a, b) => b[1].last - a[1].last)
                .slice(0, 4)
                .map(([id, r]) => (
                  <Link to={`/subjects/${r.subject}/review?q=${id}`} key={id}>
                    <span className={`mini-icon ${r.subject === 'hsk1' ? 'lavender' : 'blue'}`}>
                      <BookOpen size={18} />
                    </span>
                    <div>
                      <strong>{questions.find((q) => q.id === id)?.text}</strong>
                      <small>
                        {subjectById(r.subject)?.name} · {new Date(r.last).toLocaleString('vi-VN')}
                      </small>
                    </div>
                    <span className="badge">
                      {r.answer === questions.find((q) => q.id === id)?.answer
                        ? 'Đã trả lời đúng'
                        : 'Cần ôn lại'}
                    </span>
                  </Link>
                ))}
            </div>
          ) : (
            <div className="quiet-empty">
              <span className="empty-symbol">
                <Clock3 size={22} />
              </span>
              <div>
                <h3>Hành trình của bạn bắt đầu từ đây</h3>
                <p>Các bài học và lượt luyện tập sẽ xuất hiện tại đây.</p>
              </div>
            </div>
          )}
        </section>
        <section>
          <div className="section-heading">
            <h2>Nhìn lại tiến độ</h2>
            <Link className="text-link" to="/analytics">
              Chi tiết
            </Link>
          </div>
          <div className="stat-row">
            <div>
              <span className="stat-icon">
                <BookOpen size={18} />
              </span>
              <strong>{records.length}</strong>
              <small>Câu đã luyện</small>
            </div>
            <div>
              <span className="stat-icon green">
                <Check size={18} />
              </span>
              <strong>
                {attempts ? Math.round((correct / attempts) * 100) : 0}
                <em>%</em>
              </strong>
              <small>Tỷ lệ chính xác</small>
            </div>
            <div>
              <span className="stat-icon orange">
                <Flame size={18} />
              </span>
              <strong>{state.results.length}</strong>
              <small>Bài kiểm tra</small>
            </div>
          </div>
        </section>
      </div>
      <div className="gentle-note">
        <Sparkles size={16} /> Mỗi lần học là một bước tiến. Hôm nay, bạn muốn khám phá điều gì?
      </div>
      {selector && <SubjectSelector action={selector} close={() => setSelector('')} />}
    </>
  );
}
export function SubjectSelector({ action, close }: { action: string; close: () => void }) {
  return (
    <Dialog title="Bạn muốn học môn nào?" onClose={close}>
      <p>Chọn môn học để tiếp tục.</p>
      <div className="selector-list">
        {subjects
          .filter((s) => action !== 'flashcards' || s.id === 'hsk1')
          .map((s) => (
            <Link
              key={s.id}
              onClick={close}
              to={
                action === 'exam'
                  ? `/exams?subject=${s.id}`
                  : action === 'games'
                    ? `/games?subject=${s.id}`
                    : `/subjects/${s.id}/${action}`
              }
            >
              <span className={`subject-symbol ${s.color}`}>{s.symbol}</span>
              <div>
                <strong>{s.name}</strong>
                <small>{s.subtitle}</small>
              </div>
            </Link>
          ))}
      </div>
    </Dialog>
  );
}
export function SubjectCard({ id }: { id: string }) {
  const s = subjectById(id)!;
  const { state } = useStore();
  const qs = questions.filter((q) => q.subject === id);
  const pct = progress(
    qs.map((q) => q.id),
    state.records,
  );
  return (
    <article className={`subject-card ${s.color}`}>
      <Link to={`/subjects/${id}`} className="subject-cover" aria-label={`Mở môn ${s.name}`}>
        <span className="cover-tag">{s.coverTag}</span>
        <span className="cover-type">{s.symbol}</span>
        <span className="cover-orbit" />
        <span className="cover-label">{s.coverLabel}</span>
        <span className="cover-small">{s.coverCaption}</span>
      </Link>
      <div className="subject-body">
        <div className="subject-title">
          <h3>{s.name}</h3>
          <span className="badge">{pct ? 'Đang học' : 'Sẵn sàng học'}</span>
        </div>
        <p className="subject-subtitle">{s.subtitle}</p>
        <div className="subject-meta">
          <span>
            <BookOpen size={14} />
            {s.lessonCount} {id === 'eng104' ? 'chuyên đề' : 'bài học'}
          </span>
          <span>
            <ClipboardCheck size={14} />
            {qs.length} câu hỏi
          </span>
        </div>
        <div className="progress-label">
          <span>Tiến độ học tập</span>
          <strong>{pct}%</strong>
        </div>
        <Progress value={pct} />
        <Link className="btn subject-button" to={`/subjects/${id}`}>
          {pct ? 'Tiếp tục học' : 'Khám phá môn học'}
        </Link>
      </div>
    </article>
  );
}
export function SubjectLibrary() {
  const [query, setQuery] = useState('');
  const [view, setView] = useState('grid');
  return (
    <>
      <Heading
        eyebrow="KHÁM PHÁ TRI THỨC"
        title="Thư viện môn học"
        description="Chọn điều bạn muốn học. Đi theo nhịp của riêng mình."
      />
      <div className="toolbar">
        <label className="searchbox">
          <SlidersHorizontal size={18} />
          <input
            aria-label="Tìm môn học"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm môn học…"
          />
        </label>
        <div className="segmented">
          <button
            aria-label="Dạng lưới"
            className={view === 'grid' ? 'active' : ''}
            onClick={() => setView('grid')}
          >
            <LayoutGrid size={19} />
          </button>
          <button
            aria-label="Dạng danh sách"
            className={view === 'list' ? 'active' : ''}
            onClick={() => setView('list')}
          >
            <List size={19} />
          </button>
        </div>
      </div>
      <div className={`subject-grid library ${view}`}>
        {subjects
          .filter((s) => `${s.name} ${s.subtitle}`.toLowerCase().includes(query.toLowerCase()))
          .map((s) => (
            <SubjectCard key={s.id} id={s.id} />
          ))}
      </div>
      {!subjects.some((s) =>
        `${s.name} ${s.subtitle}`.toLowerCase().includes(query.toLowerCase()),
      ) && <Empty title="Chưa tìm thấy môn phù hợp" />}
      <div className="info-note">
        <Plus size={18} />
        <span>
          Thêm môn học mới bằng ngân hàng dữ liệu đã kiểm chứng. Xem hướng dẫn trong
          docs/ADD_SUBJECT.md của dự án.
        </span>
      </div>
    </>
  );
}
export function SubjectWorkspace() {
  const { subjectId = '' } = useParams();
  const s = subjectById(subjectId);
  const { state } = useStore();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'review';
  const [knowledge, setKnowledge] = useState<typeof import('./data/content.json') | null>(null);
  const [loadError, setLoadError] = useState(false);
  useEffect(() => {
    if (tab === 'content' && subjectId !== 'eng104')
      import('./data/content.json')
        .then((m) => setKnowledge(m.default))
        .catch(() => setLoadError(true));
  }, [tab, subjectId]);
  const [query, setQuery] = useState('');
  if (!s) return <Empty title="Không tìm thấy môn học" />;
  return (
    <>
      <Link className="breadcrumb" to="/subjects">
        Môn học / {s.name}
      </Link>
      <Heading eyebrow={s.code} title={`${s.name} · ${s.subtitle}`} description={s.description} />
      <div className="context-tabs">
        <button
          className={tab === 'review' ? 'active' : ''}
          onClick={() => setParams({ tab: 'review' })}
        >
          Đề cương
        </button>
        <Link to={`/exams?subject=${s.id}`}>Kiểm tra</Link>
        {s.id === 'hsk1' && <Link to={`/subjects/${s.id}/flashcards`}>Flashcard</Link>}
        <Link to={`/games?subject=${s.id}`}>Trò chơi</Link>
        <Link to={`/subjects/${s.id}/mistakes`}>Sổ câu sai</Link>
        <Link to={`/subjects/${s.id}/bookmarks`}>Đã đánh dấu</Link>
        <button
          className={tab === 'content' ? 'active' : ''}
          onClick={() => setParams({ tab: 'content' })}
        >
          {s.id === 'eng104' ? 'Lý thuyết & cấu trúc' : 'Kiến thức & bài khóa'}
        </button>
        <Link to={`/materials?subject=${s.id}`}>Tài liệu</Link>
      </div>
      <div className="toolbar">
        <h2>
          {tab === 'content'
            ? s.id === 'eng104'
              ? 'Lý thuyết & cấu trúc'
              : 'Kiến thức nền tảng'
            : 'Lộ trình ôn tập'}
        </h2>
        <input
          aria-label="Tìm bài học"
          placeholder="Tìm bài học…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="unit-list">
        {s.units
          .filter((u) => `${u.title} ${u.subtitle}`.toLowerCase().includes(query.toLowerCase()))
          .map((u) => {
            const ids = questions
              .filter((q) => q.subject === s.id && q.unit === u.id)
              .map((q) => q.id);
            return tab === 'content' ? (
              <details className="knowledge panel" key={u.id}>
                <summary>
                  <strong>{u.title}</strong>
                  <span>{u.subtitle}</span>
                </summary>
                {s.id === 'eng104' ? (
                  <Eng104TopicContent id={u.id} />
                ) : knowledge ? (
                  <Knowledge
                    value={
                      s.id === 'hsk1'
                        ? u.id === 'pdf'
                          ? knowledge.special
                          : u.id === 'mock'
                            ? knowledge.mock
                            : knowledge.lessons.find((l) => String(l.id) === u.id)
                        : { noiDung: u.subtitle }
                    }
                  />
                ) : (
                  <p role="status">
                    {loadError
                      ? 'Không tải được học liệu. Hãy tải lại trang để thử lại.'
                      : 'Đang tải học liệu…'}
                  </p>
                )}
              </details>
            ) : (
              <Link className="unit-row" to={`/subjects/${s.id}/review?unit=${u.id}`} key={u.id}>
                <span className={`mini-icon ${s.color}`}>
                  <BookOpen size={21} />
                </span>
                <div>
                  <h3>{u.title}</h3>
                  <p>{u.subtitle}</p>
                </div>
                <span className="unit-count">{ids.length} câu hỏi</span>
                <div className="unit-progress">
                  <strong>{progress(ids, state.records)}%</strong>
                  <Progress value={progress(ids, state.records)} />
                </div>
              </Link>
            );
          })}
      </div>
      {s.id === 'eng104' && <p className="info-note">{eng104Notice}</p>}
    </>
  );
}
function Knowledge({ value }: { value: unknown }) {
  if (value == null) return null;
  if (typeof value !== 'object') return <span className="knowledge-value">{String(value)}</span>;
  const labels: Record<string, string> = {
    vocab: 'Từ vựng',
    grammar: 'Ngữ pháp',
    dialogues: 'Hội thoại',
    writing: 'Luyện viết',
    hz: 'Hán tự',
    py: 'Pinyin',
    vi: 'Tiếng Việt',
    zh: 'Tiếng Trung',
    exZh: 'Ví dụ',
    exVi: 'Nghĩa ví dụ',
    title: 'Chủ đề',
    explain: 'Giải thích',
    examples: 'Ví dụ',
    lines: 'Nội dung',
    note: 'Ghi chú',
    context: 'Ngữ cảnh',
    sp: 'Người nói',
    extraVocab: 'Từ vựng mở rộng',
  };
  return (
    <div className="knowledge-block">
      {Object.entries(value)
        .filter(
          ([key]) =>
            ![
              'id',
              'group',
              'opts',
              'ans',
              'mcq',
              'fillMcq',
              'readingMcq',
              'listeningMcq',
            ].includes(key),
        )
        .map(([key, v]) => (
          <div key={key} className={typeof v === 'object' ? 'knowledge-group' : 'knowledge-line'}>
            {!Array.isArray(value) && <strong>{labels[key] || key}: </strong>}
            <Knowledge value={v} />
          </div>
        ))}
    </div>
  );
}
export function Materials() {
  const [params] = useSearchParams();
  const [subject, setSubject] = useState(params.get('subject') || 'all');
  const [query, setQuery] = useState('');
  return (
    <>
      <Heading
        title="Thư viện tài liệu"
        description="Học liệu gốc và nguồn tham khảo cho hành trình học tập."
      />
      <div className="toolbar">
        <input
          aria-label="Tìm tài liệu"
          placeholder="Tìm tài liệu…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          aria-label="Lọc môn học"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        >
          <option value="all">Tất cả môn học</option>
          {subjects.map((s) => (
            <option value={s.id} key={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>
      <div className="resource-list">
        {subjects
          .filter(
            (s) =>
              (subject === 'all' || s.id === subject) &&
              `${s.name} ${s.subtitle}`.toLowerCase().includes(query.toLowerCase()),
          )
          .map((s) => (
            <article className="panel resource" key={s.id}>
              <span className={`mini-icon ${s.color}`}>
                <FileText />
              </span>
              <div>
                <span className="eyebrow">HỌC LIỆU CỦA BẠN</span>
                <h3>
                  {s.name} — {s.subtitle}
                </h3>
                <p>Đề cương, câu hỏi và kiến thức được tích hợp trong không gian học tập.</p>
              </div>
              <Link className="btn secondary" to={`/subjects/${s.id}?tab=content`}>
                <BookOpen size={16} />
                Mở tài liệu
              </Link>
            </article>
          ))}
      </div>
      <div className="info-note">
        Nội dung ôn tập được tích hợp trực tiếp. Tài liệu PDF gốc chưa có trong repository; chuyên
        đề đã trích xuất nằm ở Môn học / Tiếng Trung / Kiến thức & bài khóa.
      </div>
    </>
  );
}
export function Analytics() {
  const { state } = useStore();
  const records = Object.values(state.records);
  const attempts = records.reduce((a, b) => a + b.attempts, 0);
  const correct = records.reduce((a, b) => a + b.correct, 0);
  const marks = state.results.map(
    (r) =>
      score(
        questions.filter((q) => r.ids.includes(q.id)),
        r.answers,
      ).mark,
  );
  return (
    <>
      <Heading
        title="Từng bước tiến bộ"
        description="Nhìn lại nỗ lực và tìm hướng học tập phù hợp với bạn."
      />
      <div className="analytics-stats">
        {[
          ['Câu đã luyện', records.length],
          ['Lượt trả lời', attempts],
          ['Tỷ lệ chính xác', `${attempts ? Math.round((correct / attempts) * 100) : 0}%`],
          [
            'Điểm trung bình',
            marks.length ? (marks.reduce((a, b) => a + b, 0) / marks.length).toFixed(1) : '—',
          ],
        ].map(([label, value]) => (
          <div className="panel" key={label}>
            <p>{label}</p>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <section className="panel">
        <h2>Tiến độ từng môn</h2>
        {subjects.map((s) => {
          const ids = questions.filter((q) => q.subject === s.id).map((q) => q.id);
          return (
            <div className="analytics-progress" key={s.id}>
              <div>
                <strong>{s.name}</strong>
                <span>
                  {ids.filter((id) => state.records[id]).length}/{ids.length} câu ·{' '}
                  {progress(ids, state.records)}%
                </span>
              </div>
              <Progress value={progress(ids, state.records)} />
            </div>
          );
        })}
      </section>
      <section className="section">
        <h2>Lịch sử kiểm tra</h2>
        {state.results.length ? (
          <>
            <div className="score-chart" aria-label="Biểu đồ điểm kiểm tra">
              {state.results.slice(-12).map((r) => {
                const mark = score(
                  questions.filter((q) => r.ids.includes(q.id)),
                  r.answers,
                ).mark;
                return (
                  <div key={r.id}>
                    <span>{mark.toFixed(1)}</span>
                    <i style={{ height: `${Math.max(2, mark * 12)}px` }} />
                    <small>{new Date(r.finished).toLocaleDateString('vi-VN')}</small>
                  </div>
                );
              })}
            </div>
            {state.results
              .slice()
              .reverse()
              .map((r) => (
                <div className="unit-row" key={r.id}>
                  <div>
                    <h3>{subjectById(r.subject)?.name}</h3>
                    <p>
                      {new Date(r.finished).toLocaleString('vi-VN')} · {r.ids.length} câu
                    </p>
                  </div>
                  <strong>
                    {score(
                      questions.filter((q) => r.ids.includes(q.id)),
                      r.answers,
                    ).mark.toFixed(1)}
                    /10
                  </strong>
                  <Link to={`/exams?result=${r.id}`} className="btn secondary">
                    Xem kết quả
                  </Link>
                </div>
              ))}
          </>
        ) : (
          <Empty title="Chưa có bài kiểm tra">
            Hoàn thành bài đầu tiên để theo dõi sự tiến bộ của bạn.
            <br />
            <Link to="/exams" className="text-link">
              Bắt đầu kiểm tra
            </Link>
          </Empty>
        )}
      </section>
    </>
  );
}
