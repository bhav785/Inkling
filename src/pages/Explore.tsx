import { useState } from 'react';
import { TagPill } from '../components/ui/TagPill';
import { TrendingUp, Hash } from 'lucide-react';

const popularTags = ['philosophy', 'technology', 'design', 'writing', 'mindfulness', 'culture', 'art', 'science'];

const trendingPosts = [
  { id: '1', title: 'The End of the Attention Economy', author: 'deep_thinker', upvotes: 1205 },
  { id: '2', title: 'Minimalism in Software Architecture', author: 'code_poet', upvotes: 843 },
  { id: '3', title: 'Rediscovering Long-Form Reading', author: 'bookworm', upvotes: 652 },
];

export function Explore() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="max-w-[680px] mx-auto flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-heading">Explore</h1>
        <p className="text-[var(--color-text-secondary)]">Discover thoughtful writing across various topics.</p>
        
        <div className="relative mt-4">
          <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-text-muted)]" />
          <input
            type="text"
            placeholder="Search tags or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-2 border-black/10 dark:border-white/10 rounded-2xl py-4 pl-12 pr-6 text-lg focus:outline-none focus:border-black/30 dark:focus:border-white/30 transition-colors placeholder:text-[var(--color-text-muted)]"
          />
        </div>
      </div>

      <section className="flex flex-col gap-6">
        <h2 className="text-xl font-heading flex items-center gap-2">
          <Hash className="w-5 h-5" />
          Popular Tags
        </h2>
        <div className="flex flex-wrap gap-3">
          {popularTags.map(tag => (
            <div key={tag} className="scale-110 origin-left">
              <TagPill tag={tag} />
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-xl font-heading flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Trending Discussions
        </h2>
        <div className="flex flex-col gap-4">
          {trendingPosts.map((post, index) => (
            <div key={post.id} className="flex items-baseline gap-4 group cursor-pointer">
              <span className="text-2xl font-heading text-[var(--color-text-muted)] w-8 text-right">
                {index + 1}
              </span>
              <div className="flex flex-col gap-1 border-b border-black/5 dark:border-white/5 pb-4 flex-1 group-hover:border-black/20 dark:group-hover:border-white/20 transition-colors">
                <h3 className="text-lg font-medium group-hover:text-[var(--color-text-primary)] dark:group-hover:text-[var(--color-text-dark)] transition-colors">
                  {post.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                  <span>{post.author}</span>
                  <span>·</span>
                  <span>{post.upvotes} upvotes</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
