import type { ContentType, RiverItem } from '../types';

export interface FilterState {
  types: ContentType[]; // empty = all types pass
  query: string; // case-insensitive match on summary + source
}

export const EMPTY_FILTER: FilterState = { types: [], query: '' };

const STORAGE_KEY = 'river:filters';

export function loadFilters(): FilterState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_FILTER;
    const parsed = JSON.parse(raw) as Partial<FilterState>;
    return {
      types: Array.isArray(parsed.types) ? parsed.types : [],
      // query is intentionally not persisted across reloads; only chips are
      query: '',
    };
  } catch {
    return EMPTY_FILTER;
  }
}

export function saveFilters(state: FilterState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ types: state.types }));
  } catch {
    /* ignore storage failures */
  }
}

export function toggleType(types: ContentType[], type: ContentType): ContentType[] {
  return types.includes(type)
    ? types.filter((t) => t !== type)
    : [...types, type];
}

/** True when an item should be shown under the current filter state. */
export function matchesFilter(item: RiverItem, state: FilterState): boolean {
  if (state.types.length > 0 && !state.types.includes(item.type)) return false;
  const q = state.query.trim().toLowerCase();
  if (q.length > 0) {
    const haystack = `${item.summary} ${item.source}`.toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  return true;
}

export function applyFilter(items: RiverItem[], state: FilterState): RiverItem[] {
  return items.filter((item) => matchesFilter(item, state));
}

export function isFilterActive(state: FilterState): boolean {
  return state.types.length > 0 || state.query.trim().length > 0;
}
