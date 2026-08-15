'use client';

import { useState, useEffect, useCallback } from 'react';
import { UserProgressData, ProblemProgress, ProblemStatus } from '@/types/dsa';
import { TOPICS, getAllProblems } from '@/data/dsaData';
import confetti from 'canvas-confetti';

const STORAGE_KEY = 'dsa_mastery_roadmap_v1';

const getDefaultState = (): UserProgressData => ({
  completedFundamentals: {},
  problemProgress: {},
  currentTopicId: 'arrays',
  currentPatternId: '1.1',
  currentGoal: 'Master Arrays & Two Pointers this week!',
  weeklyGoal: 10,
  streakCount: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  activityLogs: {
    [new Date().toISOString().split('T')[0]]: 0,
  },
});

export function useDSAProgress() {
  const [progress, setProgress] = useState<UserProgressData>(getDefaultState);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load state on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Calculate streak
        const today = new Date().toISOString().split('T')[0];
        const lastActive = parsed.lastActiveDate;
        
        let streak = parsed.streakCount || 1;
        if (lastActive) {
          const lastDate = new Date(lastActive);
          const currentDate = new Date(today);
          const diffDays = Math.floor((currentDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
          
          if (diffDays === 1) {
            // Consecutive day
            // Keep streak
          } else if (diffDays > 1) {
            // Missed a day
            streak = 1;
          }
        }
        
        setProgress({
          ...getDefaultState(),
          ...parsed,
          streakCount: streak,
          lastActiveDate: today,
        });
      }
    } catch (e) {
      console.error('Failed to load progress from localStorage', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save state on change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      } catch (e) {
        console.error('Failed to save progress to localStorage', e);
      }
    }
  }, [progress, isLoaded]);

  // Helper to record daily activity
  const logActivity = useCallback((today: string) => {
    setProgress((prev) => {
      const currentLogs = { ...prev.activityLogs };
      currentLogs[today] = (currentLogs[today] || 0) + 1;
      return {
        ...prev,
        lastActiveDate: today,
        activityLogs: currentLogs,
      };
    });
  }, []);

  const triggerConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#a855f7', '#3b82f6', '#10b981', '#f59e0b'],
    });
  };

  const toggleFundamental = useCallback((fundamentalId: string) => {
    setProgress((prev) => {
      const nextState = !prev.completedFundamentals[fundamentalId];
      const newFundamentals = {
        ...prev.completedFundamentals,
        [fundamentalId]: nextState,
      };
      if (nextState) triggerConfetti();
      return {
        ...prev,
        completedFundamentals: newFundamentals,
      };
    });
  }, []);

  const toggleProblemCompleted = useCallback(
    (problemId: number) => {
      const today = new Date().toISOString().split('T')[0];
      setProgress((prev) => {
        const currentProg: ProblemProgress = prev.problemProgress[problemId] || {
          completed: false,
          status: 'Not Started',
          notes: '',
          revisionCount: 0,
          isFavorite: false,
        };

        const newCompleted = !currentProg.completed;
        const newStatus: ProblemStatus = newCompleted ? 'Completed' : 'Not Started';

        if (newCompleted) {
          triggerConfetti();
        }

        const updatedProgress: ProblemProgress = {
          ...currentProg,
          completed: newCompleted,
          status: newStatus,
          completedAt: newCompleted ? new Date().toISOString() : undefined,
        };

        const nextLogs = { ...prev.activityLogs };
        if (newCompleted) {
          nextLogs[today] = (nextLogs[today] || 0) + 1;
        }

        return {
          ...prev,
          lastActiveDate: today,
          activityLogs: nextLogs,
          problemProgress: {
            ...prev.problemProgress,
            [problemId]: updatedProgress,
          },
        };
      });
    },
    []
  );

  const setProblemStatus = useCallback((problemId: number, status: ProblemStatus) => {
    setProgress((prev) => {
      const currentProg: ProblemProgress = prev.problemProgress[problemId] || {
        completed: false,
        status: 'Not Started',
        notes: '',
        revisionCount: 0,
        isFavorite: false,
      };

      const isCompleted = status === 'Completed';

      return {
        ...prev,
        problemProgress: {
          ...prev.problemProgress,
          [problemId]: {
            ...currentProg,
            status,
            completed: isCompleted,
          },
        },
      };
    });
  }, []);

  const incrementRevision = useCallback((problemId: number) => {
    setProgress((prev) => {
      const currentProg: ProblemProgress = prev.problemProgress[problemId] || {
        completed: false,
        status: 'Not Started',
        notes: '',
        revisionCount: 0,
        isFavorite: false,
      };

      return {
        ...prev,
        problemProgress: {
          ...prev.problemProgress,
          [problemId]: {
            ...currentProg,
            revisionCount: (currentProg.revisionCount || 0) + 1,
            status: currentProg.revisionCount === 0 ? 'Revision Needed' : currentProg.status,
          },
        },
      };
    });
  }, []);

  const toggleFavorite = useCallback((problemId: number) => {
    setProgress((prev) => {
      const currentProg: ProblemProgress = prev.problemProgress[problemId] || {
        completed: false,
        status: 'Not Started',
        notes: '',
        revisionCount: 0,
        isFavorite: false,
      };

      return {
        ...prev,
        problemProgress: {
          ...prev.problemProgress,
          [problemId]: {
            ...currentProg,
            isFavorite: !currentProg.isFavorite,
          },
        },
      };
    });
  }, []);

  const saveProblemNotes = useCallback((problemId: number, notes: string) => {
    setProgress((prev) => {
      const currentProg: ProblemProgress = prev.problemProgress[problemId] || {
        completed: false,
        status: 'Not Started',
        notes: '',
        revisionCount: 0,
        isFavorite: false,
      };

      return {
        ...prev,
        problemProgress: {
          ...prev.problemProgress,
          [problemId]: {
            ...currentProg,
            notes,
          },
        },
      };
    });
  }, []);

  const setCurrentTopicId = useCallback((topicId: string) => {
    setProgress((prev) => ({ ...prev, currentTopicId: topicId }));
  }, []);

  const setCurrentPatternId = useCallback((patternId: string) => {
    setProgress((prev) => ({ ...prev, currentPatternId: patternId }));
  }, []);

  const setCurrentGoal = useCallback((goal: string) => {
    setProgress((prev) => ({ ...prev, currentGoal: goal }));
  }, []);

  const resetProgress = useCallback(() => {
    if (window.confirm('Are you sure you want to reset all progress? This action cannot be undone.')) {
      const defaultState = getDefaultState();
      setProgress(defaultState);
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const exportData = useCallback(() => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(progress, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `dsa_mastery_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }, [progress]);

  const importData = useCallback((jsonData: string) => {
    try {
      const parsed = JSON.parse(jsonData);
      if (parsed.completedFundamentals && parsed.problemProgress) {
        setProgress(parsed);
        alert('Progress imported successfully!');
      } else {
        alert('Invalid JSON file format.');
      }
    } catch (e) {
      alert('Failed to parse JSON file.');
    }
  }, []);

  // Computation helpers
  const allProblems = getAllProblems();
  const totalProblemsCount = allProblems.length;
  const solvedProblemsCount = Object.values(progress.problemProgress).filter((p) => p.completed).length;
  const remainingProblemsCount = totalProblemsCount - solvedProblemsCount;
  const overallProgressPercentage = Math.round((solvedProblemsCount / totalProblemsCount) * 100) || 0;

  // Topics completed calculation
  const topicsCompletedCount = TOPICS.filter((t) => {
    const topicProblems = t.patterns.flatMap((p) => p.problems);
    if (topicProblems.length === 0) return false;
    const allFundamentalsDone = t.fundamentals.every((f) => progress.completedFundamentals[f.id]);
    const allProblemsDone = topicProblems.every((p) => progress.problemProgress[p.id]?.completed);
    return allFundamentalsDone && allProblemsDone;
  }).length;

  // Patterns completed calculation
  const allPatternsList = TOPICS.flatMap((t) => t.patterns);
  const patternsCompletedCount = allPatternsList.filter((p) => {
    return p.problems.every((prob) => progress.problemProgress[prob.id]?.completed);
  }).length;

  // Difficulty stats
  const easyProblems = allProblems.filter((p) => p.difficulty === 'Easy');
  const easySolved = easyProblems.filter((p) => progress.problemProgress[p.id]?.completed).length;

  const mediumProblems = allProblems.filter((p) => p.difficulty === 'Medium');
  const mediumSolved = mediumProblems.filter((p) => progress.problemProgress[p.id]?.completed).length;

  const hardProblems = allProblems.filter((p) => p.difficulty === 'Hard');
  const hardSolved = hardProblems.filter((p) => progress.problemProgress[p.id]?.completed).length;

  // Revision needed count
  const revisionNeededCount = Object.values(progress.problemProgress).filter((p) => p.status === 'Revision Needed' || p.revisionCount > 0).length;

  return {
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
    stats: {
      totalProblemsCount,
      solvedProblemsCount,
      remainingProblemsCount,
      overallProgressPercentage,
      topicsCompletedCount,
      totalTopicsCount: TOPICS.length,
      patternsCompletedCount,
      totalPatternsCount: allPatternsList.length,
      easy: { solved: easySolved, total: easyProblems.length },
      medium: { solved: mediumSolved, total: mediumProblems.length },
      hard: { solved: hardSolved, total: hardProblems.length },
      revisionNeededCount,
    },
  };
}
