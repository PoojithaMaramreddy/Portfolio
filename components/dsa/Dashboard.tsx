'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserProgressData } from '@/types/dsa';
import { TOPICS } from '@/data/dsaData';
import {
  Trophy,
  Target,
  CheckCircle2,
  ListTodo,
  Flame,
  BarChart3,
  Calendar,
  Layers,
  Sparkles,
  TrendingUp,
  Edit2,
  Check,
  RotateCw,
  BookOpen,
} from 'lucide-react';

interface DashboardProps {
  progress: UserProgressData;
  stats: {
    totalProblemsCount: number;
    solvedProblemsCount: number;
    remainingProblemsCount: number;
    overallProgressPercentage: number;
    topicsCompletedCount: number;
    totalTopicsCount: number;
    patternsCompletedCount: number;
    totalPatternsCount: number;
    easy: { solved: number; total: number };
    medium: { solved: number; total: number };
    hard: { solved: number; total: number };
    revisionNeededCount: number;
  };
  onUpdateGoal: (goal: string) => void;
  onSelectTopic: (topicId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  progress,
  stats,
  onUpdateGoal,
  onSelectTopic,
}) => {
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState(progress.currentGoal);

  const currentTopicObj = TOPICS.find((t) => t.id === progress.currentTopicId) || TOPICS[0];
  const currentPatternObj = currentTopicObj.patterns.find((p) => p.id === progress.currentPatternId) || currentTopicObj.patterns[0];

  const handleGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateGoal(goalInput);
    setIsEditingGoal(false);
  };

  // Generate last 7 days for weekly activity visualization
  const today = new Date();
  const pastDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const isoDate = d.toISOString().split('T')[0];
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    const count = progress.activityLogs[isoDate] || 0;
    return { isoDate, dayName, count };
  });

  // Calculate monthly stats (current month)
  const currentMonthPrefix = today.toISOString().slice(0, 7); // YYYY-MM
  const monthlySolvedCount = Object.entries(progress.activityLogs)
    .filter(([date]) => date.startsWith(currentMonthPrefix))
    .reduce((acc, [_, count]) => acc + count, 0);

  return (
    <div className="space-y-6 pb-6">
      {/* Top Banner: Hero Welcome & Streak */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-gray-950 border border-purple-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full uppercase tracking-wider font-semibold">
                Personal Mastery Workspace
              </span>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full flex items-center gap-1 font-medium">
                <Sparkles className="w-3 h-3" /> Live Progress
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
              DSA Learning Command Center
            </h1>
            <p className="text-sm text-gray-300 mt-2 max-w-xl leading-relaxed">
              Track concept prerequisites, pattern strategies, and 500+ LeetCode problems in structured order.
            </p>
          </div>

          {/* Learning Streak Card */}
          <div className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-gray-950/80 border border-amber-500/30 shadow-lg min-w-[220px]">
            <div className="p-3.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 animate-pulse">
              <Flame className="w-7 h-7" />
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono block">
                {progress.streakCount} Day{progress.streakCount !== 1 ? 's' : ''}
              </span>
              <span className="text-xs text-gray-400 font-medium">Active Learning Streak</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Overall Progress */}
        <div className="glass-panel p-5 rounded-2xl bg-gray-900/80 border border-gray-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Overall Progress</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Trophy className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-white font-mono">{stats.overallProgressPercentage}%</span>
              <span className="text-xs text-gray-400 font-mono">
                {stats.solvedProblemsCount}/{stats.totalProblemsCount}
              </span>
            </div>
            <div className="w-full bg-gray-950 rounded-full h-2 mt-3 overflow-hidden border border-gray-800">
              <div
                className="bg-gradient-to-r from-purple-500 to-emerald-400 h-full transition-all duration-500"
                style={{ width: `${stats.overallProgressPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Topics Completed */}
        <div className="glass-panel p-5 rounded-2xl bg-gray-900/80 border border-gray-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Topics Completed</span>
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-white font-mono">{stats.topicsCompletedCount}</span>
              <span className="text-xs text-gray-400 font-mono">out of {stats.totalTopicsCount}</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Prerequisites + Problems done</p>
          </div>
        </div>

        {/* Patterns Completed */}
        <div className="glass-panel p-5 rounded-2xl bg-gray-900/80 border border-gray-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Patterns Completed</span>
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-white font-mono">{stats.patternsCompletedCount}</span>
              <span className="text-xs text-gray-400 font-mono">out of {stats.totalPatternsCount}</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">100% solved pattern sets</p>
          </div>
        </div>

        {/* Problems Remaining */}
        <div className="glass-panel p-5 rounded-2xl bg-gray-900/80 border border-gray-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Problems Remaining</span>
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <ListTodo className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-white font-mono">{stats.remainingProblemsCount}</span>
              <span className="text-xs font-mono text-emerald-400">{stats.solvedProblemsCount} Solved</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Target completion: 507</p>
          </div>
        </div>
      </div>

      {/* Current Focus & Active Goal Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Current Active Focus Card */}
        <div className="glass-panel p-6 rounded-2xl bg-gray-900/70 border border-gray-800 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-purple-400 flex items-center gap-2">
            <Target className="w-4 h-4" /> Current Active Focus
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-gray-950/70 border border-gray-800/80">
              <span className="text-xs text-gray-500 uppercase font-mono block">Current Topic</span>
              <span className="text-base font-bold text-white block mt-1">{currentTopicObj.title}</span>
              <button
                onClick={() => onSelectTopic(currentTopicObj.id)}
                className="text-xs text-purple-400 hover:text-purple-300 font-medium mt-2 block"
              >
                Jump to Topic →
              </button>
            </div>

            <div className="p-4 rounded-xl bg-gray-950/70 border border-gray-800/80">
              <span className="text-xs text-gray-500 uppercase font-mono block">Current Pattern</span>
              <span className="text-base font-bold text-white block mt-1">{currentPatternObj?.title || 'Pattern 1.1'}</span>
              <span className="text-xs text-gray-400 block mt-2">Pattern ID: {currentPatternObj?.id || '1.1'}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/20 text-purple-300">
                <RotateCw className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs text-gray-400 block">Flagged For Revision</span>
                <span className="text-sm font-bold text-purple-200">{stats.revisionNeededCount} Problems Marked</span>
              </div>
            </div>
          </div>
        </div>

        {/* Current Goal Box (Editable) */}
        <div className="glass-panel p-6 rounded-2xl bg-gray-900/70 border border-gray-800 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Current Weekly Target
            </h3>
            {!isEditingGoal && (
              <button
                onClick={() => setIsEditingGoal(true)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
                title="Edit Goal"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {isEditingGoal ? (
            <form onSubmit={handleGoalSubmit} className="space-y-3">
              <input
                type="text"
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                placeholder="Enter your current DSA goal..."
                className="w-full p-3 rounded-xl bg-gray-950 border border-purple-500/50 text-white text-sm focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditingGoal(false)}
                  className="px-3 py-1.5 text-xs text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-500"
                >
                  <Check className="w-3.5 h-3.5" /> Save Goal
                </button>
              </div>
            </form>
          ) : (
            <div className="p-4 rounded-xl bg-gray-950/80 border border-gray-800">
              <p className="text-base font-semibold text-gray-100 italic">"{progress.currentGoal}"</p>
              <p className="text-xs text-gray-500 mt-2 font-mono">Consistently solve & revise every single day!</p>
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-gray-800/60">
            <span>Monthly Activity:</span>
            <span className="font-mono text-emerald-400 font-bold">{monthlySolvedCount} Problems Solved This Month</span>
          </div>
        </div>
      </div>

      {/* Difficulty Breakdown & Activity Log */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Difficulty Statistics */}
        <div className="glass-panel p-6 rounded-2xl bg-gray-900/70 border border-gray-800 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
            <BarChart3 className="w-4 h-4" /> Difficulty Statistics
          </h3>

          <div className="space-y-4 pt-1">
            {/* Easy */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> Easy
                </span>
                <span className="font-mono text-gray-400">
                  {stats.easy.solved} / {stats.easy.total} (
                  {stats.easy.total > 0 ? Math.round((stats.easy.solved / stats.easy.total) * 100) : 0}%)
                </span>
              </div>
              <div className="w-full bg-gray-950 rounded-full h-2 overflow-hidden border border-gray-800">
                <div
                  className="bg-emerald-500 h-full transition-all duration-500"
                  style={{ width: `${stats.easy.total > 0 ? (stats.easy.solved / stats.easy.total) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Medium */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-amber-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" /> Medium
                </span>
                <span className="font-mono text-gray-400">
                  {stats.medium.solved} / {stats.medium.total} (
                  {stats.medium.total > 0 ? Math.round((stats.medium.solved / stats.medium.total) * 100) : 0}%)
                </span>
              </div>
              <div className="w-full bg-gray-950 rounded-full h-2 overflow-hidden border border-gray-800">
                <div
                  className="bg-amber-500 h-full transition-all duration-500"
                  style={{ width: `${stats.medium.total > 0 ? (stats.medium.solved / stats.medium.total) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Hard */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-rose-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-400" /> Hard
                </span>
                <span className="font-mono text-gray-400">
                  {stats.hard.solved} / {stats.hard.total} (
                  {stats.hard.total > 0 ? Math.round((stats.hard.solved / stats.hard.total) * 100) : 0}%)
                </span>
              </div>
              <div className="w-full bg-gray-950 rounded-full h-2 overflow-hidden border border-gray-800">
                <div
                  className="bg-rose-500 h-full transition-all duration-500"
                  style={{ width: `${stats.hard.total > 0 ? (stats.hard.solved / stats.hard.total) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Activity Grid */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl bg-gray-900/70 border border-gray-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-purple-400 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Weekly Consistency Log
            </h3>
            <span className="text-xs text-gray-500 font-mono">Last 7 Days</span>
          </div>

          <div className="grid grid-cols-7 gap-2 sm:gap-3 pt-2">
            {pastDays.map((day) => (
              <div
                key={day.isoDate}
                className={`p-3 rounded-xl border flex flex-col items-center justify-between transition-all ${
                  day.count > 0
                    ? 'bg-purple-950/40 border-purple-500/40 text-purple-300'
                    : 'bg-gray-950/50 border-gray-800 text-gray-500'
                }`}
              >
                <span className="text-[11px] font-mono font-medium">{day.dayName}</span>
                <span
                  className={`text-lg font-extrabold my-1 font-mono ${
                    day.count > 0 ? 'text-emerald-400' : 'text-gray-600'
                  }`}
                >
                  {day.count}
                </span>
                <span className="text-[10px] text-gray-400">Solved</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
