// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  StatCard — petite carte de statistique avec gros chiffre serif.         ║
// ║  Corrigé : utilisait `background:` (CSS) qui ne marche pas en RN.        ║
// ║                                                                          ║
// ║  Usage :                                                                 ║
// ║    <StatCard value="14" label="jours\nde suite" variant="violet" />     ║
// ║    <StatCard value="68%" label="taux de réussite" variant="blue" />     ║
// ╚══════════════════════════════════════════════════════════════════════════╝
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, fontFamily } from '../theme';

const VARIANTS = {
  violet:  { bg: colors.violetTint,  value: colors.violet      },
  blue:    { bg: colors.blueTint,    value: colors.blueDeep    },
  celadon: { bg: colors.celadonTint, value: colors.celadonDeep },
  ink:     { bg: colors.parcheminWarm, value: colors.ink       },
};

export default function StatCard({
  value,
  label,
  variant = 'violet',
  style,
}) {
  const v = VARIANTS[variant] ?? VARIANTS.violet;

  return (
    <View style={[styles.card, { backgroundColor: v.bg }, style]}>
      <Text style={[styles.value, { color: v.value }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: radius.md,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: 'rgba(226,222,195,0.4)',
  },
  value: {
    fontFamily: fontFamily.serif,
    fontSize: 26,
    fontWeight: '400',
    letterSpacing: -0.4,
    lineHeight: 30,
  },
  label: {
    fontSize: 10,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 14,
    fontWeight: '500',
    marginTop: 2,
  },
});
