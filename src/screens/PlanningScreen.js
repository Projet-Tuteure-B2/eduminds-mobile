import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, shadows } from '../theme';

const TABS = ['Semaine', 'Mois', 'Examens'];

const SESSIONS = [
  { date: '27', month: 'Mai', subject: 'Biochimie · Glycolyse',   meta: '12 cartes · ~20 min', type: 'revision',   typeLabel: 'Révision',       today: true  },
  { date: '28', month: 'Mai', subject: 'Physiologie · Cardio',    meta: '8 + 3 reportées · ~18 min', type: 'new', typeLabel: 'Nouveau',         today: false },
  { date: '30', month: 'Mai', subject: 'Anatomie · Thorax',       meta: '15 cartes · ~25 min', type: 'revision',   typeLabel: 'Révision',       today: false },
  { date: '02', month: 'Jun', subject: 'Examen · Biochimie',      meta: 'Révision express toutes matières', type: 'exam', typeLabel: 'Examen', today: false },
  { date: '05', month: 'Jun', subject: 'Biochimie · Krebs',       meta: '10 cartes · ~16 min', type: 'revision',   typeLabel: 'Révision',       today: false },
];

const TYPE_STYLE = {
  revision: { bg: colors.blueSoft,    color: colors.blueDeep  },
  new:      { bg: colors.violetSoft,  color: colors.violet     },
  exam:     { bg: colors.warnBg,      color: colors.warnText   },
};

export default function PlanningScreen({ navigation }) {
  const insets   = useSafeAreaInsets();
  const [tab, setTab] = useState(0);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* En-tête */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Planning</Text>
          <Text style={styles.sub}>Recalculé par l'IA</Text>
        </View>
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={22} color={colors.violet} />
        </TouchableOpacity>
      </View>

      {/* Onglets */}
      <View style={styles.tabs}>
        {TABS.map((t, i) => (
          <TouchableOpacity
            key={t}
            style={[styles.tabItem, tab === i && styles.tabItemOn]}
            onPress={() => setTab(i)}
            activeOpacity={0.75}
          >
            <Text style={[styles.tabText, tab === i && styles.tabTextOn]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Alerte jours manqués */}
        <View style={styles.warnBanner}>
          <Ionicons name="warning-outline" size={18} color={colors.warnText} />
          <View style={styles.warnBody}>
            <Text style={styles.warnTitle}>2 jours manqués détectés</Text>
            <Text style={styles.warnSub}>
              Synapz a recalculé ton planning — 8 cartes ont été reportées sur les 3 prochains jours.
            </Text>
          </View>
        </View>

        {/* Sessions */}
        {SESSIONS.map((s, i) => (
          <View key={i} style={[styles.sessionRow, s.type === 'exam' && styles.sessionRowExam]}>
            {/* Date */}
            <View style={[styles.dateBadge, s.type === 'exam' && styles.dateBadgeExam]}>
              <Text style={[styles.dateDay, s.type === 'exam' && styles.dateDayExam]}>{s.date}</Text>
              <Text style={[styles.dateMonth, s.type === 'exam' && styles.dateMonthExam]}>{s.month}</Text>
            </View>

            {/* Infos */}
            <View style={styles.sessionInfo}>
              <Text style={[styles.sessionSubject, s.type === 'exam' && { color: colors.warnText }]}>
                {s.subject}
              </Text>
              <Text style={styles.sessionMeta}>{s.meta}</Text>
              {s.today && <Text style={styles.todayLabel}>Aujourd'hui</Text>}
            </View>

            {/* Tag type */}
            <View style={[styles.typeBadge, { backgroundColor: TYPE_STYLE[s.type].bg }]}>
              <Text style={[styles.typeBadgeText, { color: TYPE_STYLE[s.type].color }]}>
                {s.typeLabel}
              </Text>
            </View>
          </View>
        ))}

        {/* Message IA */}
        <View style={styles.aiBubble}>
          <View style={styles.aiIcon}>
            <Ionicons name="sparkles" size={16} color={colors.violet} />
          </View>
          <View style={styles.aiBody}>
            <Text style={styles.aiTag}>EDUMINDS · COACH</Text>
            <Text style={styles.aiText}>
              Tu es dans les temps pour l'examen du 2 juin si tu maintiens{' '}
              <Text style={styles.aiHighlight}>20 min/jour</Text>.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.parchemin },

  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: spacing.xxl, paddingTop: 10, paddingBottom: 12,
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

  tabs: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    marginHorizontal: spacing.xxl,
    marginBottom: 16,
    padding: 4,
    borderRadius: radius.sm,
    borderWidth: 1, borderColor: colors.sand,
  },
  tabItem: { flex: 1, paddingVertical: 10, borderRadius: radius.xs, alignItems: 'center' },
  tabItemOn: { backgroundColor: colors.ink },
  tabText: { fontSize: 13, fontWeight: '500', color: colors.muted },
  tabTextOn: { color: colors.white, fontWeight: '600' },

  scroll: { paddingHorizontal: spacing.xxl, paddingBottom: 32, gap: 10 },

  warnBanner: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    backgroundColor: colors.warnBg,
    borderWidth: 1, borderColor: colors.warnBorder,
    borderRadius: radius.sm, padding: 14,
  },
  warnBody: { flex: 1 },
  warnTitle: { fontSize: 13, fontWeight: '700', color: colors.warnText, marginBottom: 2 },
  warnSub: { fontSize: 12, color: colors.warnText, lineHeight: 17, opacity: 0.85 },

  sessionRow: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: colors.white,
    borderRadius: radius.lg, padding: 14,
    borderWidth: 1, borderColor: 'rgba(226,222,195,0.5)',
    ...shadows.xs,
  },
  sessionRowExam: {
    backgroundColor: colors.warnBg,
    borderColor: colors.warnBorder,
  },
  dateBadge: {
    width: 50, borderRadius: 10, paddingVertical: 7,
    backgroundColor: colors.violetSoft, alignItems: 'center',
  },
  dateBadgeExam: { backgroundColor: 'rgba(232,184,112,0.28)' },
  dateDay: { fontFamily: 'serif', fontSize: 22, fontWeight: '400', color: colors.violet, lineHeight: 26 },
  dateDayExam: { color: colors.warnText },
  dateMonth: { fontSize: 9, fontWeight: '700', color: colors.violetMid, letterSpacing: 0.8, textTransform: 'uppercase', marginTop: 1 },
  dateMonthExam: { color: colors.warnText, opacity: 0.7 },
  sessionInfo: { flex: 1 },
  sessionSubject: { fontSize: 13, fontWeight: '600', color: colors.ink, marginBottom: 2 },
  sessionMeta: { fontSize: 11, color: colors.muted },
  todayLabel: { fontSize: 10, fontWeight: '700', color: colors.celadonDeep, marginTop: 3 },
  typeBadge: { borderRadius: radius.xs, paddingHorizontal: 8, paddingVertical: 4, flexShrink: 0 },
  typeBadgeText: { fontSize: 10, fontWeight: '700' },

  aiBubble: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    backgroundColor: colors.white,
    borderRadius: radius.lg, padding: 14,
    borderWidth: 1, borderColor: 'rgba(226,222,195,0.5)',
    marginTop: 4,
    ...shadows.xs,
  },
  aiIcon: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: colors.violetSoft,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  aiBody: { flex: 1 },
  aiTag: { fontSize: 9, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase', color: colors.violet, marginBottom: 5 },
  aiText: { fontSize: 13, color: colors.ink, lineHeight: 18 },
  aiHighlight: { fontWeight: '700', color: colors.violet },
});
