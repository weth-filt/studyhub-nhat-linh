import { createContext, useContext, useState, useCallback, useRef } from 'react';
import type { ReactNode } from 'react';
import { loadState, parseState } from './core';
import type { StudyState } from './core';
const Context = createContext<{
  state: StudyState;
  update: (fn: (s: StudyState) => StudyState) => void;
  error: string;
  importData: (value: unknown) => void;
  exportData: () => void;
}>(null!);
export function Store({ children }: { children: ReactNode }) {
  const [loaded] = useState(loadState);
  const [state, setState] = useState(loaded.state);
  const current = useRef(loaded.state);
  const preserveOriginal = useRef(Boolean(loaded.error));
  const [error, setError] = useState(loaded.error);
  const persist = useCallback((next: StudyState) => {
    try {
      localStorage.setItem('studyhub.state', JSON.stringify(next));
      setError('');
    } catch {
      setError('Bộ nhớ trình duyệt không khả dụng hoặc đã đầy. Hãy xuất dữ liệu để sao lưu.');
    }
  }, []);
  const update = useCallback(
    (fn: (s: StudyState) => StudyState) => {
      const next = fn(current.current);
      current.current = next;
      if (!preserveOriginal.current) persist(next);
      setState(next);
    },
    [persist],
  );
  const importData = (value: unknown) => {
    const next = parseState(value);
    persist(next);
    current.current = next;
    setState(next);
    preserveOriginal.current = false;
  };
  const exportData = () => {
    let raw = JSON.stringify(current.current);
    if (preserveOriginal.current) {
      try {
        raw = localStorage.getItem('studyhub.state') || raw;
      } catch {
        /* Export the current session if storage is blocked. */
      }
    }
    const blob = new Blob([raw], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'studyhub-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <Context.Provider value={{ state, update, error, importData, exportData }}>
      {children}
    </Context.Provider>
  );
}
export const useStore = () => useContext(Context);
