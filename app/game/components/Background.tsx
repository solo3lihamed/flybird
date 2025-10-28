import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';

interface BackgroundProps {
  children?: React.ReactNode;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const Background: React.FC<BackgroundProps> = ({ children }) => {
  // Create clouds
  const clouds = [];
  for (let i = 0; i < 5; i++) {
    clouds.push(
      <View 
        key={i} 
        style={[
          styles.cloud,
          { 
            left: (i * 200) % SCREEN_WIDTH, 
            top: 50 + (i * 20) % 100 
          } 
        ]} 
      />
    );
  }

  // Create distant trees/hills
  const hills = [];
  for (let i = 0; i < 10; i++) {
    hills.push(
      <View 
        key={`hill-${i}`} 
        style={[
          styles.hill,
          { 
            left: (i * 100) % (SCREEN_WIDTH + 100), 
            bottom: SCREEN_HEIGHT * 0.15 - 10 // Adjust to be above the ground
          } 
        ]} 
      />
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.sky}>
        {clouds}
      </View>
      <View style={styles.ground}>
        {hills}
      </View>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#87CEEB', // Sky blue
  },
  sky: {
    flex: 0.85,
    backgroundColor: '#87CEEB',
    position: 'relative',
  },
  ground: {
    flex: 0.15,
    backgroundColor: '#228B22', // Forest green for grass
    position: 'relative',
    overflow: 'hidden',
  },
  cloud: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 20,
    width: 70,
    height: 30,
  },
  hill: {
    position: 'absolute',
    backgroundColor: '#3CB371', // Medium sea green
    width: 60,
    height: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
});

export default Background;