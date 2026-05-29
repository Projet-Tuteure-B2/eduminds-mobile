// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  AppBrand — Le wordmark "EduMinds." avec le point coloré.                ║
// ║  À utiliser partout où la marque apparaît en texte (header, splash,      ║
// ║  écrans d'auth, etc.) pour assurer la cohérence visuelle.                ║
// ╚══════════════════════════════════════════════════════════════════════════╝
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontFamily } from '../theme';

export default function AppBrand({
  size = 'md',             // 'sm' | 'md' | 'lg' | 'xl'
  color = colors.ink,      // couleur du texte
  dotColor = colors.celadonDeep,
  italic = false,
}) {
  const cfg = SIZE_MAP[size] ?? SIZE_MAP.md;

  return (
    <View style={styles.row}>
      <Text
        style={[
          styles.text,
          {
            fontSize: cfg.font,
            color,
            lineHeight: cfg.line,
            letterSpacing: cfg.spacing,
            fontStyle: italic ? 'italic' : 'normal',
          },
        ]}
      >
        EduMinds
      </Text>
      <View
        style={[
          styles.dot,
          {
            width:  cfg.dot,
            height: cfg.dot,
            borderRadius: cfg.dot / 2,
            backgroundColor: dotColor,
            marginLeft: cfg.dotGap,
            marginBottom: cfg.dotOffset,
          },
        ]}
      />
    </View>
  );
}

const SIZE_MAP = {
  sm: { font: 16, line: 20, spacing: -0.2, dot: 5,  dotGap: 3, dotOffset: 2 },
  md: { font: 21, line: 26, spacing: -0.3, dot: 7,  dotGap: 4, dotOffset: 3 },
  lg: { font: 32, line: 38, spacing: -0.6, dot: 10, dotGap: 5, dotOffset: 4 },
  xl: { font: 46, line: 52, spacing: -1.0, dot: 14, dotGap: 6, dotOffset: 6 },
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',  // aligne le point sur la base des lettres
  },
  text: {
    fontFamily: fontFamily.serif,
    fontWeight: '400',
  },
  dot: {
    // les dimensions sont injectées dynamiquement
  },
});
