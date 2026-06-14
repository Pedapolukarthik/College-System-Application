import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import { SpinnerOverlay } from '../components/LoadingSkeleton';
import { motion } from 'framer-motion';
import {
  Calendar,
  Users,
  Ticket,
  Plus,
  Edit2,
  Trash2,
  SlidersHorizontal,
  ChevronRight,
  TrendingUp,
  X,
  Clock,
  MapPin,
  Tag,
  Image as ImageIcon,
} from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);

  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'events', 'registrations'
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create'); // 'create', 'edit'
  const [selectedEventId, setSelectedEventId] = useState(null);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [venue, setVenue] = useState('');
  const [category, setCategory] = useState('Technical');
  const [image, setImage] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, eventsRes, regsRes] = await Promise.all([
        api.get('/registrations/stats'),
        api.get('/events'),
        api.get('/registrations'),
      ]);
      
      setStats(statsRes.data);
      setEvents(eventsRes.data);
      setRegistrations(regsRes.data);
    } catch (err) {
      console.error('Fetch Admin Data Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleOpenCreateModal = () => {
    setModalMode('create');
    setSelectedEventId(null);
    setTitle('');
    setDescription('');
    setDate('');
    setTime('');
    setVenue('');
    setCategory('Technical');
    setImage('');
    setError('');
    setSuccess('');
    setModalOpen(true);
  };

  const handleOpenEditModal = (event) => {
    setModalMode('edit');
    setSelectedEventId(event._id);
    setTitle(event.title);
    setDescription(event.description);
    // Format date to YYYY-MM-DD for HTML5 date input
    const formattedDate = new Date(event.date).toISOString().split('T')[0];
    setDate(formattedDate);
    setTime(event.time);
    setVenue(event.venue);
    setCategory(event.category);
    setImage(event.image);
    setError('');
    setSuccess('');
    setModalOpen(true);
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!title || !description || !date || !time || !venue || !category) {
      setError('Please fill in all required fields.');
      return;
    }

    setActionLoading(true);
    const eventPayload = { title, description, date, time, venue, category, image };

    try {
      if (modalMode === 'create') {
        await api.post('/events', eventPayload);
        setSuccess('Event created successfully!');
      } else {
        await api.put(`/events/${selectedEventId}`, eventPayload);
        setSuccess('Event updated successfully!');
      }

      // Refresh listings
      const eventsRes = await api.get('/events');
      setEvents(eventsRes.data);
      
      const statsRes = await api.get('/registrations/stats');
      setStats(statsRes.data);

      setTimeout(() => {
        setModalOpen(false);
      }, 1000);
    } catch (err) {
      console.error('Submit Event Error:', err);
      setError(err.response?.data?.message || 'Failed to submit event details.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (!window.confirm('WARNING: Deleting this event will automatically cancel all student registrations for it. Proceed?')) {
      return;
    }

    try {
      await api.delete(`/events/${eventId}`);
      
      // Refresh listings
      const eventsRes = await api.get('/events');
      setEvents(eventsRes.data);
      
      const statsRes = await api.get('/registrations/stats');
      setStats(statsRes.data);

      const regsRes = await api.get('/registrations');
      setRegistrations(regsRes.data);
    } catch (err) {
      console.error('Delete Event Error:', err);
      alert('Failed to delete event. Try again.');
    }
  };

  const getCategoryColor = (cat) => {
    switch (cat?.toLowerCase()) {
      case 'technical':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'cultural':
        return 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20';
      case 'sports':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      case 'workshop':
        return 'bg-violet-500/10 text-violet-400 border-violet-500/20';
      default:
        return 'bg-dark-700/50 text-dark-300 border-dark-600/20';
    }
  };

  if (loading && !stats) {
    return <SpinnerOverlay />;
  }

  return (
    <div className="min-h-screen pt-[73px] bg-grid flex">
      {/* Sidebar Panel */}
      <Sidebar />

      {/* Main Container */}
      <main className="flex-grow p-6 sm:p-8 max-w-6xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="font-outfit font-extrabold text-2xl sm:text-3xl text-white">
              Admin Control Panel
            </h1>
            <p className="text-sm font-semibold text-dark-400 mt-1">
              Manage core academic scheduling, track attendees, and check activity statistics
            </p>
          </div>

          <button
            onClick={handleOpenCreateModal}
            className="w-fit flex items-center justify-center gap-1.5 py-3 px-5 rounded-xl text-xs font-bold bg-gradient-to-r from-brand-violet to-brand-blue text-white shadow-lg cursor-pointer hover:opacity-90 transition-all"
          >
            <Plus size={16} />
            <span>Create New Event</span>
          </button>
        </motion.div>

        {/* Navigation Tabs */}
        <div className="flex bg-white/5 border border-white/5 p-1 rounded-xl w-fit mb-8">
          {[
            { id: 'overview', label: 'Stats Overview' },
            { id: 'events', label: 'Events CRUD List' },
            { id: 'registrations', label: 'Registrant Audit logs' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-brand-violet text-white shadow-lg'
                  : 'text-dark-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* tab CONTENT: OVERVIEW */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden">
                <div className="absolute top-4 right-4 text-brand-violet bg-brand-violet/10 p-2 rounded-lg">
                  <Calendar size={18} />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-dark-400">Total Events</div>
                <div className="font-outfit font-extrabold text-4xl text-white mt-4">{stats?.totalEvents}</div>
                <div className="text-[11px] text-dark-500 font-bold mt-2 uppercase tracking-wide">
                  {stats?.upcomingEvents} upcoming, {stats?.completedEvents} completed
                </div>
              </div>

              <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden">
                <div className="absolute top-4 right-4 text-brand-cyan bg-brand-cyan/10 p-2 rounded-lg">
                  <Users size={18} />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-dark-400">Students Engaged</div>
                <div className="font-outfit font-extrabold text-4xl text-white mt-4">{stats?.totalStudents}</div>
                <div className="text-[11px] text-dark-500 font-bold mt-2 uppercase tracking-wide">
                  Registered student users
                </div>
              </div>

              <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden">
                <div className="absolute top-4 right-4 text-brand-fuchsia bg-brand-fuchsia/10 p-2 rounded-lg">
                  <Ticket size={18} />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-dark-400">Total Registrations</div>
                <div className="font-outfit font-extrabold text-4xl text-white mt-4">{stats?.totalRegistrations}</div>
                <div className="text-[11px] text-brand-cyan font-bold mt-2 uppercase tracking-wide">
                  Active tickets generated
                </div>
              </div>
            </div>

            {/* Popular Events */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5">
              <h3 className="font-outfit font-extrabold text-lg text-white mb-5 flex items-center gap-2">
                <TrendingUp size={18} className="text-brand-violet animate-bounce" />
                <span>Most Popular Events</span>
              </h3>
              
              {stats?.popularEvents?.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-semibold text-dark-300">
                    <thead>
                      <tr className="border-b border-white/5 text-dark-500 uppercase tracking-wider">
                        <th className="pb-3 font-bold">Event Title</th>
                        <th className="pb-3 font-bold">Category</th>
                        <th className="pb-3 font-bold">Date</th>
                        <th className="pb-3 font-bold text-center">Registrants Count</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {stats.popularEvents.map((pop, idx) => (
                        <tr key={idx} className="hover:bg-white/2 transition-colors">
                          <td className="py-3.5 text-white font-bold">{pop.event?.title}</td>
                          <td className="py-3.5">
                            <span className={`px-2 py-0.5 rounded-md text-[10px] uppercase font-bold border ${getCategoryColor(pop.event?.category)}`}>
                              {pop.event?.category}
                            </span>
                          </td>
                          <td className="py-3.5 text-dark-400">{formatDate(pop.event?.date)}</td>
                          <td className="py-3.5 text-center text-brand-cyan font-extrabold text-sm">{pop.registrationCount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-sm font-semibold text-dark-400 py-4 text-center">No registration metrics available.</p>
              )}
            </div>
          </motion.div>
        )}

        {/* tab CONTENT: EVENTS CRUD */}
        {activeTab === 'events' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 rounded-2xl border border-white/5"
          >
            <h3 className="font-outfit font-extrabold text-lg text-white mb-5">Events Repository</h3>
            
            {events.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-semibold text-dark-300">
                  <thead>
                    <tr className="border-b border-white/5 text-dark-500 uppercase tracking-wider">
                      <th className="pb-3 font-bold">Poster</th>
                      <th className="pb-3 font-bold">Event Title</th>
                      <th className="pb-3 font-bold">Category</th>
                      <th className="pb-3 font-bold">Date & Time</th>
                      <th className="pb-3 font-bold">Venue</th>
                      <th className="pb-3 font-bold text-center">Status</th>
                      <th className="pb-3 font-bold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {events.map((evt) => (
                      <tr key={evt._id} className="hover:bg-white/2 transition-colors">
                        <td className="py-3.5">
                          <img
                            src={evt.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=100&auto=format&fit=crop&q=60'}
                            alt="avatar"
                            className="w-12 h-8 rounded object-cover border border-white/5"
                          />
                        </td>
                        <td className="py-3.5 text-white font-bold truncate max-w-[150px]">{evt.title}</td>
                        <td className="py-3.5">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] uppercase font-bold border ${getCategoryColor(evt.category)}`}>
                            {evt.category}
                          </span>
                        </td>
                        <td className="py-3.5 text-dark-400">
                          <div>{formatDate(evt.date)}</div>
                          <div className="text-[10px] text-dark-500 mt-0.5">{evt.time}</div>
                        </td>
                        <td className="py-3.5 text-dark-400 truncate max-w-[120px]">{evt.venue}</td>
                        <td className="py-3.5 text-center">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] uppercase font-bold border ${
                            evt.status === 'Completed'
                              ? 'bg-dark-900/50 text-dark-500 border-white/5'
                              : 'bg-green-500/10 text-green-400 border-green-500/20'
                          }`}>
                            {evt.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => handleOpenEditModal(evt)}
                              className="p-1.5 rounded-lg text-dark-400 hover:text-brand-cyan hover:bg-white/5 transition-all cursor-pointer"
                              title="Edit Event"
                            >
                              <Edit2 size={13} />
                            </button>
                            <button
                              onClick={() => handleDeleteEvent(evt._id)}
                              className="p-1.5 rounded-lg text-dark-400 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                              title="Delete Event"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm font-semibold text-dark-400 py-4 text-center">No events created yet.</p>
            )}
          </motion.div>
        )}

        {/* tab CONTENT: REGISTRANTS */}
        {activeTab === 'registrations' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 rounded-2xl border border-white/5"
          >
            <h3 className="font-outfit font-extrabold text-lg text-white mb-5">Registrations Audit logs</h3>
            
            {registrations.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-semibold text-dark-300">
                  <thead>
                    <tr className="border-b border-white/5 text-dark-500 uppercase tracking-wider">
                      <th className="pb-3 font-bold">Student Name</th>
                      <th className="pb-3 font-bold">Student Email</th>
                      <th className="pb-3 font-bold">Registered Event</th>
                      <th className="pb-3 font-bold">Category</th>
                      <th className="pb-3 font-bold">Signed up at</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {registrations.map((reg) => (
                      <tr key={reg._id} className="hover:bg-white/2 transition-colors">
                        <td className="py-3.5 text-white font-bold flex items-center gap-2">
                          <img
                            src={reg.userId?.profileImage || `https://api.dicebear.com/7.x/initials/svg?seed=${reg.userId?.name}`}
                            alt="avatar"
                            className="w-6 h-6 rounded-full border border-white/5 object-cover"
                          />
                          <span>{reg.userId?.name || 'Deleted Student'}</span>
                        </td>
                        <td className="py-3.5 text-dark-400">{reg.userId?.email || 'N/A'}</td>
                        <td className="py-3.5 text-white font-bold truncate max-w-[150px]">{reg.eventId?.title || 'Deleted Event'}</td>
                        <td className="py-3.5">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] uppercase font-bold border ${getCategoryColor(reg.eventId?.category)}`}>
                            {reg.eventId?.category || 'N/A'}
                          </span>
                        </td>
                        <td className="py-3.5 text-dark-400">{formatDate(reg.registeredAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm font-semibold text-dark-400 py-4 text-center">No student event registrations logged yet.</p>
            )}
          </motion.div>
        )}
      </main>

      {/* CRUD Add/Edit Event MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel w-full max-w-xl rounded-3xl border border-white/5 shadow-2xl relative z-10 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h3 className="font-outfit font-extrabold text-lg text-white capitalize">
                {modalMode === 'create' ? 'Create New Event' : 'Modify Event Details'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-dark-400 hover:text-white p-1 rounded-lg hover:bg-white/5">
                <X size={16} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleModalSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              
              {/* Messages */}
              {error && (
                <div className="p-3.5 rounded-xl text-xs font-bold bg-red-500/10 border border-red-500/20 text-red-400">
                  {error}
                </div>
              )}
              {success && (
                <div className="p-3.5 rounded-xl text-xs font-bold bg-green-500/10 border border-green-500/20 text-green-400">
                  {success}
                </div>
              )}

              {/* Title */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-dark-400 mb-1.5">
                  Event Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Hackathon 2026: Code the Future"
                  className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-dark-400 mb-1.5">
                  Event Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide comprehensive details about the event, timelines, guidelines and awards..."
                  rows={4}
                  className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white"
                  required
                />
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-dark-400 mb-1.5">
                    Date <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-dark-400 mb-1.5">
                    Time <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      placeholder="09:00 AM"
                      className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Venue & Category Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-dark-400 mb-1.5">
                    Venue <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="Seminar Hall, Block A"
                    className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-dark-400 mb-1.5">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer"
                  >
                    <option value="Technical" className="bg-dark-950 text-white">Technical</option>
                    <option value="Cultural" className="bg-dark-950 text-white">Cultural</option>
                    <option value="Sports" className="bg-dark-950 text-white">Sports</option>
                    <option value="Workshop" className="bg-dark-950 text-white">Workshop</option>
                  </select>
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-dark-400 mb-1.5">
                  Poster Image URL
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-dark-500">
                    <ImageIcon size={14} />
                  </span>
                  <input
                    type="url"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-... (optional)"
                    className="glass-input pl-9 w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="pt-4 border-t border-white/5 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-white/5 text-dark-300 hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-brand-violet to-brand-blue text-white shadow-lg cursor-pointer hover:opacity-90 transition-all disabled:opacity-50"
                >
                  {actionLoading ? 'Saving...' : 'Save Event'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
