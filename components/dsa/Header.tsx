'use client';

import React, { useRef } from 'react';
import { FilterOptions, Difficulty, ProblemStatus } from '@/types/dsa';
import {
  Search,
  Filter,
  Download,
  Upload,
  RotateCcw,
  Star,
  BookOpen,
  LayoutDashboard,
  Menu,
  X,
  Sparkles,
  Flame,
} from 'lucide-react';

interface HeaderProps {
  filterOptions: FilterOptions;
  onUpdateFilter: (updated: Partial<FilterOptions>) => void;
  activeTab: 'dashboard' | 'roadmap';
  onTabChange: (tab: 'dashboard' | 'roadmap') => void;
  onExport: () => void;
  onImport: (jsonData: string) => void;
  onReset: () => void;
  onToggleMobileMenu: () => void;
  isMobileMenuOpen: boolean;
  solvedCount: number;
  totalCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  filterOptions,
  onUpdateFilter,
  activeTab,
  onTabChange,
  onExport,
  onImport,
  onReset,
  onToggleMobileMenu,
  isMobileMenuOpen,
  solvedCount,
  totalCount,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        if (content) {
          onImport(content);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-panel bg-gray-950/85 backdrop-blur-xl border-b border-gray-800 px-4 sm:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Left Brand & View Nav */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleMobileMenu}
              className="lg:hidden p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onTabChange('dashboard')}>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 p-0.5 flex items-center justify-center shadow-lg shadow-purple-900/30">
                <div className="w-full h-full bg-gray-950 rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </div>
              </div>
              <div>
                <h1 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                  DSA Mastery Roadmap
                  <span className="hidden sm:inline-block text-[10px] font-mono text-purple-300 bg-purple-500/20 border border-purple-500/30 px-2 py-0.5 rounded-full">
                    507 Qs
                  </span>
                </h1>
                <p className="text-[11px] text-gray-400 hidden sm:block">Personalized roadmap.sh Learning Engine</p>
              </div>
            </div>
          </div>

          {/* Tab switchers for desktop/mobile */}
          <div className="flex items-center bg-gray-900/90 border border-gray-800 p-1 rounded-xl gap-1 ml-4">
            <button
              onClick={() => onTabChange('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => onTabChange('roadmap')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'roadmap'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Roadmap Modules</span>
            </button>
          </div>
        </div>

        {/* Center: Search & Filter Controls */}
        <div className="flex flex-wrap items-center gap-2 flex-1 max-w-xl">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={filterOptions.search}
              onChange={(e) => onUpdateFilter({ search: e.target.value })}
              placeholder="Search 507 problems, patterns, complexities..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-gray-900/90 border border-gray-800 text-xs text-gray-100 placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
            />
          </div>

          {/* Difficulty Dropdown */}
          <select
            value={filterOptions.difficulty}
            onChange={(e) => onUpdateFilter({ difficulty: e.target.value as Difficulty | 'All' })}
            className="bg-gray-900/90 border border-gray-800 text-xs text-gray-300 rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-purple-500 cursor-pointer"
          >
            <option value="All">All Diff</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          {/* Status Dropdown */}
          <select
            value={filterOptions.status}
            onChange={(e) => onUpdateFilter({ status: e.target.value as ProblemStatus | 'All' })}
            className="bg-gray-900/90 border border-gray-800 text-xs text-gray-300 rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-purple-500 cursor-pointer"
          >
            <option value="All">All Status</option>
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Revision Needed">Revision Needed</option>
          </select>

          {/* Favorites filter toggle */}
          <button
            onClick={() => onUpdateFilter({ onlyFavorites: !filterOptions.onlyFavorites })}
            title="Filter Favorites"
            className={`p-1.5 rounded-xl border transition-colors ${
              filterOptions.onlyFavorites
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
                : 'bg-gray-900/90 border-gray-800 text-gray-500 hover:text-amber-400'
            }`}
          >
            <Star className={`w-4 h-4 ${filterOptions.onlyFavorites ? 'fill-amber-400' : ''}`} />
          </button>
        </div>

        {/* Right Actions: Export/Import/Reset */}
        <div className="flex items-center justify-end gap-2 text-xs">
          <button
            onClick={onExport}
            title="Export Progress Backup JSON"
            className="p-2 rounded-xl bg-gray-900/90 border border-gray-800 hover:border-purple-500/40 text-gray-300 hover:text-white transition-all"
          >
            <Download className="w-4 h-4" />
          </button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".json"
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            title="Import Progress Backup JSON"
            className="p-2 rounded-xl bg-gray-900/90 border border-gray-800 hover:border-purple-500/40 text-gray-300 hover:text-white transition-all"
          >
            <Upload className="w-4 h-4" />
          </button>

          <button
            onClick={onReset}
            title="Reset All Progress"
            className="p-2 rounded-xl bg-gray-900/90 border border-gray-800 hover:border-rose-500/40 text-gray-400 hover:text-rose-400 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
