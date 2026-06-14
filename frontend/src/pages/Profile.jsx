import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Image, CheckCircle, AlertCircle } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [profileImage, setProfileImage] = useState(user?.profileImage || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email) {
      setError('Name and Email are required fields.');
      return;
    }

    if (password && password.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    const profileData = { name, email, profileImage };
    if (password) {
      profileData.password = password;
    }

    const result = await updateProfile(profileData);
    setSubmitting(false);

    if (result.success) {
      setSuccess('Profile updated successfully!');
      setPassword('');
      setConfirmPassword('');
    } else {
      setError(result.message || 'Failed to update profile.');
    }
  };

  return (
    <div className="min-h-screen pt-[73px] bg-grid flex">
      {/* Sidebar Panel */}
      <Sidebar />

      {/* Main Settings Panel */}
      <main className="flex-grow p-6 sm:p-8 max-w-4xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-outfit font-extrabold text-2xl sm:text-3xl text-white">
            Profile Settings
          </h1>
          <p className="text-sm font-semibold text-dark-400 mt-1">
            Manage your personal credentials, profile pictures, and authentication settings
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Card Info Preview */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 text-center flex flex-col items-center justify-center self-start relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-brand-violet/5 rounded-full blur-xl pointer-events-none" />
            <img
              src={profileImage || `https://api.dicebear.com/7.x/initials/svg?seed=${name}`}
              alt="avatar-preview"
              className="w-24 h-24 rounded-full border border-white/10 shadow-lg object-cover mb-4 bg-dark-900"
              onError={(e) => {
                e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${name}`;
              }}
            />
            <h3 className="font-outfit font-bold text-lg text-white truncate max-w-full">
              {name}
            </h3>
            <p className="text-xs font-semibold text-dark-400 truncate max-w-full mt-0.5">
              {email}
            </p>
            <div className="mt-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-brand-violet/15 text-brand-violet border border-brand-violet/25 w-fit">
              {user?.role} Account
            </div>
          </div>

          {/* Form Editor Card */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 md:col-span-2 space-y-6">
            <h3 className="font-outfit font-bold text-base text-white border-b border-white/5 pb-3">
              Modify Profile Details
            </h3>

            {/* Error / Success Alerts */}
            {error && (
              <div className="p-4 rounded-xl text-xs font-bold bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}
            {success && (
              <div className="p-4 rounded-xl text-xs font-bold bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-2">
                <CheckCircle size={16} className="shrink-0" />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-400 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-dark-500">
                      <User size={14} />
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="glass-input pl-9 w-full px-3 py-2.5 rounded-xl text-xs font-semibold text-white"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-400 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-dark-500">
                      <Mail size={14} />
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="glass-input pl-9 w-full px-3 py-2.5 rounded-xl text-xs font-semibold text-white"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Avatar URL */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark-400 mb-2">
                  Avatar Image URL
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-dark-500">
                    <Image size={14} />
                  </span>
                  <input
                    type="url"
                    value={profileImage}
                    onChange={(e) => setProfileImage(e.target.value)}
                    placeholder="https://images.unsplash.com/... (optional)"
                    className="glass-input pl-9 w-full px-3 py-2.5 rounded-xl text-xs font-semibold text-white"
                  />
                </div>
              </div>

              {/* Password updates divider */}
              <div className="border-t border-white/5 pt-4 mt-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-dark-400 mb-4">
                  Update Password (Leave blank to keep current)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Password */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-dark-400 mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-dark-500">
                        <Lock size={14} />
                      </span>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="glass-input pl-9 w-full px-3 py-2.5 rounded-xl text-xs font-semibold text-white"
                      />
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-dark-400 mb-2">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-dark-500">
                        <Lock size={14} />
                      </span>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="glass-input pl-9 w-full px-3 py-2.5 rounded-xl text-xs font-semibold text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 rounded-xl text-xs font-bold bg-gradient-to-r from-brand-violet to-brand-blue text-white shadow-lg cursor-pointer hover:opacity-90 transition-all disabled:opacity-50"
                >
                  {submitting ? 'Saving changes...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Profile;
