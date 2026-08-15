'use client';

import React, { useState } from 'react';
import { useDSAProgress } from '@/hooks/useDSAProgress';
import { TOPICS } from '@/data/dsaData';
import { Header } from '@/components/dsa/Header';
import { Dashboard } from '@/components/dsa/Dashboard';
import { SidebarNav } from '@/components/dsa/SidebarNav';
import { TopicView } from '@/components/dsa/TopicView';
import { ProblemNotesModal } from '@/components/dsa/ProblemNotesModal';
import { FilterOptions, Problem } from '@/types/dsa';
import { Sparkles, BookOpen } from 'lucide-react';

export default function DSAPage() {
  const {
    progress,
    isLoaded,
    toggleFundamental,
    toggleProblemCompleted,
    setProblemStatus,
    incrementRevision,
    toggleFavorite,
    saveProblemNotes,
    setCurrentTopicId,
    setCurrentPatternId,
    setCurrentGoal,
    resetProgress,
    exportData,
    importData,
    stats,
  } = useDSAProgress();

  const [activeTab, setActiveTab] = useState<'dashboard' | 'roadmap'>('roadmap');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNotesProblem, setActiveNotesProblem] = useState<Problem | null>(null);

  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    search: '',
    difficulty: 'All',
    status: 'All',
    onlyFavorites: false,
    onlyRevisionNeeded: false,
    topicId: 'All',
  });

  const handleUpdateFilter = (updated: Partial<FilterOptions>) => {
    setFilterOptions((prev) => ({ ...prev, ...updated }));
  };

  const currentTopic = TOPICS.find((t) => t.id === progress.currentTopicId) || TOPICS[0];

  if (!isLoaded) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-950 text-white">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-400 p-0.5 animate-bounce">
          <div className="w-full h-full bg-gray-950 rounded-[14px] flex items-center justify-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300 text-xl">
            DSA
          </div>
        </div>
        <p className="mt-4 text-xs font-mono text-purple-400 flex items-center gap-2">
          <Sparkles className="w-4 h-4 animate-spin" />
          Loading DSA Mastery Engine...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-purple-500 selection:text-white relative">
      {/* Background Glow Elements */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Top Header */}
      <Header
        filterOptions={filterOptions}
        onUpdateFilter={handleUpdateFilter}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onExport={exportData}
        onImport={importData}
        onReset={resetProgress}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMobileMenuOpen={isMobileMenuOpen}
        solvedCount={stats.solvedProblemsCount}
        totalCount={stats.totalProblemsCount}
      />

      {/* Mobile Sidebar Overlay Backdrop */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Main Container */}
      <div className="max-w-7xl mx-auto flex items-start">
        {/* Topic Navigation Sidebar */}
        <SidebarNav
          currentTopicId={progress.currentTopicId}
          onSelectTopic={(topicId) => {
            setCurrentTopicId(topicId);
            setActiveTab('roadmap');
          }}
          completedFundamentals={progress.completedFundamentals}
          problemProgress={progress.problemProgress}
          isOpenMobile={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {activeTab === 'dashboard' ? (
            <Dashboard
              progress={progress}
              stats={stats}
              onUpdateGoal={setCurrentGoal}
              onSelectTopic={(topicId) => {
                setCurrentTopicId(topicId);
                setActiveTab('roadmap');
              }}
            />
          ) : (
            <TopicView
              topic={currentTopic}
              completedFundamentals={progress.completedFundamentals}
              problemProgress={progress.problemProgress}
              filterOptions={filterOptions}
              onToggleFundamental={toggleFundamental}
              onToggleProblemCompleted={toggleProblemCompleted}
              onSetStatus={setProblemStatus}
              onIncrementRevision={incrementRevision}
              onToggleFavorite={toggleFavorite}
              onOpenNotes={(problem) => setActiveNotesProblem(problem)}
            />
          )}
        </main>
      </div>

      {/* Problem Notes Drawer / Modal */}
      <ProblemNotesModal
        problem={activeNotesProblem}
        progress={activeNotesProblem ? progress.problemProgress[activeNotesProblem.id] : undefined}
        isOpen={Boolean(activeNotesProblem)}
        onClose={() => setActiveNotesProblem(null)}
        onSaveNotes={saveProblemNotes}
        onToggleFavorite={toggleFavorite}
        onIncrementRevision={incrementRevision}
      />
    </div>
  );
}
