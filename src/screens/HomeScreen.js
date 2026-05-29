// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  HomeScreen — Tableau de bord (Dashboard).                               ║
// ║                                                                          ║
// ║  Corrections vs version précédente :                                     ║
// ║   · suppression du <View> à l'intérieur de <Text> (illégal en RN)        ║
// ║   · suppression de `display: 'inline-block'` (CSS, illégal en RN)        ║
// ║   · utilisation d'AppBrand pour cohérence                                ║
// ║   · utilisation des composants StatCard, AiBubble, Tag réutilisables     ║
// ║   · heatmap recalibrée pour bien remplir l'espace                        ║
// ╚══════════════════════════════════════════════════════════════════════════╝
import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Animated, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, shadows, font, fontFamily, heatColor } from '../theme';
import AppBrand from '../components/AppBrand';
import AiBubble from '../components/AiBubble';
import StatCard from '../components/StatCard';
import Tag from '../components/Tag';

const { width } = Dimensions.get('window');

// ─── Données mock (à remplacer par des appels API plus tard) ──────────────────
const SUBJECTS = [
  { id: 1, name: 'Biochimie',    meta: '42 cartes · Boîte 3', progress: 78, color: colors.celadonDeep, icon: 'flask-outline', nextReview: "Aujourd'hui" },
  { id: 2, name: 'Physiologie',  meta: '28 cartes · Boîte 2', progress: 54, color: colors.blue,        icon: 'heart-outline', nextReview: 'Demain'       },
  { id: 3, name: 'Anatomie',     meta: '35 cartes · Boîte 1', progress: 32, color: colors.violet,      icon: 'body-outline',  nextReview: 'Dans 2j'      },
];

// Heatmap 140 jours (valeurs 0-4) — 7 lignes × 20 colonnes
const HEAT_VALUES = [
  2,3,1,4,2,1,3, 4,2,3,1,4,2,2, 1,3,4,2,3,4,1,
  2,1,2,3,1,2,3, 4,3,2,4,3,2,0, 1,2,3,4,3,2,1,
  0,1,2,3,2,1,2, 3,4,3,2,1,0,1, 2,3,2,1,2,3,4,
  3,2,1,2,1,0,1, 2,3,4,3,2,1,0, 1,2,3,2,1,0,1,
  3,2,4,3,2,1,2, 3,4,3,2,1,0,1, 2,3,2,1,2,3,4,
  3,2,1,2,1,0,1, 2,3,4,3,2,1,0, 1,2,3,2,1,2,3,
  4,3,2,1,0,1,2, 3,4,3,2,1,0,1, 2,3,2,1,2,1,0,
];

