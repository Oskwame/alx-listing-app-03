type PillProps = {
  label: string;
  selected?: boolean;
  onClick?: () => void;
};

export default function Pill({ label, selected, onClick }: PillProps) {
  return (
    <button
      aria-pressed={selected ? true : false}
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-sm transition-colors ${
        selected
          ? "bg-foreground text-background"
          : "border hover:bg-black/5 dark:hover:bg-white/10"
      }`}
    >
      {label}
    </button>
  );
}
