import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Progressive reveal for the archive: render `initial` day-groups, then reveal
 * `step` more whenever a sentinel near the bottom scrolls into view. Keeps the
 * first paint light (just the freshest days) while letting the river run deep.
 */
export function useInfiniteReveal(total: number, initial = 2, step = 2) {
  const [visibleCount, setVisibleCount] = useState(Math.min(initial, total));
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Re-clamp when the underlying set changes (e.g. filtering shrinks groups).
  useEffect(() => {
    setVisibleCount((c) => Math.min(Math.max(c, Math.min(initial, total)), total));
  }, [total, initial]);

  const reveal = useCallback(() => {
    setVisibleCount((c) => Math.min(c + step, total));
  }, [step, total]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;
    if (visibleCount >= total) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) reveal();
      },
      { rootMargin: '200px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reveal, visibleCount, total]);

  return { visibleCount, sentinelRef };
}
