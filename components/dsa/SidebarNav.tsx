'use client';

import React from 'react';
import { Topic, ProblemProgress } from '@/types/dsa';
import { TOPICS } from '@/data/dsaData';
import {
  LayoutGrid,
  Type,
  Hash,
  Layers,
  ListOrdered,
  GitCommit,
  Network,
  Zap,
  Share2,
  Sparkles,
  Search,
  Target,
  RotateCcw,
  CornerUpLeft,
  Binary,
  Calculator,
  Cpu,
  GitBranch,
  Activity,
  Link,
  GitMerge,
  Maximize2,
  Server,
  Lock,
  CheckCircle2,
  Flame,
} from 'lucide-react';

interface SidebarNavProps {
  currentTopicId: string;
  onSelectTopic: (topicId: string) => void;
  completedFundamentals: Record<string, boolean>;
  problemProgress: Record<number, ProblemProgress>;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

// Icon mapping helper
const renderTopicIcon = (iconName: string) => {
  const props = { className: 'w-4 h-4' };
  switch (iconName) {
    case 'LayoutGrid': return <LayoutGrid {...props} />;
    case 'Type': return <Type {...props} />;
    case 'Hash': return <Hash {...props} />;
    case 'Layers': return <Layers {...props} />;
    case 'ListOrdered': return <ListOrdered {...props} />;
    case 'GitCommit': return <GitCommit {...props} />;
    case 'Network': return <Network {...props} />;
    case 'Zap': return <Zap {...props} />;
    case 'Share2': return <Share2 {...props} />;
    case 'Sparkles': return <Sparkles {...props} />;
    case 'Search': return <Search {...props} />;
    case 'Target': return <Target {...props} />;
    case 'RotateCcw': return <RotateCcw {...props} />;
    case 'CornerUpLeft': return <CornerUpLeft {...props} />;
    case 'Binary': return <Binary {...props} />;
    case 'Calculator': return <Calculator {...props} />;
    case 'Cpu': return <Cpu {...props} />;
    case 'GitBranch': return <GitBranch {...props} />;
    case 'Activity': return <Activity {...props} />;
    case 'Link': return <Link {...props} />;
    case 'GitMerge': return <GitMerge {...props} />;
    case 'Maximize2': return <Maximize2 {...props} />;
    case 'Server': return <Server {...props} />;
    default: return <LayoutGrid {...props} />;
  }
};

export const SidebarNav: React.FC<SidebarNavProps> = ({
  currentTopicId,
  onSelectTopic,
  completedFundamentals,
  problemProgress,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  return (
    <aside
      className={`fixed lg:sticky top-[73px] left-0 z-40 w-72 h-[calc(100vh-73px)] glass-panel bg-gray-950/90 border-r border-gray-800 flex flex-col transition-transform duration-300 ${
        isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      {/* Sidebar Header */}
      <div className="p-4 border-b border-gray-800/80 flex items-center justify-between">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-400">
          Roadmap Modules ({TOPICS.length})
        </span>
        <span className="text-[11px] text-gray-500 font-mono">507 Problems</span>
      </div>

      {/* Topics List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
        {TOPICS.map((topic) => {
          const isActive = currentTopicId === topic.id;
          const topicProblems = topic.patterns.flatMap((p) => p.problems);
          const solvedInTopic = topicProblems.filter((p) => problemProgress[p.id]?.completed).length;
          const totalInTopic = topicProblems.length;

          // Check fundamentals lock
          const allFundamentalsDone = topic.fundamentals.every((f) => completedFundamentals[f.id]);

          return (
            <button
              key={topic.id}
              onClick={() => {
                onSelectTopic(topic.id);
                if (onCloseMobile) onCloseMobile();
              }}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all text-xs font-medium group ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-900/30'
                  : 'text-gray-300 hover:bg-gray-900 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`p-1.5 rounded-lg transition-colors ${
                    isActive ? 'bg-white/10 text-white' : 'bg-gray-900 text-gray-400 group-hover:text-purple-400'
                  }`}
                >
                  {renderTopicIcon(topic.iconName)}
                </span>
                <span className="truncate">{topic.title}</span>
              </div>

              <div className="flex items-center gap-2">
                {/* Solved Badge */}
                {totalInTopic > 0 && (
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : solvedInTopic === totalInTopic && totalInTopic > 0
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-gray-900 text-gray-400 border border-gray-800'
                    }`}
                  >
                    {solvedInTopic}/{totalInTopic}
                  </span>
                )}

                {/* Lock or Check status for fundamentals */}
                {!allFundamentalsDone ? (
                  <span title="Fundamentals pending"><Lock className={`w-3 h-3 ${isActive ? 'text-white/80' : 'text-amber-400/80'}`} /></span>
                ) : (
                  <span title="Fundamentals complete"><CheckCircle2 className={`w-3 h-3 ${isActive ? 'text-white' : 'text-emerald-400'}`} /></span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Sidebar Footer Info */}
      <div className="p-4 border-t border-gray-800/80 bg-gray-950/60 text-[11px] text-gray-400 space-y-1">
        <div className="flex items-center justify-between">
          <span>Target Platform:</span>
          <span className="font-semibold text-purple-400">roadmap.sh Style</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Save Mode:</span>
          <span className="font-mono text-emerald-400">LocalStorage</span>
        </div>
      </div>
    </aside>
  );
};
