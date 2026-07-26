'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GITHUB_STATS } from '@/data/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Github, Star, GitFork, Flame, Calendar, Code2, ExternalLink, Activity } from 'lucide-react';

export function GithubSection() {
  const [hoveredCell, setHoveredCell] = useState<{ day: number; count: number } | null>(null);

  // Generate 52 weeks x 7 days contribution grid simulation
  const contributionGrid = React.useMemo(() => {
    const grid: number[] = [];
    for (let i = 0; i < 364; i++) {
      // Simulate real commit distribution pattern
      const rand = Math.random();
      if (rand > 0.6) grid.push(Math.floor(Math.random() * 8) + 1);
      else if (rand > 0.45) grid.push(Math.floor(Math.random() * 4) + 1);
      else grid.push(0);
    }
    return grid;
  }, []);

  const getIntensityColor = (count: number) => {
    if (count === 0) return 'bg-gray-900 border-gray-800/60';
    if (count < 3) return 'bg-purple-950 border-purple-800/80';
    if (count < 6) return 'bg-purple-800 border-purple-700';
    return 'bg-purple-500 border-purple-400 shadow-sm shadow-purple-500/50';
  };

  return (
    <section id="github" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Section Title */}
      <div className="text-center space-y-4 mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest font-mono text-purple-400 bg-purple-950/50 px-3 py-1 rounded-full border border-purple-800/40"
        >
          Open Source & Code Activity
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
        >
          GitHub Ecosystem & Activity
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-gray-400 text-base"
        >
          Consistent code contributions, open-source repositories, analytics toolkits, and data pipeline codebases.
        </motion.p>
      </div>

      {/* Main GitHub Container */}
      <div className="space-y-8">
        {/* Profile Stats Header Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SpotlightCard className="p-8 bg-gray-950/80 border-gray-800">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 p-0.5 shadow-xl shadow-purple-500/20">
                  <img
                    src={GITHUB_STATS.avatarUrl}
                    alt={GITHUB_STATS.username}
                    className="w-full h-full object-cover rounded-[14px]"
                    onError={(e) => {
                      // Fallback avatar if offline
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold text-white">@{GITHUB_STATS.username}</h3>
                    <a
                      href={GITHUB_STATS.profileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1 text-gray-400 hover:text-white transition-colors"
                      aria-label="View on GitHub"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                  <p className="text-xs text-gray-400 font-mono mt-0.5">
                    Data Analytics & ML Open Source Developer
                  </p>
                </div>
              </div>

              {/* Stats Breakdown */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full md:w-auto text-center">
                <div className="bg-gray-900/60 p-3.5 rounded-xl border border-gray-800 min-w-[100px]">
                  <span className="text-gray-400 text-[11px] font-mono block">Public Repos</span>
                  <span className="text-xl font-bold text-white">{GITHUB_STATS.totalRepos}</span>
                </div>
                <div className="bg-gray-900/60 p-3.5 rounded-xl border border-gray-800 min-w-[100px]">
                  <span className="text-gray-400 text-[11px] font-mono block">Total Stars</span>
                  <span className="text-xl font-bold text-amber-400">{GITHUB_STATS.totalStars}</span>
                </div>
                <div className="bg-gray-900/60 p-3.5 rounded-xl border border-gray-800 min-w-[100px]">
                  <span className="text-gray-400 text-[11px] font-mono block">Year Commits</span>
                  <span className="text-xl font-bold text-purple-400">{GITHUB_STATS.totalCommits}+</span>
                </div>
                <div className="bg-gray-900/60 p-3.5 rounded-xl border border-gray-800 min-w-[100px]">
                  <span className="text-gray-400 text-[11px] font-mono block">Current Streak</span>
                  <span className="text-xl font-bold text-emerald-400 flex items-center justify-center gap-1">
                    <Flame className="w-4 h-4 text-emerald-400 animate-pulse" /> {GITHUB_STATS.currentStreak}d
                  </span>
                </div>
              </div>
            </div>

            {/* Language Bar */}
            <div className="mt-8 pt-6 border-t border-gray-800/80 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400 flex items-center gap-1.5">
                  <Code2 className="w-4 h-4 text-purple-400" /> Primary Languages Breakdown
                </span>
                <span className="text-gray-500">Based on repository volume</span>
              </div>
              <div className="h-3 w-full bg-gray-900 rounded-full overflow-hidden flex p-0.5 border border-gray-800">
                {GITHUB_STATS.languages.map((lang) => (
                  <div
                    key={lang.name}
                    style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                    className="h-full transition-all first:rounded-l-full last:rounded-r-full hover:brightness-125"
                    title={`${lang.name}: ${lang.percentage}%`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-4 text-xs">
                {GITHUB_STATS.languages.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                    <span className="text-gray-300 font-medium">{lang.name}</span>
                    <span className="text-gray-500 font-mono">({lang.percentage}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Contribution Graph Simulation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <SpotlightCard className="p-6 bg-gray-950/80 border-gray-800 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-sm text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-purple-400" /> Contribution Activity (Past Year)
              </h4>
              <span className="text-xs text-gray-400 font-mono">{GITHUB_STATS.totalCommits} contributions</span>
            </div>

            {/* Scrollable Heatmap Grid */}
            <div className="overflow-x-auto pb-2">
              <div className="inline-grid grid-rows-7 grid-flow-col gap-1 min-w-[700px]">
                {contributionGrid.map((count, idx) => (
                  <div
                    key={idx}
                    onMouseEnter={() => setHoveredCell({ day: idx + 1, count })}
                    onMouseLeave={() => setHoveredCell(null)}
                    className={`w-3 h-3 rounded-[3px] border transition-transform hover:scale-125 ${getIntensityColor(
                      count
                    )}`}
                  />
                ))}
              </div>
            </div>

            {/* Legend & Tooltip */}
            <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-800/60 font-mono">
              <div>
                {hoveredCell ? (
                  <span className="text-purple-300">
                    Day {hoveredCell.day}: {hoveredCell.count} contribution{hoveredCell.count !== 1 ? 's' : ''}
                  </span>
                ) : (
                  <span>Hover over squares for daily contribution activity</span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <span className="w-2.5 h-2.5 rounded-[2px] bg-gray-900 border border-gray-800" />
                <span className="w-2.5 h-2.5 rounded-[2px] bg-purple-950 border border-purple-800" />
                <span className="w-2.5 h-2.5 rounded-[2px] bg-purple-800" />
                <span className="w-2.5 h-2.5 rounded-[2px] bg-purple-500" />
                <span>More</span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Pinned Repositories Grid */}
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-white flex items-center gap-2">
            <Github className="w-5 h-5 text-purple-400" /> Pinned Repositories
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GITHUB_STATS.pinnedRepos.map((repo, idx) => (
              <motion.div
                key={repo.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <SpotlightCard className="h-full p-6 bg-gray-900/50 hover:bg-gray-900/90 border-gray-800 hover:border-purple-500/40 flex flex-col justify-between group">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold text-base text-white group-hover:text-purple-300 transition-colors flex items-center gap-1.5"
                      >
                        <span>{repo.name}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-purple-400" />
                      </a>
                      <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-gray-800 text-gray-300 border border-gray-700">
                        {repo.language}
                      </span>
                    </div>

                    <p className="text-xs text-gray-400 leading-relaxed">{repo.description}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {repo.topics.map((topic) => (
                        <span
                          key={topic}
                          className="px-2 py-0.5 text-[10px] font-mono rounded bg-purple-950/40 border border-purple-800/40 text-purple-300"
                        >
                          #{topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-800/60 flex items-center justify-between text-xs text-gray-500 font-mono">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 hover:text-amber-400">
                        <Star className="w-3.5 h-3.5 text-amber-400" /> {repo.stars}
                      </span>
                      <span className="flex items-center gap-1 hover:text-purple-400">
                        <GitFork className="w-3.5 h-3.5 text-purple-400" /> {repo.forks}
                      </span>
                    </div>
                    <span>Updated {repo.updatedAt}</span>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
