import AsyncStorage from '@react-native-async-storage/async-storage';
import { LeaderboardEntry, Achievement, GameStats } from '../types/GameTypes';

const LEADERBOARD_KEY = 'flybird_leaderboard';
const ACHIEVEMENTS_KEY = 'flybird_achievements';
const STATS_KEY = 'flybird_stats';

export class GameService {
  // Get leaderboard entries
  static async getLeaderboard(): Promise<LeaderboardEntry[]> {
    try {
      const leaderboardData = await AsyncStorage.getItem(LEADERBOARD_KEY);
      if (leaderboardData) {
        return JSON.parse(leaderboardData, (key, value) => {
          if (key === 'date') return new Date(value);
          return value;
        });
      }
      return [];
    } catch (error) {
      console.error('Error getting leaderboard:', error);
      return [];
    }
  }

  // Add score to leaderboard
  static async addToLeaderboard(name: string, score: number): Promise<void> {
    try {
      const leaderboard = await this.getLeaderboard();
      const newEntry: LeaderboardEntry = {
        id: Date.now().toString(),
        name,
        score,
        date: new Date(),
      };

      // Add new entry and sort by score (descending)
      const updatedLeaderboard = [...leaderboard, newEntry]
        .sort((a, b) => b.score - a.score)
        .slice(0, 10); // Keep only top 10

      await AsyncStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updatedLeaderboard));
    } catch (error) {
      console.error('Error adding to leaderboard:', error);
    }
  }

  // Get achievements
  static async getAchievements(): Promise<Achievement[]> {
    try {
      const achievementsData = await AsyncStorage.getItem(ACHIEVEMENTS_KEY);
      if (achievementsData) {
        return JSON.parse(achievementsData);
      }
      return this.getDefaultAchievements();
    } catch (error) {
      console.error('Error getting achievements:', error);
      return this.getDefaultAchievements();
    }
  }

  // Get default achievements
  static getDefaultAchievements(): Achievement[] {
    return [
      {
        id: 'first_game',
        title: 'First Flight',
        description: 'Play your first game',
        icon: '🎯',
        achieved: false,
      },
      {
        id: 'high_score_10',
        title: 'Soaring High',
        description: 'Score 10 points',
        icon: '🦅',
        achieved: false,
      },
      {
        id: 'high_score_50',
        title: 'Sky Master',
        description: 'Score 50 points',
        icon: '🏆',
        achieved: false,
      },
      {
        id: 'streak_5',
        title: 'On Fire',
        description: 'Achieve a 5 game streak',
        icon: '🔥',
        achieved: false,
      },
      {
        id: 'hundred_games',
        title: 'Dedicated Flier',
        description: 'Play 100 games',
        icon: '💯',
        achieved: false,
      },
    ];
  }

  // Unlock achievement
  static async unlockAchievement(achievementId: string): Promise<void> {
    try {
      const achievements = await this.getAchievements();
      const achievementIndex = achievements.findIndex(a => a.id === achievementId);
      
      if (achievementIndex !== -1 && !achievements[achievementIndex].achieved) {
        achievements[achievementIndex].achieved = true;
        achievements[achievementIndex].dateAchieved = new Date();
        
        await AsyncStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
      }
    } catch (error) {
      console.error('Error unlocking achievement:', error);
    }
  }

  // Get game stats
  static async getStats(): Promise<GameStats> {
    try {
      const statsData = await AsyncStorage.getItem(STATS_KEY);
      if (statsData) {
        const stats: GameStats = JSON.parse(statsData);
        // Convert date strings back to Date objects if needed
        return stats;
      }
      
      // Return default stats if none exist
      return {
        gamesPlayed: 0,
        totalScore: 0,
        bestScore: 0,
        currentStreak: 0,
        bestStreak: 0,
        achievements: this.getDefaultAchievements(),
      };
    } catch (error) {
      console.error('Error getting stats:', error);
      return {
        gamesPlayed: 0,
        totalScore: 0,
        bestScore: 0,
        currentStreak: 0,
        bestStreak: 0,
        achievements: this.getDefaultAchievements(),
      };
    }
  }

  // Update game stats
  static async updateStats(stats: Partial<GameStats>): Promise<void> {
    try {
      const currentStats = await this.getStats();
      const updatedStats = { ...currentStats, ...stats };
      
      await AsyncStorage.setItem(STATS_KEY, JSON.stringify(updatedStats));
    } catch (error) {
      console.error('Error updating stats:', error);
    }
  }
}