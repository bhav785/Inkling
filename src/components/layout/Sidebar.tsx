import { Home, Compass, User, PenSquare } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Compass, label: 'Explore', path: '/explore' },
  { icon: User, label: 'Profile', path: '/profile' },
  { icon: PenSquare, label: 'Create', path: '/create' },
];

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-16 bottom-0 w-16 md:w-20 flex flex-col items-center py-8 gap-8 border-r border-black/5 dark:border-white/5 bg-[var(--color-bg-primary)] dark:bg-[var(--color-bg-dark)] z-30">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            cn(
              "relative group p-3 rounded-xl transition-all duration-200 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] dark:hover:text-[var(--color-text-dark)] hover:bg-[var(--color-accent-soft)] dark:hover:bg-[var(--color-accent-dark)]",
              isActive && "text-[var(--color-text-primary)] dark:text-[var(--color-text-dark)] bg-[var(--color-accent-soft)] dark:bg-[var(--color-accent-dark)]"
            )
          }
        >
          <item.icon className="w-6 h-6 stroke-[1.5]" />
          <span className="absolute left-full ml-4 px-2 py-1 bg-black dark:bg-white text-white dark:text-black text-xs rounded opacity-0 -translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all whitespace-nowrap z-50">
            {item.label}
          </span>
        </NavLink>
      ))}
    </aside>
  );
}
