type Props = {
  startDate?: string;
  daysBeforeFullRefund?: number;
  className?: string;
};

export default function CancellationPolicy({ startDate, daysBeforeFullRefund = 7, className }: Props) {
  const message = (() => {
    if (!startDate) return "Cancel for a full refund before the cutoff date. Partial refund applies after that date.";
    const start = new Date(startDate);
    if (Number.isNaN(start.getTime())) return "Cancel for a full refund before the cutoff date. Partial refund applies after that date.";
    const cutoff = new Date(start);
    cutoff.setDate(cutoff.getDate() - Math.max(0, daysBeforeFullRefund));
    const cutoffStr = cutoff.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
    return `Cancel for a full refund before ${cutoffStr}. Partial refund applies after that date.`;
  })();

  return (
    <div className={`rounded-2xl border bg-white p-4 shadow-sm dark:border-white/10 dark:bg-black ${className ?? ""}`.trim()}>
      <div className="text-sm font-semibold">Cancellation Policy</div>
      <p className="mt-2 text-sm text-foreground/70">{message}</p>
    </div>
  );
}
