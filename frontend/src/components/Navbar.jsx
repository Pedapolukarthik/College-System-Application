import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Calendar, User, LogOut, Menu, X, ShieldAlert, BookOpen } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    `transition-colors duration-200 text-sm font-medium ${
      isActive(path)
        ? 'text-brand-violet font-semibold'
        : 'text-dark-300 hover:text-white'
    }`;

  const mobileLinkClass = (path) =>
    `block px-3 py-2 rounded-md text-base font-medium ${
      isActive(path)
        ? 'bg-dark-900 text-brand-violet'
        : 'text-dark-300 hover:bg-dark-900 hover:text-white'
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-10">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-tr from-brand-violet to-brand-cyan p-2 rounded-lg text-white shadow-lg shadow-brand-violet/20 group-hover:scale-105 transition-transform duration-300">
              <Calendar size={18} />
            </div>
            <span className="font-outfit font-bold text-xl tracking-tight bg-gradient-to-r from-white via-dark-100 to-dark-400 bg-clip-text text-transparent">
              Campus<span className="text-brand-violet">Pulse</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/events" className={linkClass('/events')}>
              Events
            </Link>

            {isAuthenticated && user?.role === 'admin' && (
              <Link to="/admin" className={linkClass('/admin')}>
                <span className="flex items-center gap-1.5 text-brand-cyan">
                  <ShieldAlert size={14} /> Admin Panel
                </span>
              </Link>
            )}

            {isAuthenticated && user?.role === 'student' && (
              <>
                <Link to="/dashboard" className={linkClass('/dashboard')}>
                  Dashboard
                </Link>
                <Link to="/my-events" className={linkClass('/my-events')}>
                  My Events
                </Link>
              </>
            )}
          </div>

          {/* Auth Actions / User profile */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link to="/profile" className="flex items-center gap-2 group">
                  <img
                    src={user.profileImage || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
                    alt="profile"
                    className="w-8 h-8 rounded-full border border-white/10 group-hover:border-brand-violet/50 transition-colors object-cover"
                  />
                  <span className="text-sm font-medium text-dark-300 group-hover:text-white transition-colors">
                    {user.name.split(' ')[0]}
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-dark-400 hover:text-red-400 hover:bg-white/5 transition-all duration-200"
                >
                  <LogOut size={14} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-dark-300 hover:text-white transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-brand-violet to-brand-blue text-white shadow-lg shadow-brand-violet/20 hover:opacity-90 transition-all hover:scale-[1.02]"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-dark-300 hover:text-white p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-white/5 mt-4 px-2 pt-2 pb-4 space-y-1">
          <Link
            to="/events"
            onClick={() => setIsOpen(false)}
            className={mobileLinkClass('/events')}
          >
            Events
          </Link>

          {isAuthenticated && user?.role === 'admin' && (
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className={mobileLinkClass('/admin')}
            >
              Admin Panel
            </Link>
          )}

          {isAuthenticated && user?.role === 'student' && (
            <>
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className={mobileLinkClass('/dashboard')}
              >
                Dashboard
              </Link>
              <Link
                to="/my-events"
                onClick={() => setIsOpen(false)}
                className={mobileLinkClass('/my-events')}
              >
                My Events
              </Link>
            </>
          )}

          {isAuthenticated ? (
            <div className="border-t border-white/5 pt-4 mt-4 px-3">
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 py-2"
              >
                <img
                  src={user.profileImage || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
                  alt="profile"
                  className="w-10 h-10 rounded-full border border-white/10 object-cover"
                />
                <div>
                  <div className="text-base font-semibold text-white">{user.name}</div>
                  <div className="text-sm font-medium text-dark-400">{user.email}</div>
                </div>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 mt-4 px-3 py-2.5 rounded-lg text-base font-medium text-red-400 bg-red-500/10 hover:bg-red-500/20 transition-all duration-200"
              >
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 mt-4 px-3 border-t border-white/5 pt-4">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2.5 rounded-lg text-base font-medium text-dark-300 hover:text-white border border-white/10 hover:bg-white/5 transition-all"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2.5 rounded-lg text-base font-semibold bg-gradient-to-r from-brand-violet to-brand-blue text-white shadow-lg hover:opacity-90 transition-all"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
