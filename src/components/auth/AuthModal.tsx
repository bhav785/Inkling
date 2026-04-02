import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, ArrowRight, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'signup' | 'forgot-password';
}

export function AuthModal({ isOpen, onClose, initialMode = 'login' }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot-password' | 'email-sent'>(initialMode);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const { login, signup, forgotPassword, isLoading, error, setError } = useAuth();

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setFormData({ username: '', email: '', password: '' });
      setError(null);
    }
  }, [isOpen, initialMode, setError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (mode === 'login') {
        await login(formData.email, formData.password);
        onClose();
      } else if (mode === 'signup') {
        await signup(formData.username, formData.email, formData.password);
        setMode('email-sent');
      } else if (mode === 'forgot-password') {
        await forgotPassword(formData.email);
        setMode('email-sent');
      }
    } catch (err) {
      // Error is handled by AuthContext
    }
  };

  const toggleMode = () => {
    setError(null);
    setMode(prev => prev === 'login' ? 'signup' : 'login');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md overflow-hidden rounded-3xl glass dark:glass-dark shadow-2xl p-8 border border-white/20 dark:border-white/10"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="mb-8">
            <h2 className="text-3xl font-heading mb-2">
              {mode === 'login' && 'Welcome Back.'}
              {mode === 'signup' && 'Join Inkling.'}
              {mode === 'forgot-password' && 'Recover Access.'}
              {mode === 'email-sent' && 'Check Your Inbox.'}
            </h2>
            <p className="text-[var(--color-text-secondary)] dark:text-[var(--color-text-dark-secondary)] italic">
              {mode === 'login' && 'Continue your thoughtful journey.'}
              {mode === 'signup' && 'Start sharing your quiet thoughts.'}
              {mode === 'forgot-password' && "We'll send you a recovery link."}
              {mode === 'email-sent' && 'We’ve sent a link to your email.'}
            </p>
          </div>

          {error && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="mb-6 p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-600 dark:text-red-400 text-sm"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}

          {mode === 'email-sent' ? (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <p className="mb-8 text-sm leading-relaxed">
                If an account exists for <b>{formData.email}</b>, you will receive an email shortly with further instructions.
              </p>
              <button
                onClick={onClose}
                className="w-full bg-[var(--color-text-primary)] dark:bg-white text-white dark:text-black py-3 rounded-xl font-medium hover:opacity-90 transition-opacity"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div className="space-y-1">
                  <label className="text-xs font-medium ml-1">Username</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-secondary)]" />
                    <input
                      type="text"
                      required
                      placeholder="thoughtful_soul"
                      value={formData.username}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      className="w-full bg-black/5 dark:bg-white/5 rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-1 focus:ring-black/10 dark:focus:ring-white/10 transition-all border border-transparent focus:border-black/5"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-medium ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-secondary)]" />
                  <input
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-black/5 dark:bg-white/5 rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-1 focus:ring-black/10 dark:focus:ring-white/10 transition-all border border-transparent focus:border-black/5"
                  />
                </div>
              </div>

              {mode !== 'forgot-password' && (
                <div className="space-y-1">
                  <label className="text-xs font-medium ml-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-secondary)]" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full bg-black/5 dark:bg-white/5 rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-1 focus:ring-black/10 dark:focus:ring-white/10 transition-all border border-transparent focus:border-black/5"
                    />
                  </div>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setMode('forgot-password')}
                      className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors mt-1 block"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[var(--color-text-primary)] dark:bg-white text-white dark:text-black py-4 rounded-2xl font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 group mt-4 overflow-hidden relative"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <span>
                      {mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Create Account' : 'Send Recovery Link'}
                    </span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              <div className="pt-4 text-center">
                <button
                  type="button"
                  onClick={toggleMode}
                  className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                  {mode === 'login' ? (
                    <>New to Inkling? <span className="font-semibold underline decoration-black/20 underline-offset-4">Create an account</span></>
                  ) : (
                    <>Already have an account? <span className="font-semibold underline decoration-black/20 underline-offset-4">Sign in</span></>
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
