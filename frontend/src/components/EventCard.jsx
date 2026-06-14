import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';

const EventCard = ({ event, isRegistered }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getCategoryStyles = (category) => {
    switch (category?.toLowerCase()) {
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col h-full group"
    >
      {/* Poster Image */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=60'}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Status Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider backdrop-blur-md border ${
              event.status === 'Completed'
                ? 'bg-dark-900/80 text-dark-400 border-white/5'
                : 'bg-brand-violet/20 text-brand-violet border-brand-violet/30'
            }`}
          >
            {event.status}
          </span>
        </div>

        {/* Category Tag */}
        <div className="absolute bottom-4 left-4 z-10">
          <span className={`px-2.5 py-0.5 rounded-md text-xs font-semibold uppercase tracking-wider border ${getCategoryStyles(event.category)}`}>
            {event.category}
          </span>
        </div>

        {/* Registration Mark */}
        {isRegistered && (
          <div className="absolute top-4 right-4 z-10">
            <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-green-500/85 text-white shadow-lg border border-green-500/35">
              Registered
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-outfit font-bold text-lg text-white group-hover:text-brand-violet transition-colors line-clamp-1 mb-2">
          {event.title}
        </h3>
        <p className="text-sm text-dark-400 line-clamp-2 mb-4 leading-relaxed flex-grow">
          {event.description}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-y-2.5 gap-x-2 border-t border-white/5 pt-4 mb-4 text-xs font-semibold text-dark-300">
          <div className="flex items-center gap-1.5 truncate">
            <Calendar size={13} className="text-brand-violet shrink-0" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-1.5 truncate">
            <Clock size={13} className="text-brand-violet shrink-0" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-1.5 col-span-2 truncate">
            <MapPin size={13} className="text-brand-cyan shrink-0" />
            <span>{event.venue}</span>
          </div>
        </div>

        {/* Action button */}
        <Link
          to={`/events/${event._id}`}
          className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-sm font-semibold bg-white/5 border border-white/10 hover:border-brand-violet/50 hover:bg-brand-violet/10 text-white group-hover:gap-2.5 transition-all"
        >
          <span>View Event Details</span>
          <ArrowRight size={14} className="text-brand-violet" />
        </Link>
      </div>
    </motion.div>
  );
};

export default EventCard;
