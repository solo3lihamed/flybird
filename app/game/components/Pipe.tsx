import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

interface PipeProps {
  topPosition: number;
  bottomPosition: number;
  pipeWidth: number;
  positionX: number;
}

const Pipe: React.FC<PipeProps> = ({ topPosition, bottomPosition, pipeWidth, positionX }) => {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: positionX },
      ],
    };
  });

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {/* Top pipe */}
      <View style={[styles.pipe, styles.topPipe, { height: topPosition }]}>
        <View style={styles.pipeCap} />
      </View>
      
      {/* Bottom pipe */}
      <View style={[styles.pipe, styles.bottomPipe, { height: bottomPosition }]}>
        <View style={styles.pipeCap} />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    flexDirection: 'column',
    justifyContent: 'space-between',
    width: 60,
    top: 0,
  },
  pipe: {
    width: 50,
    marginLeft: 5,
    backgroundColor: '#228B22', // Forest Green
    borderColor: '#1a6b1a',
    borderWidth: 2,
    borderRadius: 5,
  },
  topPipe: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
  },
  bottomPipe: {
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  pipeCap: {
    position: 'absolute',
    bottom: -10,
    left: -5,
    width: 60,
    height: 20,
    backgroundColor: '#2E8B57', // Sea Green
    borderRadius: 5,
    borderColor: '#1a6b1a',
    borderWidth: 2,
  },
});

export default Pipe;