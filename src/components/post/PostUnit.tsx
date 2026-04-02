import { ArrowUp, MessageSquare } from 'lucide-react';
import React, { useState } from 'react';
import { cn } from '../../lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { TagPill } from '../ui/TagPill';
import { CommentThread } from './CommentThread';
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from '../../context/AuthContext';

export interface Post {
  _id: string;
  title: string;
  content: string;
  author: any;
  createdAt: string;
  tags: string[];
  upvotes: string[]; // Array of User IDs
  commentCount: number;
}

interface PostUnitProps {
  post: Post;
  isFocused?: boolean;
  onFocus?: (id: string) => void;
}

export function PostUnit({ post, isFocused, onFocus }: PostUnitProps) {
  const { user } = useAuth();
  const [upvotes, setUpvotes] = useState<string[]>(post.upvotes || []);
  const [showComments, setShowComments] = useState(false);
  const navigate = useNavigate();

  const isUpvoted = user ? upvotes.includes(user.id) : false;

  const handleUpvote = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      alert('Please sign in to upvote');
      return;
    }

    try {
      const token = localStorage.getItem('inkling_token');
      const res = await fetch(`http://localhost:5000/api/posts/${post._id}/like`, {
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

  const username = (post.author && typeof post.author === 'object') 
    ? (post.author as any).username 
    : (post.author || 'anonymous');

  return (
    <article
      onClick={() => navigate(`/post/${post._id}`)}
      className={cn(
        "group py-6 border-b border-black/5 dark:border-white/5 transition-all duration-300 cursor-pointer",
        isFocused ? "opacity-100 scale-[1.01]" : "opacity-100 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] px-4 -mx-4 rounded-2xl border-transparent"
      )}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 text-[13px] text-[var(--color-text-muted)]">
          <Link 
            to={`/profile/${username}`}
            onClick={(e) => e.stopPropagation()}
            className="font-medium text-[var(--color-text-primary)] dark:text-[var(--color-text-dark)] hover:underline"
          >
            {username}
          </Link>
          <span>·</span>
          <span>{post.createdAt ? formatDistanceToNow(new Date(post.createdAt)) : 'recently'} ago</span>
        </div>

        <h2 className="text-xl md:text-2xl font-semibold leading-snug">
          {post.title}
        </h2>

        <p className={cn(
          "text-[15px] leading-relaxed text-[var(--color-text-secondary)]",
          !isFocused && "line-clamp-3"
        )}>
          {(post.content || '').split("\n")[0].slice(0, 120)}...
        </p>

        <div className="flex flex-wrap gap-2 mt-1">
          {Array.isArray(post.tags) && post.tags.map(tag => (
            <TagPill key={tag} tag={tag} />
          ))}
        </div>

        <div className="flex items-center gap-6 mt-2">
          <button
            onClick={handleUpvote}
            className={cn(
              "flex items-center gap-1.5 text-sm font-medium transition-all hover:text-[var(--color-text-primary)] dark:hover:text-[var(--color-text-dark)]",
              isUpvoted ? "text-[var(--color-text-primary)] dark:text-[var(--color-text-dark)] scale-110" : "text-[var(--color-text-muted)]"
            )}
          >
            <ArrowUp className={cn("w-4 h-4 transition-transform", isUpvoted && "-translate-y-0.5")} />
            <span>{upvotes.length}</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowComments(!showComments);
              if (onFocus && !isFocused) onFocus(post._id);
            }}
            className="flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] dark:hover:text-[var(--color-text-dark)] transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{post.commentCount}</span>
          </button>
        </div>
      </div>

      {isFocused && showComments && (
        <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 animate-in fade-in slide-in-from-top-4 duration-300">
          <CommentThread postId={post._id} />
        </div>
      )}
    </article>
  );
}
