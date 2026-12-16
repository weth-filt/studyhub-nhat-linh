import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  LayoutDashboard,
  GraduationCap,
  ClipboardCheck,
  Gamepad2,
  FolderOpen,
  ChartNoAxesCombined,
  PanelsTopLeft,
  Search,
  Sun,
  Moon,
  Settings,
  Command,
  Layers,
} from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import { config } from './config';
import { questions, subjects, vocabulary } from './data';
import { Dialog, Empty } from './ui';
import { useStore } from './store';
import { Dashboard, SubjectLibrary, SubjectWorkspace, Materials, Analytics } from './pages';
import { Review, Flashcards, Games } from './learning';
import { Exams } from './exams';
import { Tools, Planner, Preferences } from './tools';
const nav = [
  ['/', 'Tổng quan', LayoutDashboard],
  ['/subjects', 'Môn học', GraduationCap],
  ['/exams', 'Kiểm tra', ClipboardCheck],
  ['/games', 'Trò chơi', Gamepad2],
  ['/materials', 'Tài liệu', FolderOpen],
  ['/analytics', 'Thống kê', ChartNoAxesCombined],
  ['/tools', 'Công cụ', PanelsTopLeft],
] as const;
export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const [search, setSearch] = useState(false);
  const { error, state } = useStore();
  const location = useLocation();
  const focus = location.pathname === '/exams' && !!state.active;
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('studyhub.theme', JSON.stringify(theme));
    } catch {
      /* Theme remains usable for this session. */
    }
  }, [theme]);
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearch((v) => !v);
      }
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector('nav .active')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [location.pathname]);
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="skip"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
          document.getElementById('main')?.scrollIntoView({ block: 'start' });
        }}
      >
        Đến nội dung
      </a>
      <header className="header">
        <div className="header-main container">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <Layers size={24} />
            </span>
            {config.brand}
            <span className="brand-dot">.</span>
          </Link>
          <div className="header-actions">
            <button
              className="search-trigger"
              aria-label="Tìm kiếm không gian học tập"
              onClick={() => setSearch(true)}
            >
              <Search size={17} />
              <span>Tìm kiếm trong không gian của bạn</span>
              <kbd>⌘ K</kbd>
            </button>
            <button
              className="icon-btn"
              aria-label={theme === 'light' ? 'Bật chế độ tối' : 'Bật chế độ sáng'}
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <Link className="icon-btn settings-link" to="/settings" aria-label="Cài đặt">
              <Settings size={20} />
            </Link>
            <Link className="avatar" to="/settings" aria-label="Hồ sơ Nhật Linh">
              NL
            </Link>
          </div>
        </div>
        {!focus && (
          <nav className="container nav" aria-label="Điều hướng chính">
            {nav.map(([to, label, Icon]) => (
              <NavLink key={to} to={to} end={to === '/'}>
                <Icon size={17} />
                {label}
                {((to === '/' && location.pathname === '/') ||
                  (to !== '/' && location.pathname.startsWith(to))) && (
                  <motion.span
                    className="nav-indicator"
                    layoutId="main-nav"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
      {error && (
        <div className="container error" role="alert">
          {error}
        </div>
      )}
      <main
        className={`container ${/^\/subjects\/eng104\/(review|mistakes|bookmarks)$/.test(location.pathname) ? 'grammar-review-container' : ''}`}
        id="main"
        tabIndex={-1}
      >
        <div className="route-content" key={location.pathname}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/subjects" element={<SubjectLibrary />} />
            <Route path="/subjects/:subjectId" element={<SubjectWorkspace />} />
            <Route path="/subjects/:subjectId/review" element={<Review />} />
            <Route path="/subjects/:subjectId/flashcards" element={<Flashcards />} />
            <Route path="/subjects/:subjectId/mistakes" element={<Review mode="mistakes" />} />
            <Route path="/subjects/:subjectId/bookmarks" element={<Review mode="bookmarks" />} />
            <Route path="/exams" element={<Exams />} />
            <Route path="/games" element={<Games />} />
            <Route path="/materials" element={<Materials />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/settings" element={<Preferences />} />
            <Route
              path="*"
              element={
                <Empty title="Không tìm thấy trang">
                  <Link to="/">Trở về không gian học tập</Link>
                </Empty>
              }
            />
          </Routes>
        </div>
      </main>
      <footer className="container footer">
        <span>
          <BookOpen size={15} /> {config.brand} · Học theo cách của bạn.
        </span>
        <span>
          Dữ liệu lưu trên thiết bị của bạn <span className="footer-divider">|</span>{' '}
          <Link to="/settings">Cài đặt & sao lưu</Link>
        </span>
      </footer>
      {search && <SearchPalette close={() => setSearch(false)} />}
    </MotionConfig>
  );
}
function SearchPalette({ close }: { close: () => void }) {
  const [term, setTerm] = useState('');
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  const items = [
    ...nav.map(([to, label]) => ({ title: label, detail: 'Trang chức năng', to })),
    { title: 'Lịch học', detail: 'Công cụ', to: '/planner' },
    ...subjects.flatMap((s) => [
      { title: s.name, detail: s.subtitle, to: `/subjects/${s.id}` },
      ...s.units.map((u) => ({
        title: u.title,
        detail: s.name,
        to: `/subjects/${s.id}/review?unit=${u.id}`,
      })),
    ]),
    ...questions.map((q) => ({
      title: q.text,
      detail: 'Câu hỏi · ' + subjectLabel(q.subject),
      to: `/subjects/${q.subject}/review?q=${encodeURIComponent(q.id)}`,
    })),
    ...vocabulary.map((v) => ({
      title: `${v.front} · ${v.pinyin} · ${v.back}`,
      detail: 'Từ vựng HSK 1',
      to: `/subjects/hsk1/flashcards?card=${v.id}`,
    })),
  ]
    .filter((i) =>
      `${i.title} ${i.detail}`.toLocaleLowerCase('vi').includes(term.toLocaleLowerCase('vi')),
    )
    .slice(0, 30);
  const open = (to: string) => {
    navigate(to);
    close();
  };
  return (
    <Dialog title="Tìm kiếm không gian học tập" onClose={close}>
      <div className="searchbox">
        <Search size={20} />
        <input
          autoFocus
          aria-label="Tìm môn, bài học, câu hỏi, từ vựng"
          placeholder="Môn học, từ vựng, câu hỏi…"
          value={term}
          onChange={(e) => {
            setTerm(e.target.value);
            setIndex(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setIndex((i) => Math.min(i + 1, items.length - 1));
            }
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              setIndex((i) => Math.max(i - 1, 0));
            }
            if (e.key === 'Enter' && items[index]) open(items[index].to);
          }}
        />
      </div>
      <div className="search-results">
        {items.length ? (
          items.map((i, n) => (
            <button
              key={i.to + i.title}
              className={`search-item ${index === n ? 'selected' : ''}`}
              onClick={() => open(i.to)}
            >
              <span>{i.title}</span>
              <small>{i.detail}</small>
            </button>
          ))
        ) : (
          <Empty title="Chưa tìm thấy kết quả">Thử một từ khóa ngắn hơn.</Empty>
        )}
      </div>
      <div className="search-help">
        <Command size={14} /> ↑ ↓ để chọn · Enter để mở · Esc để đóng
      </div>
    </Dialog>
  );
}
function subjectLabel(id: string) {
  return subjects.find((s) => s.id === id)?.name || id;
}
