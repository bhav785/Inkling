import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Loader } from '../components/ui/Loader';
import { PenSquare, MessageSquare, Trash2, Settings, ShieldAlert } from 'lucide-react';
import { cn } from '../lib/utils';
import { ProfileImageUpload } from '../components/profile/ProfileImageUpload';
import { motion, AnimatePresence } from 'motion/react';
import { PostUnit } from '../components/post/PostUnit';
import { Link } from 'react-router-dom';


export function Profile() {
  const { user, logout, isLoading, setUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'posts' | 'comments'>('posts');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [newBio, setNewBio] = useState(user?.bio || '');
  const [profileData, setProfileData] = useState<any>(null);
  const [loadingItems, setLoadingItems] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      if (!user?.username) return;
      try {
        const res = await fetch(`http://localhost:5000/api/users/profile/${user.username}`);
        const data = await res.json();
        if (res.ok) setProfileData(data);
      } catch (err) {
        console.error('Failed to fetch profile items:', err);
      } finally {
        setLoadingItems(false);
      }
    };

    fetchProfileData();
  }, [user?.username]);


  if (isLoading) return <Loader />;

  if (!user) {
    return (
      <div className="max-w-[680px] mx-auto text-center py-20">
        <h1 className="text-3xl font-heading mb-4">Sign in required</h1>
        <p className="text-[var(--color-text-secondary)]">Please sign in to view your profile.</p>
      </div>
    );
  }

  const handleBioUpdate = async () => {
    try {
      const token = localStorage.getItem('inkling_token');
      const response = await fetch('http://localhost:5000/api/users/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ bio: newBio })
      });

      if (!response.ok) throw new Error('Failed to update bio');
      
      const updatedUser = { ...user, bio: newBio };
      setUser(updatedUser);
      localStorage.setItem('inkling_user', JSON.stringify(updatedUser));
      setIsEditingBio(false);
    } catch (err) {
      alert('Error updating bio');
    }
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      const token = localStorage.getItem('inkling_token');
      const response = await fetch('http://localhost:5000/api/users/profile', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) throw new Error('Failed to delete account');
      
      logout();
      window.location.href = '/';
    } catch (err) {
      alert('Error deleting account. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  const joinYear = user.createdAt ? new Date(user.createdAt).getFullYear() : 2026;

  return (
    <div className="max-w-[680px] mx-auto flex flex-col gap-12">
      <header className="flex flex-col items-center text-center gap-6 py-8 relative">
        <ProfileImageUpload />
        
        <div className="flex flex-col gap-4 w-full">
          <h1 className="text-4xl font-heading tracking-tight">{user.username}</h1>
          
          {isEditingBio ? (
            <div className="flex flex-col gap-3 max-w-md mx-auto w-full">
              <textarea
                value={newBio}
                onChange={(e) => setNewBio(e.target.value)}
                placeholder="Write a little about yourself..."
                className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:border-black/20 transition-all resize-none h-24"
              />
              <div className="flex justify-center gap-2">
                <button 
                  onClick={handleBioUpdate}
                  className="px-4 py-1.5 bg-[var(--color-text-primary)] dark:bg-white text-white dark:text-black rounded-lg text-xs font-bold hover:opacity-90 transition-all"
                >
                  Save Bio
                </button>
                <button 
                  onClick={() => setIsEditingBio(false)}
                  className="px-4 py-1.5 bg-black/5 dark:bg-white/5 rounded-lg text-xs font-medium hover:bg-black/10 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="group relative max-w-md mx-auto">
              <p className="text-[var(--color-text-secondary)] italic text-lg">
                {user.bio || 'Silence is a source of great strength.'}
              </p>
              <button 
                onClick={() => {
                  setNewBio(user.bio || '');
                  setIsEditingBio(true);
                }}
                className="absolute -right-8 top-1/2 -translate-y-1/2 p-2 opacity-0 group-hover:opacity-100 transition-opacity text-[var(--color-text-muted)] hover:text-black dark:hover:text-white"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 mt-2">
          <div className="px-3 py-1 rounded-full border border-black/5 dark:border-white/5 text-[10px] uppercase tracking-widest font-bold opacity-50">
            MEMBER SINCE {joinYear}
          </div>
          <button 
            onClick={() => setShowDeleteConfirm(true)}
            className="p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 transition-colors"
            title="Delete Account"
          >
            <ShieldAlert className="w-4 h-4" />
          </button>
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
            Posts ({profileData?.posts?.length || 0})
            {activeTab === 'posts' && (
              <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-text-primary)] dark:bg-[var(--color-text-dark)] rounded-t-full" />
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
              <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-text-primary)] dark:bg-[var(--color-text-dark)] rounded-t-full" />
            )}
          </button>
        </div>

        <div className="py-8">
          {loadingItems ? (
            <div className="flex justify-center py-20 opacity-20">
              <div className="w-6 h-6 border-2 border-current border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6"
              >
                {activeTab === 'posts' ? (
                  profileData?.posts?.length > 0 ? (
                    <div className="flex flex-col divide-y divide-black/5">
                      {profileData.posts.map((post: any) => (
                        <div key={post._id} className="py-6 first:pt-0">
                          <PostUnit post={post} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center italic text-[var(--color-text-muted)] py-20">Silence speaks. You haven't published any posts yet.</p>
                  )
                ) : (
                  <p className="text-center italic text-[var(--color-text-muted)] py-20">Echoes of thought. You haven't written any comments yet.</p>
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDeleteConfirm(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-sm glass dark:glass-dark p-8 rounded-3xl border border-red-500/20 shadow-2xl"
            >
              <Trash2 className="w-12 h-12 text-red-500 mb-6 mx-auto" />
              <h3 className="text-xl font-heading text-center mb-2 text-red-600 dark:text-red-400">Delete Account?</h3>
              <p className="text-sm text-center text-[var(--color-text-secondary)] mb-8">
                This action is permanent. Your account will be removed, but your thoughts (posts and comments) will remain as anonymous contributions.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleDeleteAccount}
                  disabled={isDeleting}
                  className="w-full bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600 transition-colors disabled:opacity-50"
                >
                  {isDeleting ? 'Removing everything...' : 'Confirm Deletion'}
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="w-full py-3 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                  Keep Account
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
