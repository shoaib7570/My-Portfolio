import React from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  Code2, 
  Database, 
  Server, 
  Cpu, 
  ArrowRight, 
  CheckCircle2, 
  Download,
  Sparkles
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

// Avatar image generated for Shoaib Raza
import avatarImage from '../assets/images/shoaib.photo.jpg';

export const Hero = ({ onOpenResume }) => {
  const { personal } = resumeData;

  const stackBadges = [
    { name: 'MongoDB', category: 'Database', color: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' },
    { name: 'Express.js', category: 'Backend', color: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300' },
    { name: 'React.js', category: 'Frontend', color: 'border-sky-500/30 bg-sky-500/10 text-sky-300' },
    { name: 'Node.js', category: 'Runtime', color: 'border-green-500/30 bg-green-500/10 text-green-300' },
    { name: 'Java & OOPs', category: 'Core Language', color: 'border-amber-500/30 bg-amber-500/10 text-amber-300' },
    { name: 'MySQL', category: 'Relational DB', color: 'border-blue-500/30 bg-blue-500/10 text-blue-300' },
    { name: 'RESTful APIs', category: 'Architecture', color: 'border-teal-500/30 bg-teal-500/10 text-teal-300' },
  ];

  return (
    <section id="hero" className="relative pt-28 pb-20 overflow-hidden bg-slate-950">
      {/* Background glow graphics */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-teal-500/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-10 left-10 w-[250px] h-[250px] bg-cyan-500/10 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Info Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Open for Full-Stack & Software Engineering Roles</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-emerald-400" />
                {personal.location}
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">{personal.name}</span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-300 flex items-center gap-2">
                <span>{personal.title}</span>
                <span className="text-emerald-400 text-sm font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-md">
                  MERN Stack Specialist
                </span>
              </h2>
            </div>

            {/* Professional Summary Pitch */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              {personal.objective}
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
                <div className="text-2xl font-bold text-emerald-400">3+</div>
                <div className="text-xs text-slate-400 font-medium">Full-Stack Projects</div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
                <div className="text-2xl font-bold text-teal-400">SLOG</div>
                <div className="text-xs text-slate-400 font-medium">Front End Intern</div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 col-span-2 sm:col-span-1">
                <div className="text-2xl font-bold text-cyan-400">B.Tech</div>
                <div className="text-xs text-slate-400 font-medium">CSE (2022-2026) • UTU</div>
              </div>
            </div>

            {/* MERN Tech Pills */}
            <div className="space-y-2 pt-2">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>Core Technical Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {stackBadges.map((badge) => (
                  <span
                    key={badge.name}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-medium border ${badge.color}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
                    {badge.name}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/25 active:scale-95"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm bg-slate-900 text-slate-300 border border-slate-800 hover:text-white hover:bg-slate-800 transition-all active:scale-95"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Links Row */}
            <div className="pt-2 flex items-center gap-4 text-slate-400 text-sm">
              <span className="text-xs text-slate-500 font-medium">Connect:</span>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
                <span className="text-xs">GitHub</span>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
                <span className="text-xs">LinkedIn</span>
              </a>

              <a
                href={personal.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                title="HackerRank Profile"
              >
                <Code2 className="w-4 h-4 text-emerald-400" />
                <span className="text-xs">HackerRank</span>
              </a>

              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
                <span className="text-xs">Email</span>
              </a>
            </div>

          </div>

          {/* Profile Card / Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              
              {/* Outer decorative glow container */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 opacity-20 blur-xl group-hover:opacity-30 transition duration-1000"></div>

              {/* Profile Card Content */}
              <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-2xl space-y-6">
                
                {/* Avatar & Header */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={avatarImage}
                      alt={personal.name}
                      className="w-20 h-20 rounded-2xl object-cover border-2 border-emerald-500/40 shadow-lg shadow-emerald-500/20"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center">
                      <CheckCircle2 className="w-3.5 h-3.5 text-slate-950" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-100">{personal.name}</h3>
                    <p className="text-xs text-emerald-400 font-medium">Dehradun, Uttarakhand, India</p>
                    <div className="flex items-center gap-2 pt-1 text-xs text-slate-400">
                      <span>UTU CSE '26</span>
                      <span>•</span>
                      <span className="text-slate-300 font-mono">CGPA 6.8</span>
                    </div>
                  </div>
                </div>

                {/* Quick Info Box */}
                <div className="space-y-2.5 p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 text-xs">
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400">Primary Specialization:</span>
                    <span className="font-semibold text-emerald-400">MERN Stack & REST APIs</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400">Internship:</span>
                    <span className="font-semibold text-slate-200">SLOG Solutions Pvt. Ltd.</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400">Latest Certification:</span>
                    <span className="font-semibold text-teal-300">Oracle GenAI Pro 2025</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400">Hackathon Honor:</span>
                    <span className="font-semibold text-cyan-300">IDEAKODE Achievement</span>
                  </div>
                </div>

                {/* Key Technical Matrix */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Full-Stack Technical Matrix
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/60 flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-sky-400 shrink-0" />
                      <div>
                        <div className="font-semibold text-slate-200">Frontend</div>
                        <div className="text-[10px] text-slate-400">React, JS, HTML/CSS</div>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/60 flex items-center gap-2">
                      <Server className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <div className="font-semibold text-slate-200">Backend</div>
                        <div className="text-[10px] text-slate-400">Node, Express, REST</div>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/60 flex items-center gap-2">
                      <Database className="w-4 h-4 text-amber-400 shrink-0" />
                      <div>
                        <div className="font-semibold text-slate-200">Databases</div>
                        <div className="text-[10px] text-slate-400">MongoDB, MySQL</div>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/60 flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-purple-400 shrink-0" />
                      <div>
                        <div className="font-semibold text-slate-200">Core Langs</div>
                        <div className="text-[10px] text-slate-400">Java, Python, OOPs</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Quick Button */}
                <a
                  href={`mailto:${personal.email}`}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center gap-2 transition-colors border border-slate-700"
                >
                  <Mail className="w-4 h-4 text-emerald-400" />
                  <span>Direct Contact: {personal.email}</span>
                </a>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
