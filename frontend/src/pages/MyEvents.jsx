import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Sidebar from '../components/Sidebar';
import EventCard from '../components/EventCard';
import { EventCardSkeleton } from '../components/LoadingSkeleton';
import { motion } from 'framer-motion';
import { Calendar, Search, Compass, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const MyEvents = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchRegistrations = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/registrations/my');
      // Filter out registrations with deleted events
      setRegistrations(data.filter((reg) => reg.eventId));
    } catch (err) {
      console.error('Fetch my registrations error:', err);
      setError('Could not retrieve your registrations. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  return (
    <div className="min-h-screen pt-[73px] bg-grid flex">
      {/* Sidebar Panel */}
      <Sidebar />

      {/* Main Container */}
      <main className="flex-grow p-6 sm:p-8 max-w-6xl mx-auto w-full">
        {/* Header section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-outfit font-extrabold text-2xl sm:text-3xl text-white">
            My Registered Events
          </h1>
          <p className="text-sm font-semibold text-dark-400 mt-1">
            Browse and manage all campus events you've signed up for
          </p>
        </motion.div>

        {/* Error Notification */}
        {error && (
          <div className="glass-panel p-6 rounded-2xl border border-red-500/20 text-red-400 bg-red-500/5 flex items-center gap-3 mb-8">
            <AlertCircle size={20} className="shrink-0" />
            <span className="text-sm font-bold">{error}</span>
          </div>
        )}

        {/* List Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 4].map((n) => (
              <EventCardSkeleton key={n} />
            ))}
          </div>
        ) : registrations.length > 0 ? (
          <motion.div
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {registrations.map((reg) => (
              <EventCard
                key={reg._id}
                event={reg.eventId}
                isRegistered={true}
              />
            ))}
          </motion.div>
        ) : (
          <div className="glass-panel p-16 rounded-3xl border border-white/5 text-center flex flex-col items-center justify-center max-w-2xl mx-auto">
            <Calendar size={40} className="text-dark-500 mb-4" />
            <h3 className="font-outfit font-bold text-xl text-white">No Registered Events</h3>
            <p className="text-sm text-dark-400 font-semibold max-w-sm mt-2 leading-relaxed">
              You haven't signed up for any upcoming or completed campus events yet.
            </p>
            <Link
              to="/events"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold bg-brand-violet text-white shadow-lg hover:opacity-90 transition-opacity"
            >
              <Compass size={14} />
              <span>Browse Events Catalog</span>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
};

export default MyEvents;
