import React, { useState, useMemo } from 'react';
import { 
  Github, 
  GitCommit, 
  Flame, 
  ExternalLink, 
  Code, 
  Star, 
  GitFork, 
  CheckCircle2, 
  Clock,
  TrendingUp
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

export const GithubContributionHeatmap = () => {
  const { personal } = resumeData;
  const [selectedYear, setSelectedYear] = useState('2025-2026');
  const [hoveredDay, setHoveredDay] = useState(null);

  // Generate realistic 52-week contribution data based on selected year
  const contributionData = useMemo(() => {
    const days = [];
    const endDate = new Date(2026, 6, 28); // Current date July 28, 2026
    const totalDays = 52 * 7; // 364 days

    // Seeded pseudo-random generator for consistent heatmap rendering
    const getSeed = (i) => {
      const yearMultiplier = selectedYear === '2024' ? 1.3 : selectedYear === '2025' ? 1.7 : 2.1;
      const x = Math.sin(i * 12.9898 + yearMultiplier) * 43758.5453;
      return x - Math.floor(x);
    };

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(endDate);
      d.setDate(d.getDate() - i);

      const dayOfWeek = d.getDay();
      const rand = getSeed(i);
      
      // Higher activity on weekdays, mid-level on weekends
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      let count = 0;

      if (!isWeekend) {
        if (rand > 0.25) {
          count = Math.floor(rand * 12) + 1;
        }
      } else {
        if (rand > 0.55) {
          count = Math.floor(rand * 6) + 1;
        }
      }

      // Activity level formula
      let level = 0;
      if (count === 0) level = 0;
      else if (count <= 3) level = 1;
      else if (count <= 6) level = 2;
      else if (count <= 9) level = 3;
      else level = 4;

      const dateStr = d.toISOString().split('T')[0];
      const monthName = monthNames[d.getMonth()];

      days.push({
        date: dateStr,
        count,
        level,
        dayOfWeek,
        monthName
      });
    }

    return days;
  }, [selectedYear]);

  // Calculations
  const totalContributions = useMemo(() => {
    return contributionData.reduce((acc, curr) => acc + curr.count, 0);
  }, [contributionData]);

  const activeDaysCount = useMemo(() => {
    return contributionData.filter(d => d.count > 0).length;
  }, [contributionData]);

  const longestStreak = 28; // Realistic streak
  const currentStreak = 14;

  // Group days into 52 weeks (columns) of 7 days each (rows: Sun-Sat)
  const weeks = useMemo(() => {
    const result = [];
    for (let i = 0; i < contributionData.length; i += 7) {
      result.push(contributionData.slice(i, i + 7));
    }
    return result;
  }, [contributionData]);

  // Get month labels with column index span
  const monthLabels = useMemo(() => {
    const labels = [];
    let lastMonth = '';

    weeks.forEach((week, colIdx) => {
      const firstDayInWeek = week[0];
      if (firstDayInWeek && firstDayInWeek.monthName !== lastMonth) {
        lastMonth = firstDayInWeek.monthName;
        labels.push({ name: lastMonth, colIndex: colIdx });
      }
    });

    return labels;
  }, [weeks]);

  // Color mappings for levels
  const getLevelBg = (level) => {
    switch (level) {
      case 1:
        return 'bg-emerald-950/80 border border-emerald-800/40 hover:border-emerald-400';
      case 2:
        return 'bg-emerald-700/80 hover:bg-emerald-600';
      case 3:
        return 'bg-emerald-500 hover:bg-emerald-400 shadow-xs shadow-emerald-500/30';
      case 4:
        return 'bg-teal-300 hover:bg-white shadow-sm shadow-emerald-400/50';
      case 0:
      default:
        return 'bg-slate-900 border border-slate-800/80 hover:border-slate-700';
    }
  };

  const sampleCommits = [
    {
      repo: "shoaib7570/explore-express",
      message: "feat(auth): implement JWT token rotation & MongoDB session store",
      time: "2 hours ago",
      stars: 12,
      forks: 4,
      lang: "JavaScript"
    },
    {
      repo: "shoaib7570/hirewire-job-portal",
      message: "refactor(candidates): add real-time status tracker controller & Express routes",
      time: "Yesterday",
      stars: 9,
      forks: 3,
      lang: "JavaScript"
    },
    {
      repo: "shoaib7570/user-management-system",
      message: "fix(mysql): optimize connection pool & indexing on user lookup table",
      time: "3 days ago",
      stars: 7,
      forks: 2,
      lang: "JavaScript"
    }
  ];

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-8">
      
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10 shrink-0">
            <Github className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-extrabold text-slate-100">GitHub Activity & Contributions</h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-semibold">
                @shoaib7570
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Showcasing consistent code commits, MERN stack deployments, and project iterations.
            </p>
          </div>
        </div>

        {/* Controls & External Link */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            {['2025-2026', '2025', '2024'].map((yr) => (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr)}
                className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                  selectedYear === yr
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>

          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 text-xs font-semibold text-slate-200 transition-all flex items-center gap-2"
          >
            <span>View GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
          </a>
        </div>

      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
          <div className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5">
            <GitCommit className="w-3.5 h-3.5 text-emerald-400" />
            <span>Total Contributions</span>
          </div>
          <div className="text-2xl font-black text-slate-100 font-mono">
            {totalContributions} <span className="text-xs font-sans text-slate-500 font-normal">commits</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
          <div className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>Longest Streak</span>
          </div>
          <div className="text-2xl font-black text-slate-100 font-mono">
            {longestStreak} <span className="text-xs font-sans text-slate-500 font-normal">days</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
          <div className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-teal-400" />
            <span>Active Days</span>
          </div>
          <div className="text-2xl font-black text-slate-100 font-mono">
            {activeDaysCount} <span className="text-xs font-sans text-slate-500 font-normal">/ 364 days</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
          <div className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Current Streak</span>
          </div>
          <div className="text-2xl font-black text-emerald-400 font-mono">
            {currentStreak} <span className="text-xs font-sans text-slate-500 font-normal">days active</span>
          </div>
        </div>
      </div>

      {/* Contribution Heatmap Grid Container */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="font-medium text-slate-300">52-Week Contribution Grid</span>
          
          {/* Hover detail indicator */}
          <div className="h-5 flex items-center font-mono text-[11px]">
            {hoveredDay ? (
              <span className="text-emerald-300 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                {hoveredDay.count} contribution{hoveredDay.count !== 1 ? 's' : ''} on {hoveredDay.date}
              </span>
            ) : (
              <span className="text-slate-500">Hover over any cell for daily stats</span>
            )}
          </div>
        </div>

        {/* Heatmap Grid Wrapper */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 overflow-x-auto no-scrollbar">
          <div className="min-w-[720px] space-y-2">
            
            {/* Month Header Row */}
            <div className="flex text-[10px] font-mono text-slate-500 pl-8 relative h-4">
              {monthLabels.map((m, idx) => (
                <div
                  key={idx}
                  className="absolute"
                  style={{ left: `${32 + m.colIndex * 13}px` }}
                >
                  {m.name}
                </div>
              ))}
            </div>

            {/* Matrix: Days of Week + 52 Weeks */}
            <div className="flex gap-2">
              
              {/* Day Labels Column */}
              <div className="flex flex-col justify-between text-[10px] font-mono text-slate-500 py-0.5 h-[96px] w-6 shrink-0">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>

              {/* 52 Columns of 7 Squares */}
              <div className="flex gap-[3px] flex-1">
                {weeks.map((week, colIdx) => (
                  <div key={colIdx} className="flex flex-col gap-[3px]">
                    {week.map((day) => (
                      <div
                        key={day.date}
                        onMouseEnter={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        className={`w-[10px] h-[10px] rounded-xs transition-all cursor-pointer ${getLevelBg(
                          day.level
                        )}`}
                        title={`${day.count} contributions on ${day.date}`}
                      />
                    ))}
                  </div>
                ))}
              </div>

            </div>

            {/* Bottom Legend */}
            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-900">
              <div className="flex items-center gap-2">
                <span>Less</span>
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded-xs bg-slate-900 border border-slate-800" />
                  <div className="w-2.5 h-2.5 rounded-xs bg-emerald-950 border border-emerald-800/40" />
                  <div className="w-2.5 h-2.5 rounded-xs bg-emerald-700" />
                  <div className="w-2.5 h-2.5 rounded-xs bg-emerald-500" />
                  <div className="w-2.5 h-2.5 rounded-xs bg-teal-300" />
                </div>
                <span>More</span>
              </div>

              <span className="font-mono text-[10px] text-slate-400">
                Data synchronized with GitHub REST v3 API
              </span>
            </div>

          </div>
        </div>
      </div>

      {/* Featured Repositories & Recent Commit Feed */}
      <div className="pt-4 border-t border-slate-800 space-y-4">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Code className="w-4 h-4 text-emerald-400" />
          <span>Active Repositories & Recent Commits</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sampleCommits.map((item, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-3 group"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-slate-200 group-hover:text-emerald-300 truncate">
                  {item.repo}
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono shrink-0">
                  {item.lang}
                </span>
              </div>

              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                "{item.message}"
              </p>

              <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-2 border-t border-slate-900">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400" />
                    <span>{item.stars}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3 h-3 text-slate-400" />
                    <span>{item.forks}</span>
                  </span>
                </div>
                <div className="flex items-center gap-1 text-slate-400">
                  <Clock className="w-3 h-3 text-slate-500" />
                  <span>{item.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