export default function HomeScreen({ navigation }) {
  const insets  = useSafeAreaInsets();
  const fadeY   = useRef(new Animated.Value(20)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 480, useNativeDriver: true }),
      Animated.spring(fadeY,   { toValue: 0, friction: 10, tension: 40, useNativeDriver: true }),
    ]).start();
  }, []);

  // Taille des cellules de heatmap : la zone fait (width - 48 marges - 32 padding carte)
  // divisée en 20 colonnes avec 3px de gap entre elles → on calcule la largeur cellule
  const cellSize = (width - 48 - 32 - 3 * 19) / 20;

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity, transform: [{ translateY: fadeY }] }}>

          {/* ── En-tête ── */}
          <View style={styles.header}>
            <View>
              <AppBrand size="md" />
              <Text style={styles.date}>Mercredi 28 mai · 12 cartes t'attendent</Text>
            </View>
            <View style={styles.headerIcons}>
              <TouchableOpacity
                style={styles.iconBtn}
                onPress={() => navigation.navigate('Notifications')}
                activeOpacity={0.7}
              >
                <Ionicons name="notifications-outline" size={20} color={colors.inkSoft} />
                <View style={styles.badge} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.avatarBtn}
                onPress={() => navigation.navigate('Profile')}
                activeOpacity={0.8}
              >
                <Text style={styles.avatarText}>M</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* ── Salutation ── */}
          <View style={styles.greeting}>
            <Text style={styles.hi}>
              Bonjour, <Text style={styles.hiEm}>Marcel</Text>
            </Text>
          </View>

          {/* ── Bulle IA ── */}
          <AiBubble
            message="Tu as 12 cartes à réviser aujourd'hui. On commence par Biochimie ?"
            highlights={['12 cartes', 'Biochimie']}
          />

          {/* ── Stats ── */}
          <View style={styles.statsRow}>
            <StatCard value="14"  label={'jours\nde suite'}     variant="violet"  />
            <StatCard value="68%" label={'taux de\nréussite'}    variant="blue"    />
            <StatCard value="247" label={'cartes\nmaîtrisées'}  variant="celadon" />
          </View>

          {/* ── Heatmap ── */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Activité de mémorisation</Text>
              <Text style={styles.cardMeta}>20 sem.</Text>
            </View>
            <View style={styles.heatmap}>
              {HEAT_VALUES.map((v, i) => (
                <View
                  key={i}
                  style={[
                    styles.heatCell,
                    {
                      width: cellSize,
                      height: cellSize,
                      backgroundColor: heatColor(v),
                    },
                  ]}
                />
              ))}
            </View>
            <View style={styles.heatLegend}>
              <Text style={styles.heatLegendLabel}>Moins</Text>
              {[0, 1, 2, 3, 4].map(v => (
                <View key={v} style={[styles.heatSwatch, { backgroundColor: heatColor(v) }]} />
              ))}
              <Text style={styles.heatLegendLabel}>Plus</Text>
            </View>
          </View>

          {/* ── Matières ── */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Matières · Leitner</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Subjects')}>
                <Text style={styles.cardMetaLink}>Voir tout</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.subjectList}>
              {SUBJECTS.map((s) => (
                <TouchableOpacity
                  key={s.id}
                  style={styles.subjectRow}
                  onPress={() => navigation.navigate('SubjectDetail', { subject: s })}
                  activeOpacity={0.8}
                >
                  <View style={[styles.subjectIcon, { backgroundColor: s.color }]}>
                    <Ionicons name={s.icon} size={18} color={colors.white} />
                  </View>
                  <View style={styles.subjectInfo}>
                    <Text style={styles.subjectName}>{s.name}</Text>
                    <Text style={styles.subjectMeta}>{s.meta}</Text>
                  </View>
                  <View style={styles.subjectRight}>
                    <Tag
                      label={s.nextReview}
                      color={s.nextReview === "Aujourd'hui" ? 'celadon' : 'neutral'}
                      size="sm"
                    />
                    <View style={styles.progressPill}>
                      <View
                        style={[
                          styles.progressFill,
                          { width: `${s.progress}%`, backgroundColor: s.color },
                        ]}
                      />
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* ── CTA ── */}
          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={() => navigation.navigate('ReviewSession', { subjectName: 'Biochimie' })}
            activeOpacity={0.85}
          >
            <Ionicons name="play" size={17} color={colors.white} />
            <Text style={styles.btnPrimaryText}>Démarrer la session du jour</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btnSecondary}
            onPress={() => navigation.navigate('Diagnostic')}
            activeOpacity={0.85}
          >
            <Ionicons name="analytics-outline" size={17} color={colors.violet} />
            <Text style={styles.btnSecondaryText}>Évaluation diagnostique</Text>
          </TouchableOpacity>

        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.parchemin },
  scroll: { paddingBottom: 32 },

  // ── En-tête ──
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.xxl,
    paddingTop: 10,
    paddingBottom: 4,
  },
  date: { fontSize: 12, color: colors.muted, marginTop: 3 },
  headerIcons: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  iconBtn: {
    width: 40, height: 40, borderRadius: radius.xs,
    backgroundColor: colors.white,
    borderWidth: 1, borderColor: 'rgba(226,222,195,0.6)',
    alignItems: 'center', justifyContent: 'center',
    position: 'relative',
    ...shadows.xs,
  },
  badge: {
    position: 'absolute', top: 8, right: 8,
    width: 7, height: 7, borderRadius: 3.5,
    backgroundColor: colors.celadonDeep,
    borderWidth: 1.5, borderColor: colors.parchemin,
  },
  avatarBtn: {
    width: 40, height: 40, borderRadius: radius.xs,
    backgroundColor: colors.violetSoft,
    borderWidth: 1, borderColor: 'rgba(157,137,168,0.3)',
    alignItems: 'center', justifyContent: 'center',
    ...shadows.xs,
  },
  avatarText: { fontSize: 14, fontWeight: '700', color: colors.violet },

  // ── Salutation ──
  greeting: { paddingHorizontal: spacing.xxl, paddingTop: 16, paddingBottom: 14 },
  hi: {
    fontFamily: fontFamily.serif,
    fontSize: 24,
    fontWeight: '400',
    color: colors.ink,
    letterSpacing: -0.4,
  },
  hiEm: { color: colors.violet, fontStyle: 'italic' },

  // ── Stats ──
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: spacing.xxl,
    marginTop: 8,
  },

  // ── Carte générique ──
  card: {
    backgroundColor: colors.white,
    marginHorizontal: spacing.xxl,
    marginTop: 14,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(226,222,195,0.5)',
    ...shadows.xs,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  cardTitle: {
    fontFamily: fontFamily.serif,
    fontSize: 16,
    fontWeight: '400',
    color: colors.ink,
    letterSpacing: -0.2,
  },
  cardMeta: { fontSize: 11, color: colors.muted, fontWeight: '500' },
  cardMetaLink: { fontSize: 11, color: colors.violet, fontWeight: '600' },

  // ── Heatmap ──
  heatmap: { flexDirection: 'row', flexWrap: 'wrap', gap: 3 },
  heatCell: { borderRadius: 3 },
  heatLegend: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 12 },
  heatSwatch: { width: 10, height: 10, borderRadius: 2 },
  heatLegendLabel: { fontSize: 10, color: colors.muted },

  // ── Matières ──
  subjectList: { gap: 10 },
  subjectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.parcheminWarm,
    borderRadius: radius.sm,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(226,222,195,0.4)',
  },
  subjectIcon: {
    width: 36, height: 36, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  subjectInfo: { flex: 1, minWidth: 0 },
  subjectName: { fontSize: 13, fontWeight: '600', color: colors.ink },
  subjectMeta: { fontSize: 11, color: colors.muted, marginTop: 2 },
  subjectRight: { alignItems: 'flex-end', gap: 6 },
  progressPill: {
    width: 52, height: 4, borderRadius: 3,
    backgroundColor: colors.sandLight, overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 3 },

  // ── Boutons CTA ──
  btnPrimary: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: colors.violet,
    marginHorizontal: spacing.xxl, marginTop: 16,
    paddingVertical: 15, borderRadius: radius.sm,
    ...shadows.violet,
  },
  btnPrimaryText: { color: colors.white, fontSize: 15, fontWeight: '600', letterSpacing: -0.1 },
  btnSecondary: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: colors.white,
    marginHorizontal: spacing.xxl, marginTop: 10,
    paddingVertical: 14, borderRadius: radius.sm,
    borderWidth: 1.5, borderColor: colors.violet,
    ...shadows.xs,
  },
  btnSecondaryText: { color: colors.violet, fontSize: 14, fontWeight: '600' },
});
