import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing } from '../theme';

const QUESTION = {
  num: 3, total: 5,
  text: "Quel ion traverse la membrane lors de la phase de dépolarisation du potentiel d'action ?",
  options: [
    { letter: 'A', text: 'Potassium (K⁺) sortant' },
    { letter: 'B', text: 'Sodium (Na⁺) entrant' },
    { letter: 'C', text: 'Calcium (Ca²⁺) sortant' },
    { letter: 'D', text: 'Chlore (Cl⁻) entrant' },
  ],
  correct: 'B',
};

const LEADERBOARD = [
  { rank: 1, name: 'Toi · Marcel', pts: 240, you: true  },
  { rank: 2, name: 'Laure E.',     pts: 210, you: false },
  { rank: 3, name: 'Kwame A.',     pts: 185, you: false },
];

const TIMER_MAX = 12;

export default function ChallengeLiveScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const code   = route?.params?.code ?? 'SYN-4F7K';
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(TIMER_MAX);
  const progressAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 0,
      duration: TIMER_MAX * 1000,
      useNativeDriver: false,
    }).start();

    const interval = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(interval); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const strokeDashoffset = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [314, 0],
  });

  return (
    <LinearGradient
      colors={['#5A4866', '#6D597A', '#56707C']}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={[styles.root, { paddingTop: insets.top }]}
    >
      {/* Halos */}
      <View style={styles.haloTL} />
      <View style={styles.haloBR} />

      {/* Barre du haut */}
      <View style={styles.topBar}>
        <View style={styles.roomInfo}>
          <Text style={styles.roomLabel}>SALLE · <Text style={styles.roomCode}>{code}</Text></Text>
        </View>
        <TouchableOpacity style={styles.leaveBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={12} color={colors.white} />
          <Text style={styles.leaveText}>Quitter</Text>
        </TouchableOpacity>
      </View>

      {/* Numéro question */}
      <Text style={styles.questionNum}>QUESTION {QUESTION.num} / {QUESTION.total}</Text>

      {/* Timer circulaire */}
      <View style={styles.timerWrap}>
        <Animated.View style={styles.timerInner}>
          <Text style={styles.timerNum}>{timeLeft}</Text>
          <Text style={styles.timerSec}>s</Text>
        </Animated.View>
        {/* Anneau simplifié avec View */}
        <View style={styles.timerRing} />
      </View>

      {/* Question */}
      <View style={styles.questionCard}>
        <Text style={styles.questionText}>{QUESTION.text}</Text>
      </View>

      {/* Options */}
      <View style={styles.optionsGrid}>
        {QUESTION.options.map(o => (
          <TouchableOpacity
            key={o.letter}
            style={[
              styles.option,
              selected === o.letter && styles.optionSelected,
            ]}
            onPress={() => !selected && setSelected(o.letter)}
            activeOpacity={0.8}
          >
            <View style={[styles.optLetter, selected === o.letter && styles.optLetterSelected]}>
              <Text style={[styles.optLetterText, selected === o.letter && { color: colors.violet }]}>
                {o.letter}
              </Text>
            </View>
            <Text style={[styles.optText, selected === o.letter && { color: colors.violetDeep, fontWeight: '700' }]}>
              {o.text}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Mini classement */}
      <View style={styles.lbCard}>
        <Text style={styles.lbTitle}>CLASSEMENT EN DIRECT</Text>
        {LEADERBOARD.map(p => (
          <View key={p.rank} style={styles.lbRow}>
            <Text style={[styles.lbRank, p.you && { color: colors.celadon }]}>{p.rank}</Text>
            <Text style={[styles.lbName, p.you && { color: colors.celadon }]}>{p.name}</Text>
            <Text style={styles.lbPts}>{p.pts}</Text>
          </View>
        ))}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: spacing.xxl },
  haloTL: {
    position: 'absolute', top: -60, left: -60,
    width: 240, height: 240, borderRadius: 120,
    backgroundColor: 'rgba(162,185,151,0.18)',
  },
  haloBR: {
    position: 'absolute', bottom: -80, right: -80,
    width: 220, height: 220, borderRadius: 110,
    backgroundColor: 'rgba(247,245,240,0.08)',
  },

  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, marginBottom: 12 },
  roomInfo: {},
  roomLabel: { fontSize: 10, fontWeight: '600', letterSpacing: 1, color: 'rgba(247,245,240,0.65)' },
  roomCode: { color: colors.white, fontFamily: 'serif' },
  leaveBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)',
    borderRadius: radius.full, paddingHorizontal: 12, paddingVertical: 6,
  },
  leaveText: { fontSize: 11, fontWeight: '600', color: colors.white },

  questionNum: {
    textAlign: 'center', fontSize: 10, fontWeight: '700',
    letterSpacing: 1.5, color: colors.celadon, marginBottom: 8,
  },

  timerWrap: {
    width: 90, height: 90, borderRadius: 45,
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 14,
    borderWidth: 5, borderColor: colors.celadon,
  },
  timerInner: { flexDirection: 'row', alignItems: 'baseline' },
  timerNum: { fontFamily: 'serif', fontSize: 30, fontWeight: '400', color: colors.white },
  timerSec: { fontSize: 13, color: 'rgba(255,255,255,0.5)', marginLeft: 1 },
  timerRing: {},

  questionCard: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)',
    borderRadius: radius.lg, padding: 18, marginBottom: 14,
  },
  questionText: {
    fontFamily: 'serif', fontSize: 16, fontWeight: '400',
    color: colors.white, lineHeight: 24, letterSpacing: -0.1,
  },

  optionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  option: {
    width: '48%',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.18)',
    borderRadius: radius.sm, padding: 12,
    flexDirection: 'row', alignItems: 'center', gap: 8,
    minHeight: 68,
  },
  optionSelected: {
    backgroundColor: colors.celadon,
    borderColor: colors.celadon,
  },
  optLetter: {
    width: 22, height: 22, borderRadius: 7,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  optLetterSelected: { backgroundColor: colors.violetDeep },
  optLetterText: { fontSize: 11, fontWeight: '700', color: colors.white },
  optText: { flex: 1, fontSize: 12, fontWeight: '500', color: colors.white, lineHeight: 16 },

  lbCard: {
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: radius.lg, padding: 12,
  },
  lbTitle: { fontSize: 9, fontWeight: '700', letterSpacing: 1.2, color: 'rgba(255,255,255,0.55)', marginBottom: 8, textTransform: 'uppercase' },
  lbRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6 },
  lbRank: { fontFamily: 'serif', fontSize: 14, fontWeight: '400', color: 'rgba(255,255,255,0.7)', width: 18 },
  lbName: { flex: 1, fontSize: 12, fontWeight: '600', color: colors.white },
  lbPts: { fontSize: 12, fontWeight: '700', color: colors.white },
});
