'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Topic, Pattern, Problem, ProblemProgress, ProblemStatus, FilterOptions } from '@/types/dsa';
import { ProblemCard } from './ProblemCard';
import {
  BookOpen,
  CheckCircle2,
  Lock,
  Unlock,
  ChevronDown,
  ChevronUp,
  Sparkles,
  HelpCircle,
  Code2,
  Check,
  Search,
  Filter,
} from 'lucide-react';

interface TopicViewProps {
  topic: Topic;
  completedFundamentals: Record<string, boolean>;
  problemProgress: Record<number, ProblemProgress>;
  filterOptions: FilterOptions;
  onToggleFundamental: (id: string) => void;
  onToggleProblemCompleted: (id: number) => void;
  onSetStatus: (id: number, status: ProblemStatus) => void;
  onIncrementRevision: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  onOpenNotes: (problem: Problem) => void;
}

export const TopicView: React.FC<TopicViewProps> = ({
  topic,
  completedFundamentals,
  problemProgress,
  filterOptions,
  onToggleFundamental,
  onToggleProblemCompleted,
  onSetStatus,
  onIncrementRevision,
  onToggleFavorite,
  onOpenNotes,
}) => {
  const [collapsedPatterns, setCollapsedPatterns] = useState<Record<string, boolean>>({});

  const togglePatternCollapse = (patternId: string) => {
    setCollapsedPatterns((prev) => ({
      ...prev,
      [patternId]: !prev[patternId],
    }));
  };

  // Fundamentals calculations
  const totalFundamentals = topic.fundamentals.length;
  const completedFundamentalsCount = topic.fundamentals.filter((f) => completedFundamentals[f.id]).length;
  const fundamentalsPercentage = totalFundamentals > 0 ? Math.round((completedFundamentalsCount / totalFundamentals) * 100) : 100;
  const isFundamentalsUnlocked = completedFundamentalsCount === totalFundamentals;

  // Filter problems per pattern
  const filterProblem = (p: Problem) => {
    const pProg = problemProgress[p.id];
    
    // Search query filter
    if (filterOptions.search && filterOptions.search.trim().length > 0) {
      const query = filterOptions.search.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(query);
      const matchId = `q${p.id}`.includes(query) || `${p.id}`.includes(query);
      const matchComplexity = p.timeComplexity.toLowerCase().includes(query) || p.spaceComplexity.toLowerCase().includes(query);
      if (!matchTitle && !matchId && !matchComplexity) return false;
    }

    // Difficulty filter
    if (filterOptions.difficulty !== 'All' && p.difficulty !== filterOptions.difficulty) {
      return false;
    }

    // Status filter
    if (filterOptions.status !== 'All') {
      const currentStatus = pProg?.status || 'Not Started';
      if (currentStatus !== filterOptions.status) return false;
    }

    // Favorites filter
    if (filterOptions.onlyFavorites && !pProg?.isFavorite) {
      return false;
    }

    // Revision filter
    if (filterOptions.onlyRevisionNeeded && pProg?.status !== 'Revision Needed' && (!pProg?.revisionCount || pProg.revisionCount === 0)) {
      return false;
    }

    return true;
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Topic Header Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-purple-950/40 via-indigo-950/20 to-gray-900 border border-gray-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-purple-400 font-semibold">
                  DSA Topic Module
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{topic.title}</h1>
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-400 max-w-2xl leading-relaxed">{topic.description}</p>
          </div>

          {/* Unlock Status Banner */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-950/60 border border-gray-800/80">
            {isFundamentalsUnlocked ? (
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  <Unlock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block">
                    Patterns Unlocked!
                  </span>
                  <span className="text-xs text-gray-400">Fundamentals Mastered (100%)</span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider block">
                    Fundamentals Incomplete
                  </span>
                  <span className="text-xs text-gray-400">
                    Complete all prerequisites to unlock pattern mastery!
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MANDATORY FUNDAMENTALS SECTION */}
      <div className="glass-panel p-6 rounded-2xl bg-gray-900/80 border border-purple-500/30 shadow-lg relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔰</span>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                FUNDAMENTALS & PREREQUISITES
                <span className="text-xs font-mono font-normal text-purple-300 bg-purple-500/20 border border-purple-500/30 px-2 py-0.5 rounded-md">
                  {completedFundamentalsCount}/{totalFundamentals} Completed
                </span>
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Master these foundational concepts for <span className="text-purple-300 font-medium">{topic.title}</span> before attempting pattern problems.
              </p>
            </div>
          </div>

          {/* Fundamentals Progress Bar */}
          <div className="flex items-center gap-3 min-w-[200px]">
            <div className="flex-1 bg-gray-950 rounded-full h-2 overflow-hidden border border-gray-800">
              <div
                className="bg-gradient-to-r from-purple-500 to-emerald-400 h-full transition-all duration-500 ease-out"
                style={{ width: `${fundamentalsPercentage}%` }}
              />
            </div>
            <span className="font-mono text-xs text-purple-300 font-semibold">{fundamentalsPercentage}%</span>
          </div>
        </div>

        {/* Fundamentals Checklist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-5">
          {topic.fundamentals.map((item) => {
            const isDone = completedFundamentals[item.id] || false;
            return (
              <button
                key={item.id}
                onClick={() => onToggleFundamental(item.id)}
                className={`flex items-start gap-3 p-3 rounded-xl border text-left transition-all group ${
                  isDone
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300 hover:border-emerald-500/50'
                    : 'bg-gray-950/50 border-gray-800 text-gray-300 hover:bg-gray-900 hover:border-purple-500/40'
                }`}
              >
                <div
                  className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                    isDone
                      ? 'bg-emerald-500 border-emerald-400 text-gray-950'
                      : 'border-gray-700 bg-gray-900 group-hover:border-purple-400'
                  }`}
                >
                  {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <div className="flex-1 min-w-0">
                  <span className={`text-xs font-semibold block ${isDone ? 'line-through text-emerald-400/80' : 'text-gray-200'}`}>
                    {item.title}
                  </span>
                  {item.description && (
                    <span className="text-[11px] text-gray-400 block mt-0.5 line-clamp-2 leading-snug">
                      {item.description}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* PATTERNS SECTION */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            Topic Patterns & Problem Sets ({topic.patterns.length} Patterns)
          </h2>
          {!isFundamentalsUnlocked && (
            <span className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-lg flex items-center gap-1.5 font-medium">
              <Lock className="w-3.5 h-3.5" />
              Complete fundamentals above to unlock pattern status!
            </span>
          )}
        </div>

        {topic.patterns.map((pattern) => {
          const isCollapsed = collapsedPatterns[pattern.id] || false;
          const filteredProblems = pattern.problems.filter(filterProblem);

          // Calculate pattern statistics
          const patternTotal = pattern.problems.length;
          const patternSolved = pattern.problems.filter((p) => problemProgress[p.id]?.completed).length;
          const patternPercentage = patternTotal > 0 ? Math.round((patternSolved / patternTotal) * 100) : 0;

          return (
            <div
              key={pattern.id}
              className="glass-panel rounded-2xl bg-gray-900/70 border border-gray-800 shadow-md overflow-hidden transition-all"
            >
              {/* Pattern Accordion Header */}
              <div
                onClick={() => togglePatternCollapse(pattern.id)}
                className="p-5 flex items-center justify-between cursor-pointer hover:bg-gray-800/40 transition-colors border-b border-gray-800/60 select-none"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="font-mono text-xs font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-lg">
                    Pattern {pattern.id}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-white truncate">{pattern.title}</h3>
                    <p className="text-xs text-gray-400 mt-0.5 truncate hidden sm:block">
                      {pattern.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {/* Pattern Progress Bar */}
                  <div className="hidden md:flex items-center gap-3 min-w-[150px]">
                    <div className="w-24 bg-gray-950 rounded-full h-1.5 overflow-hidden border border-gray-800">
                      <div
                        className="bg-emerald-400 h-full transition-all duration-300"
                        style={{ width: `${patternPercentage}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs text-emerald-400 font-medium">
                      {patternSolved}/{patternTotal}
                    </span>
                  </div>

                  <button className="p-1.5 text-gray-400 hover:text-white rounded-lg bg-gray-950/60 border border-gray-800">
                    {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Pattern Description (mobile preview) */}
              <div className="px-5 pt-3 pb-1 text-xs text-gray-400 border-b border-gray-800/40 block sm:hidden">
                {pattern.description}
              </div>

              {/* Pattern Content Area */}
              <AnimatePresence>
                {!isCollapsed && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 sm:p-5 space-y-3 bg-gray-950/20"
                  >
                    {filteredProblems.length > 0 ? (
                      filteredProblems.map((problem) => (
                        <ProblemCard
                          key={problem.id}
                          problem={problem}
                          progress={problemProgress[problem.id]}
                          onToggleCompleted={onToggleProblemCompleted}
                          onSetStatus={onSetStatus}
                          onIncrementRevision={onIncrementRevision}
                          onToggleFavorite={onToggleFavorite}
                          onOpenNotes={onOpenNotes}
                        />
                      ))
                    ) : (
                      <div className="py-8 text-center border border-dashed border-gray-800 rounded-xl bg-gray-950/40">
                        <Search className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                        <p className="text-xs text-gray-400 font-medium">No problems match your current search/filter.</p>
                        <p className="text-[11px] text-gray-500 mt-1">Try clearing filters or search query.</p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
