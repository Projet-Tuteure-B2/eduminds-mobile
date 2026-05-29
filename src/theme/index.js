// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  EDUMINDS · DESIGN SYSTEM "COGNITION DOUCE"                              ║
// ║  Source unique de vérité pour toute l'identité visuelle de l'app.        ║
// ║  Importer depuis '../theme' ou './theme' (pas './theme/colors' obsolète).║
// ╚══════════════════════════════════════════════════════════════════════════╝
import { Platform } from 'react-native';

// ─── Palette ──────────────────────────────────────────────────────────────────
// Règle non-négociable : pas de #FFFFFF en fond d'écran principal.
// Le blanc reste autorisé pour les surfaces (cartes) posées sur le parchemin.
export const colors = {
  // Violet améthyste — couleur primaire
  violet:      '#6D597A',
  violetDeep:  '#5A4866',
  violetMid:   '#9B89A8',
  violetSoft:  '#EDE8F0',
  violetTint:  '#F5F1F7',

  // Bleu argile — secondaire / éléments d'information
  blue:        '#6E8894',
  blueDeep:    '#56707C',
  blueSoft:    '#EDF2F4',
  blueTint:    '#F4F7F8',

  // Vert céladon — succès, progression, streak
  celadon:     '#A2B997',
  celadonDeep: '#7A9E6A',
  celadonSoft: '#EDF2EA',
  celadonTint: '#F4F7F0',

  // Neutres parchemin & encre
  parchemin:      '#F7F5F0',  // fond principal de tous les écrans
  parcheminWarm:  '#FAF8F3',  // fond légèrement plus chaud (zones d'emphase douce)
  ink:            '#2B2D42',  // texte principal
  inkSoft:        '#4A4D63',  // texte secondaire
  sand:           '#E2DEC3',  // bordures, séparateurs
  sandLight:      '#EDEADB',
  sandDark:       '#C8C4A8',

  white:          '#FFFFFF',  // surfaces uniquement, jamais fond
  muted:          '#8B8B98',
  mutedLight:     '#B5B5BE',

  // Sémantique (statuts)
  warnBg:     '#FFF5E8',
  warnBorder: '#E8B870',
  warnText:   '#8A5A20',
  errBg:      '#FBEEEE',
  errBorder:  '#D89797',
  errText:    '#8A3A3A',

  // ── Alias retro-compatibles avec l'ancien colors.js ──────────────────────
  // (permettent aux composants qui importaient 'colors.text', etc. de continuer
  //  à marcher sans crasher en attendant qu'on migre)
  background:     '#F7F5F0',
  surface:        '#FFFFFF',
  surfaceAlt:     '#FAF8F3',
  border:         '#E2DEC3',
  borderDark:     '#C8C4A8',
  text:           '#2B2D42',
  textSecondary:  '#4A4D63',
  textMuted:      '#8B8B98',
  textLight:      '#B5B5BE',
  primary:        '#6D597A',
  primaryLight:   '#9B89A8',
  primaryDark:    '#5A4866',
  secondary:      '#6E8894',
  secondaryLight: '#9BAEB8',
  secondaryDark:  '#56707C',
  accent:         '#A2B997',
  accentLight:    '#C4D4B9',
  accentDark:     '#7A9E6A',
  success:        '#A2B997',
  warning:        '#E8B870',
  error:          '#D89797',
  glassLight:     'rgba(255, 255, 255, 0.72)',
  glassDark:      'rgba(43, 45, 66, 0.30)',
  glassBorder:    'rgba(255, 255, 255, 0.20)',
};

// ─── Rayons de bordure ────────────────────────────────────────────────────────
export const radius = {
  xs:   8,
  sm:   12,
  md:   16,
  lg:   20,
  xl:   24,
  xxl:  28,
  full: 999,
};

