import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, shadows, font, card } from '../theme';

const FLASHCARDS = [
  { id: 1, question: "Quel est le rôle de l'ATP synthase dans la chaîne respiratoire mitochondriale ?", answer: "L'ATP synthase utilise le gradient de protons pour synthétiser l'ATP à partir d'ADP + Pi.", subject: 'Biochimie', chapter: 'Chaîne respiratoire', box: 3 },
  { id: 2, question: "Dans quelle condition la fermentation lactique est-elle privilégiée ?", answer: "En conditions anaérobies (manque d'O₂), les cellules musculaires convertissent le pyruvate en lactate.", subject: 'Biochimie', chapter: 'Glycolyse', box: 2 },
];

const RATINGS = [
  { key: 0, label: 'À revoir', delay: 'Demain', color: colors.errText, bg: colors.errBg },
  { key: 1, label: 'Difficile', delay: '2 jours', color: colors.warnText, bg: colors.warnBg },
  { key: 2, label: 'Correct', delay: '5 jours', color: colors.blueDeep, bg: colors.blueSoft },
  { key: 3, label: 'Facile', delay: '14 jours', color: colors.celadonDeep, bg: colors.celadonSoft },
];

export default function ReviewSessionScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const subject = route?.params?.subjectName ?? 'Biochimie';
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;
  const cardOpacity = useRef(new Animated.Value(1)).current;

  const flip = () => {
    if (flipped) return;
    Animated.sequence([
      Animated.timing(cardOpacity, { toValue: 0, duration: 120, useNativeDriver: true }),
      Animated.timing(cardOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();
    setTimeout(() => setFlipped(true), 120);
  };

  const handleRate = () => {
    Animated.sequence([
      Animated.timing(cardOpacity, { toValue: 0, duration: 140, useNativeDriver: true }),
      Animated.timing(cardOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();
    setTimeout(() => {
      if (idx + 1 < FLASHCARDS.length) setIdx(idx + 1);
      else navigation.replace('SessionResults', { total: FLASHCARDS.length, correct: 9 });
      setFlipped(false);
    }, 140);
  };

  const frontInterpolate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const backInterpolate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });
  const current = FLASHCARDS[idx];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.goBack()}><Ionicons name="close" size={20} color={colors.inkSoft} /></TouchableOpacity>
        <Text style={[font.body2, { fontWeight: '500' }]}><Text style={{ fontWeight: '700' }}>{idx + 1}</Text> / {FLASHCARDS.length}</Text>
        <View style={styles.streak}><Ionicons name="flame" size={14} color={colors.celadonDeep} /><Text style={[font.micro, { color: colors.celadonDeep, fontWeight: '700' }]}>14j</Text></View>
      </View>

      <View style={styles.meta}>
        <View style={{ flexDirection: 'row', gap: 8 }}><View style={styles.dot} /><Text style={font.caption}>{current.subject} · {current.chapter}</Text></View>
        <View style={styles.boxTag}><Text style={[font.micro, { color: colors.violet, fontWeight: '700' }]}>Boîte {current.box}</Text></View>
      </View>

      <TouchableOpacity onPress={flip} activeOpacity={0.95} style={styles.cardTouch}>
        <Animated.View style={[card.base, styles.cardFront, { opacity: cardOpacity, transform: [{ rotateY: frontInterpolate }] }]}>
          <Text style={[font.overline, { color: colors.violetMid }]}>QUESTION</Text>
          <Text style={[font.h3, { textAlign: 'center', marginVertical: 20 }]}>{current.question}</Text>
          <Text style={[font.caption, { color: colors.muted, marginTop: 20 }]}>👆 Appuyez pour voir la réponse</Text>
        </Animated.View>
        <Animated.View style={[card.base, styles.cardBack, { transform: [{ rotateY: backInterpolate }] }]}>
          <Text style={[font.overline, { color: colors.celadonDeep }]}>RÉPONSE</Text>
          <Text style={[font.body1, { textAlign: 'center', marginVertical: 20 }]}>{current.answer}</Text>
          <Text style={[font.caption, { color: colors.muted }]}>👆 Appuyez pour revenir</Text>
        </Animated.View>
      </TouchableOpacity>

      {flipped && (
        <View style={styles.rating}>
          <Text style={[font.overline, { color: colors.muted, textAlign: 'center', marginBottom: 14 }]}>ÉVALUE TA COMPRÉHENSION</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {RATINGS.map(r => (
              <TouchableOpacity key={r.key} style={[styles.ratingBtn, { backgroundColor: r.bg }]} onPress={handleRate}>
                <Text style={[font.label, { color: r.color }]}>{r.label}</Text>
                <Text style={[font.micro, { color: r.color, opacity: 0.7 }]}>{r.delay}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.parchemin },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.xxl, paddingTop: 12, paddingBottom: 8 },
  closeBtn: { width: 36, height: 36, borderRadius: radius.sm, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.sandLight, alignItems: 'center', justifyContent: 'center', ...shadows.xs },
  streak: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.celadonSoft, borderRadius: radius.full, paddingHorizontal: 10, paddingVertical: 4 },
  meta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.xxl, marginVertical: 12 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.celadonDeep },
  boxTag: { backgroundColor: colors.violetSoft, borderRadius: radius.full, paddingHorizontal: 10, paddingVertical: 4 },
  cardTouch: { flex: 1, marginHorizontal: spacing.xxl, marginBottom: 16 },
  cardFront: { position: 'absolute', top: 0, left: 0, right: 0, backfaceVisibility: 'hidden', justifyContent: 'center', alignItems: 'center', minHeight: 280 },
  cardBack: { backfaceVisibility: 'hidden', justifyContent: 'center', alignItems: 'center', minHeight: 280 },
  rating: { paddingHorizontal: spacing.xxl, paddingBottom: 24 },
  ratingBtn: { flex: 1, borderRadius: radius.sm, paddingVertical: 12, alignItems: 'center', gap: 2, borderWidth: 1, borderColor: 'rgba(0,0,0,0.05)' },
});