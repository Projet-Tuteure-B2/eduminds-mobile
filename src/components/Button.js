// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  Button — bouton unifié avec 4 variantes.                                ║
// ║                                                                          ║
// ║  Usage :                                                                 ║
// ║    <Button label="Démarrer" onPress={...} />                             ║
// ║    <Button label="Annuler" variant="secondary" />                        ║
// ║    <Button label="Continuer" icon="arrow-forward" iconPosition="right"/> ║
// ║    <Button label="Chargement…" loading />                                ║
// ╚══════════════════════════════════════════════════════════════════════════╝
import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadows } from '../theme';

export default function Button({
  label,
  onPress,
  variant = 'primary',          // 'primary' | 'secondary' | 'ghost' | 'danger'
  icon,                         // nom d'icône Ionicons (ex: 'play')
  iconPosition = 'left',
  loading = false,
  disabled = false,
  fullWidth = true,
  style,
}) {
  const isPrimary  = variant === 'primary';
  const isDanger   = variant === 'danger';
  const isGhost    = variant === 'ghost';
  const isSecondary = variant === 'secondary';

  const containerStyle = [
    styles.base,
    isPrimary   && styles.primary,
    isSecondary && styles.secondary,
    isGhost     && styles.ghost,
    isDanger    && styles.danger,
    fullWidth   && { alignSelf: 'stretch' },
    (disabled || loading) && styles.disabled,
    style,
  ];

  const textStyle = [
    styles.textBase,
    isPrimary   && styles.textPrimary,
    isSecondary && styles.textSecondary,
    isGhost     && styles.textGhost,
    isDanger    && styles.textDanger,
  ];

  const iconColor =
    isPrimary || isDanger ? colors.white
    : isSecondary         ? colors.violet
    : colors.inkSoft;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
      style={containerStyle}
    >
      {loading ? (
        <ActivityIndicator size="small" color={iconColor} />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <Ionicons name={icon} size={17} color={iconColor} />
          )}
          <Text style={textStyle}>{label}</Text>
          {icon && iconPosition === 'right' && (
            <Ionicons name={icon} size={17} color={iconColor} />
          )}
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: radius.sm,
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  primary: {
    backgroundColor: colors.violet,
    ...shadows.violet,
  },
  secondary: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.violet,
    ...shadows.xs,
  },
  ghost: {
    backgroundColor: 'transparent',
    paddingVertical: 12,
  },
  danger: {
    backgroundColor: colors.errText,
    ...shadows.sm,
  },
  disabled: {
    opacity: 0.5,
  },
  textBase: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  textPrimary:   { color: colors.white },
  textSecondary: { color: colors.violet },
  textGhost:     { color: colors.inkSoft },
  textDanger:    { color: colors.white },
});
