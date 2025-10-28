# Fly Bird - Advanced Flappy Bird Game

This is an advanced modern implementation of the classic Flappy Bird game built with Expo and React Native. It features enhanced gameplay, modern UI, achievements, leaderboards, and more!

## Features

- **Smooth Physics Engine**: Realistic bird movement with gravity and momentum
- **Dynamic Visuals**: Animated bird with wing flapping, detailed pipes with caps, cloud backgrounds
- **Sound & Haptics**: Audio feedback for game events and haptic feedback for interactions
- **Achievements System**: Multiple unlockable achievements to keep players engaged
- **Leaderboards**: Local leaderboards to track high scores
- **Game Statistics**: Detailed stats tracking including games played, streaks, and more
- **Performance Optimized**: Efficient rendering using requestAnimationFrame and memory management
- **Responsive Design**: Works on various screen sizes

## Game Mechanics

- Tap to make the bird flap and avoid pipes
- Score increases each time you pass through a pipe
- Try to beat your high score and unlock achievements
- Track your progress with detailed statistics

## Technical Implementation

- Built with Expo Router for navigation
- Uses React Native Reanimated for smooth animations
- Implements requestAnimationFrame for efficient game loop
- AsyncStorage for persistent data storage
- TypeScript for type safety

## Achievements

- First Flight: Play your first game
- Soaring High: Score 10 points
- Sky Master: Score 50 points
- On Fire: Achieve a 5 game streak
- Dedicated Flier: Play 100 games

## Screens

- Main Game Screen: The core gameplay experience
- Leaderboard Screen: View top scores
- Achievements Screen: Track unlockable rewards
- Statistics Screen: View detailed game stats

## Get Started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

3. Scan the QR code with the Expo Go app on your phone or run on a simulator

## Files Structure

```
app/
├── index.tsx          # Main entry point (redirects to menu)
├── _layout.tsx       # Root layout with navigation stack
└── game/
    ├── index.tsx     # Main game screen
    ├── menu.tsx      # Main menu screen
    ├── leaderboard.tsx  # Leaderboard screen
    ├── achievements.tsx # Achievements screen
    ├── stats.tsx     # Statistics screen
    └── components/   # Reusable game components
        ├── Bird.tsx
        ├── Pipe.tsx
        ├── Background.tsx
        └── Score.tsx
    └── utils/        # Utility modules
        └── SoundManager.ts
    └── services/     # Game services
        └── GameService.ts
    └── types/        # TypeScript type definitions
        └── GameTypes.ts
```

Learn more about [Universal React](https://docs.expo.dev) and get started with building apps for Android, iOS, and the web.