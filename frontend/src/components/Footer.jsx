import React from 'react';
import { Calendar } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/5 bg-dark-950/80 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="bg-white/5 p-1.5 rounded-lg text-brand-violet">
            <Calendar size={14} />
          </div>
          <span className="font-outfit font-semibold text-sm tracking-wide text-dark-300">
            Campus<span className="text-brand-violet font-bold">Pulse</span>
          </span>
        </div>
        <p className="text-xs text-dark-500 font-medium">
          © {new Date().getFullYear()} CampusPulse Event Management. Built for academic excellence and seamless coordination.
        </p>
        <div className="flex items-center gap-4 text-xs font-semibold text-dark-400">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
