// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  Tag — petit badge "pill" coloré.                                        ║
// ║  Usage : <Tag label="Boîte 3" color="violet" />                          ║
// ║          <Tag label="14j" color="celadon" icon="flame" />                ║
// ╚══════════════════════════════════════════════════════════════════════════╝
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';

const PALETTES = {
  violet:  { bg: colors.violetSoft,  fg: colors.violet      },
  blue:    { bg: colors.blueSoft,    fg: colors.blueDeep    },
  celadon: { bg: colors.celadonSoft, fg: colors.celadonDeep },
  warn:    { bg: colors.warnBg,      fg: colors.warnText    },
  error:   { bg: colors.errBg,       fg: colors.errText     },
  neutral: { bg: colors.sandLight,   fg: colors.inkSoft     },
};

export default function Tag({
  label,
  color = 'violet',
  icon,
  size = 'md',  // 'sm' | 'md'
  style,
}) {
  const palette = PALETTES[color] ?? PALETTES.violet;
  const isSm = size === 'sm';

  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: palette.bg,
          paddingHorizontal: isSm ? 8  : 10,
          paddingVertical:   isSm ? 3  : 5,
        },
        style,
      ]}
    >
      {icon && (
        <Ionicons name={icon} size={isSm ? 11 : 13} color={palette.fg} />
      )}
      <Text
        style={[
          styles.text,
          {
            color: palette.fg,
            fontSize: isSm ? 10 : 12,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '600',
    letterSpacing: -0.1,
  },
});
