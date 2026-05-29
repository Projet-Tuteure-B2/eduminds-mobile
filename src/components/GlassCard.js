// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  GlassCard — carte effet "verre dépoli" (glassmorphism).                 ║
// ║  Utilise expo-blur. Sur Android certains téléphones ne flouttent pas     ║
// ║  vraiment, on assume un fallback semi-transparent qui reste joli.        ║
// ╚══════════════════════════════════════════════════════════════════════════╝
import React from 'react';
import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors, radius, spacing } from '../theme';

export default function GlassCard({
  children,
  onPress,
  style,
  intensity = 30,
  tint = 'light',          // 'light' | 'dark'
  padding = spacing.xl,
}) {
  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      onPress={onPress}
      activeOpacity={0.9}
      style={[styles.shell, style]}
    >
      <BlurView
        intensity={intensity}
        tint={tint}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor:
              tint === 'dark'
                ? 'rgba(43, 45, 66, 0.30)'
                : 'rgba(255, 255, 255, 0.62)',
          },
        ]}
      />
      <View style={[styles.content, { padding }]}>{children}</View>
    </Container>
  );
}

const styles = StyleSheet.create({
  shell: {
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    // En backup si BlurView ne loue rien (Android ancien) :
    backgroundColor: Platform.OS === 'android' ? 'rgba(247,245,240,0.92)' : undefined,
  },
  content: {
    position: 'relative',  // pour passer au-dessus des absoluteFill
  },
});
