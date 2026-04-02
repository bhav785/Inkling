import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Search, Check, Globe } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Community {
  _id: string;
  name: string;
  description: string;
}

interface CommunitySelectorProps {
  communities: Community[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function CommunitySelector({ communities, selectedId, onSelect }: CommunitySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedCommunity = communities.find(c => c._id === selectedId);
  const filteredCommunities = communities.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-2 block">
        Select Community
      </label>
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300 border-2",
          "bg-black/5 dark:bg-white/5 border-transparent hover:bg-black/10 dark:hover:bg-white/10",
          isOpen ? "border-black/10 dark:border-white/10 ring-4 ring-black/5 dark:ring-white/5" : ""
        )}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[var(--color-text-primary)] dark:bg-white flex items-center justify-center text-[var(--color-bg-primary)] dark:text-black">
            <Globe className="w-4 h-4" />
          </div>
          <div className="flex flex-col items-start">
            <span className="text-sm font-bold tracking-tight">
              {selectedCommunity?.name || 'Choose a community...'}
            </span>
            <span className="text-[10px] text-[var(--color-text-muted)] font-medium uppercase tracking-wider">
              {selectedCommunity ? 'Public Space' : 'Discover where to share'}
            </span>
          </div>
        </div>
        <ChevronDown className={cn("w-5 h-5 text-[var(--color-text-muted)] transition-transform duration-300", isOpen ? "rotate-180" : "")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute z-50 w-full mt-2 bg-[var(--color-bg-primary)] dark:bg-[var(--color-bg-dark)] border border-black/10 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl"
          >
            <div className="p-3 border-b border-black/5 dark:border-white/5">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search communities..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-black/5 dark:bg-white/5 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:ring-1 focus:ring-black/10 transition-all"
                />
              </div>
            </div>

            <div className="max-h-[240px] overflow-y-auto p-2 flex flex-col gap-1">
              {filteredCommunities.length > 0 ? (
                filteredCommunities.map((community) => (
                  <button
                    key={community._id}
                    onClick={() => {
                      onSelect(community._id);
                      setIsOpen(false);
                      setSearch('');
                    }}
                    className={cn(
                      "w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 group text-left",
                      selectedId === community._id 
                        ? "bg-black/5 dark:bg-white/5" 
                        : "hover:bg-black/5 dark:hover:bg-white/5"
                    )}
                  >
                    <div className="flex flex-col">
                      <span className="text-sm font-bold tracking-tight group-hover:text-[var(--color-text-primary)] dark:group-hover:text-[var(--color-text-dark)] transition-colors">
                        {community.name}
                      </span>
                      <span className="text-[10px] text-[var(--color-text-muted)] line-clamp-1 italic">
                        {community.description}
                      </span>
                    </div>
                    {selectedId === community._id && (
                      <Check className="w-4 h-4 text-[var(--color-text-primary)] dark:text-[var(--color-text-dark)]" />
                    )}
                  </button>
                ))
              ) : (
                <div className="p-8 text-center text-xs text-[var(--color-text-muted)] italic">
                  No communities found matching "{search}"
                </div>
              )}
            </div>
            
            <div className="p-3 bg-black/5 dark:bg-white/5 border-t border-black/5 dark:border-white/5">
              <p className="text-[10px] text-center text-[var(--color-text-muted)] font-medium uppercase tracking-[0.1em]">
                Inkling Public Spaces
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
