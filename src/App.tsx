import { useEffect, useMemo, useState } from 'react';
import { FilterBar } from './components/FilterBar';
import { JumpToToday } from './components/JumpToToday';
import { NewPill } from './components/NewPill';
import { River } from './components/River';
import { sampleItems } from './data/sampleItems';
import {
  EMPTY_FILTER,
  applyFilter,
  isFilterActive,
  loadFilters,
  saveFilters,
  type FilterState,
} from './lib/filters';
import { countNew, getLastSeen, isNew, markSeen, sortByNewest } from './lib/river';
import { loadSaved, persistSaved, toggleSaved } from './lib/saved';

export default function App() {
  const [filters, setFilters] = useState<FilterState>(() => ({
    ...EMPTY_FILTER,
    ...loadFilters(),
  }));
  const [savedIds, setSavedIds] = useState<Set<string>>(() => loadSaved());
  const [jumpVisible, setJumpVisible] = useState(false);

  // Snapshot last-seen once on mount so the "new" set is stable for this visit.
  const [lastSeen] = useState<string | null>(() => getLastSeen());

  const sorted = useMemo(() => sortByNewest(sampleItems), []);
  const visibleItems = useMemo(() => applyFilter(sorted, filters), [sorted, filters]);
  const newCount = useMemo(() => countNew(sampleItems, lastSeen), [lastSeen]);

  // Persist filter chips (not the transient query) as they change.
  useEffect(() => {
    saveFilters(filters);
  }, [filters]);

  // Record the newest item as seen when the user leaves, so "N new" resets.
  useEffect(() => {
    const onLeave = () => markSeen(sampleItems);
    window.addEventListener('pagehide', onLeave);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') onLeave();
    });
    return () => window.removeEventListener('pagehide', onLeave);
  }, []);

  // Show "Jump to today" once the header scrolls well out of view.
  useEffect(() => {
    const onScroll = () => setJumpVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = toggleSaved(prev, id);
      persistSaved(next);
      return next;
    });
  };

  const scrollToFirstNew = () => {
    const firstNew = sorted.find((item) => isNew(item, lastSeen));
    if (firstNew) {
      document.getElementById(firstNew.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__title-row">
          <h1 className="app__title">The River</h1>
          <NewPill count={newCount} onClick={scrollToFirstNew} />
        </div>
        <p className="app__subtitle">Today&rsquo;s reading, in one stream. Scroll for 30 seconds, you&rsquo;re caught up.</p>
        <FilterBar state={filters} onChange={setFilters} />
      </header>

      <main className="app__main">
        <River
          items={visibleItems}
          savedIds={savedIds}
          onToggleSave={toggleSave}
          lastSeen={lastSeen}
          filterActive={isFilterActive(filters)}
        />
      </main>

      <JumpToToday visible={jumpVisible} onClick={scrollToTop} />
    </div>
  );
}
