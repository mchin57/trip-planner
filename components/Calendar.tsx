import Cal_day from "./Cal_day";

export default function Calendar(n_days: number) {
  const width = 7;

  const days = Array.from({ length: n_days }, (_, i) => i + 1);

  return (
    <div
      className="grid gap-2 p-4"
      style={{ gridTemplateColumns: `repeat(${width}, minmax(0, 1fr))` }}
    >
      {days.map((day) => (
        <Cal_day key={day} />
      ))}
    </div>
  );
}
