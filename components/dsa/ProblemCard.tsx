'use client';

import React from 'react';
import { Problem, ProblemProgress, ProblemStatus } from '@/types/dsa';
import { Check, Star, RotateCw, FileText, ExternalLink, Clock, HardDrive, AlertCircle } from 'lucide-react';

interface ProblemCardProps {
  problem: Problem;
  progress: ProblemProgress | undefined;
  onToggleCompleted: (id: number) => void;
  onSetStatus: (id: number, status: ProblemStatus) => void;
  onIncrementRevision: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  onOpenNotes: (problem: Problem) => void;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  progress,
  onToggleCompleted,
  onSetStatus,
  onIncrementRevision,
  onToggleFavorite,
  onOpenNotes,
}) => {
  const isCompleted = progress?.completed || false;
  const isFavorite = progress?.isFavorite || false;
  const status = progress?.status || 'Not Started';
  const revisionCount = progress?.revisionCount || 0;
  const hasNotes = Boolean(progress?.notes && progress.notes.trim().length > 0);

  const getDifficultyBadge = (diff: string) => {
    switch (diff) {
      case 'Easy':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Hard':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getStatusBadge = (st: ProblemStatus) => {
    switch (st) {
      case 'Completed':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
      case 'In Progress':
        return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30';
      case 'Revision Needed':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      default:
        return 'text-gray-400 bg-gray-800/40 border-gray-700/50';
    }
  };

  const searchUrl = `https://www.google.com/search?q=leetcode+${encodeURIComponent(problem.title)}`;

  return (
    <div
      className={`group relative flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 gap-3 sm:gap-4 ${
        isCompleted
          ? 'bg-emerald-950/10 border-emerald-500/20 hover:border-emerald-500/40'
          : 'bg-gray-900/60 border-gray-800/80 hover:bg-gray-900/90 hover:border-gray-700'
      }`}
    >
      {/* Left section: Checkbox + Number + Title */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {/* Custom Checkbox */}
        <button
          onClick={() => onToggleCompleted(problem.id)}
          className={`flex-shrink-0 w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${
            isCompleted
              ? 'bg-emerald-500 border-emerald-400 text-gray-950 shadow-md shadow-emerald-500/20'
              : 'border-gray-700 hover:border-purple-400 bg-gray-950/60'
          }`}
        >
          {isCompleted && <Check className="w-4 h-4 stroke-[3]" />}
        </button>

        {/* Q Number */}
        <span className="flex-shrink-0 font-mono text-xs text-gray-400 bg-gray-950/80 border border-gray-800 px-2 py-0.5 rounded-md">
          Q{problem.id}
        </span>

        {/* Title & Leetcode link */}
        <div className="min-w-0 flex-1 flex items-center gap-2">
          <span
            className={`text-sm font-medium transition-colors truncate ${
              isCompleted ? 'text-gray-400 line-through' : 'text-gray-100 group-hover:text-purple-200'
            }`}
          >
            {problem.title}
          </span>
          <a
            href={searchUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Search problem on LeetCode / Web"
            className="flex-shrink-0 text-gray-500 hover:text-purple-400 transition-colors opacity-0 group-hover:opacity-100"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Right Section: Badges & Controls */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 self-end sm:self-auto text-xs">
        {/* Time / Space Complexity pills */}
        <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-gray-400">
          <span className="flex items-center gap-1 bg-gray-950/60 border border-gray-800/80 px-2 py-0.5 rounded-md">
            <Clock className="w-3 h-3 text-cyan-400" />
            {problem.timeComplexity}
          </span>
          <span className="flex items-center gap-1 bg-gray-950/60 border border-gray-800/80 px-2 py-0.5 rounded-md">
            <HardDrive className="w-3 h-3 text-indigo-400" />
            {problem.spaceComplexity}
          </span>
        </div>

        {/* Difficulty Badge */}
        <span className={`px-2.5 py-0.5 rounded-md font-medium border text-[11px] ${getDifficultyBadge(problem.difficulty)}`}>
          {problem.difficulty}
        </span>

        {/* Status Dropdown */}
        <select
          value={status}
          onChange={(e) => onSetStatus(problem.id, e.target.value as ProblemStatus)}
          className={`bg-gray-950/80 border px-2 py-1 rounded-md text-[11px] font-medium focus:outline-none transition-colors cursor-pointer ${getStatusBadge(
            status
          )}`}
        >
          <option value="Not Started" className="bg-gray-900 text-gray-300">Not Started</option>
          <option value="In Progress" className="bg-gray-900 text-cyan-300">In Progress</option>
          <option value="Completed" className="bg-gray-900 text-emerald-300">Completed</option>
          <option value="Revision Needed" className="bg-gray-900 text-amber-300">Revision Needed</option>
        </select>

        {/* Revision Count Button */}
        <button
          onClick={() => onIncrementRevision(problem.id)}
          title="Increment Revision Counter"
          className="flex items-center gap-1 px-2 py-1 rounded-md bg-gray-950/60 border border-gray-800 hover:border-purple-500/50 text-gray-400 hover:text-purple-300 transition-all"
        >
          <RotateCw className="w-3 h-3 text-purple-400" />
          <span className="font-mono text-[11px]">{revisionCount}</span>
        </button>

        {/* Favorite Star */}
        <button
          onClick={() => onToggleFavorite(problem.id)}
          title={isFavorite ? 'Starred' : 'Add to Favorites'}
          className={`p-1.5 rounded-md border transition-colors ${
            isFavorite
              ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
              : 'bg-gray-950/60 border-gray-800 text-gray-500 hover:text-amber-400 hover:border-gray-700'
          }`}
        >
          <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-400' : ''}`} />
        </button>

        {/* Notes Button */}
        <button
          onClick={() => onOpenNotes(problem)}
          title={hasNotes ? 'View/Edit Notes' : 'Add Solution Notes'}
          className={`flex items-center gap-1 px-2 py-1 rounded-md border transition-colors ${
            hasNotes
              ? 'bg-purple-500/20 border-purple-500/40 text-purple-300'
              : 'bg-gray-950/60 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          {hasNotes && <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />}
        </button>
      </div>
    </div>
  );
};
