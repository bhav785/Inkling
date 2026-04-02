import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { CommentThread } from "../components/post/CommentThread";
import { formatDistanceToNow } from 'date-fns';
import { Loader } from "../components/ui/Loader";
import { ArrowLeft, User as UserIcon, ArrowUp } from 'lucide-react';
import { useAuth } from "../context/AuthContext";
import { cn } from "../lib/utils";

export function PostPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [upvotes, setUpvotes] = useState<string[]>([]);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/posts/${id}`);
        if (!res.ok) throw new Error('Post not found');
        const data = await res.json();
        setPost(data);
        setUpvotes(data.upvotes || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const isUpvoted = user ? upvotes.includes(user.id) : false;

  const handleUpvote = async () => {
    if (!user) {
      alert('Please sign in to upvote');
      return;
    }

    try {
      const token = localStorage.getItem('inkling_token');
      const res = await fetch(`http://localhost:5000/api/posts/${id}/like`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (res.ok) {
        setUpvotes(data.upvotes);
      }
    } catch (err) {
      console.error('Failed to upvote:', err);
    }
  };

  if (loading) return <Loader />;
  if (!post) {
    return (
      <div className="max-w-[680px] mx-auto py-20 text-center">
        <h1 className="text-2xl font-heading mb-4">Post not found.</h1>
        <Link to="/" className="text-[var(--color-text-primary)] hover:underline">Back to feed</Link>
      </div>
    );
  }

  const username = (post.author && typeof post.author === 'object') ? post.author.username : (post.author || 'anonymous');

  return (
    <div className="max-w-[680px] mx-auto py-10 flex flex-col gap-8 px-4">
      <Link 
        to="/" 
        className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors w-fit"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to quietude
      </Link>

      <article className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
            <div className="w-6 h-6 rounded-full bg-black/5 flex items-center justify-center overflow-hidden">
              {post.author?.profilePicture ? (
                <img src={post.author.profilePicture.startsWith('http') ? post.author.profilePicture : `http://localhost:5000${post.author.profilePicture}`} className="w-full h-full object-cover" />
              ) : (
                <UserIcon className="w-3 h-3" />
              )}
            </div>
            <Link 
              to={`/profile/${username}`}
              className="font-medium text-[var(--color-text-primary)] hover:underline"
            >
              {username}
            </Link>
            <span>·</span>
            <span>{post.createdAt ? formatDistanceToNow(new Date(post.createdAt)) : 'recently'} ago</span>
            {post.group && (
              <>
                <span>·</span>
                <span className="bg-black/5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-muted)]">
                  {post.group.name}
                </span>
              </>
            )}
          </div>

          <h1 className="text-4xl font-heading leading-tight">{post.title}</h1>
        </div>

        <div className="text-lg leading-[1.8] text-[var(--color-text-secondary)] whitespace-pre-wrap">
          {post.content}
        </div>

        <div className="flex items-center gap-4 mt-6">
          <button
            onClick={handleUpvote}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-medium",
              isUpvoted 
                ? "bg-[var(--color-text-primary)] text-white scale-105" 
                : "bg-black/5 text-[var(--color-text-muted)] hover:bg-black/10"
            )}
          >
            <ArrowUp className={cn("w-4 h-4 transition-transform", isUpvoted && "-translate-y-0.5")} />
            <span>{upvotes.length}</span>
          </button>
          
          <div className="flex flex-wrap gap-2">
            {post.tags?.map((tag: string) => (
              <span key={tag} className="px-3 py-1 bg-black/10 dark:bg-white/10 rounded-full text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-wider">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      <section className="mt-12 pt-12 border-t border-black/5">
        <h2 className="text-xl font-heading mb-8">Discussions</h2>
        <CommentThread postId={post?._id || id || ""} />
      </section>
    </div>
  );
}