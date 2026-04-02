import React, { useState } from 'react';
import { Users, UserPlus, UserMinus, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'motion/react';

interface Community {
  _id: string;
  name: string;
  description: string;
  members: string[];
}

interface CommunityCardProps {
  community: Community;
}

export function CommunityCard({ community }: CommunityCardProps) {
  const { user, setUser } = useAuth();
  const [isJoining, setIsJoining] = useState(false);

  const isMember = user?.joinedGroups?.includes(community._id) || community.members.includes(user?.id || '');

  const handleJoinToggle = async () => {
    if (!user) {
      alert('Please sign in to join communities');
      return;
    }

    setIsJoining(true);
    const action = isMember ? 'leave' : 'join';
    try {
      const token = localStorage.getItem('inkling_token');
      const response = await fetch(`http://localhost:5000/api/groups/${community._id}/${action}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Action failed');

      // Update local user state
      if (user) {
        let updatedGroups = [...(user.joinedGroups || [])];
        if (action === 'join') {
          updatedGroups.push(community._id);
        } else {
          updatedGroups = updatedGroups.filter(id => id !== community._id);
        }
        const updatedUser = { ...user, joinedGroups: updatedGroups };
        setUser(updatedUser);
        localStorage.setItem('inkling_user', JSON.stringify(updatedUser));
      }
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsJoining(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl glass dark:glass-dark border border-black/5 dark:border-white/5 flex flex-col gap-4 hover:shadow-xl transition-all group"
    >
      <div className="flex items-start justify-between">
        <div className="p-3 rounded-xl bg-[var(--color-accent-soft)] dark:bg-[var(--color-accent-dark)] text-[var(--color-text-primary)] dark:text-[var(--color-text-dark)] group-hover:scale-110 transition-transform">
          <Users className="w-5 h-5" />
        </div>
        <button
          onClick={handleJoinToggle}
          disabled={isJoining}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
            isMember 
              ? "bg-black/5 dark:bg-white/5 text-[var(--color-text-secondary)] hover:bg-red-500 hover:text-white" 
              : "bg-[var(--color-text-primary)] dark:bg-white text-white dark:text-black hover:opacity-90"
          }`}
        >
          {isJoining ? (
            <Loader2 className="w-3 h-3 animate-spin" />
          ) : isMember ? (
            <>
              <UserMinus className="w-3 h-3" />
              <span>Leave</span>
            </>
          ) : (
            <>
              <UserPlus className="w-3 h-3" />
              <span>Join</span>
            </>
          )}
        </button>
      </div>

      <div>
        <h3 className="text-lg font-heading mb-1">#{community.name}</h3>
        <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2 italic">
          {community.description}
        </p>
      </div>

      <div className="flex items-center gap-2 text-[10px] text-[var(--color-text-muted)] font-bold uppercase tracking-wider">
        <span>{community.members.length} members</span>
        <span>·</span>
        <span>Active Now</span>
      </div>
    </motion.div>
  );
}
