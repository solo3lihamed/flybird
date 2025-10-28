export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  date: Date;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  achieved: boolean;
  dateAchieved?: Date;
}

export interface GameStats {
  gamesPlayed: number;
  totalScore: number;
  bestScore: number;
  currentStreak: number;
  bestStreak: number;
  achievements: Achievement[];
}