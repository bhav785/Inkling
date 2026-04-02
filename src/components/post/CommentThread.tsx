import React, { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { ArrowUp, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

interface Comment {
  _id: string;
  author: any;
  content: string;
  createdAt: string;
  upvotes: string[];
}

function CommentNode({ comment, depth = 0 }: { comment: Comment; depth?: number }) {
  const { user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [upvotes, setUpvotes] = useState<string[]>(comment.upvotes || []);

  const isUpvoted = user ? upvotes.includes(user.id) : false;

  const handleUpvote = async () => {
    if (!user) {
      alert('Please sign in to upvote');
      return;
    }

    try {
      const token = localStorage.getItem('inkling_token');
      const res = await fetch(`http://localhost:5000/api/comments/${comment._id}/like`, {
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
      console.error('Failed to upvote comment:', err);
    }
  };

  const username = typeof comment.author === 'string' ? comment.author : comment.author?.username || 'anonymous';

  return (
    <div className="relative flex flex-col gap-2 group/comment">
      {depth > 0 && (
        <div className="absolute -left-4 top-8 bottom-0 w-px bg-black/5 dark:bg-white/5 group-hover/comment:bg-black/10 dark:group-hover/comment:bg-white/10 transition-colors" />
      )}

      <div className="flex items-center gap-2 text-[12px] text-[var(--color-text-muted)]">
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hover:text-[var(--color-text-primary)] dark:hover:text-[var(--color-text-dark)] transition-colors"
        >
          {isCollapsed ? '[+]' : '[-]'}
        </button>
        <Link 
          to={`/profile/${username}`}
          className="font-medium text-[var(--color-text-primary)] dark:text-[var(--color-text-dark)] hover:underline"
        >
          {username}
        </Link>
        <span>·</span>
        <span>{formatDistanceToNow(new Date(comment.createdAt))} ago</span>
      </div>

      {!isCollapsed && (
        <>
          <p className="text-[14px] leading-relaxed text-[var(--color-text-secondary)]">
            {comment.content}
          </p>

          <div className="flex items-center gap-4 mt-1 opacity-0 group-hover/comment:opacity-100 transition-opacity">
            <button
              onClick={handleUpvote}
              className={cn(
                "flex items-center gap-1 text-xs font-medium transition-all hover:text-[var(--color-text-primary)] dark:hover:text-[var(--color-text-dark)]",
                isUpvoted ? "text-[var(--color-text-primary)] dark:text-[var(--color-text-dark)] scale-110" : "text-[var(--color-text-muted)]"
              )}
            >
              <ArrowUp className={cn("w-3.5 h-3.5 transition-transform", isUpvoted && "-translate-y-0.5")} />
              <span>{upvotes.length}</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export function CommentThread({ postId }: { postId: string }) {
  const { user } = useAuth();
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState<Comment[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchComments = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/comments/post/${postId}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setComments(data);
      }
    } catch (err) {
      console.error('Fetch comments failed:', err);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const handleComment = async () => {
    if (!user) return;
    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('inkling_token');
      const response = await fetch('http://localhost:5000/api/comments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ content: newComment, postId })
      });

      if (!response.ok) throw new Error('Comment failed');
      
      setNewComment('');
      fetchComments(); // Refresh comments list
    } catch (err) {
      alert('Error posting comment');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 py-4">
      {user ? (
        <div className="flex flex-col gap-3">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a thoughtful comment..."
            className="w-full min-h-[100px] bg-black/5 dark:bg-white/5 border border-transparent focus:border-black/10 dark:focus:border-white/10 rounded-2xl p-4 text-[15px] focus:outline-none transition-all resize-y placeholder:text-[var(--color-text-muted)]"
          />
          <div className="flex justify-end">
            <button 
              onClick={handleComment}
              disabled={!newComment.trim() || isSubmitting}
              className="px-6 py-2.5 bg-[var(--color-text-primary)] dark:bg-white text-white dark:text-black rounded-xl text-sm font-bold hover:opacity-90 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Comment'}
            </button>
          </div>
        </div>
      ) : (
        <div className="p-6 rounded-2xl bg-black/5 dark:bg-white/5 text-center">
          <p className="text-sm text-[var(--color-text-secondary)] italic">Please sign in to join the discussion.</p>
        </div>
      )}

      <div className="flex flex-col gap-8">
        {comments.length > 0 ? (
          comments.map(comment => (
            <CommentNode key={comment._id} comment={comment} />
          ))
        ) : (
          <div className="py-10 text-center opacity-30 italic text-sm">
            No thoughts yet. Be the first to share.
          </div>
        )}
      </div>
    </div>
  );
}
