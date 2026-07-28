import React from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  MapPin, 
  CheckCircle2, 
  Building2, 
  Award, 
  BookOpen
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

export const ExperienceEducation = () => {
  const { experiences, education } = resumeData;

  return (
    <section id="experience" className="py-20 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Path & Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Work Experience & Education
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Hands-on front-end software development internship combined with a solid academic foundation in Computer Science Engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Experience Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-100">Professional Work Experience</h3>
                <p className="text-xs text-slate-400">Internships & Industry Collaborations</p>
              </div>
            </div>

            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all duration-300 shadow-xl space-y-5"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-lg font-bold text-slate-100">{exp.role}</h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-emerald-400 mt-0.5">{exp.company}</p>
                  </div>

                  <div className="text-xs text-slate-400 flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Key Achievements Bullet points */}
                <div className="space-y-3 text-xs text-slate-300">
                  <div className="font-semibold text-slate-200 uppercase tracking-wider text-[11px]">
                    Key Responsibilities & Deliverables:
                  </div>
                  <ul className="space-y-2">
                    {exp.points.map((pt, index) => (
                      <li key={index} className="flex items-start gap-2.5 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Badges */}
                <div className="pt-2">
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Tools & Technologies Utilized:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-300 border border-slate-800 text-[11px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-100">Academic Background</h3>
                <p className="text-xs text-slate-400">Engineering Degree & Honors</p>
              </div>
            </div>

            {education.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5 shadow-xl"
              >
                <div className="border-b border-slate-800 pb-4 space-y-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20 text-[10px] font-bold">
                    {edu.period}
                  </span>
                  <h4 className="text-base font-bold text-slate-100 leading-snug">
                    {edu.degree}
                  </h4>
                  <p className="text-xs font-semibold text-teal-400">{edu.institution}</p>
                  <p className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    <span>{edu.location}</span>
                  </p>
                </div>

                {/* CGPA Badge */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-400">Cumulative Grade Point Average</div>
                    <div className="text-xl font-extrabold text-emerald-400 font-mono">
                      CGPA: {edu.cgpa}
                    </div>
                  </div>
                  <Award className="w-8 h-8 text-emerald-400 opacity-80" />
                </div>

                {/* Key Coursework */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-teal-400" />
                    <span>Core Coursework & Specializations</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {edu.highlights.map((hl, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
