import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, shadows } from '../theme';

const SUBJECTS = [
  { id: 1, name: 'Biochimie',    meta: '42 cartes', box: 3, progress: 78, color: colors.celadonDeep, bg: colors.celadonSoft,  icon: 'flask-outline',   nextReview: "Aujourd'hui", due: 12 },
  { id: 2, name: 'Physiologie',  meta: '28 cartes', box: 2, progress: 54, color: colors.blue,        bg: colors.blueSoft,     icon: 'heart-outline',   nextReview: 'Demain',       due: 8  },
  { id: 3, name: 'Anatomie',     meta: '35 cartes', box: 1, progress: 32, color: colors.violet,      bg: colors.violetSoft,   icon: 'body-outline',    nextReview: 'Dans 2j',      due: 0  },
  { id: 4, name: 'Biophysique',  meta: '20 cartes', box: 1, progress: 15, color: colors.blueDeep,    bg: colors.blueTint,     icon: 'pulse-outline',   nextReview: 'Dans 3j',      due: 0  },
];

export default function SubjectsScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* En-tête */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Réviser</Text>
          <Text style={styles.sub}>Choisis une matière à revoir</Text>
        </View>
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={22} color={colors.violet} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Alerte cartes dues */}
        <View style={styles.dueBanner}>
          <Ionicons name="time-outline" size={18} color={colors.violet} />
          <Text style={styles.dueBannerText}>
            <Text style={styles.dueBold}>20 cartes</Text> à réviser aujourd'hui sur 2 matières
          </Text>
        </View>

        {/* Liste matières */}
        {SUBJECTS.map((s) => (
          <TouchableOpacity
            key={s.id}
            style={styles.subjectCard}
            onPress={() => navigation.navigate('SubjectDetail', { subject: s })}
            activeOpacity={0.8}
          >
            {/* Icône */}
            <View style={[styles.subjectIcon, { backgroundColor: s.color }]}>
              <Ionicons name={s.icon} size={22} color={colors.white} />
            </View>

            {/* Infos */}
            <View style={styles.subjectBody}>
              <View style={styles.subjectTop}>
                <Text style={styles.subjectName}>{s.name}</Text>
                {s.due > 0 && (
                  <View style={styles.dueBadge}>
                    <Text style={styles.dueBadgeText}>{s.due} à réviser</Text>
                  </View>
                )}
              </View>
              <Text style={styles.subjectMeta}>{s.meta} · Boîte {s.box}</Text>

              {/* Barre progression */}
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${s.progress}%`, backgroundColor: s.color }]} />
              </View>

              <View style={styles.subjectBottom}>
                <Text style={styles.nextLabel}>
                  <Ionicons name="calendar-outline" size={11} color={colors.muted} /> {s.nextReview}
                </Text>
                <Text style={[styles.progressPct, { color: s.color }]}>{s.progress}%</Text>
              </View>
            </View>

            <Ionicons name="chevron-forward" size={16} color={colors.mutedLight} style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        ))}

        {/* Bouton démarrer session */}
        <TouchableOpacity
          style={styles.startBtn}
          onPress={() => navigation.navigate('ReviewSession', { subjectName: 'Session du jour' })}
          activeOpacity={0.85}
        >
          <Ionicons name="play-circle" size={20} color={colors.white} />
          <Text style={styles.startBtnText}>Démarrer la session du jour</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.parchemin },
  scroll: { paddingHorizontal: spacing.xxl, paddingBottom: 32, gap: 10 },

  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: spacing.xxl, paddingTop: 10, paddingBottom: 16,
  },
  title: { fontFamily: 'serif', fontSize: 22, fontWeight: '400', color: colors.ink, letterSpacing: -0.3 },
  sub: { fontSize: 12, color: colors.muted, marginTop: 2 },
  addBtn: {
    width: 40, height: 40, borderRadius: radius.xs,
    backgroundColor: colors.white,
    borderWidth: 1, borderColor: 'rgba(226,222,195,0.6)',
    alignItems: 'center', justifyContent: 'center',
    ...shadows.xs,
  },

  dueBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: colors.violetSoft,
    borderRadius: radius.sm, padding: 12,
  },
  dueBannerText: { fontSize: 13, color: colors.inkSoft, flex: 1 },
  dueBold: { fontWeight: '700', color: colors.violet },

  subjectCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: colors.white,
    borderRadius: radius.lg, padding: 16,
    borderWidth: 1, borderColor: 'rgba(226,222,195,0.5)',
    ...shadows.xs,
  },
  subjectIcon: {
    width: 48, height: 48, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  subjectBody: { flex: 1, gap: 4 },
  subjectTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  subjectName: { fontSize: 15, fontWeight: '600', color: colors.ink, letterSpacing: -0.1 },
  dueBadge: {
    backgroundColor: colors.violetSoft,
    borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2,
  },
  dueBadgeText: { fontSize: 10, fontWeight: '600', color: colors.violet },
  subjectMeta: { fontSize: 11, color: colors.muted },
  progressTrack: {
    height: 5, backgroundColor: colors.sandLight,
    borderRadius: 3, overflow: 'hidden', marginTop: 4,
  },
  progressFill: { height: '100%', borderRadius: 3 },
  subjectBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  nextLabel: { fontSize: 11, color: colors.muted },
  progressPct: { fontSize: 12, fontWeight: '600' },

  startBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: colors.violet, borderRadius: radius.sm,
    paddingVertical: 15, marginTop: 6,
    ...shadows.violet,
  },
  startBtnText: { color: colors.white, fontSize: 15, fontWeight: '600' },
});
