import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity, Text, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SoundManager } from './utils/SoundManager';
import { GameService } from './services/GameService';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle,
  useDerivedValue,
  withTiming
} from 'react-native-reanimated';
import Bird from './components/Bird';
import Pipe from './components/Pipe';
import Background from './components/Background';
import Score from './components/Score';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Game constants
const GRAVITY = 0.5;
const JUMP_FORCE = -10;
const PIPE_WIDTH = 60;
const PIPE_GAP = 200;
const PIPE_SPEED = 3;
const BIRD_SIZE = 40;

interface PipeType {
  id: number;
  x: number;
  topHeight: number;
  bottomHeight: number;
  passed: boolean;
}

export default function GameScreen() {
  // Game state
  const gameState = useRef({
    isPlaying: false,
    score: 0,
    highScore: 0,
    gameRunning: false,
    bestScore: 0,
    gamesPlayed: 0,
    currentStreak: 0,
    bestStreak: 0,
    totalScore: 0,
  }).current;

  // Bird position and rotation
  const birdPosition = useSharedValue(SCREEN_HEIGHT / 2 - BIRD_SIZE / 2);
  const birdRotation = useSharedValue(0);
  const velocity = useSharedValue(0);

  // Game state for UI
  const gameStarted = useSharedValue(false);

  // Pipes
  const pipes = useSharedValue<PipeType[]>([]);

  // Game loop using requestAnimationFrame for better performance
  const gameLoopRef = useRef<number | null>(null);
  const pipeGeneratorRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  
  // Sound manager
  const soundManagerRef = useRef<SoundManager | null>(null);
  
  // Load high scores on component mount
  useEffect(() => {
    // Initialize sound manager
    soundManagerRef.current = new SoundManager();
    soundManagerRef.current.loadSounds();
    
    loadHighScores();
    
    // Cleanup on unmount
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
      if (pipeGeneratorRef.current) clearTimeout(pipeGeneratorRef.current);
      if (soundManagerRef.current) {
        soundManagerRef.current.cleanup();
      }
    };
  }, []);

  const loadHighScores = async () => {
    try {
      const savedHighScore = await AsyncStorage.getItem('flybird_high_score');
      const savedGamesPlayed = await AsyncStorage.getItem('flybird_games_played');
      const savedBestStreak = await AsyncStorage.getItem('flybird_best_streak');
      const savedTotalScore = await AsyncStorage.getItem('flybird_total_score');
      
      if (savedHighScore !== null) gameState.bestScore = parseInt(savedHighScore, 10);
      if (savedGamesPlayed !== null) gameState.gamesPlayed = parseInt(savedGamesPlayed, 10);
      if (savedBestStreak !== null) gameState.bestStreak = parseInt(savedBestStreak, 10);
      if (savedTotalScore !== null) gameState.totalScore = parseInt(savedTotalScore, 10);
    } catch (error) {
      console.error('Error loading high scores:', error);
    }
  };
  
  const saveHighScores = async () => {
    try {
      await AsyncStorage.setItem('flybird_high_score', gameState.bestScore.toString());
      await AsyncStorage.setItem('flybird_games_played', (gameState.gamesPlayed + 1).toString());
      await AsyncStorage.setItem('flybird_best_streak', gameState.bestStreak.toString());
      await AsyncStorage.setItem('flybird_total_score', (gameState.totalScore + gameState.score).toString());
    } catch (error) {
      console.error('Error saving high scores:', error);
    }
  };

  // Handle bird jump
  const handleJump = () => {
    if (!gameState.gameRunning) {
      startGame();
      if (soundManagerRef.current) {
        soundManagerRef.current.playSwooshSound();
      }
      return;
    }
    velocity.value = JUMP_FORCE;
    if (soundManagerRef.current) {
      soundManagerRef.current.playJumpSound();
    }
  };

  // Handle restart game
  const handleRestart = () => {
    startGame();
  };

  // Start the game
  const startGame = () => {
    gameState.gameRunning = true;
    gameState.score = 0;
    gameState.currentStreak = 0;
    
    // Reset bird position
    birdPosition.value = SCREEN_HEIGHT / 2 - BIRD_SIZE / 2;
    velocity.value = 0;
    birdRotation.value = 0;
    
    // Clear pipes
    pipes.value = [];
    
    // Start game loop
    if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    if (pipeGeneratorRef.current) clearTimeout(pipeGeneratorRef.current);
    
    lastTimeRef.current = Date.now();
    gameLoopRef.current = requestAnimationFrame(gameLoopCallback);
    pipeGeneratorRef.current = setTimeout(generatePipeLoop, 1500); // Generate pipe every 1.5 seconds
  };
  
  // Game loop callback using requestAnimationFrame
  const gameLoopCallback = (timestamp: number) => {
    if (!gameState.gameRunning) return;
    
    const deltaTime = timestamp - lastTimeRef.current;
    lastTimeRef.current = timestamp;
    
    // Update game state
    updateGame();
    
    // Continue the game loop
    gameLoopRef.current = requestAnimationFrame(gameLoopCallback);
  };
  
  // Loop for generating pipes
  const generatePipeLoop = () => {
    if (!gameState.gameRunning) return;
    
    generatePipe();
    
    // Schedule next pipe generation
    pipeGeneratorRef.current = setTimeout(generatePipeLoop, 1500);
  };

  // Generate new pipe
  const generatePipe = () => {
    if (!gameState.gameRunning) return;
    
    const topHeight = Math.random() * (SCREEN_HEIGHT * 0.6 - PIPE_GAP) + 50;
    const bottomHeight = SCREEN_HEIGHT - topHeight - PIPE_GAP - SCREEN_HEIGHT * 0.15; // Account for ground
    
    pipes.value = [
      ...pipes.value,
      {
        id: Date.now(),
        x: SCREEN_WIDTH,
        topHeight,
        bottomHeight,
        passed: false,
      }
    ];
  };

  // Update game state
  const updateGame = () => {
    if (!gameState.gameRunning) return;
    
    // Update bird position with more realistic physics
    velocity.value += GRAVITY;
    birdPosition.value += velocity.value;
    
    // Update bird rotation based on velocity (more realistic angle)
    birdRotation.value = Math.min(Math.max(velocity.value * 3, -30), 90);
    
    // Check if bird hit the ground or ceiling
    if (
      birdPosition.value > SCREEN_HEIGHT - SCREEN_HEIGHT * 0.15 - BIRD_SIZE || // Ground
      birdPosition.value < 0 // Ceiling
    ) {
      endGame();
      return;
    }
    
    // Update pipes and check collisions
    const updatedPipes = [];
    for (const pipe of pipes.value) {
      const newX = pipe.x - PIPE_SPEED;
      
      // Check if passed the pipe (more accurate detection)
      let passed = pipe.passed;
      if (!passed && pipe.x + PIPE_WIDTH < SCREEN_WIDTH / 2 - BIRD_SIZE/2) {
        passed = true;
        gameState.score++;
        if (soundManagerRef.current) {
          soundManagerRef.current.playScoreSound();
        }
      }
      
      // Only keep pipes that are still visible
      if (newX > -PIPE_WIDTH) {
        updatedPipes.push({
          ...pipe,
          x: newX,
          passed,
        });
      }
    }
    pipes.value = updatedPipes;
    
    // Check for collisions with more accurate boundary detection
    for (const pipe of visiblePipes) {
      // More precise collision detection considering the bird's actual dimensions
      const birdLeft = SCREEN_WIDTH / 2 - BIRD_SIZE/2;
      const birdRight = SCREEN_WIDTH / 2 + BIRD_SIZE/2;
      const birdTop = birdPosition.value;
      const birdBottom = birdPosition.value + BIRD_SIZE;
      
      const pipeLeft = pipe.x;
      const pipeRight = pipe.x + PIPE_WIDTH;
      
      // Check if bird overlaps with pipe horizontally
      if (birdRight > pipeLeft && birdLeft < pipeRight) {
        // Check if bird is hitting top or bottom pipe
        const topPipeBottom = pipe.topHeight;
        const bottomPipeTop = SCREEN_HEIGHT - pipe.bottomHeight - SCREEN_HEIGHT * 0.15;
        
        if (birdTop < topPipeBottom || birdBottom > bottomPipeTop) {
          endGame();
          return;
        }
      }
    }
  };

  // End the game
  const endGame = () => {
    gameState.gameRunning = false;
    
    if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    if (pipeGeneratorRef.current) clearTimeout(pipeGeneratorRef.current);
    
    // Play hit sound
    if (soundManagerRef.current) {
      soundManagerRef.current.playHitSound();
    }
    
    // Update game statistics
    gameState.highScore = Math.max(gameState.highScore, gameState.score);
    gameState.bestScore = Math.max(gameState.bestScore, gameState.score);
    
    if (gameState.score > 0) {
      gameState.gamesPlayed++;
      
      // Update streak
      if (gameState.score >= 5) { // If scored more than 5, consider it a good game
        gameState.currentStreak++;
        gameState.bestStreak = Math.max(gameState.bestStreak, gameState.currentStreak);
      } else {
        gameState.currentStreak = 0;
      }
    }
    
    // Track achievements
    trackAchievements();
    
    // Save high scores
    saveHighScores();
  };
  
  // Track achievements
  const trackAchievements = async () => {
    // Check for first game played
    if (gameState.gamesPlayed === 1) {
      GameService.unlockAchievement('first_game');
    }
    
    // Check for high score achievements
    if (gameState.score >= 10) {
      GameService.unlockAchievement('high_score_10');
    }
    
    if (gameState.score >= 50) {
      GameService.unlockAchievement('high_score_50');
    }
    
    // Check for streak achievement
    if (gameState.currentStreak >= 5) {
      GameService.unlockAchievement('streak_5');
    }
    
    // Check for 100 games played
    if (gameState.gamesPlayed >= 100) {
      GameService.unlockAchievement('hundred_games');
    }
    
    // Update stats
    await GameService.updateStats({
      gamesPlayed: gameState.gamesPlayed,
      totalScore: gameState.totalScore + gameState.score,
      bestScore: gameState.bestScore,
      currentStreak: gameState.currentStreak,
      bestStreak: gameState.bestStreak,
    });
  };

  return (
    <Background>
      <StatusBar hidden />
      <View style={styles.container}>
        {/* Score display */}
        {gameState.gameRunning && (
          <Score score={gameState.score} highScore={gameState.bestScore} />
        )}
        
        {/* Bird */}
        <Bird 
          positionY={birdPosition} 
          rotation={birdRotation} 
          size={BIRD_SIZE} 
        />
        
        {/* Pipes */}
        {pipes.value.map((pipe) => (
          <Pipe
            key={pipe.id}
            topPosition={pipe.topHeight}
            bottomPosition={pipe.bottomHeight}
            pipeWidth={PIPE_WIDTH}
            positionX={pipe.x}
          />
        ))}
        
        {/* Start game / Game over overlay */}
        {!gameState.gameRunning && (
          <TouchableOpacity style={styles.overlay} onPress={handleJump}>
            <View style={styles.startContainer}>
              <Text style={styles.title}>Fly Bird</Text>
              <Text style={styles.subtitle}>
                {gameState.score > 0 ? `Game Over! Score: ${gameState.score}` : 'Tap to Start'}
              </Text>
              <Text style={styles.highScore}>High Score: {gameState.bestScore}</Text>
              {gameState.currentStreak > 0 && (
                <Text style={styles.streakText}>🔥 Streak: {gameState.currentStreak}</Text>
              )}
              {gameState.bestStreak > 0 && (
                <Text style={styles.streakText}>🏆 Best Streak: {gameState.bestStreak}</Text>
              )}
              {gameState.gamesPlayed > 0 && (
                <Text style={styles.gamesPlayed}>Games Played: {gameState.gamesPlayed}</Text>
              )}
              <Text style={styles.instructions}>Tap to flap wings</Text>
            </View>
          </TouchableOpacity>
        )}
      </View>
    </Background>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
  },
  startContainer: {
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    textAlign: 'center',
  },
  highScore: {
    fontSize: 18,
    color: 'white',
    marginBottom: 20,
  },
  streakText: {
    fontSize: 16,
    color: '#FF6347', // Tomato red
    fontWeight: 'bold',
    marginVertical: 5,
  },
  gamesPlayed: {
    fontSize: 14,
    color: 'white',
    marginVertical: 5,
  },
  instructions: {
    fontSize: 16,
    color: '#FFD700',
    fontStyle: 'italic',
  },
});