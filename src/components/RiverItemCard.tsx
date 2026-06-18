import { formatDistanceToNow } from 'date-fns';
import { Star } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { RiverItem } from '../types';
import { TypeIcon } from './TypeIcon';

interface Props {
  item: RiverItem;
  side: 'left' | 'right';
  isNew: boolean;
  saved: boolean;
  focused: boolean;
  onToggleSave: (id: string) => void;
}

export function RiverItemCard({ item, side, isNew, saved, focused, onToggleSave }: Props) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  // Keep the keyboard-focused card in view as the user moves with j/k.
  useEffect(() => {
    if (focused) {
      ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [focused]);

  const relative = formatDistanceToNow(new Date(item.timestamp), { addSuffix: true });

  return (
    <a
      ref={ref}
      id={item.id}
      className={`card card--${side}${focused ? ' card--focused' : ''}${isNew ? ' card--new' : ''}`}
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <TypeIcon type={item.type} />
      <span className="card__body">
        <span className="card__summary">{item.summary}</span>
        <span className="card__meta">
          <span className="card__source">{item.source}</span>
          <span className="card__dot" aria-hidden>
            ·
          </span>
          <time className="card__time" dateTime={item.timestamp}>
            {relative}
          </time>
        </span>
      </span>
      <button
        type="button"
        className={`card__save${saved ? ' is-saved' : ''}`}
        aria-label={saved ? 'Remove from saved' : 'Save for later'}
        aria-pressed={saved}
        onClick={(e) => {
          // Don't follow the card link when toggling save.
          e.preventDefault();
          e.stopPropagation();
          onToggleSave(item.id);
        }}
      >
        <Star size={16} fill={saved ? 'currentColor' : 'none'} aria-hidden />
      </button>
    </a>
  );
}
