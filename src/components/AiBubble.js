// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  AiBubble — Bulle de l'assistant IA.                                     ║
// ║  Affiche un message conversationnel avec mise en évidence de mots-clés.  ║
// ║                                                                          ║
// ║  Usage :                                                                 ║
// ║    <AiBubble message="Tu as 12 cartes à réviser aujourd'hui."           ║
// ║              highlights={['12 cartes', 'aujourd\'hui']} />               ║
// ╚══════════════════════════════════════════════════════════════════════════╝
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, shadows, font } from '../theme';

export default function AiBubble({
  message,
  highlights = [],            // tableau de chaînes à mettre en évidence (ou single string)
  highlightColor = colors.violet,
  icon = 'sparkles',
  tag = 'EDUMINDS · ASSISTANT',
}) {
  // Normaliser highlights en tableau
  const list = Array.isArray(highlights) ? highlights : [highlights];

  return (
    <View style={styles.bubble}>
      <View style={styles.avatar}>
        <Ionicons name={icon} size={18} color={colors.parchemin} />
      </View>

      <View style={styles.content}>
        <Text style={styles.tag}>{tag}</Text>
        <Text style={styles.message}>
          {renderWithHighlights(message, list, highlightColor)}
        </Text>
      </View>
    </View>
  );
}

// Découpe le message en segments et stylise les mots-clés sans casser le flux
function renderWithHighlights(message, highlights, color) {
  if (!highlights.length) return message;

  // Regex échappant les caractères spéciaux puis split capturant
  const escaped = highlights
    .filter(Boolean)
    .map(h => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!escaped.length) return message;

  const regex = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = message.split(regex);

  return parts.map((part, i) => {
    const isHighlight = highlights.includes(part);
    return (
      <Text
        key={i}
        style={isHighlight ? { color, fontWeight: '700' } : undefined}
      >
        {part}
      </Text>
    );
  });
}

const styles = StyleSheet.create({
  bubble: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: colors.white,
    marginHorizontal: spacing.xxl,
    marginBottom: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(226,222,195,0.55)',
    alignItems: 'flex-start',
    ...shadows.xs,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.violet,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.violet,
  },
  content: {
    flex: 1,
    paddingTop: 2,
  },
  tag: {
    ...font.overline,
    color: colors.violet,
    marginBottom: 6,
  },
  message: {
    ...font.body2,
    color: colors.ink,
  },
});
