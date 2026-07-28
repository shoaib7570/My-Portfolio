import React, { useState } from 'react';
import { 
  Wrench, 
  Award, 
  ShieldCheck, 
  Code2, 
  Cpu, 
  Trophy, 
  ExternalLink, 
  CheckCircle2, 
  Globe, 
  Layout, 
  Terminal
} from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { GithubContributionHeatmap } from './GithubContributionHeatmap';

export const SkillsCertifications = () => {
  const { skillCategories, softSkills, certifications, awards, personal } = resumeData;
  const [activeCategoryTab, setActiveCategoryTab] = useState(0);

  return (
    <section id="skills" className="py-20 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <Wrench className="w-3.5 h-3.5" />
            <span>Technical Capabilities & Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Skills, Certifications & Achievements
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Verified expertise in full-stack web engineering, data structures, cloud infrastructure, and hackathon honors.
          </p>
        </div>

        {/* 1. SKILLS SECTION */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-emerald-400" />
              <span>Technical Skills Breakdown</span>
            </h3>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
              {skillCategories.map((cat, idx) => (
                <button
                  key={cat.title}
                  onClick={() => setActiveCategoryTab(idx)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeCategoryTab === idx
                      ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          {/* Active Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skillCategories[activeCategoryTab].skills.map((skill) => (
              <div
                key={skill.name}
                className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-100 text-sm">{skill.name}</span>
                  <span className="font-mono text-emerald-400 font-bold">{skill.level}%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>

                {skill.description && (
                  <p className="text-xs text-slate-400">{skill.description}</p>
                )}
              </div>
            ))}
          </div>

          {/* Soft Skills & Problem Solving Bar */}
          <div className="mt-8 p-6 rounded-3xl bg-slate-900/80 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider text-[11px]">
                Soft Skills & Professional Competencies
              </h4>
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                {softSkills.map((ss) => (
                  <span
                    key={ss}
                    className="px-3 py-1 rounded-xl bg-slate-950 text-slate-300 border border-slate-800 text-xs font-medium flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{ss}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* HackerRank Badge */}
            <a
              href={personal.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/30 hover:border-emerald-400 text-xs flex items-center gap-3 shrink-0 group transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-slate-100 group-hover:text-emerald-300 flex items-center gap-1">
                  <span>HackerRank Profile</span>
                  <ExternalLink className="w-3 h-3 text-emerald-400" />
                </div>
                <div className="text-[11px] text-slate-400">rshoaib869 • Problem Solving & Java</div>
              </div>
            </a>
          </div>
        </div>

        {/* 2. GITHUB CONTRIBUTION ACTIVITY HEATMAP */}
        <div className="mb-20">
          <GithubContributionHeatmap />
        </div>

        {/* 3. HACKATHON AWARD FEATURE */}
        <div className="mb-20">
          <div className="p-8 rounded-3xl bg-gradient-to-br from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none text-amber-400">
              <Trophy className="w-48 h-48" />
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span>KodeKalesh Hackathon Award Winner</span>
                </div>

                <h3 className="text-2xl font-extrabold text-slate-100">
                  {awards[0].title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {awards[0].description}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
                  <span className="font-semibold text-slate-200">Organization: {awards[0].organization}</span>
                  <span>•</span>
                  <span>Event: {awards[0].event}</span>
                  <span>•</span>
                  <span className="font-mono text-amber-400 font-bold">{awards[0].date}</span>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-end">
                <div className="p-5 rounded-2xl bg-slate-950/80 border border-amber-500/20 text-center space-y-2 w-full max-w-xs">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto shadow-lg shadow-amber-500/10">
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-bold text-slate-100">IDEAKODE Honor</div>
                  <div className="text-[11px] text-slate-400">Top Performance & Contribution</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. CERTIFICATIONS & TRAINING GRID */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <h3 className="text-xl font-bold text-slate-100">Verified Certifications & Training</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all duration-300 shadow-xl space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
                      {cert.issuer}
                    </span>
                    <h4 className="text-base font-bold text-slate-100 leading-snug">
                      {cert.title}
                    </h4>
                  </div>
                  <Award className="w-6 h-6 text-emerald-400 shrink-0" />
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {cert.description}
                </p>

                {cert.skillsCovered && (
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                    {cert.skillsCovered.map((sc) => (
                      <span
                        key={sc}
                        className="px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800 text-[10px] font-mono"
                      >
                        {sc}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
