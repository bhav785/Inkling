import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Globe, Info, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

interface CreateCommunityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CreateCommunityModal({ isOpen, onClose, onSuccess }: CreateCommunityModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const token = localStorage.getItem('inkling_token');
      const res = await fetch('http://localhost:5000/api/groups', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name, description })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to create community');

      onSuccess();
      onClose();
      // Reset form
      setName('');
      setDescription('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-md glass dark:glass-dark rounded-3xl p-8 border border-black/10 dark:border-white/10 shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute right-6 top-6 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col gap-6">
              <header className="flex flex-col gap-2">
                <div className="w-12 h-12 rounded-2xl bg-[var(--color-text-primary)] dark:bg-white flex items-center justify-center text-white dark:text-black mb-2">
                  <Plus className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-heading tracking-tight">Create Community</h2>
                <p className="text-sm text-[var(--color-text-secondary)]">Establish a new quiet space for thoughtful discussion.</p>
              </header>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-muted)]">Community Name</label>
                  <div className="relative">
                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
                    <input
                      required
                      type="text"
                      placeholder="e.g. Philosophy"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-black/5 dark:bg-white/5 rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-1 focus:ring-black/10 transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-muted)]">Description</label>
                  <div className="relative">
                    <Info className="absolute left-4 top-4 w-4 h-4 text-[var(--color-text-muted)]" />
                    <textarea
                      required
                      placeholder="What is this community about?"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full bg-black/5 dark:bg-white/5 rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-1 focus:ring-black/10 transition-all font-medium min-h-[100px] resize-none"
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-medium">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[var(--color-text-primary)] dark:bg-white text-white dark:text-black py-4 rounded-2xl font-bold hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
                >
                  {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Space'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
