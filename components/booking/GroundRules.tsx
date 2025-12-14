type Props = {
  rules?: string[];
  className?: string;
};

export default function GroundRules({ rules = [
  "Follow the house rules",
  "Treat your Host’s home like your own",
], className }: Props) {
  return (
    <div className={`rounded-2xl border bg-white p-4 shadow-sm dark:border-white/10 dark:bg-black ${className ?? ""}`.trim()}>
      <div className="text-sm font-semibold">Ground Rules</div>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-foreground">
        {rules.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </div>
  );
}
