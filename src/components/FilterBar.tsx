import { Search, X } from 'lucide-react';
import { KNOWN_TYPES, resolveType } from '../data/contentTypes';
import type { FilterState } from '../lib/filters';
import { toggleType } from '../lib/filters';
import type { ContentType } from '../types';

interface Props {
  state: FilterState;
  onChange: (next: FilterState) => void;
}

export function FilterBar({ state, onChange }: Props) {
  const setTypes = (type: ContentType) =>
    onChange({ ...state, types: toggleType(state.types, type) });

  return (
    <div className="filter-bar">
      <div className="filter-bar__chips" role="group" aria-label="Filter by type">
        {KNOWN_TYPES.map((type) => {
          const { label, Icon, accent } = resolveType(type);
          const active = state.types.includes(type);
          return (
            <button
              key={type}
              type="button"
              className={`chip${active ? ' is-active' : ''}`}
              style={active ? { color: accent, borderColor: accent } : undefined}
              aria-pressed={active}
              onClick={() => setTypes(type)}
              title={label}
            >
              <Icon size={14} aria-hidden />
              <span className="chip__label">{label}</span>
            </button>
          );
        })}
        {state.types.length > 0 && (
          <button
            type="button"
            className="chip chip--clear"
            onClick={() => onChange({ ...state, types: [] })}
          >
            Clear
          </button>
        )}
      </div>

      <div className="filter-bar__search">
        <Search size={15} aria-hidden className="filter-bar__search-icon" />
        <input
          type="search"
          className="filter-bar__input"
          placeholder="Search the river"
          value={state.query}
          onChange={(e) => onChange({ ...state, query: e.target.value })}
          aria-label="Search content"
        />
        {state.query.length > 0 && (
          <button
            type="button"
            className="filter-bar__clear"
            aria-label="Clear search"
            onClick={() => onChange({ ...state, query: '' })}
          >
            <X size={14} aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}
