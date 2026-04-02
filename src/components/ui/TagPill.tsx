import { Link } from 'react-router-dom';

export function TagPill({ tag }: { tag: string }) {
  return (
    <Link 
      to={`/?tag=${tag}`}
      className="px-2.5 py-1 text-[11px] uppercase tracking-wider font-bold bg-black/5 dark:bg-white/5 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] dark:hover:text-[var(--color-text-dark)] rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-all cursor-pointer border border-transparent hover:border-black/5"
    >
      {tag}
    </Link>
  );
}
