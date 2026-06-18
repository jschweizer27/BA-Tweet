import { Check } from 'lucide-react';

/** Subtle end-of-today marker that reinforces the 30-second-and-close loop. */
export function CaughtUpMarker() {
  return (
    <div className="caught-up">
      <span className="caught-up__pill">
        <Check size={14} aria-hidden />
        You&rsquo;re all caught up
      </span>
    </div>
  );
}
