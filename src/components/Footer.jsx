import React from 'react';
import { ArrowUp } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export const Footer = () => {
  const { personal } = resumeData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900">
          
          {/* Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-slate-950 font-bold text-lg">
              SR
            </div>
            <div>
              <div className="font-bold text-slate-100 text-base">{personal.name}</div>
              <p className="text-xs text-emerald-400">Full-Stack MERN Developer & Software Engineer</p>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center gap-6 text-slate-300 font-medium">
            <a href="#hero" className="hover:text-emerald-400 transition-colors">Overview</a>
            <a href="#mern-architecture" className="hover:text-emerald-400 transition-colors">MERN Stack</a>
            <a href="#projects" className="hover:text-emerald-400 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-emerald-400 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-emerald-400 transition-colors">Skills & Awards</a>
            <a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-emerald-500/40 transition-all flex items-center gap-2"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4 text-emerald-400" />
            <span>Top</span>
          </button>

        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <p>© {new Date().getFullYear()} Shoaib Raza. Built with React.js, Express.js, Node.js, MongoDB & Tailwind CSS.</p>

          <div className="flex items-center gap-4 text-slate-400">
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">GitHub</a>
            <span>•</span>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">LinkedIn</a>
            <span>•</span>
            <a href={personal.hackerrank} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">HackerRank</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
