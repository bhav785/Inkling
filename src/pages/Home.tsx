import { useState, useEffect } from 'react';
import { PostUnit, type Post } from '../components/post/PostUnit';
import { Loader } from '../components/ui/Loader';
import { useLocation, Link } from 'react-router-dom';
import { X } from 'lucide-react';

const mockPosts: Post[] = [
  {
    _id: '1',
    title: 'The Art of Doing Nothing',
    content: 'In a world obsessed with productivity, we often forget the value of simply being. Taking time to sit with our thoughts without an agenda can lead to profound insights and renewed energy. It is not about laziness; it is about cognitive rest.',
    author: 'mindful_wanderer',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    tags: ['philosophy', 'mindfulness', 'productivity'],
    upvotes: 342,
    commentCount: 45
  },
  {
    _id: '2',
    title: 'Why Digital Gardens are Replacing Blogs',
    content: 'The chronological feed of a traditional blog forces a linear consumption of ideas. Digital gardens, on the other hand, allow for non-linear exploration, connecting ideas organically through bidirectional links and evolving over time.',
    author: 'tech_philosopher',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    tags: ['technology', 'writing', 'web'],
    upvotes: 891,
    commentCount: 124
  },
  {
    _id: '3',
    title: 'Designing for Silence',
    content: 'User interfaces have become increasingly loud. Notifications, badges, and popups fight for our attention. What if we designed software that respected our focus? A silence-first approach to UI design prioritizes user intent over engagement metrics.',
    author: 'ui_minimalist',
    createdAt: new Date(Date.now() - 43200000).toISOString(),
    tags: ['design', 'ux', 'minimalism'],
    upvotes: 567,
    commentCount: 89
  }
];
export function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [focusedPostId, setFocusedPostId] = useState<string | null>(null);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const activeTag = searchParams.get('tag');

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const url = activeTag 
          ? `http://localhost:5000/api/posts?tag=${activeTag}`
          : "http://localhost:5000/api/posts";
        const res = await fetch(url);
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [activeTag]);

  if (loading) return <Loader />;

  return (
    <div className="flex flex-col gap-8 max-w-[680px] mx-auto relative">
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-heading">Feed</h1>
          {activeTag && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-text-muted)]">Filtering by</span>
              <div className="flex items-center gap-1 bg-[var(--color-text-primary)] text-white dark:bg-white dark:text-black px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                #{activeTag}
                <Link to="/" className="hover:opacity-70">
                  <X className="w-3 h-3" />
                </Link>
              </div>
            </div>
          )}
        </div>
        <div className="flex gap-4 text-sm font-medium text-[var(--color-text-muted)]">
          <button className="text-[var(--color-text-primary)] dark:text-[var(--color-text-dark)] transition-colors">Latest</button>
          <button className="hover:text-[var(--color-text-primary)] dark:hover:text-[var(--color-text-dark)] transition-colors">Top</button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {Array.isArray(posts) && posts.map(post => (
          <div 
            key={post._id}
            className={`transition-all duration-500 ${focusedPostId && focusedPostId !== post._id ? 'opacity-20 blur-[2px] pointer-events-none' : 'opacity-100'}`}
          >
            <PostUnit 
              post={post} 
              isFocused={focusedPostId === post._id}
              onFocus={(id) => setFocusedPostId(focusedPostId === id ? null : id)}
            />
          </div>
        ))}
      </div>

      {/* Click outside to unfocus */}
      {focusedPostId && (
        <div 
          className="fixed inset-0 z-[-1] bg-black/5 dark:bg-white/5 backdrop-blur-[1px] transition-all duration-500"
          onClick={() => setFocusedPostId(null)}
        />
      )}
    </div>
  );
}
