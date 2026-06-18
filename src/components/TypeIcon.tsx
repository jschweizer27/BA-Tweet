import { resolveType } from '../data/contentTypes';
import type { ContentType } from '../types';

interface Props {
  type: ContentType;
  size?: number;
}

/** The accent-tinted type node that sits on the spine. */
export function TypeIcon({ type, size = 18 }: Props) {
  const { Icon, accent, label } = resolveType(type);
  return (
    <span
      className="type-icon"
      style={{ color: accent, borderColor: accent }}
      title={label}
      aria-label={label}
    >
      <Icon size={size} strokeWidth={2} aria-hidden />
    </span>
  );
}
