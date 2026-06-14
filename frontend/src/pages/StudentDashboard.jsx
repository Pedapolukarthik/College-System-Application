import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import { StatsSkeleton } from '../components/LoadingSkeleton';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, ArrowRight, Award, Trophy, User } from 'lucide-react';

const StudentDashboard = () => {
  const { user } = useContext(AuthContext);

  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    upcoming: 0,
    completed: 0,
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  useEffect(() => {
    const fetchRegistrations = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/registrations/my');
        // Filter out registrations whose events might have been deleted in the database
        const validRegistrations = data.filter((reg) => reg.eventId);
        setRegistrations(validRegistrations);

        // Calculate stats
        const total = validRegistrations.length;
        const upcoming = validRegistrations.filter((r) => r.eventId.status === 'Upcoming').length;
        const completed = validRegistrations.filter((r) => r.eventId.status === 'Completed').length;

        setStats({ total, upcoming, completed });
      } catch (err) {
        console.error('Error fetching registrations:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRegistrations();
  }, []);

  return (
    <div className="min-h-screen pt-[73px] bg-grid flex">
      {/* Side Navigation Panel */}
      <Sidebar />

      {/* Main Dashboard Panel */}
      <main className="flex-grow p-6 sm:p-8 max-w-6xl mx-auto w-full">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-outfit font-extrabold text-2xl sm:text-3xl text-white">
            Welcome back, {user?.name.split(' ')[0]}!
          </h1>
          <p className="text-sm font-semibold text-dark-400 mt-1">
            Track your registrations, manage your credentials, and explore campus events.
          </p>
        </motion.div>

        {/* Stats Grid */}
        {loading ? (
          <StatsSkeleton />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10"
          >
            {/* Stat Item 1 */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-brand-violet bg-brand-violet/10 p-2 rounded-lg">
                <Calendar size={18} />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-dark-400">Total Registered</div>
              <div className="font-outfit font-extrabold text-4xl text-white mt-4">{stats.total}</div>
              <div className="text-[11px] text-dark-500 font-bold mt-2 uppercase tracking-wide">
                Across all categories
              </div>
            </div>

            {/* Stat Item 2 */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-brand-cyan bg-brand-cyan/10 p-2 rounded-lg">
                <Trophy size={18} className="animate-pulse" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-dark-400">Upcoming Events</div>
              <div className="font-outfit font-extrabold text-4xl text-white mt-4">{stats.upcoming}</div>
              <div className="text-[11px] text-brand-cyan font-bold mt-2 uppercase tracking-wide">
                Action tickets active
              </div>
            </div>

            {/* Stat Item 3 */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-brand-fuchsia bg-brand-fuchsia/10 p-2 rounded-lg">
                <CheckCircle2 size={18} />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-dark-400">Completed Events</div>
              <div className="font-outfit font-extrabold text-4xl text-white mt-4">{stats.completed}</div>
              <div className="text-[11px] text-dark-500 font-bold mt-2 uppercase tracking-wide">
                Attended workshops / sports
              </div>
            </div>
          </motion.div>
        )}

        {/* Recently Registered Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6 rounded-2xl border border-white/5"
        >
          <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
            <h3 className="font-outfit font-extrabold text-lg text-white">Recent Registrations</h3>
            <Link
              to="/my-events"
              className="text-xs font-bold text-brand-violet hover:underline flex items-center gap-1 group"
            >
              <span>View All</span>
              <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2].map((n) => (
                <div key={n} className="h-16 bg-white/5 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : registrations.length > 0 ? (
            <div className="divide-y divide-white/5">
              {registrations.slice(0, 3).map((reg) => (
                <div key={reg._id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 truncate">
                    <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-white/5">
                      <img
                        src={reg.eventId.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=100&auto=format&fit=crop&q=60'}
                        alt={reg.eventId.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="truncate">
                      <h4 className="text-sm font-bold text-white hover:text-brand-violet truncate transition-colors">
                        <Link to={`/events/${reg.eventId._id}`}>{reg.eventId.title}</Link>
                      </h4>
                      <p className="text-xs font-medium text-dark-400 mt-0.5">
                        {reg.eventId.venue} • {formatDate(reg.eventId.date)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        reg.eventId.status === 'Completed'
                          ? 'bg-dark-900/50 text-dark-500 border-white/5'
                          : 'bg-brand-violet/10 text-brand-violet border-brand-violet/20'
                      }`}
                    >
                      {reg.eventId.status}
                    </span>
                    <Link
                      to={`/events/${reg.eventId._id}`}
                      className="p-1.5 rounded-lg text-dark-400 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 flex flex-col items-center">
              <p className="text-sm font-semibold text-dark-400">You haven't registered for any events yet.</p>
              <Link
                to="/events"
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-brand-violet text-white hover:opacity-90 transition-opacity"
              >
                <span>Browse Events Catalog</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default StudentDashboard;
