export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type ProblemStatus = 'Not Started' | 'In Progress' | 'Completed' | 'Revision Needed';

export interface Problem {
  id: number; // e.g., 1 for Q1
  title: string;
  difficulty: Difficulty;
  patternId: string;
  topicId: string;
  timeComplexity: string;
  spaceComplexity: string;
  leetcodeUrl?: string;
}

export interface Pattern {
  id: string; // e.g., '1.1'
  title: string;
  description: string;
  topicId: string;
  problems: Problem[];
}

export interface FundamentalItem {
  id: string;
  title: string;
  description?: string;
}

export interface Topic {
  id: string; // e.g., 'arrays'
  title: string;
  iconName: string;
  description: string;
  fundamentals: FundamentalItem[];
  patterns: Pattern[];
}

export interface ProblemProgress {
  completed: boolean;
  status: ProblemStatus;
  notes: string;
  revisionCount: number;
  isFavorite: boolean;
  completedAt?: string; // ISO date string
}

export interface UserProgressData {
  completedFundamentals: Record<string, boolean>; // fundamentalId -> boolean
  problemProgress: Record<number, ProblemProgress>; // problemId -> ProblemProgress
  currentTopicId: string;
  currentPatternId?: string;
  currentGoal: string;
  weeklyGoal: number; // target problems per week
  streakCount: number;
  lastActiveDate: string; // YYYY-MM-DD
  activityLogs: Record<string, number>; // date YYYY-MM-DD -> count of completed items
}

export interface FilterOptions {
  search: string;
  difficulty: Difficulty | 'All';
  status: ProblemStatus | 'All';
  onlyFavorites: boolean;
  onlyRevisionNeeded: boolean;
  topicId: string | 'All';
}
