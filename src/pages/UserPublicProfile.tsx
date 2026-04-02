import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { User as UserIcon, Calendar, MessageSquare, Heart, Globe, ArrowLeft } from 'lucide-react';
import { Loader } from '../components/ui/Loader';
import { PostUnit } from '../components/post/PostUnit';

export function UserPublicProfile() {
  const { username } = useParams();
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/profile/${username}`);
        const data = await res.json();
        if (res.ok) {
          setProfileData(data);
        }
      } catch (err) {
        console.error('Failed to fetch profile:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [username]);

  if (loading) return <Loader />;
  if (!profileData) return (
    <div className="max-w-[680px] mx-auto py-20 text-center">
      <h1 className="text-2xl font-heading mb-4">User not found.</h1>
      <Link to="/" className="text-[var(--color-text-primary)] hover:underline">Back to feed</Link>
    </div>
  );

  const { user, posts } = profileData;

  return (
    <div className="max-w-[680px] mx-auto py-10 flex flex-col gap-12 px-4 shadow-sm">
      <header className="flex flex-col gap-8">
         <Link 
          to="/" 
          className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to silence
        </Link>

        <div className="flex items-start justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-4xl font-heading tracking-tight">{user.username}</h1>
              <span className="text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-[0.2em]">Silent Observer</span>
            </div>
            
            <p className="text-lg leading-relaxed text-[var(--color-text-secondary)] italic">
              {user.bio || "This user prefers to keep their bio as silent as a winter morning."}
            </p>

            <div className="flex flex-wrap items-center gap-6 mt-2 text-[13px] text-[var(--color-text-muted)] font-medium uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Member since {new Date(user.createdAt).getFullYear()}</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                <span>{posts.length} Contributions</span>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            {user.profilePicture ? (
              <img 
                src={user.profilePicture.startsWith('http') ? user.profilePicture : `http://localhost:5000${user.profilePicture}`} 
                alt={user.username}
                className="w-24 h-24 rounded-3xl object-cover ring-4 ring-black/5 dark:ring-white/5 shadow-2xl"
              />
            ) : (
              <div className="w-24 h-24 rounded-3xl bg-black/5 flex items-center justify-center text-[var(--color-text-muted)]">
                <UserIcon className="w-10 h-10" />
              </div>
            )}
          </div>
        </div>

        {user.joinedGroups?.length > 0 && (
          <div className="flex flex-col gap-4 pt-6 border-t border-black/5">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--color-text-muted)]">Joined Communities</h2>
            <div className="flex flex-wrap gap-2">
              {user.joinedGroups.map((group: any) => (
                <Link 
                  key={group._id} 
                  to={`/?group=${group._id}`}
                  className="flex items-center gap-2 px-4 py-2 bg-black/5 hover:bg-black/10 rounded-xl text-xs font-bold transition-all"
                >
                  <Globe className="w-3 h-3 text-[var(--color-text-muted)]" />
                  {group.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="flex flex-col gap-6">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--color-text-muted)] border-b border-black/5 pb-4">Recent Thoughts</h2>
        {posts.length > 0 ? (
          <div className="flex flex-col divide-y divide-black/5">
            {posts.map((post: any) => (
              <div key={post._id} className="py-8 first:pt-0">
                <PostUnit post={post} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center opacity-30 italic text-sm">
            Silence is the loudest sound... This user hasn't shared any thoughts yet.
          </div>
        )}
      </main>
    </div>
  );
}
