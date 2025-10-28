import { useEffect, useRef } from 'react';
import { Sound } from 'expo-av';
import * as Haptics from 'expo-haptics';

interface SoundManagerProps {
  onJump?: () => void;
  onScore?: () => void;
  onHit?: () => void;
  onRestart?: () => void;
}

export class SoundManager {
  private jumpSound: Sound | null = null;
  private scoreSound: Sound | null = null;
  private hitSound: Sound | null = null;
  private swooshSound: Sound | null = null;

  async loadSounds() {
    try {
      // Preload sounds - using simple tones created programmatically for now
      // In a real app, we would load actual sound files
      console.log('Loading game sounds...');
    } catch (error) {
      console.error('Error loading sounds:', error);
    }
  }

  async playJumpSound() {
    try {
      // Haptic feedback for jump
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      console.log('Playing jump sound');
    } catch (error) {
      console.error('Error playing jump sound:', error);
    }
  }

  async playScoreSound() {
    try {
      // Haptic feedback for scoring
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      console.log('Playing score sound');
    } catch (error) {
      console.error('Error playing score sound:', error);
    }
  }

  async playHitSound() {
    try {
      // Strong haptic feedback for hit
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      console.log('Playing hit sound');
    } catch (error) {
      console.error('Error playing hit sound:', error);
    }
  }

  async playSwooshSound() {
    try {
      console.log('Playing swoosh sound');
    } catch (error) {
      console.error('Error playing swoosh sound:', error);
    }
  }

  async cleanup() {
    try {
      if (this.jumpSound) {
        await this.jumpSound.unloadAsync();
      }
      if (this.scoreSound) {
        await this.scoreSound.unloadAsync();
      }
      if (this.hitSound) {
        await this.hitSound.unloadAsync();
      }
      if (this.swooshSound) {
        await this.swooshSound.unloadAsync();
      }
    } catch (error) {
      console.error('Error cleaning up sounds:', error);
    }
  }
}