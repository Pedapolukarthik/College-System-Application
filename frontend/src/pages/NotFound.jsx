import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-grid flex items-center justify-center pt-20 pb-12 px-4 relative overflow-hidden">
      {/* Background radial spheres */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-violet/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-md w-full relative z-10 text-center"
      >
        <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/5 shadow-2xl flex flex-col items-center">
          {/* Animated 404 text */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="font-outfit font-black text-8xl text-transparent bg-gradient-to-r from-brand-violet to-brand-cyan bg-clip-text"
          >
            404
          </motion.div>

          <h2 className="font-outfit font-extrabold text-2xl text-white mt-4 tracking-tight">
            Lost in Space
          </h2>
          <p className="mt-2 text-sm font-semibold text-dark-400 max-w-xs leading-relaxed">
            The page you are looking for has been moved, archived, or is currently unavailable.
          </p>

          <div className="mt-8 w-full border-t border-white/5 pt-6 flex flex-col gap-3">
            <Link
              to="/"
              className="w-full flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl text-sm font-bold bg-gradient-to-r from-brand-violet to-brand-blue text-white shadow-lg shadow-brand-violet/10 hover:opacity-90 transition-all"
            >
              <Home size={16} />
              <span>Go to Home Page</span>
            </Link>

            <Link
              to="/events"
              className="w-full flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl text-sm font-bold bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white transition-all"
            >
              <ArrowLeft size={16} className="text-brand-violet" />
              <span>Browse Events Catalog</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
