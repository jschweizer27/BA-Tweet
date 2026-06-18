import { useMemo } from 'react';
import { useInfiniteReveal } from '../hooks/useInfiniteReveal';
import { useKeyboardNav } from '../hooks/useKeyboardNav';
import { groupByDay, isNew, sortByNewest } from '../lib/river';
import type { RiverItem } from '../types';
import { CaughtUpMarker } from './CaughtUpMarker';
import { DayDivider } from './DayDivider';
import { RiverItemCard } from './RiverItemCard';

interface Props {
  items: RiverItem[]; // already filtered
  savedIds: Set<string>;
  onToggleSave: (id: string) => void;
  lastSeen: string | null;
  filterActive: boolean;
}

export function River({ items, savedIds, onToggleSave, lastSeen, filterActive }: Props) {
  const groups = useMemo(() => groupByDay(sortByNewest(items)), [items]);
  const { visibleCount, sentinelRef } = useInfiniteReveal(groups.length);
  const visibleGroups = groups.slice(0, visibleCount);

  // Flat list of currently-rendered items drives keyboard nav + side parity.
  const flatItems = useMemo(
    () => visibleGroups.flatMap((g) => g.items),
    [visibleGroups],
  );

  const { focusedIndex } = useKeyboardNav({
    count: flatItems.length,
    onOpen: (i) => {
      const item = flatItems[i];
      if (item) window.open(item.url, '_blank', 'noopener,noreferrer');
    },
    onToggleSave: (i) => {
      const item = flatItems[i];
      if (item) onToggleSave(item.id);
    },
  });

  if (items.length === 0) {
    return (
      <div className="river river--empty">
        <p className="empty-state">
          {filterActive
            ? 'Nothing matches those filters. Clear them to see the full river.'
            : 'The river is quiet right now.'}
        </p>
      </div>
    );
  }

  let flatIndex = -1;

  return (
    <div className="river">
      <div className="river__spine" aria-hidden />
      {visibleGroups.map((group) => (
        <section key={group.key} className={`day-group${group.isToday ? '' : ' is-faded'}`}>
          <DayDivider label={group.label} />
          {group.items.map((item) => {
            flatIndex += 1;
            const side = flatIndex % 2 === 0 ? 'left' : 'right';
            return (
              <RiverItemCard
                key={item.id}
                item={item}
                side={side}
                isNew={isNew(item, lastSeen)}
                saved={savedIds.has(item.id)}
                focused={flatIndex === focusedIndex}
                onToggleSave={onToggleSave}
              />
            );
          })}
          {group.isToday && !filterActive && <CaughtUpMarker />}
        </section>
      ))}
      <div ref={sentinelRef} className="river__sentinel" aria-hidden />
    </div>
  );
}
