import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { Achievement } from './types/GameTypes';
import { GameService } from './services/GameService';

interface AchievementsScreenProps {
  navigation: any;
}

const AchievementsScreen: React.FC<AchievementsScreenProps> = ({ navigation }) => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAchievements();
  }, []);

  const loadAchievements = async () => {
    try {
      const data = await GameService.getAchievements();
      setAchievements(data);
    } catch (error) {
      console.error('Error loading achievements:', error);
      Alert.alert('Error', 'Could not load achievements data');
    } finally {
      setLoading(false);
    }
  };

  const renderAchievementItem = ({ item }: { item: Achievement }) => (
    <View style={[styles.itemContainer, item.achieved ? styles.achievedItem : styles.lockedItem]}>
      <View style={styles.iconContainer}>
        <Text style={styles.iconText}>{item.icon}</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={[styles.titleText, item.achieved ? styles.achievedTitle : styles.lockedTitle]}>
          {item.title}
        </Text>
        <Text style={styles.descriptionText}>{item.description}</Text>
        {item.dateAchieved && (
          <Text style={styles.dateText}>
            Achieved: {item.dateAchieved.toLocaleDateString()}
          </Text>
        )}
      </View>
      <View style={styles.statusContainer}>
        <Text style={[styles.statusText, item.achieved ? styles.achievedStatus : styles.lockedStatus]}>
          {item.achieved ? 'UNLOCKED' : 'LOCKED'}
        </Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading achievements...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Achievements</Text>
      </View>
      
      <FlatList
        data={achievements}
        renderItem={renderAchievementItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#87CEEB',
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 20,
    zIndex: 1,
  },
  backButtonText: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  itemContainer: {
    flexDirection: 'row',
    padding: 15,
    marginHorizontal: 20,
    marginVertical: 5,
    borderRadius: 10,
    alignItems: 'center',
  },
  achievedItem: {
    backgroundColor: 'rgba(144, 238, 144, 0.3)', // Light green
  },
  lockedItem: {
    backgroundColor: 'rgba(211, 211, 211, 0.3)', // Light gray
  },
  iconContainer: {
    width: 50,
    alignItems: 'center',
  },
  iconText: {
    fontSize: 30,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 10,
  },
  titleText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  achievedTitle: {
    color: '#2E8B57', // Sea green
  },
  lockedTitle: {
    color: '#808080', // Gray
  },
  descriptionText: {
    fontSize: 14,
    color: '#333',
    marginTop: 3,
  },
  dateText: {
    fontSize: 12,
    color: '#666',
    marginTop: 3,
  },
  statusContainer: {
    width: 80,
    alignItems: 'flex-end',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    padding: 5,
    borderRadius: 5,
  },
  achievedStatus: {
    backgroundColor: '#2E8B57',
    color: 'white',
  },
  lockedStatus: {
    backgroundColor: '#808080',
    color: 'white',
  },
});

export default AchievementsScreen;