import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login, user, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  // Redirect if user is already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);

    if (result.success) {
      // Navigation is handled by the useEffect redirect hook
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-grid flex items-center justify-center pt-20 pb-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-brand-violet/10 rounded-full blur-[80px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full relative z-10"
      >
        <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/5 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="font-outfit font-extrabold text-3xl text-white tracking-tight">
              Welcome Back
            </h2>
            <p className="mt-2 text-sm font-semibold text-dark-400">
              Access your college events hub
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 p-4 rounded-xl text-sm font-bold bg-red-500/10 border border-red-500/20 text-red-400"
            >
              {error}
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-400 mb-2">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-dark-500">
                  <Mail size={16} />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@college.com"
                  className="glass-input pl-10 w-full px-4 py-3 rounded-xl text-sm font-semibold text-white"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-400 mb-2">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-dark-500">
                  <Lock size={16} />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="glass-input pl-10 w-full px-4 py-3 rounded-xl text-sm font-semibold text-white"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-bold bg-gradient-to-r from-brand-violet to-brand-blue text-white shadow-lg shadow-brand-violet/10 hover:opacity-90 transition-all cursor-pointer disabled:opacity-50"
            >
              {submitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Switch Roles Tip */}
          <div className="mt-8 pt-6 border-t border-white/5 text-center flex flex-col gap-2">
            <span className="text-xs font-semibold text-dark-400">
              Don't have a student account?{' '}
              <Link to="/signup" className="text-brand-violet hover:underline font-bold">
                Register here
              </Link>
            </span>
            <div className="inline-flex items-center justify-center gap-1.5 text-[11px] font-bold text-dark-500 uppercase tracking-widest bg-white/2 rounded-full py-1 px-3 w-fit mx-auto mt-2 border border-white/5">
              <ShieldCheck size={11} className="text-brand-cyan" />
              <span>Admin Logins use this same interface</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
