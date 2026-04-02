import React, { useState, useRef } from 'react';
import { Camera, Loader2, Check, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function ProfileImageUpload() {
  const { user, setUser } = useAuth();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Basic validation
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError('File size must be less than 2MB');
      return;
    }

    const formData = new FormData();
    formData.append('profilePicture', file);

    setIsUploading(true);
    setError(null);
    setSuccess(false);

    try {
      const token = localStorage.getItem('inkling_token');
      const response = await fetch('http://localhost:5000/api/users/profile', {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Upload failed');

      // Update local user state
      if (user) {
        const updatedUser = { ...user, profilePicture: data.profilePicture };
        setUser(updatedUser);
        localStorage.setItem('inkling_user', JSON.stringify(updatedUser));
      }
      
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="relative group/avatar">
      <div className="w-24 h-24 rounded-full overflow-hidden bg-[var(--color-accent-soft)] dark:bg-[var(--color-accent-dark)] border-4 border-white dark:border-[var(--color-bg-dark)] shadow-lg transition-transform group-hover/avatar:scale-105">
        {user?.profilePicture ? (
          <img 
            src={`http://localhost:5000${user.profilePicture}`} 
            alt={user.username} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl font-heading opacity-50">
            {user?.username.charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={isUploading}
        className="absolute bottom-0 right-0 p-2 rounded-full bg-black text-white dark:bg-white dark:text-black shadow-md hover:scale-110 transition-transform disabled:opacity-50"
        title="Update Profile Picture"
      >
        {isUploading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : success ? (
          <Check className="w-4 h-4" />
        ) : (
          <Camera className="w-4 h-4" />
        )}
      </button>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />

      {error && (
        <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-48 p-2 rounded-lg bg-red-500 text-white text-[10px] flex items-center gap-2 shadow-xl z-10">
          <AlertCircle className="w-3 h-3 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
