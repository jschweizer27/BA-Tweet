import {
  BookOpen,
  CalendarDays,
  Headphones,
  Link as LinkIcon,
  Mail,
  Newspaper,
  Youtube,
  type LucideIcon,
} from 'lucide-react';
import type { SVGProps } from 'react';
import type { ContentType } from '../types';

export interface TypeConfig {
  label: string;
  Icon: LucideIcon;
  accent: string; // CSS variable reference, see styles/tokens.css
}

// X (formerly Twitter) has no lucide glyph, so we hand-roll a tiny one that
// matches the LucideIcon call signature.
function XGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 4l16 16M20 4L4 20" />
    </svg>
  );
}

// The single extensibility seam: adding a content type = one entry here.
export const CONTENT_TYPES: Record<string, TypeConfig> = {
  podcast: { label: 'Podcast', Icon: Headphones, accent: 'var(--c-podcast)' },
  book: { label: 'Book', Icon: BookOpen, accent: 'var(--c-book)' },
  article: { label: 'Article', Icon: Newspaper, accent: 'var(--c-article)' },
  webinar: { label: 'Webinar', Icon: CalendarDays, accent: 'var(--c-webinar)' },
  youtube: { label: 'YouTube', Icon: Youtube, accent: 'var(--c-youtube)' },
  substack: { label: 'Substack', Icon: Mail, accent: 'var(--c-substack)' },
  x_post: { label: 'X', Icon: XGlyph as LucideIcon, accent: 'var(--c-x)' },
};

export const FALLBACK_TYPE: TypeConfig = {
  label: 'Link',
  Icon: LinkIcon,
  accent: 'var(--c-muted)',
};

export function resolveType(type: ContentType): TypeConfig {
  return CONTENT_TYPES[type] ?? FALLBACK_TYPE;
}

// Stable, display-ordered list of the known types (for the filter chip row).
export const KNOWN_TYPES: ContentType[] = Object.keys(CONTENT_TYPES);
