export function TagPill({ tag }: { tag: string }) {
  return (
    <span className="px-2.5 py-1 text-[11px] uppercase tracking-wider font-medium bg-black/5 dark:bg-white/5 text-[var(--color-text-secondary)] rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer">
      {tag}
    </span>
  );
}
