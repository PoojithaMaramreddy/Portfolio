'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Problem, ProblemProgress } from '@/types/dsa';
import { X, Save, Code, Clock, HardDrive, Star, RotateCw, CheckCircle2 } from 'lucide-react';

interface ProblemNotesModalProps {
  problem: Problem | null;
  progress: ProblemProgress | undefined;
  isOpen: boolean;
  onClose: () => void;
  onSaveNotes: (problemId: number, notes: string) => void;
  onToggleFavorite: (problemId: number) => void;
  onIncrementRevision: (problemId: number) => void;
}

export const ProblemNotesModal: React.FC<ProblemNotesModalProps> = ({
  problem,
  progress,
  isOpen,
  onClose,
  onSaveNotes,
  onToggleFavorite,
  onIncrementRevision,
}) => {
  const [notesContent, setNotesContent] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (progress?.notes) {
      setNotesContent(progress.notes);
    } else {
      setNotesContent('');
    }
  }, [problem, progress]);

  if (!isOpen || !problem) return null;

  const handleSave = () => {
    onSaveNotes(problem.id, notesContent);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const getDifficultyColor = (diff: string) => {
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

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl glass-panel bg-gray-900/90 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Top Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-800/80 bg-gray-950/40">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-md">
                Q{problem.id}
              </span>
              <h3 className="text-lg font-semibold text-white truncate max-w-md">{problem.title}</h3>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${getDifficultyColor(problem.difficulty)}`}>
                {problem.difficulty}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-3 bg-gray-950/20 border-b border-gray-800/40 text-xs text-gray-400">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 font-mono text-cyan-300">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>Time: {problem.timeComplexity}</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-indigo-300">
                <HardDrive className="w-3.5 h-3.5 text-indigo-400" />
                <span>Space: {problem.spaceComplexity}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => onToggleFavorite(problem.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all ${
                  progress?.isFavorite
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-gray-800/50 text-gray-400 border-gray-700/50 hover:text-gray-200'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${progress?.isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
                <span>{progress?.isFavorite ? 'Starred' : 'Favorite'}</span>
              </button>

              <button
                onClick={() => onIncrementRevision(problem.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-800/50 hover:bg-purple-500/20 text-gray-300 border border-gray-700/50 transition-all hover:border-purple-500/40"
              >
                <RotateCw className="w-3.5 h-3.5 text-purple-400" />
                <span>Revisions: {progress?.revisionCount || 0}</span>
              </button>
            </div>
          </div>

          {/* Notes Body Area */}
          <div className="p-6 flex-1 overflow-y-auto space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                <Code className="w-4 h-4 text-purple-400" />
                Personal Solution Notes & Key Intuition
              </label>
              <span className="text-xs text-gray-500">Supports Markdown / Code Snippets</span>
            </div>

            <textarea
              value={notesContent}
              onChange={(e) => setNotesContent(e.target.value)}
              placeholder={`Write down your key takeaway for Q${problem.id}:\n- Core pattern trick or edge case\n- Code snippet / logic walkthrough\n- Why this approach works in ${problem.timeComplexity}...`}
              className="w-full h-64 p-4 rounded-xl bg-gray-950/80 border border-gray-800 text-gray-100 font-mono text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none leading-relaxed"
            />
          </div>

          {/* Footer Action */}
          <div className="flex items-center justify-between p-4 px-6 border-t border-gray-800/80 bg-gray-950/40">
            {savedSuccess ? (
              <span className="text-xs font-medium text-emerald-400 flex items-center gap-1.5 animate-pulse">
                <CheckCircle2 className="w-4 h-4" />
                Notes saved to LocalStorage!
              </span>
            ) : (
              <span className="text-xs text-gray-500">Auto-saved on click</span>
            )}
            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-gray-400 hover:text-white transition-colors"
              >
                Close
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-xs shadow-lg shadow-purple-900/30 transition-all active:scale-95"
              >
                <Save className="w-4 h-4" />
                Save Notes
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
