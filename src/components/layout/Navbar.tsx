import { Search, Moon, Sun, User as UserIcon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, login, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--color-bg-primary)]/80 dark:bg-[var(--color-bg-dark)]/80 backdrop-blur-md border-b border-black/5 dark:border-white/5">
      <div className="max-w-[960px] mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-heading text-2xl tracking-wider">
            Inkling.
          </Link>
        </div>

        <div className="flex-1 max-w-md mx-8 hidden md:block">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-secondary)] group-focus-within:text-[var(--color-text-primary)] dark:group-focus-within:text-[var(--color-text-dark)] transition-colors" />
            <input
              type="text"
              placeholder="Search thoughtfully..."
              className="w-full bg-black/5 dark:bg-white/5 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-black/10 dark:focus:ring-white/10 transition-all placeholder:text-[var(--color-text-secondary)]"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] dark:hover:text-[var(--color-text-dark)]"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <Link to="/profile" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <div className="w-8 h-8 rounded-full bg-[var(--color-accent-soft)] dark:bg-[var(--color-accent-dark)] flex items-center justify-center text-sm font-medium">
                  {user.username.charAt(0).toUpperCase()}
                </div>
              </Link>
              <button onClick={logout} className="text-sm text-[var(--color-text-secondary)] hover:underline">
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => login('guest_writer')}
              className="flex items-center gap-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5 px-3 py-1.5 rounded-md transition-colors"
            >
              <UserIcon className="w-4 h-4" />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
