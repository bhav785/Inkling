import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Loader } from '../components/ui/Loader';
import { PenSquare, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';

export function Profile() {
  const { user, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<'posts' | 'comments'>('posts');

  if (isLoading) return <Loader />;

  if (!user) {
    return (
      <div className="max-w-[680px] mx-auto text-center py-20">
        <h1 className="text-3xl font-heading mb-4">Sign in required</h1>
        <p className="text-[var(--color-text-secondary)]">Please sign in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="max-w-[680px] mx-auto flex flex-col gap-12">
      <header className="flex flex-col items-center text-center gap-4 py-8">
        <div className="w-24 h-24 rounded-full bg-[var(--color-accent-soft)] dark:bg-[var(--color-accent-dark)] flex items-center justify-center text-4xl font-heading text-[var(--color-text-primary)] dark:text-[var(--color-text-dark)]">
          {user.username.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-3xl font-heading">{user.username}</h1>
          <p className="text-[var(--color-text-secondary)] mt-2 max-w-md mx-auto">
            A thoughtful writer exploring the intersections of technology, philosophy, and design.
          </p>
        </div>
      </header>

      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-8 border-b border-black/10 dark:border-white/10">
          <button
            onClick={() => setActiveTab('posts')}
            className={cn(
              "flex items-center gap-2 pb-4 text-sm font-medium transition-colors relative",
              activeTab === 'posts' 
                ? "text-[var(--color-text-primary)] dark:text-[var(--color-text-dark)]" 
                : "text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]"
            )}
          >
            <PenSquare className="w-4 h-4" />
            Posts
            {activeTab === 'posts' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-text-primary)] dark:bg-[var(--color-text-dark)] rounded-t-full" />
            )}
          </button>
          
          <button
            onClick={() => setActiveTab('comments')}
            className={cn(
              "flex items-center gap-2 pb-4 text-sm font-medium transition-colors relative",
              activeTab === 'comments' 
                ? "text-[var(--color-text-primary)] dark:text-[var(--color-text-dark)]" 
                : "text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]"
            )}
          >
            <MessageSquare className="w-4 h-4" />
            Comments
            {activeTab === 'comments' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-text-primary)] dark:bg-[var(--color-text-dark)] rounded-t-full" />
            )}
          </button>
        </div>

        <div className="py-8 text-center text-[var(--color-text-secondary)]">
          {activeTab === 'posts' ? (
            <p>You haven't published any posts yet.</p>
          ) : (
            <p>You haven't written any comments yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
