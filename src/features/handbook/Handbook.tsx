import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  Bookmark,
  Check,
  Maximize2,
  Search,
  Clock3,
  LibraryBig,
  PanelLeftClose,
} from 'lucide-react';
import type { HandbookPreferences } from '../../core';
import { handbookChapters, handbookScope, handbookSymbols, handbookReferences } from './data';
import { normalizeTheory, searchReview, sectionKey } from './search';
import { SectionContent, TheoryTable } from './SectionContent';
import type { GrammarChapter } from './types';
import { QuickContent } from './QuickContent';
import { QuickGuides } from './QuickGuides';
import { chapterFormulas, reviewGroups } from './quick';

export interface HandbookProps {
  preferences: HandbookPreferences;
  patch: (update: Partial<HandbookPreferences>) => void;
  onCollapse?: () => void;
  onExpand: (chapter: string) => void;
  wideChapter?: string;
  scope?: string;
  restoreToken?: string;
}
export default function Handbook({
  preferences: p,
  patch,
  onCollapse,
  onExpand,
  wideChapter,
  scope = 'inline',
  restoreToken,
}: HandbookProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [target, setTarget] = useState('');
  const [targetTerm, setTargetTerm] = useState('');
  const [unrememberedOnly, setUnrememberedOnly] = useState(false);
  const scroll = useRef<HTMLDivElement>(null);
  const lastTop = useRef(p.scrollTop);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const persist = useRef(patch);
  persist.current = patch;
  const results = useMemo(() => searchReview(handbookChapters, query, filter), [query, filter]);
  const mode = p.mode === 'quick' ? 'cram' : p.mode;
  const memory = {
    recall: p.recall || {},
    unrememberedOnly,
    onRecall: (id: string, remembered: boolean) =>
      patch({ recall: { ...p.recall, [id]: remembered } }),
  };
  const allFormulas = handbookChapters.flatMap((c) => chapterFormulas(c));
  const rememberedCount = allFormulas.filter((f) => p.recall?.[f.id]).length;
  const chapters = handbookChapters.filter((c) =>
    wideChapter
      ? c.id === (filter === 'all' ? wideChapter : filter)
      : filter === 'all' || c.id === filter,
  );
  useEffect(() => {
    if (scroll.current) scroll.current.scrollTop = p.scrollTop;
    return () => {
      if (scrollTimer.current) clearTimeout(scrollTimer.current);
      if (scope === 'inline') persist.current({ scrollTop: lastTop.current });
    };
  }, [scope]); // State belongs to the handbook, never to the current question.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (scroll.current && scope === 'inline') scroll.current.scrollTop = p.scrollTop;
    });
    return () => cancelAnimationFrame(id);
  }, [restoreToken, scope]);
  useEffect(() => {
    if (!target) return;
    const id = requestAnimationFrame(() => {
      let el = document.getElementById(`${scope}-${target}`);
      const box = scroll.current;
      if (el && box) {
        if (el instanceof HTMLDetailsElement) el.open = true;
        if (targetTerm) {
          const tokens = normalizeTheory(targetTerm).split(/\s+/).filter(Boolean);
          const match = Array.from(
            el.querySelectorAll<HTMLElement>(
              '.formula-entry, .tense-cheat tr, .quick-table, .quick-tip, .quick-trap, .quick-example, p, li',
            ),
          ).find((node) =>
            tokens.every((token) => normalizeTheory(node.textContent || '').includes(token)),
          );
          if (match) el = match;
        }
        box.scrollTo({
          top:
            box.scrollTop + el.getBoundingClientRect().top - box.getBoundingClientRect().top - 12,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth',
        });
        const focus = el.querySelector<HTMLElement>('button, summary');
        if (focus) focus.focus({ preventScroll: true });
        else {
          el.tabIndex = -1;
          el.focus({ preventScroll: true });
        }
      }
      setTarget('');
    });
    return () => cancelAnimationFrame(id);
  }, [target, p.openChapters, p.openSections, scope]);
  const recent = (id: string) => [id, ...p.recent.filter((v) => v !== id)].slice(0, 8);
  const jump = (chapter: string, section?: string, nextMode?: 'cram' | 'detailed', term = '') => {
    if (wideChapter && wideChapter !== chapter) onExpand(chapter);
    setQuery('');
    setFilter('all');
    setUnrememberedOnly(false);
    const key = section && section !== 'quick-review' ? sectionKey(chapter, section) : undefined;
    patch({
      ...(nextMode ? { mode: nextMode } : {}),
      openChapters: Array.from(new Set([...p.openChapters, chapter])),
      openSections: key ? Array.from(new Set([...p.openSections, key])) : p.openSections,
      recent: recent(chapter),
    });
    setTargetTerm(term);
    setTarget(section === 'quick-review' ? `${chapter}/quick-review` : key || chapter);
  };
  const toggleChapter = (id: string) => {
    const open = p.openChapters.includes(id);
    patch({
      openChapters: open ? p.openChapters.filter((v) => v !== id) : [...p.openChapters, id],
      recent: open ? p.recent : recent(id),
    });
    if (!open) {
      setTargetTerm('');
      setTarget(id);
    }
  };
  const expandChapter = (id: string) => {
    patch({
      openChapters: Array.from(new Set([...p.openChapters, id])),
      recent: recent(id),
    });
    onExpand(id);
  };
  const toggleSection = (chapter: string, id: string) => {
    const key = sectionKey(chapter, id);
    patch({
      openSections: p.openSections.includes(key)
        ? p.openSections.filter((v) => v !== key)
        : [...p.openSections, key],
      recent: recent(chapter),
    });
  };
  function renderChapter(c: GrammarChapter) {
    const open = p.openChapters.includes(c.id);
    return (
      <section className="handbook-chapter" key={c.id} id={`${scope}-${c.id}`}>
        <div className="handbook-chapter-heading">
          <button
            className="chapter-toggle"
            aria-expanded={open}
            onClick={() => toggleChapter(c.id)}
          >
            <ChevronDown size={17} className={open ? 'rotated' : ''} />
            <span>
              <strong>
                {mode === 'detailed' &&
                  `${String(handbookChapters.findIndex((v) => v.id === c.id) + 1).padStart(2, '0')}. `}
                {mode !== 'detailed' && c.id === 'verb-patterns'
                  ? 'To V, V-ing và V nguyên mẫu'
                  : c.titleVi}
              </strong>
              <small>
                {c.titleEn} ·{' '}
                {mode === 'detailed'
                  ? `${c.sections.length} mục`
                  : `${chapterFormulas(c, mode === 'cram').length} công thức`}
              </small>
            </span>
          </button>
          <button
            className="icon-btn"
            aria-label={`Mở rộng chương ${c.titleVi}`}
            onClick={() => expandChapter(c.id)}
          >
            <Maximize2 size={16} />
          </button>
        </div>
        {open && (
          <div className="handbook-sections">
            {mode !== 'detailed' ? (
              <div id={`${scope}-${c.id}/quick-review`}>
                <QuickContent
                  chapter={c}
                  mode={mode}
                  {...memory}
                  onDetailed={() => jump(c.id, c.sections[0].id, 'detailed')}
                />
              </div>
            ) : (
              <>
                {c.sections.map((section) => {
                  const key = sectionKey(c.id, section.id);
                  const opened = p.openSections.includes(key);
                  return (
                    <section className="handbook-section" key={key} id={`${scope}-${key}`}>
                      <button
                        className="section-toggle"
                        aria-expanded={opened}
                        onClick={() => toggleSection(c.id, section.id)}
                      >
                        <ChevronDown size={15} className={opened ? 'rotated' : ''} />
                        <span>
                          {section.titleVi}
                          <small>{section.titleEn}</small>
                        </span>
                        {p.completed.includes(key) && <Check size={15} />}
                      </button>
                      {opened && (
                        <>
                          <div className="section-actions">
                            <button
                              className="text-link"
                              aria-pressed={p.bookmarks.includes(key)}
                              onClick={() =>
                                patch({
                                  bookmarks: p.bookmarks.includes(key)
                                    ? p.bookmarks.filter((v) => v !== key)
                                    : [...p.bookmarks, key],
                                })
                              }
                            >
                              <Bookmark size={15} />
                              {p.bookmarks.includes(key) ? 'Đã lưu kiến thức' : 'Lưu kiến thức'}
                            </button>
                            <button
                              className="text-link"
                              aria-pressed={p.completed.includes(key)}
                              onClick={() =>
                                patch({
                                  completed: p.completed.includes(key)
                                    ? p.completed.filter((v) => v !== key)
                                    : [...p.completed, key],
                                })
                              }
                            >
                              <Check size={15} />
                              {p.completed.includes(key) ? 'Đã học' : 'Đánh dấu đã học'}
                            </button>
                          </div>
                          <SectionContent section={section} chapterId={c.id} {...memory} />
                        </>
                      )}
                    </section>
                  );
                })}
                <details className="chapter-summary">
                  <summary>Bảng tổng kết chương</summary>
                  <TheoryTable table={c.summary} />
                </details>
              </>
            )}
          </div>
        )}
      </section>
    );
  }
  return (
    <div className={`handbook handbook-${mode}`} aria-label="Sổ tay ôn thi cấp tốc">
      <div className="handbook-fixed">
        <div className="handbook-title">
          <BookOpen size={21} />
          <div>
            <h2>Sổ tay ôn thi cấp tốc</h2>
            <small>ENG 104 · Grammar Quick Review</small>
          </div>
          {onCollapse && (
            <button
              className="icon-btn"
              aria-label="Thu gọn sổ tay ôn thi cấp tốc"
              onClick={() => {
                lastTop.current = scroll.current?.scrollTop || 0;
                patch({ scrollTop: lastTop.current });
                onCollapse();
              }}
            >
              <PanelLeftClose size={19} />
            </button>
          )}
        </div>
        <label className="handbook-search">
          <Search size={17} />
          <input
            aria-label="Tìm toàn bộ sổ tay ôn thi"
            placeholder="Từ khóa, công thức, ví dụ…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="handbook-filters">
          <div className="handbook-mode" role="group" aria-label="Chế độ đọc">
            {(
              [
                ['cram', 'Ôn cấp tốc'],
                ['formulas', 'Bảng công thức'],
                ['detailed', 'Lý thuyết đầy đủ'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                aria-pressed={mode === value}
                onClick={() => {
                  patch({ mode: value });
                  setTargetTerm('');
                  setTarget(p.recent[0] || '');
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div
        className="handbook-scroll"
        ref={scroll}
        onScroll={(e) => {
          if (!e.currentTarget.getClientRects().length) return;
          lastTop.current = e.currentTarget.scrollTop;
          if (scope !== 'inline') return;
          if (scrollTimer.current) clearTimeout(scrollTimer.current);
          scrollTimer.current = setTimeout(
            () => persist.current({ scrollTop: lastTop.current }),
            250,
          );
        }}
      >
        <div className="handbook-review-options">
          <label className="recall-filter">
            <input
              type="checkbox"
              checked={unrememberedOnly}
              onChange={(e) => setUnrememberedOnly(e.target.checked)}
            />
            Chỉ công thức chưa nhớ
          </label>
          <small>
            {rememberedCount}/{allFormulas.length} công thức đã nhớ
          </small>
          <details className="handbook-chapter-filter">
            <summary>Lọc chuyên đề{filter !== 'all' ? ' · đang bật' : ''}</summary>
            <select
              aria-label="Lọc chương ngữ pháp"
              value={filter}
              onChange={(e) => {
                if (wideChapter && e.target.value !== 'all') {
                  setFilter('all');
                  expandChapter(e.target.value);
                } else setFilter(e.target.value);
              }}
            >
              <option value="all">Toàn bộ 25 chương</option>
              {handbookChapters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.titleVi}
                </option>
              ))}
            </select>
          </details>
        </div>
        {query.trim() ? (
          <div className="theory-search-results">
            <p>{results.length} mục phù hợp</p>
            {results.length ? (
              results.map((result) => (
                <button
                  key={result.key}
                  className="theory-search-result"
                  onClick={() => {
                    if (result.chapter)
                      jump(
                        result.chapter.id,
                        result.section?.id || 'quick-review',
                        result.kind === 'quick' ? 'cram' : 'detailed',
                        query,
                      );
                    else {
                      setTargetTerm(query);
                      setQuery('');
                      setFilter('all');
                      setTarget(result.key);
                    }
                  }}
                >
                  <strong>{result.title}</strong>
                  <small>{result.subtitle}</small>
                  <p>
                    <Match text={result.snippet} query={query} />
                  </p>
                </button>
              ))
            ) : (
              <p>Không tìm thấy nội dung. Thử từ khóa khác hoặc bỏ bộ lọc chương.</p>
            )}
          </div>
        ) : (
          <>
            <QuickGuides scope={scope} />
            {!wideChapter && (
              <div className="handbook-reading-lists">
                {!!p.bookmarks.length && (
                  <details>
                    <summary>
                      <Bookmark size={15} />
                      Kiến thức đã lưu ({p.bookmarks.length})
                    </summary>
                    {p.bookmarks.map((key) => {
                      const [chapterId, sectionId] = key.split('/');
                      const chapter = handbookChapters.find((c) => c.id === chapterId);
                      const section = chapter?.sections.find((s) => s.id === sectionId);
                      return section ? (
                        <button key={key} onClick={() => jump(chapterId, sectionId, 'detailed')}>
                          {section.titleVi}
                        </button>
                      ) : null;
                    })}
                  </details>
                )}
                {!!p.recent.length && (
                  <details>
                    <summary>
                      <Clock3 size={15} />
                      Chuyên đề xem gần đây
                    </summary>
                    {p.recent.map((id) => {
                      const c = handbookChapters.find((c) => c.id === id);
                      return c ? (
                        <button key={id} onClick={() => jump(id)}>
                          {c.titleVi}
                        </button>
                      ) : null;
                    })}
                  </details>
                )}
              </div>
            )}
            <details className="handbook-glossary">
              <summary>
                <LibraryBig size={15} />
                Ký hiệu trong công thức
              </summary>
              <TheoryTable table={{ headers: ['Ký hiệu', 'Ý nghĩa'], rows: handbookSymbols }} />
            </details>
            {mode === 'detailed' || wideChapter || filter !== 'all'
              ? chapters.map(renderChapter)
              : reviewGroups.map((group) => (
                  <section
                    className="quick-review-group"
                    key={group.id}
                    aria-label={`Nhóm ${group.id} – ${group.title}`}
                  >
                    <h3>
                      <span>{group.id}</span>
                      {group.title}
                    </h3>
                    {group.chapters
                      .map((id) => chapters.find((c) => c.id === id))
                      .filter((c): c is GrammarChapter => !!c)
                      .map(renderChapter)}
                  </section>
                ))}
            <p className="handbook-scope">
              Thứ tự ưu tiên là gợi ý học tập, không dự đoán tỷ lệ xuất hiện trong đề thi. Dấu hiệu
              cần được kiểm tra cùng ngữ cảnh.
            </p>
            <p className="handbook-scope">{handbookScope}</p>
            <details className="handbook-sources">
              <summary>Nguồn tham khảo đối chiếu</summary>
              {handbookReferences.map((r) => (
                <a href={r.url} key={r.url} target="_blank" rel="noreferrer">
                  {r.title}
                </a>
              ))}
            </details>
          </>
        )}
      </div>
    </div>
  );
}
function Match({ text, query }: { text: string; query: string }) {
  const needle = normalizeTheory(query.trim());
  const index = normalizeTheory(text).indexOf(needle);
  return index < 0 ? (
    <>{text}</>
  ) : (
    <>
      {text.slice(0, index)}
      <mark>{text.slice(index, index + needle.length)}</mark>
      {text.slice(index + needle.length)}
    </>
  );
}
