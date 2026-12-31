import { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../i18n/context.tsx';
import { useLocaleNavigate } from '../i18n/routing.tsx';
import { search } from '../lib/search.ts';

/** The global search box: ignores diacritics, searches names in every language and aliases. */
export function SearchBox({ large, hotkey }: { large?: boolean; hotkey?: boolean }) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const navigate = useLocaleNavigate();
  const t = useI18n();
  const { m } = t;
  const hits = useMemo(() => search(t, q, { limit: 9 }), [t, q]);

  useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hotkey]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    setQ('');
    input.current?.blur();
    navigate(href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setCursor((c) => Math.min(c + 1, Math.max(hits.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    } else if (e.key === 'Enter') {
      const hit = hits[cursor];
      if (hit) go(hit.href);
      else if (q.trim()) go(`/apparatus?q=${encodeURIComponent(q.trim())}`);
    } else if (e.key === 'Escape') {
      setOpen(false);
      input.current?.blur();
    }
  };

  const showPanel = open && q.trim().length > 0;
  return (
    <div className={`search${large ? ' search-lg' : ''}`} ref={box}>
      <input
        ref={input}
        type="search"
        value={q}
        placeholder={large ? m.search.placeholderLarge : m.search.placeholder}
        aria-label={m.search.label}
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => {
          setQ(e.target.value);
          setCursor(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
      />
      {hotkey && !q && <kbd aria-hidden="true">/</kbd>}
      {showPanel && (
        <div className="search-panel" role="listbox">
          {hits.length === 0 && <div className="search-empty">{m.search.empty(q.trim())}</div>}
          {hits.map((h, i) => (
            <button
              key={`${h.type}:${h.id}`}
              type="button"
              role="option"
              aria-selected={i === cursor}
              className={`search-hit${i === cursor ? ' on' : ''}`}
              onMouseEnter={() => setCursor(i)}
              onClick={() => go(h.href)}
            >
              <span className={`search-type t-${h.type}`}>{m.search.types[h.type]}</span>
              <span className="search-title">{h.title}</span>
              <span className="search-sub">{h.sub}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
