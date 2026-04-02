import { useState, useEffect } from 'react';
import { TagPill } from '../components/ui/TagPill';
import { TrendingUp, Hash, Compass, Loader2, Plus } from 'lucide-react';
import { CommunityCard } from '../components/community/CommunityCard';
import { CreateCommunityModal } from '../components/community/CreateCommunityModal';

const popularTags = ['philosophy', 'technology', 'design', 'writing', 'mindfulness', 'culture', 'art', 'science'];

const trendingPosts = [
  { id: '1', title: 'The End of the Attention Economy', author: 'deep_thinker', upvotes: 1205 },
  { id: '2', title: 'Minimalism in Software Architecture', author: 'code_poet', upvotes: 843 },
  { id: '3', title: 'Rediscovering Long-Form Reading', author: 'bookworm', upvotes: 652 },
];

export function Explore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [communities, setCommunities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const fetchCommunities = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/groups');
      const data = await response.json();
      if (response.ok) setCommunities(data);
    } catch (err) {
      console.error('Failed to fetch communities:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunities();
  }, []);

  return (
    <div className="max-w-[680px] mx-auto flex flex-col gap-16 pb-20">
      <header className="flex flex-col gap-4">
        <h1 className="text-4xl font-heading tracking-tight">Explore</h1>
        <p className="text-[var(--color-text-secondary)] italic">Discover thoughtful communities and silent discussions.</p>
        
        <div className="relative mt-8 group">
          <Hash className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-text-muted)] group-focus-within:text-black dark:group-focus-within:text-white transition-colors" />
          <input
            type="text"
            placeholder="Search tags or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/5 dark:bg-white/5 rounded-3xl py-5 pl-14 pr-6 text-xl focus:outline-none focus:ring-1 focus:ring-black/10 dark:focus:ring-white/10 transition-all placeholder:text-[var(--color-text-muted)] border border-transparent focus:border-black/5"
          />
        </div>
      </header>

      <section className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-heading flex items-center gap-2">
            <Compass className="w-6 h-6" />
            Featured Communities
          </h2>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
          >
            <Plus className="w-4 h-4" />
            Create Space
          </button>
        </div>
        
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin opacity-20" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {communities.map(group => (
              <CommunityCard key={group._id} community={group} />
            ))}
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <section className="flex flex-col gap-8">
          <h2 className="text-xl font-heading flex items-center gap-2 uppercase tracking-widest text-[10px] font-bold opacity-40">
            <Hash className="w-3 h-3" />
            Popular Tags
          </h2>
          <div className="flex flex-wrap gap-2">
            {popularTags.map(tag => (
              <TagPill key={tag} tag={tag} />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-8">
          <h2 className="text-xl font-heading flex items-center gap-2 uppercase tracking-widest text-[10px] font-bold opacity-40">
            <TrendingUp className="w-3 h-3" />
            Trending Discussions
          </h2>
          <div className="flex flex-col gap-6">
            {trendingPosts.map((post, index) => (
              <div key={post.id} className="flex items-baseline gap-4 group cursor-pointer">
                <span className="text-2xl font-heading text-[var(--color-text-muted)] w-6 text-right opacity-30">
                  {index + 1}
                </span>
                <div className="flex flex-col gap-1 border-b border-black/5 dark:border-white/5 pb-4 flex-1 group-hover:border-black/20 dark:group-hover:border-white/20 transition-colors">
                  <h3 className="text-md font-medium group-hover:text-[var(--color-text-primary)] dark:group-hover:text-[var(--color-text-dark)] transition-colors line-clamp-1">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[10px] text-[var(--color-text-muted)] font-bold uppercase tracking-tighter">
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

      <CreateCommunityModal 
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSuccess={fetchCommunities}
      />
    </div>
  );
}
