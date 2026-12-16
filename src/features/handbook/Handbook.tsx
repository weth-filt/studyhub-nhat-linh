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
import { normalizeTheory, searchHandbook, sectionKey } from './search';
import { SectionContent, TheoryTable } from './SectionContent';
import type { GrammarChapter } from './types';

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
  const scroll = useRef<HTMLDivElement>(null);
  const lastTop = useRef(p.scrollTop);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const persist = useRef(patch);
  persist.current = patch;
  const results = useMemo(() => searchHandbook(handbookChapters, query, filter), [query, filter]);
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
      const el = document.getElementById(`${scope}-${target}`);
      const box = scroll.current;
      if (el && box) {
        box.scrollTo({
          top:
            box.scrollTop + el.getBoundingClientRect().top - box.getBoundingClientRect().top - 12,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth',
        });
        el.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
      }
      setTarget('');
    });
    return () => cancelAnimationFrame(id);
  }, [target, p.openChapters, p.openSections, scope]);
  const recent = (id: string) => [id, ...p.recent.filter((v) => v !== id)].slice(0, 8);
  const jump = (chapter: string, section?: string) => {
    if (wideChapter && wideChapter !== chapter) onExpand(chapter);
    setQuery('');
    setFilter('all');
    const key = section ? sectionKey(chapter, section) : undefined;
    patch({
      openChapters: Array.from(new Set([...p.openChapters, chapter])),
      openSections: key ? Array.from(new Set([...p.openSections, key])) : p.openSections,
      recent: recent(chapter),
    });
    setTarget(key || chapter);
  };
  const toggleChapter = (id: string) => {
    const open = p.openChapters.includes(id);
    patch({
      openChapters: open ? p.openChapters.filter((v) => v !== id) : [...p.openChapters, id],
      recent: open ? p.recent : recent(id),
    });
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
    const open = !!wideChapter || p.openChapters.includes(c.id);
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
                {String(handbookChapters.findIndex((v) => v.id === c.id) + 1).padStart(2, '0')}.{' '}
                {c.titleVi}
              </strong>
              <small>
                {c.titleEn} · {c.sections.length} mục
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
                      <SectionContent section={section} mode={p.mode} />
                    </>
                  )}
                </section>
              );
            })}
            <details className="chapter-summary">
              <summary>Bảng tổng kết chương</summary>
              <TheoryTable table={c.summary} />
            </details>
          </div>
        )}
      </section>
    );
  }
  return (
    <div className="handbook" aria-label="Sổ tay ngữ pháp">
      <div className="handbook-fixed">
        <div className="handbook-title">
          <BookOpen size={21} />
          <div>
            <h2>Sổ tay ngữ pháp</h2>
            <small>ENG 104 · Basic English Grammar</small>
          </div>
          {onCollapse && (
            <button
              className="icon-btn"
              aria-label="Thu gọn sổ tay ngữ pháp"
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
            aria-label="Tìm toàn bộ sổ tay ngữ pháp"
            placeholder="Từ khóa, công thức, ví dụ…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="handbook-filters">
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
          <div className="handbook-mode" role="group" aria-label="Chế độ đọc">
            <button
              aria-pressed={p.mode === 'detailed'}
              onClick={() => patch({ mode: 'detailed' })}
            >
              Chi tiết
            </button>
            <button aria-pressed={p.mode === 'quick'} onClick={() => patch({ mode: 'quick' })}>
              Tra cứu nhanh
            </button>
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
        {query.trim() ? (
          <div className="theory-search-results">
            <p>{results.length} mục phù hợp</p>
            {results.length ? (
              results.map((result) => (
                <button
                  key={result.key}
                  className="theory-search-result"
                  onClick={() => jump(result.chapter.id, result.section.id)}
                >
                  <strong>{result.section.titleVi}</strong>
                  <small>
                    {result.chapter.titleVi} · {result.section.titleEn}
                  </small>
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
                        <button key={key} onClick={() => jump(chapterId, sectionId)}>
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
            {chapters.map(renderChapter)}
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
