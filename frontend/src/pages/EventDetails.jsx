import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { SpinnerOverlay } from '../components/LoadingSkeleton';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, ArrowLeft, CheckCircle2, AlertTriangle, ShieldCheck, Ticket } from 'lucide-react';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useContext(AuthContext);

  const [event, setEvent] = useState(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  useEffect(() => {
    const fetchEventDetails = async () => {
      setLoading(true);
      setError('');
      try {
        // Fetch event core details
        const eventRes = await api.get(`/events/${id}`);
        setEvent(eventRes.data);

        // Check registration status if logged in student
        if (isAuthenticated && user?.role === 'student') {
          const registrationsRes = await api.get('/registrations/my');
          const registered = registrationsRes.data.some(
            (reg) => reg.eventId && (reg.eventId._id || reg.eventId) === id
          );
          setIsRegistered(registered);
        }
      } catch (err) {
        console.error('Fetch Event Details Error:', err);
        setError(err.response?.data?.message || 'Could not fetch event details.');
      } finally {
        setLoading(false);
      }
    };

    fetchEventDetails();
  }, [id, isAuthenticated, user]);

  const handleRegister = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setActionLoading(true);
    setError('');
    setMessage('');

    try {
      await api.post('/registrations', { eventId: id });
      setIsRegistered(true);
      setMessage('Successfully registered for this event! Your ticket is confirmed.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to complete registration.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancelRegistration = async () => {
    if (!window.confirm('Are you sure you want to cancel your registration?')) {
      return;
    }

    setActionLoading(true);
    setError('');
    setMessage('');

    try {
      await api.delete(`/registrations/event/${id}`);
      setIsRegistered(false);
      setMessage('Your event registration has been successfully cancelled.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to cancel registration.');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return <SpinnerOverlay />;
  }

  if (error && !event) {
    return (
      <div className="min-h-screen pt-28 pb-16 flex items-center justify-center">
        <div className="glass-panel p-8 rounded-2xl border border-red-500/10 text-center max-w-md">
          <AlertTriangle size={32} className="text-red-500 mx-auto mb-4" />
          <h3 className="font-outfit font-bold text-lg text-white">Event Loading Failed</h3>
          <p className="text-sm text-dark-400 mt-2 font-medium">{error}</p>
          <Link to="/events" className="inline-flex items-center gap-1.5 mt-6 text-brand-violet hover:underline text-sm font-bold">
            <ArrowLeft size={14} /> Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-grid">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <Link
          to="/events"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-dark-400 hover:text-white mb-8 transition-colors group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Catalog</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Event Poster Cover */}
            <div className="aspect-video w-full rounded-3xl overflow-hidden glass-panel border border-white/5 relative shadow-xl">
              <img
                src={event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000&auto=format&fit=crop&q=80'}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-6 left-6 z-10">
                <span className="px-3.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-brand-violet/20 border border-brand-violet/30 text-brand-violet backdrop-blur-md">
                  {event.category}
                </span>
              </div>
            </div>

            {/* Event Typography */}
            <div className="glass-panel p-8 rounded-3xl border border-white/5 space-y-4">
              <h1 className="font-outfit font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                {event.title}
              </h1>

              {/* Status Indicator */}
              <div className="inline-block">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${
                    event.status === 'Completed'
                      ? 'bg-red-500/10 text-red-400 border-red-500/20'
                      : 'bg-green-500/10 text-green-400 border-green-500/20'
                  }`}
                >
                  {event.status} Event
                </span>
              </div>

              {/* Event Description */}
              <div className="pt-4 border-t border-white/5 space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-widest text-dark-400">About the Event</h3>
                <p className="text-dark-300 font-medium text-sm sm:text-base leading-relaxed whitespace-pre-line">
                  {event.description}
                </p>
              </div>
            </div>
          </div>

          {/* Registration Sidebar Card */}
          <div className="space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 space-y-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-violet/5 rounded-full blur-2xl pointer-events-none" />

              <h3 className="font-outfit font-extrabold text-xl text-white flex items-center gap-2 border-b border-white/5 pb-4">
                <Ticket size={20} className="text-brand-violet" />
                <span>Ticket Details</span>
              </h3>

              {/* Schedule Info */}
              <div className="space-y-4.5 text-sm font-semibold text-dark-300">
                <div className="flex gap-3">
                  <Calendar size={18} className="text-brand-violet shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-dark-500 font-bold uppercase tracking-wider">Date</div>
                    <div className="text-white font-bold mt-0.5">{formatDate(event.date)}</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock size={18} className="text-brand-violet shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-dark-500 font-bold uppercase tracking-wider">Time</div>
                    <div className="text-white font-bold mt-0.5">{event.time}</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <MapPin size={18} className="text-brand-cyan shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-dark-500 font-bold uppercase tracking-wider">Venue</div>
                    <div className="text-white font-bold mt-0.5 leading-relaxed">{event.venue}</div>
                  </div>
                </div>
              </div>

              {/* Alerts (Error/Message) */}
              {(error || message) && (
                <div className="pt-2">
                  {error && (
                    <div className="p-3.5 rounded-xl text-xs font-bold bg-red-500/10 border border-red-500/20 text-red-400">
                      {error}
                    </div>
                  )}
                  {message && (
                    <div className="p-3.5 rounded-xl text-xs font-bold bg-green-500/10 border border-green-500/20 text-green-400 flex items-start gap-1.5">
                      <CheckCircle2 size={14} className="shrink-0 text-green-400 mt-0.5" />
                      <span>{message}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Actions Grid */}
              <div className="pt-4 border-t border-white/5 space-y-3">
                {event.status === 'Completed' ? (
                  <button
                    disabled
                    className="w-full py-3.5 px-4 rounded-xl text-sm font-bold bg-white/5 border border-white/5 text-dark-500 cursor-not-allowed text-center"
                  >
                    Event is Completed
                  </button>
                ) : isAuthenticated ? (
                  user?.role === 'admin' ? (
                    <div className="space-y-3">
                      <Link
                        to="/admin"
                        className="w-full flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl text-sm font-bold bg-brand-cyan/15 border border-brand-cyan/25 text-brand-cyan hover:bg-brand-cyan/25 transition-all text-center"
                      >
                        <ShieldCheck size={16} />
                        <span>Manage in Admin Dashboard</span>
                      </Link>
                      <p className="text-[11px] text-center font-bold text-dark-500 uppercase tracking-wide">
                        Admins cannot register for events
                      </p>
                    </div>
                  ) : isRegistered ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl text-sm font-bold bg-green-500/10 border border-green-500/20 text-green-400">
                        <CheckCircle2 size={16} />
                        <span>Registered</span>
                      </div>
                      <button
                        onClick={handleCancelRegistration}
                        disabled={actionLoading}
                        className="w-full py-3 px-4 rounded-xl text-sm font-bold bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all cursor-pointer disabled:opacity-50"
                      >
                        {actionLoading ? 'Cancelling...' : 'Cancel Registration'}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={handleRegister}
                      disabled={actionLoading}
                      className="w-full py-3.5 px-4 rounded-xl text-sm font-bold bg-gradient-to-r from-brand-violet to-brand-blue text-white shadow-lg hover:opacity-90 transition-all cursor-pointer disabled:opacity-50"
                    >
                      {actionLoading ? 'Registering...' : 'Register for Event'}
                    </button>
                  )
                ) : (
                  <Link
                    to="/login"
                    className="w-full block py-3.5 px-4 rounded-xl text-sm font-bold bg-gradient-to-r from-brand-violet to-brand-blue text-white text-center shadow-lg hover:opacity-90 transition-all"
                  >
                    Login to Register
                  </Link>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EventDetails;
