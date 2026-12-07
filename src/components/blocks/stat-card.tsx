/**
 * StatCard — single indicator with a label, value and optional hint.
 *
 * Dependencies: none. Render the cards inside a `<ul>`: each card is an
 * `<li>` so the group keeps list semantics without invalid markup.
 */
interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
}

export function StatCard({ label, value, hint }: StatCardProps) {
  return (
    <li className="rounded-xl border bg-card p-4 text-card-foreground">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      {hint !== undefined ? (
        <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </li>
  );
}
