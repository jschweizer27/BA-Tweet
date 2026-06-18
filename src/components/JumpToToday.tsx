import { ArrowUp } from 'lucide-react';

interface Props {
  visible: boolean;
  onClick: () => void;
}

/** Floating return-to-digest button, shown once the top scrolls out of view. */
export function JumpToToday({ visible, onClick }: Props) {
  return (
    <button
      type="button"
      className={`jump-to-today${visible ? ' is-visible' : ''}`}
      onClick={onClick}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp size={15} aria-hidden />
      Jump to today
    </button>
  );
}
