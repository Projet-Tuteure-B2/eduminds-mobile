import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, shadows } from '../theme';

const LEITNER_BOXES = [
  { box: 1, count: 3,  height: 28, bg: colors.errBg     },
  { box: 2, count: 5,  height: 38, bg: colors.warnBg    },
  { box: 3, count: 12, height: 60, bg: colors.blueSoft  },
  { box: 4, count: 14, height: 70, bg: colors.celadonSoft },
  { box: 5, count: 8,  height: 44, bg: colors.celadon   },
];

const CHAPTERS = [
  { id: 1, name: 'Glycolyse',            cards: 12, status: 'Maîtrisé',    pct: 92, color: colors.celadonDeep },
  { id: 2, name: 'Cycle de Krebs',       cards: 10, status: 'En cours',    pct: 68, color: colors.blue        },
  { id: 3, name: 'Chaîne respiratoire',  cards: 14, status: 'En cours',    pct: 54, color: colors.violet      },
  { id: 4, name: 'Métabolisme lipidique',cards: 6,  status: 'À démarrer',  pct: 0,  color: colors.muted       },
];

export default function SubjectDetailScreen({ navigation, route }) {
  const insets  = useSafeAreaInsets();
  const subject = route?.params?.subject ?? {
    name: 'Biochimie', icon: 'flask-outline', color: colors.celadonDeep,
    meta: '42 cartes · 4 chapitres', progress: 78,
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* Hero */}
      <LinearGradient
        colors={[subject.color, '#567A47']}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={styles.hero}
      >
        <View style={styles.halo} />

        {/* Nav */}
        <View style={styles.heroNav}>
          <TouchableOpacity style={styles.heroBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={16} color={colors.white} />
          </TouchableOpacity>
          <View style={styles.heroActions}>
            <TouchableOpacity style={styles.heroBtn}>
              <Ionicons name="share-social-outline" size={16} color={colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.heroBtn}>
              <Ionicons name="ellipsis-horizontal" size={16} color={colors.white} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Titre */}
        <View style={styles.heroIconWrap}>
          <Ionicons name={subject.icon} size={22} color={colors.white} />
        </View>
        <Text style={styles.heroTitle}>{subject.name}</Text>
        <Text style={styles.heroSub}>{subject.meta}</Text>

        {/* Maîtrise */}
        <View style={styles.masteryRow}>
          <Text style={styles.masteryLabel}>Maîtrise globale</Text>
          <Text style={styles.masteryPct}>{subject.progress}%</Text>
        </View>
        <View style={styles.masteryTrack}>
          <View style={[styles.masteryFill, { width: `${subject.progress}%` }]} />
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Boîtes Leitner */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Boîtes Leitner</Text>
            <Text style={styles.cardMeta}>Répartition</Text>
          </View>
          <View style={styles.leitnerRow}>
            {LEITNER_BOXES.map(b => (
              <View key={b.box} style={styles.leitnerBox}>
                <View style={[styles.leitnerBar, { height: b.height, backgroundColor: b.bg }]} />
                <Text style={styles.leitnerNum}>{b.count}</Text>
                <Text style={styles.leitnerLabel}>Box {b.box}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Chapitres */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Chapitres</Text>
            <Text style={styles.cardMeta}>{CHAPTERS.length} chapitres</Text>
          </View>
          <View style={styles.chapterList}>
            {CHAPTERS.map(c => (
              <View key={c.id} style={styles.chapterRow}>
                <View style={styles.chapterBullet}>
                  <Text style={styles.chapterBulletText}>{c.id}</Text>
                </View>
                <View style={styles.chapterInfo}>
                  <Text style={styles.chapterName}>{c.name}</Text>
                  <Text style={styles.chapterMeta}>{c.cards} cartes · {c.status}</Text>
                </View>
                <Text style={[styles.chapterPct, { color: c.color }]}>
                  {c.pct > 0 ? `${c.pct}%` : '— %'}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={styles.startBtn}
          onPress={() => navigation.navigate('ReviewSession', { subjectName: subject.name })}
          activeOpacity={0.85}
        >
          <Ionicons name="play" size={17} color={colors.white} />
          <Text style={styles.startBtnText}>Réviser cette matière</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.parchemin },

  hero: {
    paddingHorizontal: spacing.xxl,
    paddingTop: 8,
    paddingBottom: 22,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    position: 'relative',
    overflow: 'hidden',
    marginBottom: 0,
  },
  halo: {
    position: 'absolute', top: -50, right: -50,
    width: 180, height: 180, borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  heroNav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  heroActions: { flexDirection: 'row', gap: 8 },
  heroBtn: {
    width: 34, height: 34, borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  heroIconWrap: {
    width: 44, height: 44, borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 12,
  },
  heroTitle: {
    fontFamily: 'serif', fontSize: 26, fontWeight: '400',
    color: colors.white, letterSpacing: -0.4, marginBottom: 3,
  },
  heroSub: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginBottom: 16 },
  masteryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  masteryLabel: { fontSize: 12, color: 'rgba(255,255,255,0.75)' },
  masteryPct: { fontFamily: 'serif', fontSize: 17, fontWeight: '400', color: colors.white },
  masteryTrack: {
    height: 8, backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 4, overflow: 'hidden',
  },
  masteryFill: {
    height: '100%', backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 4,
  },

  scroll: { paddingHorizontal: spacing.xxl, paddingTop: 16, paddingBottom: 32, gap: 14 },

  card: {
    backgroundColor: colors.white, borderRadius: radius.lg, padding: 16,
    borderWidth: 1, borderColor: 'rgba(226,222,195,0.5)', ...shadows.xs,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  cardTitle: { fontFamily: 'serif', fontSize: 15, fontWeight: '400', color: colors.ink },
  cardMeta: { fontSize: 11, color: colors.muted },

  // Leitner
  leitnerRow: { flexDirection: 'row', gap: 8, alignItems: 'flex-end' },
  leitnerBox: { flex: 1, alignItems: 'center', gap: 6 },
  leitnerBar: { width: '100%', borderRadius: 8 },
  leitnerNum: { fontFamily: 'serif', fontSize: 17, fontWeight: '400', color: colors.ink },
  leitnerLabel: { fontSize: 9, color: colors.muted, fontWeight: '600', letterSpacing: 0.5 },

  // Chapitres
  chapterList: { gap: 2 },
  chapterRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: colors.sandLight,
  },
  chapterBullet: {
    width: 30, height: 30, borderRadius: 9,
    backgroundColor: colors.celadonSoft,
    alignItems: 'center', justifyContent: 'center',
  },
  chapterBulletText: { fontSize: 12, fontWeight: '700', color: colors.celadonDeep },
  chapterInfo: { flex: 1 },
  chapterName: { fontSize: 13, fontWeight: '600', color: colors.ink },
  chapterMeta: { fontSize: 11, color: colors.muted, marginTop: 2 },
  chapterPct: { fontSize: 13, fontWeight: '600' },

  startBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: colors.violet, borderRadius: radius.sm, paddingVertical: 15,
    ...shadows.violet,
  },
  startBtnText: { color: colors.white, fontSize: 15, fontWeight: '600' },
});
