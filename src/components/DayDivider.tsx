interface Props {
  label: string;
}

export function DayDivider({ label }: Props) {
  return (
    <div className="day-divider">
      <span className="day-divider__label">{label}</span>
    </div>
  );
}
