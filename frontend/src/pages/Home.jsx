import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import { Calendar, Compass, Star, Award, Layers, Rocket } from 'lucide-react';

const Home = () => {
  const { isAuthenticated, user } = useContext(AuthContext);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } },
  };

  return (
    <div className="relative min-h-screen bg-grid pt-28 pb-16 overflow-hidden flex flex-col justify-center">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-violet/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Tagline Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/5 border border-white/10 text-brand-violet uppercase tracking-widest mb-6">
            <Rocket size={12} className="animate-bounce" />
            <span>Campus Event Management Redefined</span>
          </motion.div>

          {/* Premium Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-outfit font-extrabold text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-[1.1] mb-6"
          >
            Experience the{' '}
            <span className="bg-gradient-to-r from-brand-violet via-brand-blue to-brand-cyan bg-clip-text text-transparent">
              Pulse
            </span>{' '}
            of Campus Events
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-dark-300 text-base sm:text-xl font-medium max-w-2xl mx-auto leading-relaxed mb-10"
          >
            CampusPulse matches student interest with modern coordination. Search technical hackathons, cultural festivals, sports matches, and design workshops.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              to="/events"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-gradient-to-r from-brand-violet to-brand-blue text-white shadow-xl shadow-brand-violet/20 hover:shadow-brand-violet/35 hover:scale-[1.03] transition-all duration-300 text-center flex items-center justify-center gap-2"
            >
              <Compass size={18} />
              <span>Explore Events</span>
            </Link>

            {isAuthenticated ? (
              <Link
                to={user?.role === 'admin' ? '/admin' : '/dashboard'}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 transition-all text-center flex items-center justify-center gap-2"
              >
                <span>Go to Dashboard</span>
              </Link>
            ) : (
              <div className="flex w-full sm:w-auto gap-3">
                <Link
                  to="/login"
                  className="flex-1 sm:flex-initial px-6 py-4 rounded-xl text-base font-bold bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 transition-all text-center"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="flex-1 sm:flex-initial px-6 py-4 rounded-xl text-base font-bold bg-white/5 hover:bg-white/10 text-dark-300 hover:text-white border border-white/5 hover:border-white/10 transition-all text-center"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </motion.div>

          {/* Statistics Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {[
              { label: 'Active Events', count: '12+', icon: Calendar, color: 'text-brand-violet' },
              { label: 'Registered Students', count: '450+', icon: Award, color: 'text-brand-cyan' },
              { label: 'Venues Mapped', count: '8+', icon: Compass, color: 'text-brand-blue' },
              { label: 'Faculties Engaged', count: '15+', icon: Star, color: 'text-brand-fuchsia' },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="glass-panel p-5 rounded-2xl border border-white/5 text-center flex flex-col items-center justify-center"
                >
                  <div className={`p-2 rounded-lg bg-white/5 ${stat.color} mb-3`}>
                    <Icon size={16} />
                  </div>
                  <div className="font-outfit font-extrabold text-2xl text-white mb-0.5">{stat.count}</div>
                  <div className="text-xs font-semibold text-dark-400 uppercase tracking-wider">{stat.label}</div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
