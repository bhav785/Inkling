import React, { useState ,useEffect} from 'react';
import { formatDistanceToNow } from 'date-fns';
import { ArrowUp, MessageSquare } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  upvotes: number;
  replies?: Comment[];
}

const mockComments: Comment[] = [
  {
    id: 'c1',
    author: 'thoughtful_reader',
    content: 'This is a fascinating perspective. I particularly appreciate how you framed the initial problem without jumping straight to solutions.',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    upvotes: 12,
    replies: [
      {
        id: 'c1-1',
        author: 'original_poster',
        content: 'Thank you! Yes, sitting with the problem is often the hardest part.',
        createdAt: new Date(Date.now() - 1800000).toISOString(),
        upvotes: 5,
      }
    ]
  },
  {
    id: 'c2',
    author: 'curious_mind',
    content: 'Could you elaborate more on the second point? It feels like there is a lot to unpack there.',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    upvotes: 8,
  }
];

function CommentNode({ comment, depth = 0 }: { comment: Comment; depth?: number }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [upvoted, setUpvoted] = useState(false);
  const [votes, setVotes] = useState(comment.upvotes);

  return (
    <div className="relative flex flex-col gap-2 group/comment">
      {/* Vertical guide line for nested comments */}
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
        <span className="font-medium text-[var(--color-text-primary)] dark:text-[var(--color-text-dark)]">{comment.author}</span>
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
              onClick={() => {
                setUpvoted(!upvoted);
                setVotes(v => upvoted ? v - 1 : v + 1);
              }}
              className={cn(
                "flex items-center gap-1 text-xs font-medium transition-colors hover:text-[var(--color-text-primary)] dark:hover:text-[var(--color-text-dark)]",
                upvoted ? "text-[var(--color-text-primary)] dark:text-[var(--color-text-dark)]" : "text-[var(--color-text-muted)]"
              )}
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>{votes}</span>
            </button>
            <button className="flex items-center gap-1 text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] dark:hover:text-[var(--color-text-dark)] transition-colors">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Reply</span>
            </button>
          </div>

          {comment.replies && comment.replies.length > 0 && (
            <div className="pl-4 mt-3 flex flex-col gap-4">
              {comment.replies.map(reply => (
                <CommentNode key={reply.id} comment={reply} depth={depth + 1} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function CommentThread({ postId }: { postId: string }) {
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState<any[]>([]);
  useEffect(() => {
  const fetchComments = async () => {
    const res = await fetch(`http://localhost:5000/api/comments/${postId}`);
    const data = await res.json();
    setComments(data);
  };

  fetchComments();
}, [postId]);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a thoughtful comment..."
          className="w-full min-h-[100px] bg-transparent border border-black/10 dark:border-white/10 rounded-xl p-4 text-[15px] focus:outline-none focus:border-black/30 dark:focus:border-white/30 transition-colors resize-y placeholder:text-[var(--color-text-muted)]"
        />
        <div className="flex justify-end">
          <button 
            disabled={!newComment.trim()}
            className="px-4 py-2 bg-[var(--color-bg-primary)] dark:bg-[var(--color-bg-dark)] border border-black/10 dark:border-white/10 rounded-lg text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Comment
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {mockComments.map(comment => (
          <CommentNode key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
}
