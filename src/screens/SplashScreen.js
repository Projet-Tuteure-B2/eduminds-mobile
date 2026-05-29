// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  SplashScreen — écran de chargement initial.                             ║
// ║  Améliorations vs version précédente :                                   ║
// ║   · utilisation d'AppBrand pour cohérence (le wordmark + point céladon)  ║
// ║   · halos plus subtils, animation orchestrée                             ║
// ║   · loader avec lueur                                                    ║
// ╚══════════════════════════════════════════════════════════════════════════╝
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients, fontFamily } from '../theme';
import AppBrand from '../components/AppBrand';

const { width } = Dimensions.get('window');

export default function SplashScreen({ navigation }) {
  // Animations
  const logoScale   = useRef(new Animated.Value(0.82)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const loaderWidth = useRef(new Animated.Value(0)).current;
  const haloRotate  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Rotation lente continue des halos
    Animated.loop(
      Animated.timing(haloRotate, {
        toValue: 1,
        duration: 24000,
        useNativeDriver: true,
      }),
    ).start();

    // Séquence d'entrée
    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale,   { toValue: 1, friction: 8, tension: 36, useNativeDriver: true }),
        Animated.timing(logoOpacity, { toValue: 1, duration: 520, useNativeDriver: true }),
      ]),
      Animated.timing(textOpacity, { toValue: 1, duration: 380, delay: 60, useNativeDriver: true }),
      Animated.timing(loaderWidth, { toValue: width * 0.45, duration: 1100, useNativeDriver: false }),
    ]).start(() => {
      setTimeout(() => navigation.replace('Login'), 220);
    });
  }, []);

  const spin = haloRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <LinearGradient
      colors={gradients.violet}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={styles.container}
    >
      {/* Halos décoratifs (rotation lente) */}
      <Animated.View
        style={[styles.haloTR, { transform: [{ rotate: spin }] }]}
      />
      <Animated.View
        style={[
          styles.haloBL,
          { transform: [{ rotate: spin }, { scale: 1.05 }] },
        ]}
      />

      {/* Logo carré avec icône */}
      <Animated.View
        style={[
          styles.logoWrap,
          { opacity: logoOpacity, transform: [{ scale: logoScale }] },
        ]}
      >
        <View style={styles.logoMark}>
          <Ionicons name="sparkles" size={40} color={colors.parchemin} />
        </View>
      </Animated.View>

      {/* Marque + slogan */}
      <Animated.View style={{ opacity: textOpacity, alignItems: 'center' }}>
        <AppBrand size="xl" color={colors.parchemin} dotColor={colors.celadon} />
        <Text style={styles.slogan}>APPRENDRE · RETENIR · RÉUSSIR</Text>
      </Animated.View>

      {/* Barre de progression avec lueur */}
      <View style={styles.loaderTrack}>
        <Animated.View style={[styles.loaderFill, { width: loaderWidth }]} />
      </View>

      {/* Version */}
      <Text style={styles.version}>v 1.0 · CONNEXION SÉCURISÉE</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 28,
  },
  haloTR: {
    position: 'absolute',
    top: -140, right: -140,
    width: 340, height: 340,
    borderRadius: 170,
    backgroundColor: 'rgba(162,185,151,0.20)',
  },
  haloBL: {
    position: 'absolute',
    bottom: -100, left: -100,
    width: 260, height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(247,245,240,0.10)',
  },
  logoWrap: {
    alignItems: 'center',
  },
  logoMark: {
    width: 96, height: 96, borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.22,
    shadowRadius: 32,
    elevation: 12,
  },
  slogan: {
    fontFamily: fontFamily.sans,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 2,
    color: 'rgba(247,245,240,0.65)',
    marginTop: 8,
  },
  loaderTrack: {
    width: width * 0.45,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 8,
  },
  loaderFill: {
    height: '100%',
    backgroundColor: colors.celadon,
    borderRadius: 2,
    shadowColor: colors.celadon,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  version: {
    position: 'absolute',
    bottom: 60,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.5,
    color: 'rgba(247,245,240,0.45)',
  },
});
