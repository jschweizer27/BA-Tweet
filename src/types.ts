export type ContentType =
  | 'podcast'
  | 'book'
  | 'article'
  | 'webinar'
  | 'youtube'
  | 'substack'
  | 'x_post'
  | (string & {}); // open-ended: unknown types fall back gracefully

export interface RiverItem {
  id: string;
  type: ContentType;
  summary: string; // one-line, the card's headline
  source: string; // show / author / publication / handle
  url: string; // click-through
  timestamp: string; // ISO 8601, drives ordering + recency fade
}
