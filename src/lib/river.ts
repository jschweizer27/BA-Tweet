import { isToday, isYesterday, format } from 'date-fns';
import type { RiverItem } from '../types';

export interface DayGroup {
  key: string; // YYYY-MM-DD, stable bucket id
  label: string; // "Today" / "Yesterday" / "Mon, Jun 16"
  isToday: boolean;
  items: RiverItem[];
}

/** Reverse-chronological by timestamp (newest first). */
export function sortByNewest(items: RiverItem[]): RiverItem[] {
  return [...items].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );
}

function dayKey(iso: string): string {
  return format(new Date(iso), 'yyyy-MM-dd');
}

function dayLabel(iso: string): string {
  const d = new Date(iso);
  if (isToday(d)) return 'Today';
  if (isYesterday(d)) return 'Yesterday';
  return format(d, 'EEE, MMM d');
}

/**
 * Group already-sorted items into contiguous day buckets, preserving order.
 * Today's bucket drives the crisp treatment; older buckets render faded.
 */
export function groupByDay(sorted: RiverItem[]): DayGroup[] {
  const groups: DayGroup[] = [];
  let current: DayGroup | null = null;

  for (const item of sorted) {
    const key = dayKey(item.timestamp);
    if (!current || current.key !== key) {
      current = {
        key,
        label: dayLabel(item.timestamp),
        isToday: isToday(new Date(item.timestamp)),
        items: [],
      };
      groups.push(current);
    }
    current.items.push(item);
  }
  return groups;
}

const LAST_SEEN_KEY = 'river:lastSeen';

/** ISO of the most recent item the user had already seen on a prior visit. */
export function getLastSeen(): string | null {
  try {
    return localStorage.getItem(LAST_SEEN_KEY);
  } catch {
    return null;
  }
}

/** Record the newest item's timestamp as seen (call on unmount / tab blur). */
export function markSeen(items: RiverItem[]): void {
  if (items.length === 0) return;
  const newest = sortByNewest(items)[0].timestamp;
  try {
    localStorage.setItem(LAST_SEEN_KEY, newest);
  } catch {
    /* ignore storage failures */
  }
}

/**
 * An item is "new" if it postdates the last-seen marker. On a first visit
 * (no marker), today's items count as new so the pill is never empty on load.
 */
export function isNew(item: RiverItem, lastSeen: string | null): boolean {
  if (lastSeen === null) return isToday(new Date(item.timestamp));
  return new Date(item.timestamp).getTime() > new Date(lastSeen).getTime();
}

export function countNew(items: RiverItem[], lastSeen: string | null): number {
  return items.reduce((n, item) => (isNew(item, lastSeen) ? n + 1 : n), 0);
}
