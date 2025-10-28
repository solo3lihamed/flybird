import React, { useEffect } from 'react';
import { View, StyleSheet, Animated } from 'react-native';

interface ParticleEffectProps {
  active: boolean;
  x: number;
  y: number;
  onParticlesEnd: () => void;
}

const ParticleEffect: React.FC<ParticleEffectProps> = ({ active, x, y, onParticlesEnd }) => {
  const particles = [];

  useEffect(() => {
    if (active) {
      // Automatically call onParticlesEnd after the animation duration
      const timer = setTimeout(onParticlesEnd, 500);
      return () => clearTimeout(timer);
    }
  }, [active, onParticlesEnd]);

  for (let i = 0; i < 8; i++) {
    const angle = (i * 45) * (Math.PI / 180); // Convert to radians
    const distance = 30;
    const toX = Math.cos(angle) * distance;
    const toY = Math.sin(angle) * distance;

    particles.push(
      <Animated.View
        key={i}
        style={[
          styles.particle,
          {
            left: x,
            top: y,
            backgroundColor: i % 2 === 0 ? '#FFD700' : '#FFA500',
          },
        ]}
        // Add animation properties here
      />
    );
  }

  if (!active) return null;

  return <View style={styles.container}>{particles}</View>;
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    pointerEvents: 'none',
  },
  particle: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});

export default ParticleEffect;