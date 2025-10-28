import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withSpring, withSequence, useSharedValue } from 'react-native-reanimated';

interface ScoreProps {
  score: number;
  highScore: number;
}

const Score: React.FC<ScoreProps> = ({ score, highScore }) => {
  const scoreScale = useSharedValue(1);

  // Animate score when it changes
  React.useEffect(() => {
    scoreScale.value = withSequence(
      withSpring(1.2, { duration: 100 }),
      withSpring(1, { duration: 100 })
    );
  }, [score]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scoreScale.value }],
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.scoreBox, animatedStyle]}>
        <Text style={styles.scoreText}>{score}</Text>
      </Animated.View>
      <Text style={styles.highScoreText}>Best: {highScore}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  scoreBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  scoreText: {
    fontSize: 60,
    fontWeight: 'bold',
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  highScoreText: {
    fontSize: 16,
    color: '#FFD700',
    marginTop: 5,
    fontWeight: 'bold',
  },
});

export default Score;