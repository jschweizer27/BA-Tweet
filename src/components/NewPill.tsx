interface Props {
  count: number;
  onClick: () => void;
}

/** The pre-populated "N new" pill. Clicking scrolls to the first unseen item. */
export function NewPill({ count, onClick }: Props) {
  if (count <= 0) return null;
  return (
    <button type="button" className="new-pill" onClick={onClick}>
      <span className="new-pill__dot" aria-hidden />
      {count} new
    </button>
  );
}
