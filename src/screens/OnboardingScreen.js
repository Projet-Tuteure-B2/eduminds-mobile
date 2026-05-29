import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, spacing, shadows } from '../theme';

const FILIERES = [
  { id: 'sciences',  label: 'Sciences',      icon: 'flask-outline' },
  { id: 'maths',     label: 'Maths / Info',  icon: 'calculator-outline' },
  { id: 'lettres',   label: 'Lettres / SHS', icon: 'book-outline' },
  { id: 'medecine',  label: 'Médecine',      icon: 'medkit-outline' },
  { id: 'eco',       label: 'Éco / Droit',   icon: 'bar-chart-outline' },
  { id: 'ingenierie',label: 'Ingénierie',    icon: 'construct-outline' },
];

const LEVELS = ['L1 / L2', 'L3 / M1', 'M2', 'Doctorat'];

export default function OnboardingScreen({ navigation }) {
  const insets   = useSafeAreaInsets();
  const [step,    setStep]    = useState(0);
  const [filiere, setFiliere] = useState(null);
  const [level,   setLevel]   = useState('L3 / M1');

  const steps = [
    { num: 1, title: 'Quelle est ta filière ?', sub: 'On personnalise tes flashcards et ton planning en fonction.' },
    { num: 2, title: 'Quel est ton niveau ?',   sub: 'Cela nous aide à calibrer la difficulté des cartes.' },
  ];

  const canContinue = step === 0 ? !!filiere : true;

  const handleNext = () => {
    if (step < 1) { setStep(1); return; }
    navigation.replace('Main');
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* Barre de progression */}
      <View style={styles.progressBar}>
        {[0, 1].map(i => (
          <View
            key={i}
            style={[
              styles.progressStep,
              i < step  && styles.progressDone,
              i === step && styles.progressActive,
            ]}
          />
        ))}
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Étape */}
        <Text style={styles.stepLabel}>Étape {step + 1} sur 2</Text>
        <Text style={styles.title}>
          {steps[step].title.split(' ').slice(0, -1).join(' ')}{' '}
          <Text style={styles.titleEm}>{steps[step].title.split(' ').slice(-1)[0]}</Text>
        </Text>
        <Text style={styles.sub}>{steps[step].sub}</Text>

        {/* ── Étape 0 : filière ── */}
        {step === 0 && (
          <View style={styles.filiereGrid}>
            {FILIERES.map(f => (
              <TouchableOpacity
                key={f.id}
                style={[styles.filiereTile, filiere === f.id && styles.filiereTileOn]}
                onPress={() => setFiliere(f.id)}
                activeOpacity={0.75}
              >
                <View style={[styles.filiereIcon, filiere === f.id && styles.filiereIconOn]}>
                  <Ionicons
                    name={f.icon}
                    size={22}
                    color={filiere === f.id ? colors.white : colors.violet}
                  />
                </View>
                <Text style={[styles.filiereLabel, filiere === f.id && styles.filiereLabelOn]}>
                  {f.label}
                </Text>
                {filiere === f.id && (
                  <View style={styles.checkBadge}>
                    <Ionicons name="checkmark" size={11} color={colors.white} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* ── Étape 1 : niveau ── */}
        {step === 1 && (
          <View style={styles.levelSection}>
            <View style={styles.levelSegment}>
              {LEVELS.map(l => (
                <TouchableOpacity
                  key={l}
                  style={[styles.levelOpt, level === l && styles.levelOptOn]}
                  onPress={() => setLevel(l)}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.levelText, level === l && styles.levelTextOn]}>{l}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Info */}
            <View style={styles.infoPill}>
              <Ionicons name="information-circle-outline" size={18} color={colors.violet} />
              <Text style={styles.infoText}>
                L'évaluation diagnostique affinera ton vrai niveau une fois connecté.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Footer boutons */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        {step > 0 && (
          <TouchableOpacity style={styles.backBtn} onPress={() => setStep(step - 1)}>
            <Ionicons name="chevron-back" size={20} color={colors.inkSoft} />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.nextBtn, !canContinue && styles.nextBtnDisabled]}
          onPress={handleNext}
          disabled={!canContinue}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['#7A6589', '#6D597A', '#5A4866']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.nextGradient}
          >
            <Text style={styles.nextText}>{step === 1 ? 'Commencer' : 'Continuer'}</Text>
            <Ionicons name="arrow-forward" size={16} color={colors.white} />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.parchemin },

  progressBar: {
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: spacing.xxl,
    paddingTop: 8,
    paddingBottom: 0,
  },
  progressStep: {
    flex: 1, height: 4, borderRadius: 2,
    backgroundColor: colors.sandLight,
  },
  progressDone:   { backgroundColor: colors.celadonDeep },
  progressActive: { backgroundColor: colors.violet },

  scroll: { paddingHorizontal: spacing.xxl, paddingTop: 28, paddingBottom: 120 },

  stepLabel: {
    fontSize: 11, fontWeight: '700', letterSpacing: 1.2,
    textTransform: 'uppercase', color: colors.violet, marginBottom: 12,
  },
  title: {
    fontFamily: 'serif',
    fontSize: 26, fontWeight: '400',
    color: colors.ink, letterSpacing: -0.4,
    lineHeight: 34, marginBottom: 10,
  },
  titleEm: { color: colors.violet, fontStyle: 'italic' },
  sub: { fontSize: 14, color: colors.muted, lineHeight: 20, marginBottom: 28 },

  // Grille filières
  filiereGrid: {
    flexDirection: 'row', flexWrap: 'wrap', gap: 10,
  },
  filiereTile: {
    width: '47%',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: 16,
    alignItems: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderColor: colors.sand,
    position: 'relative',
    ...shadows.xs,
  },
  filiereTileOn: {
    borderColor: colors.violet,
    backgroundColor: colors.violetTint,
    ...shadows.violet,
  },
  filiereIcon: {
    width: 44, height: 44, borderRadius: 12,
    backgroundColor: colors.violetSoft,
    alignItems: 'center', justifyContent: 'center',
  },
  filiereIconOn: { backgroundColor: colors.violet },
  filiereLabel: { fontSize: 13, fontWeight: '600', color: colors.ink, textAlign: 'center' },
  filiereLabelOn: { color: colors.violet },
  checkBadge: {
    position: 'absolute', top: 8, right: 8,
    width: 18, height: 18, borderRadius: 9,
    backgroundColor: colors.violet,
    alignItems: 'center', justifyContent: 'center',
  },

  // Sélection niveau
  levelSection: { gap: 20 },
  levelSegment: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: radius.sm,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.sand,
    gap: 0,
  },
  levelOpt: {
    flex: 1, paddingVertical: 11,
    borderRadius: radius.xs,
    alignItems: 'center',
  },
  levelOptOn: { backgroundColor: colors.violet, ...shadows.violet },
  levelText: { fontSize: 13, fontWeight: '500', color: colors.muted },
  levelTextOn: { color: colors.white, fontWeight: '600' },

  infoPill: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    backgroundColor: colors.violetSoft,
    borderRadius: radius.sm,
    padding: 14,
  },
  infoText: { flex: 1, fontSize: 13, color: colors.inkSoft, lineHeight: 18 },

  // Footer
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: spacing.xxl,
    paddingTop: 16,
    backgroundColor: 'rgba(247,245,240,0.96)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(226,222,195,0.5)',
  },
  backBtn: {
    width: 50, height: 50, borderRadius: radius.sm,
    backgroundColor: colors.white,
    borderWidth: 1, borderColor: colors.sand,
    alignItems: 'center', justifyContent: 'center',
    ...shadows.xs,
  },
  nextBtn: { flex: 1, borderRadius: radius.sm, overflow: 'hidden' },
  nextBtnDisabled: { opacity: 0.5 },
  nextGradient: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, paddingVertical: 15,
  },
  nextText: { color: colors.white, fontSize: 15, fontWeight: '600' },
});
