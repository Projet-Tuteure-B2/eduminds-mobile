import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, shadows } from '../theme';

const QUESTIONS = [
  {
    id: 1,
    difficulty: 'Avancé',
    text: "Dans quelle condition métabolique la fermentation lactique est-elle privilégiée par les cellules musculaires ?",
    options: [
      { id: 'A', text: "En présence d'oxygène abondant" },
      { id: 'B', text: "En conditions anaérobies / manque d'O₂" },
      { id: 'C', text: "Lors d'une hyperglycémie marquée" },
      { id: 'D', text: "Avec un faible taux de NADH" },
    ],
    correct: 'B',
    explanation: "En anaérobie, les cellules convertissent le pyruvate en lactate pour régénérer le NAD⁺ et maintenir la glycolyse.",
  },
];

const TIMER_MAX = 90;

export default function DiagnosticScreen({ navigation }) {
  const insets     = useSafeAreaInsets();
  const [qIdx,     setQIdx]     = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMER_MAX);
  const timerWidth = useRef(new Animated.Value(1)).current;

  const q = QUESTIONS[qIdx];
  const totalQ = 12;

  useEffect(() => {
    const anim = Animated.timing(timerWidth, {
      toValue: 0,
      duration: TIMER_MAX * 1000,
      useNativeDriver: false,
    });
    anim.start();
    const iv = setInterval(() => {
      setTimeLeft(t => (t <= 1 ? 0 : t - 1));
    }, 1000);
    return () => { anim.stop(); clearInterval(iv); };
  }, [qIdx]);

  const handleSelect = (id) => {
    if (selected) return;
    setSelected(id);
    setRevealed(true);
  };

  const handleNext = () => {
    navigation.replace('SessionResults', { total: totalQ, correct: 8 });
  };

  const optStyle = (id) => {
    if (!revealed) return styles.opt;
    if (id === q.correct) return [styles.opt, styles.optCorrect];
    if (id === selected && id !== q.correct) return [styles.opt, styles.optWrong];
    return styles.opt;
  };
  const optLetterStyle = (id) => {
    if (!revealed) return styles.optLetter;
    if (id === q.correct) return [styles.optLetter, styles.optLetterCorrect];
    if (id === selected && id !== q.correct) return [styles.optLetter, styles.optLetterWrong];
    return styles.optLetter;
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* En-tête */}
      <View style={styles.header}>
        <View style={styles.stagePill}>
          <Text style={styles.stageText}>Q {qIdx + 1} / {totalQ}</Text>
        </View>
        <Text style={styles.stageLabel}>Diagnostic · <Text style={styles.stageBold}>Biochimie</Text></Text>
        <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={18} color={colors.inkSoft} />
        </TouchableOpacity>
      </View>

      {/* Timer */}
      <View style={styles.timerWrap}>
        <View style={styles.timerTrack}>
          <Animated.View style={[styles.timerFill, { flex: timerWidth }]} />
        </View>
        <Text style={styles.timerText}>{String(Math.floor(timeLeft / 60)).padStart(2, '0')}:{String(timeLeft % 60).padStart(2, '0')}</Text>
      </View>

      {/* Carte question */}
      <View style={styles.questionCard}>
        <View style={styles.diffBadge}>
          <Ionicons name="flash-outline" size={12} color={colors.warnText} />
          <Text style={styles.diffText}>Difficulté · {q.difficulty}</Text>
        </View>
        <Text style={styles.questionText}>{q.text}</Text>

        <View style={styles.options}>
          {q.options.map(o => (
            <TouchableOpacity
              key={o.id}
              style={optStyle(o.id)}
              onPress={() => handleSelect(o.id)}
              activeOpacity={0.8}
              disabled={!!selected}
            >
              <View style={optLetterStyle(o.id)}>
                <Text style={styles.optLetterText}>{o.id}</Text>
              </View>
              <Text style={styles.optText}>{o.text}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Explication */}
      {revealed && (
        <View style={styles.explanationCard}>
          <Ionicons name="information-circle-outline" size={17} color={colors.violet} />
          <Text style={styles.explanationText}>{q.explanation}</Text>
        </View>
      )}

      {/* Avertissement */}
      <View style={styles.warnRow}>
        <Ionicons name="warning-outline" size={14} color={colors.warnText} />
        <Text style={styles.warnText}>Reste sur l'application — sortir interrompt l'évaluation.</Text>
      </View>

      {/* Bouton suivant */}
      {revealed && (
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
          <Text style={styles.nextBtnText}>Question suivante</Text>
          <Ionicons name="arrow-forward" size={16} color={colors.white} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.parchemin },

  header: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: spacing.xxl, paddingTop: 10, paddingBottom: 14,
  },
  stagePill: {
    backgroundColor: colors.violet, borderRadius: radius.full,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  stageText: { fontSize: 11, fontWeight: '700', color: colors.white },
  stageLabel: { flex: 1, fontSize: 12, color: colors.muted },
  stageBold: { fontWeight: '700', color: colors.ink },
  closeBtn: {
    width: 36, height: 36, borderRadius: radius.xs,
    backgroundColor: colors.white, borderWidth: 1, borderColor: 'rgba(226,222,195,0.6)',
    alignItems: 'center', justifyContent: 'center', ...shadows.xs,
  },

  timerWrap: { paddingHorizontal: spacing.xxl, marginBottom: 16 },
  timerTrack: {
    height: 6, backgroundColor: colors.sandLight,
    borderRadius: 3, overflow: 'hidden', flexDirection: 'row', marginBottom: 5,
  },
  timerFill: { backgroundColor: colors.violet, borderRadius: 3 },
  timerText: { fontSize: 11, color: colors.muted, textAlign: 'right', fontVariant: ['tabular-nums'] },

  questionCard: {
    backgroundColor: colors.white, marginHorizontal: spacing.xxl,
    borderRadius: radius.lg, padding: 18,
    borderWidth: 1, borderColor: 'rgba(226,222,195,0.5)',
    ...shadows.sm, flex: 1,
  },
  diffBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: colors.warnBg, borderRadius: radius.full,
    paddingHorizontal: 10, paddingVertical: 4,
    alignSelf: 'flex-start', marginBottom: 14,
  },
  diffText: { fontSize: 11, fontWeight: '600', color: colors.warnText },
  questionText: {
    fontFamily: 'serif', fontSize: 16, fontWeight: '400',
    color: colors.ink, lineHeight: 24, letterSpacing: -0.1, marginBottom: 18,
  },

  options: { gap: 10 },
  opt: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: colors.parcheminWarm,
    borderWidth: 1.5, borderColor: colors.sand,
    borderRadius: radius.sm, padding: 14,
  },
  optCorrect: { borderColor: colors.celadonDeep, backgroundColor: colors.celadonSoft },
  optWrong:   { borderColor: colors.errBorder,   backgroundColor: colors.errBg },
  optLetter: {
    width: 26, height: 26, borderRadius: 8,
    backgroundColor: colors.white, borderWidth: 1, borderColor: colors.sand,
    alignItems: 'center', justifyContent: 'center',
  },
  optLetterCorrect: { backgroundColor: colors.celadonDeep, borderColor: colors.celadonDeep },
  optLetterWrong:   { backgroundColor: colors.errBorder,   borderColor: colors.errBorder },
  optLetterText: { fontSize: 11, fontWeight: '700', color: colors.inkSoft },
  optText: { flex: 1, fontSize: 13, color: colors.ink, lineHeight: 18 },

  explanationCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    backgroundColor: colors.violetSoft,
    marginHorizontal: spacing.xxl, marginTop: 12,
    borderRadius: radius.sm, padding: 14,
  },
  explanationText: { flex: 1, fontSize: 12, color: colors.inkSoft, lineHeight: 18 },

  warnRow: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 8,
    marginHorizontal: spacing.xxl, marginTop: 10,
    backgroundColor: colors.warnBg, borderWidth: 1, borderColor: colors.warnBorder,
    borderRadius: radius.sm, padding: 10,
  },
  warnText: { flex: 1, fontSize: 11, color: colors.warnText, lineHeight: 16 },

  nextBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: colors.violet, marginHorizontal: spacing.xxl, marginTop: 12,
    marginBottom: 24, paddingVertical: 15, borderRadius: radius.sm,
    ...shadows.violet,
  },
  nextBtnText: { color: colors.white, fontSize: 15, fontWeight: '600' },
});
