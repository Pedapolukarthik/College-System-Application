import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, Calendar, User, ShieldAlert, UserCog } from 'lucide-react';

const Sidebar = () => {
  const { user } = useContext(AuthContext);

  const adminLinks = [
    { name: 'Overview & Stats', path: '/admin', icon: LayoutDashboard },
    { name: 'Profile Settings', path: '/profile', icon: UserCog },
  ];

  const studentLinks = [
    { name: 'Dashboard Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'My Registered Events', path: '/my-events', icon: Calendar },
    { name: 'Profile Settings', path: '/profile', icon: User },
  ];

  const links = user?.role === 'admin' ? adminLinks : studentLinks;

  const activeClass = 'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold bg-white/10 text-white transition-all';
  const inactiveClass = 'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-dark-400 hover:text-white hover:bg-white/5 transition-all';

  return (
    <aside className="w-64 glass-panel border-r border-white/5 min-h-[calc(100vh-73px)] hidden md:flex flex-col p-4 gap-6 self-stretch">
      {/* Session Title */}
      <div className="px-4 py-2 border-b border-white/5">
        <div className="text-xs font-semibold text-dark-500 uppercase tracking-widest">Logged in as</div>
        <div className="text-sm font-bold text-white truncate flex items-center gap-1.5 mt-1">
          {user?.role === 'admin' ? <ShieldAlert size={14} className="text-brand-cyan animate-pulse" /> : null}
          {user?.name}
        </div>
        <div className="text-xs text-brand-violet capitalize font-medium mt-0.5">{user?.role} Account</div>
      </div>

      {/* Navigation List */}
      <nav className="flex flex-col gap-1.5">
        {links.map((link, idx) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={idx}
              to={link.path}
              className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
            >
              <Icon size={16} />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
