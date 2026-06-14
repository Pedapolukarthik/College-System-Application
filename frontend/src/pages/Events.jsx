import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import EventCard from '../components/EventCard';
import { EventCardSkeleton } from '../components/LoadingSkeleton';
import { Search, SlidersHorizontal, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Events = () => {
  const { isAuthenticated, user } = useContext(AuthContext);

  const [events, setEvents] = useState([]);
  const [registeredEventIds, setRegisteredEventIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filtering states
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');

  const categories = ['All', 'Technical', 'Cultural', 'Sports', 'Workshop'];
  const statuses = ['All', 'Upcoming', 'Completed'];

  useEffect(() => {
    const fetchEventsAndRegistrations = async () => {
      setLoading(true);
      setError('');
      try {
        // Fetch all events with query string filters
        const eventsResponse = await api.get('/events', {
          params: {
            search,
            category,
            status,
          },
        });
        setEvents(eventsResponse.data);

        // Fetch student registrations to tag registered events
        if (isAuthenticated && user?.role === 'student') {
          const registrationsResponse = await api.get('/registrations/my');
          const registeredIds = new Set(
            registrationsResponse.data
              .filter(reg => reg.eventId) // filter out deleted events
              .map(reg => reg.eventId._id || reg.eventId)
          );
          setRegisteredEventIds(registeredIds);
        }
      } catch (err) {
        console.error('Fetch Events Error:', err);
        setError('Could not retrieve events. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };

    // Add a slight debounce to the search input if desired, or fetch on dependency changes
    const delayDebounce = setTimeout(() => {
      fetchEventsAndRegistrations();
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [search, category, status, isAuthenticated, user]);

  return (
    <div className="min-h-screen pt-28 pb-16 bg-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Section */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="font-outfit font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Discover Campus Events
          </h1>
          <p className="mt-2 text-sm sm:text-base font-semibold text-dark-400">
            Search hackathons, festivals, basketball tournaments, and UI/UX design workshops
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="glass-panel p-6 rounded-2xl border border-white/5 mb-8 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Input */}
            <div className="relative flex-grow">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-dark-500">
                <Search size={16} />
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events by title..."
                className="glass-input pl-10 w-full px-4 py-3 rounded-xl text-sm font-semibold text-white"
              />
            </div>

            {/* Status Dropdown */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-bold uppercase tracking-wider text-dark-400 hidden sm:inline">
                Status:
              </span>
              <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
                {statuses.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatus(s)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      status === s
                        ? 'bg-brand-violet text-white shadow-lg'
                        : 'text-dark-400 hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Categories Horizontal Scroller */}
          <div className="border-t border-white/5 pt-4 flex flex-col gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-dark-400">
              <SlidersHorizontal size={12} className="text-brand-violet" />
              <span>Filter by Category:</span>
            </div>
            <div className="flex flex-wrap gap-2 mt-1">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    category === c
                      ? 'bg-brand-violet/20 border-brand-violet text-brand-violet'
                      : 'bg-white/5 border-white/5 text-dark-400 hover:text-white hover:border-white/10'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="glass-panel p-6 rounded-2xl border border-red-500/20 text-red-400 bg-red-500/5 flex items-center gap-3 mb-8">
            <AlertCircle size={20} className="shrink-0" />
            <span className="text-sm font-bold">{error}</span>
          </div>
        )}

        {/* Event Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <EventCardSkeleton key={idx} />
            ))}
          </div>
        ) : events.length > 0 ? (
          <motion.div
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {events.map((event) => (
              <EventCard
                key={event._id}
                event={event}
                isRegistered={registeredEventIds.has(event._id)}
              />
            ))}
          </motion.div>
        ) : (
          <div className="glass-panel p-16 rounded-3xl border border-white/5 text-center flex flex-col items-center justify-center">
            <AlertCircle size={40} className="text-dark-500 mb-4" />
            <h3 className="font-outfit font-bold text-xl text-white">No Events Found</h3>
            <p className="text-sm text-dark-400 font-semibold max-w-sm mt-2 leading-relaxed">
              No college events match your current search terms or filters. Try adjusting your selections.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
