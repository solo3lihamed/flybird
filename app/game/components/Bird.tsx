import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming, Easing } from 'react-native-reanimated';

interface BirdProps {
  positionY: Animated.SharedValue<number>;
  rotation: Animated.SharedValue<number>;
  size?: number;
}

const Bird: React.FC<BirdProps> = ({ positionY, rotation, size = 40 }) => {
  // Wing flap animation
  const wingFlap = useSharedValue(0);
  
  useEffect(() => {
    // Animate the wing flap continuously when the bird is on screen
    wingFlap.value = withRepeat(
      withTiming(10, { duration: 200, easing: Easing.inOut(Easing.ease) }),
      -1, // Infinite loop
      true // Reverse on each cycle
    );
  }, [wingFlap]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: positionY.value },
        { rotate: `${rotation.value}deg` },
      ],
    };
  });

  const wingStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { rotate: `${wingFlap.value}deg` },
      ],
    };
  });

  return (
    <Animated.View style={[styles.container, animatedStyle, { width: size, height: size }]}>
      <View style={[styles.bird, { width: size, height: size }]}>
        {/* Bird body */}
        <View style={[styles.body, { width: size, height: size * 0.7 }]} />
        {/* Bird eye */}
        <View style={styles.eye} />
        {/* Bird beak */}
        <View style={styles.beak} />
        {/* Animated bird wing */}
        <Animated.View style={[styles.wing, wingStyle]} />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 100,
    alignItems: 'center',
    zIndex: 5,
  },
  bird: {
    position: 'relative',
  },
  body: {
    backgroundColor: '#FFD700', // Golden yellow
    borderRadius: 20,
    position: 'relative',
  },
  eye: {
    position: 'absolute',
    top: 8,
    right: 10,
    width: 8,
    height: 8,
    backgroundColor: 'black',
    borderRadius: 4,
  },
  beak: {
    position: 'absolute',
    top: 16,
    right: -5,
    width: 15,
    height: 8,
    backgroundColor: '#FF8C00', // Dark orange
    borderRadius: 4,
    transform: [{ rotate: '-20deg' }],
  },
  wing: {
    position: 'absolute',
    top: 15,
    left: 5,
    width: 15,
    height: 8,
    backgroundColor: '#FFA500', // Orange
    borderRadius: 4,
    transform: [{ rotate: '10deg' }],
  },
});

export default Bird;