// ─── Ombres (douces, à peine visibles — c'est le ton) ─────────────────────────
export const shadows = {
  xs: {
    shadowColor: '#2B2D42',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowColor: '#2B2D42',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  md: {
    shadowColor: '#2B2D42',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  lg: {
    shadowColor: '#2B2D42',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.10,
    shadowRadius: 24,
    elevation: 6,
  },
  // Ombres colorées pour boutons importants
  violet: {
    shadowColor: '#6D597A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 20,
    elevation: 5,
  },
  celadon: {
    shadowColor: '#7A9E6A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 20,
    elevation: 5,
  },
};

// ─── Espacements (système 4 px) ───────────────────────────────────────────────
export const spacing = {
  xs:     4,
  sm:     8,
  md:     12,
  lg:     16,
  xl:     20,
  xxl:    24,
  xxxl:   32,
  section: 40,
};

// ─── Typographie ──────────────────────────────────────────────────────────────
// Cible : Fraunces (serif) pour les titres + Inter (sans-serif) pour le corps.
// Fallback système : Georgia sur iOS, 'serif' sur Android. Pour avoir vraiment
// Fraunces, voir le README — il faut charger la police via expo-font.
const serif = Platform.OS === 'ios' ? 'Georgia' : 'serif';

export const fontFamily = {
  serif,                                              // Titres (Fraunces fallback)
  sans:  Platform.OS === 'ios' ? 'System' : 'sans-serif',  // Corps (Inter fallback)
};

export const font = {
  // ── Display — grands titres éditoriaux ────────────────────────────────────
  display:   { fontFamily: serif, fontSize: 36, fontWeight: '400', letterSpacing: -0.8, lineHeight: 42 },
  displaySm: { fontFamily: serif, fontSize: 28, fontWeight: '400', letterSpacing: -0.5, lineHeight: 34 },

  // ── Titres ────────────────────────────────────────────────────────────────
  h1: { fontFamily: serif, fontSize: 26, fontWeight: '400', letterSpacing: -0.4, lineHeight: 32 },
  h2: { fontFamily: serif, fontSize: 22, fontWeight: '400', letterSpacing: -0.3, lineHeight: 28 },
  h3: { fontSize: 17, fontWeight: '600', letterSpacing: -0.2, lineHeight: 22 },
  h4: { fontSize: 15, fontWeight: '600', letterSpacing: -0.1, lineHeight: 20 },

  // ── Corps ─────────────────────────────────────────────────────────────────
  body1: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  body2: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
  body3: { fontSize: 13, fontWeight: '400', lineHeight: 18 },

  // ── Labels & méta ─────────────────────────────────────────────────────────
  label:    { fontSize: 12, fontWeight: '600', letterSpacing: 0.2, lineHeight: 16 },
  caption:  { fontSize: 12, fontWeight: '400', lineHeight: 16 },
  micro:    { fontSize: 11, fontWeight: '500', lineHeight: 14 },
  overline: { fontSize: 10, fontWeight: '700', letterSpacing: 1.4, textTransform: 'uppercase', lineHeight: 14 },
};

// ─── Préréglages "carte" ──────────────────────────────────────────────────────
export const card = {
  base: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(226,222,195,0.5)',
    ...shadows.xs,
  },
  soft: {
    backgroundColor: colors.parcheminWarm,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(226,222,195,0.4)',
  },
};

// ─── Préréglages "bouton" ─────────────────────────────────────────────────────
export const btn = {
  primary: {
    backgroundColor: colors.violet,
    borderRadius: radius.sm,
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    ...shadows.violet,
  },
  secondary: {
    backgroundColor: colors.white,
    borderRadius: radius.sm,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    borderWidth: 1.5,
    borderColor: colors.violet,
    ...shadows.xs,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderRadius: radius.sm,
    paddingVertical: 12,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  primaryText:   { color: colors.white, fontSize: 15, fontWeight: '600', letterSpacing: -0.1 },
  secondaryText: { color: colors.violet, fontSize: 14, fontWeight: '600' },
  ghostText:     { color: colors.inkSoft, fontSize: 14, fontWeight: '500' },
};

// ─── Gradients réutilisables ──────────────────────────────────────────────────
export const gradients = {
  violet:    ['#7A6589', '#6D597A', '#5A4866'],
  celadon:   ['#B9CEB0', '#A2B997', '#7A9E6A'],
  parchemin: ['#FAF8F3', '#F7F5F0'],
  ink:       ['#3A3D55', '#2B2D42'],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
// Couleur d'intensité de la heatmap (utilisée par HomeScreen)
export const heatColor = (v) => {
  if (!v)       return colors.sandLight;
  if (v === 1)  return '#D4DFCA';
  if (v === 2)  return colors.celadon;
  if (v === 3)  return colors.celadonDeep;
  return '#567A47';
};
