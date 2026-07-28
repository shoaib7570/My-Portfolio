import React, { useState } from 'react';
import { 
  FolderKanban, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Calendar
} from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { ProjectDemoModal } from './ProjectDemoModal';

export const getTechBadgeConfig = (tech) => {
  const normalized = tech.toLowerCase();
  if (normalized.includes('mongo')) {
    return {
      classes: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40 hover:border-emerald-400 hover:bg-emerald-900/60 shadow-sm shadow-emerald-950/50',
      dot: 'bg-emerald-400'
    };
  }
  if (normalized.includes('express')) {
    return {
      classes: 'bg-slate-800/95 text-slate-200 border-slate-600/80 hover:border-slate-400 hover:bg-slate-700/80 shadow-sm shadow-slate-950/50',
      dot: 'bg-slate-300'
    };
  }
  if (normalized.includes('react')) {
    return {
      classes: 'bg-sky-950/80 text-sky-300 border-sky-500/40 hover:border-sky-400 hover:bg-sky-900/60 shadow-sm shadow-sky-950/50',
      dot: 'bg-sky-400'
    };
  }
  if (normalized.includes('node')) {
    return {
      classes: 'bg-green-950/80 text-green-300 border-green-500/40 hover:border-green-400 hover:bg-green-900/60 shadow-sm shadow-green-950/50',
      dot: 'bg-green-400'
    };
  }
  if (normalized.includes('mysql')) {
    return {
      classes: 'bg-blue-950/80 text-blue-300 border-blue-500/40 hover:border-blue-400 hover:bg-blue-900/60 shadow-sm shadow-blue-950/50',
      dot: 'bg-blue-400'
    };
  }
  if (normalized.includes('rest') || normalized.includes('api')) {
    return {
      classes: 'bg-indigo-950/80 text-indigo-300 border-indigo-500/40 hover:border-indigo-400 hover:bg-indigo-900/60 shadow-sm shadow-indigo-950/50',
      dot: 'bg-indigo-400'
    };
  }
  if (normalized.includes('javascript') || (normalized.includes('js') && !normalized.includes('ejs'))) {
    return {
      classes: 'bg-amber-950/80 text-amber-300 border-amber-500/40 hover:border-amber-400 hover:bg-amber-900/60 shadow-sm shadow-amber-950/50',
      dot: 'bg-amber-400'
    };
  }
  if (normalized.includes('tailwind')) {
    return {
      classes: 'bg-teal-950/80 text-teal-300 border-teal-500/40 hover:border-teal-400 hover:bg-teal-900/60 shadow-sm shadow-teal-950/50',
      dot: 'bg-teal-400'
    };
  }
  if (normalized.includes('bootstrap')) {
    return {
      classes: 'bg-purple-950/80 text-purple-300 border-purple-500/40 hover:border-purple-400 hover:bg-purple-900/60 shadow-sm shadow-purple-950/50',
      dot: 'bg-purple-400'
    };
  }
  if (normalized.includes('ejs')) {
    return {
      classes: 'bg-rose-950/80 text-rose-300 border-rose-500/40 hover:border-rose-400 hover:bg-rose-900/60 shadow-sm shadow-rose-950/50',
      dot: 'bg-rose-400'
    };
  }
  return {
    classes: 'bg-slate-900 text-slate-300 border-slate-700/80 hover:border-slate-600',
    dot: 'bg-emerald-400'
  };
};

export const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeDemoProject, setActiveDemoProject] = useState(null);

  const categories = ['All', 'MERN', 'Full-Stack', 'CRUD System'];

  const filteredProjects = resumeData.projects.filter(project => {
    if (selectedCategory === 'All') return true;
    return project.category === selectedCategory || project.techStack.includes(selectedCategory);
  });

  return (
    <section id="projects" className="py-20 bg-slate-950 relative border-t border-slate-900">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <FolderKanban className="w-3.5 h-3.5" />
              <span>Project Engineering Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              Full-Stack & MERN Applications
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
              Real-world web applications designed and built by Shoaib Raza, showcasing complete frontend, backend, database schemas, and RESTful API workflows.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800 self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-3xl bg-slate-900/90 border border-slate-800/90 hover:border-emerald-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between overflow-hidden group hover:shadow-2xl hover:shadow-emerald-500/5"
            >
              <div className="p-6 space-y-5">
                
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold uppercase tracking-wider mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-emerald-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">{project.subtitle}</p>
                  </div>

                  {project.dates && (
                    <div className="text-[10px] text-slate-400 font-mono flex items-center gap-1 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 shrink-0">
                      <Calendar className="w-3 h-3 text-emerald-400" />
                      <span>{project.dates}</span>
                    </div>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Features Highlights */}
                <div className="space-y-2 pt-2 border-t border-slate-800/80">
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Core Functionalities
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {project.features.slice(0, 4).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Badges */}
                <div className="pt-2">
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Technologies
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => {
                      const badge = getTechBadgeConfig(tech);
                      return (
                        <span
                          key={tech}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-mono text-[11px] font-medium transition-all ${badge.classes}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${badge.dot} shrink-0`}></span>
                          <span>{tech}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Bottom Action Card Footer */}
              <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-950/60 flex items-center gap-2.5">
                
                <button
                  onClick={() => setActiveDemoProject(project)}
                  className="flex-1 py-2.5 px-3.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-500/20 active:scale-95"
                  title="Open Live Interactive Demo"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View Live</span>
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3.5 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700 flex items-center justify-center gap-1.5 transition-all active:scale-95"
                    title="View Source Code on GitHub"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>View Code</span>
                  </a>
                )}

              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Demo Modal Trigger */}
      <ProjectDemoModal
        project={activeDemoProject}
        onClose={() => setActiveDemoProject(null)}
      />

    </section>
  );
};
