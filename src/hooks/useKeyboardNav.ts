import { useEffect, useRef, useState } from 'react';

interface Options {
  count: number; // number of currently navigable cards
  onOpen: (index: number) => void;
  onToggleSave: (index: number) => void;
}

/**
 * j/k move a focus highlight through the visible cards, Enter opens the focused
 * card, s toggles its saved state. Keys are ignored while the user is typing in
 * an input/textarea so search stays usable.
 */
export function useKeyboardNav({ count, onOpen, onToggleSave }: Options) {
  const [focusedIndex, setFocusedIndex] = useState(-1);
  // Keep the latest callbacks without re-binding the listener every render.
  const handlers = useRef({ onOpen, onToggleSave });
  handlers.current = { onOpen, onToggleSave };

  // Clamp focus if the visible set shrinks (e.g. after filtering).
  useEffect(() => {
    setFocusedIndex((i) => (i >= count ? count - 1 : i));
  }, [count]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable) {
          return;
        }
      }
      if (count === 0) return;

      switch (e.key) {
        case 'j':
          e.preventDefault();
          setFocusedIndex((i) => Math.min((i < 0 ? -1 : i) + 1, count - 1));
          break;
        case 'k':
          e.preventDefault();
          setFocusedIndex((i) => Math.max((i < 0 ? count : i) - 1, 0));
          break;
        case 'Enter':
          setFocusedIndex((i) => {
            if (i >= 0) handlers.current.onOpen(i);
            return i;
          });
          break;
        case 's':
          setFocusedIndex((i) => {
            if (i >= 0) handlers.current.onToggleSave(i);
            return i;
          });
          break;
        default:
          break;
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [count]);

  return { focusedIndex, setFocusedIndex };
}
