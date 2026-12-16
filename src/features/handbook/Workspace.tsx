import { Children, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  BookOpen,
  ListChecks,
  PanelLeftOpen,
  PanelRightOpen,
  PanelRightClose,
  X,
} from 'lucide-react';
import { useStore } from '../../store';
import { upgradeHandbook } from '../../core';
import type { HandbookPreferences } from '../../core';
import Handbook from './Handbook';
import { handbookChapters } from './data';
import './workspace.css';
import './quick-review.css';

function useMedia(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const change = () => setMatches(media.matches);
    media.addEventListener('change', change);
    change();
    return () => media.removeEventListener('change', change);
  }, [query]);
  return matches;
}

export default function HandbookWorkspace({
  children,
  progressLabel,
}: {
  children: ReactNode;
  progressLabel: string;
}) {
  const { state, update } = useStore();
  const [p, setPreferences] = useState<HandbookPreferences>(() => upgradeHandbook(state.handbook));
  const current = useRef(p);
  const patch = useCallback(
    (changes: Partial<HandbookPreferences>) => {
      const next = { ...current.current, ...changes };
      current.current = next;
      setPreferences(next);
      update((s) => ({ ...s, handbook: next }));
    },
    [update],
  );
  const desktop = useMedia('(min-width: 1280px)');
  const navigatorInline = useMedia('(min-width: 900px)');
  const [modal, setModal] = useState<'handbook' | 'navigator' | 'reading' | null>(null);
  const [readingChapter, setReadingChapter] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const right = useRef<HTMLElement>(null);
  const [center, navigator] = Children.toArray(children);
  const expand = (chapter: string) => {
    setReadingChapter(chapter);
    setModal('reading');
  };
  const close = () => setModal(modal === 'reading' && !desktop ? 'handbook' : null);
  const modalOpen = modal !== null;
  useLayoutEffect(() => {
    if (!modalOpen) return;
    const node = dialog.current;
    if (!node) return;
    const focus = document.activeElement as HTMLElement | null;
    const pageTop = window.scrollY;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!node.open) node.showModal();
    return () => {
      node.close();
      document.body.style.overflow = overflow;
      window.scrollTo(0, pageTop);
      focus?.focus({ preventScroll: true });
    };
  }, [modalOpen]);
  useEffect(() => {
    if ((modal === 'handbook' && desktop) || (modal === 'navigator' && navigatorInline))
      setModal(null);
  }, [desktop, navigatorInline, modal]);
  useEffect(() => {
    const root = modal === 'navigator' ? dialog.current : right.current;
    const active = root?.querySelector<HTMLElement>('.question-nav button.active');
    const grid = active?.parentElement;
    if (active && grid && grid.clientHeight) {
      const top = active.offsetTop - grid.offsetTop;
      if (top < grid.scrollTop) grid.scrollTop = top;
      else if (top + active.offsetHeight > grid.scrollTop + grid.clientHeight)
        grid.scrollTop = top + active.offsetHeight - grid.clientHeight;
    }
  }, [progressLabel, modal, p.navigatorCollapsed]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === 'g') {
        e.preventDefault();
        if (desktop) patch({ collapsed: !current.current.collapsed });
        else setModal((v) => (v === 'handbook' ? null : 'handbook'));
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [desktop, patch]);
  const props = { preferences: p, patch, onExpand: expand };
  return (
    <div
      className={`eng104-learning-workspace ${p.collapsed ? 'handbook-collapsed' : ''} ${p.navigatorCollapsed ? 'navigator-collapsed' : ''}`}
    >
      <div className="learning-workspace-tools">
        <button
          className="btn secondary theory-mobile-trigger"
          onClick={() => setModal('handbook')}
        >
          <BookOpen size={18} />
          <span>Sổ tay ôn thi cấp tốc</span>
        </button>
        <span className="workspace-progress">{progressLabel}</span>
        <button
          className="btn secondary navigator-mobile-trigger"
          onClick={() => setModal('navigator')}
        >
          <ListChecks size={18} />
          <span>Danh sách câu hỏi</span>
        </button>
      </div>
      <div className="learning-workspace-grid">
        {desktop && (
          <aside className="workspace-handbook" aria-label="Thư viện lý thuyết độc lập">
            <button
              className="handbook-rail icon-btn"
              aria-label="Mở sổ tay ôn thi cấp tốc"
              title="Sổ tay ôn thi cấp tốc · Alt+G"
              onClick={() => patch({ collapsed: false })}
            >
              <PanelLeftOpen size={22} />
              <BookOpen size={20} />
            </button>
            <div className="handbook-pane-content" hidden={p.collapsed}>
              <Handbook
                {...props}
                onCollapse={() => patch({ collapsed: true })}
                restoreToken={p.collapsed ? 'closed' : 'open'}
              />
            </div>
          </aside>
        )}
        <div className="workspace-question-center">{center}</div>
        {navigatorInline && (
          <aside className="workspace-navigator" ref={right} aria-label="Điều hướng bài luyện">
            <div className="navigator-heading-tools">
              <button
                className="icon-btn"
                aria-label={
                  p.navigatorCollapsed ? 'Mở danh sách câu hỏi' : 'Thu gọn danh sách câu hỏi'
                }
                onClick={() => patch({ navigatorCollapsed: !p.navigatorCollapsed })}
              >
                {p.navigatorCollapsed ? (
                  <PanelRightOpen size={21} />
                ) : (
                  <PanelRightClose size={19} />
                )}
              </button>
            </div>
            <div hidden={p.navigatorCollapsed}>{navigator}</div>
          </aside>
        )}
      </div>
      <dialog
        ref={dialog}
        className={`workspace-modal ${modal === 'navigator' ? 'right-drawer' : modal === 'reading' ? 'reading-panel' : 'left-drawer'}`}
        aria-labelledby="learning-drawer-title"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
          else if (
            modal === 'navigator' &&
            e.target instanceof Element &&
            e.target.closest('.question-nav button')
          )
            close();
        }}
      >
        <div className="workspace-modal-heading">
          <h2 id="learning-drawer-title">
            {modal === 'navigator'
              ? 'Danh sách câu hỏi'
              : modal === 'reading'
                ? `Đọc mở rộng · ${handbookChapters.find((c) => c.id === readingChapter)?.titleVi}`
                : 'Sổ tay ôn thi cấp tốc'}
          </h2>
          <button className="icon-btn" aria-label="Đóng bảng đang đọc" onClick={close}>
            <X size={21} />
          </button>
        </div>
        {modal === 'navigator'
          ? navigator
          : modal && (
              <Handbook
                {...props}
                wideChapter={modal === 'reading' ? readingChapter : undefined}
                scope={modal === 'reading' ? 'wide' : 'inline'}
                restoreToken={modal}
              />
            )}
      </dialog>
    </div>
  );
}
