import React from 'react';
import { Redirect } from 'expo-router';

// Main menu screen
export default function Index() {
  return (
    <Redirect href="/game/menu" />
  );
}