import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, shadows, font } from '../theme';

export default function SessionResultsScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const total = route?.params?.total ?? 12;
  const correct = route?.params?.correct ?? 9;
  const pct = Math.round((correct / total) * 100);

  return (
    <LinearGradient colors={['#7A6589', '#6D597A', '#5A4866']} style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.haloTR} /><View style={styles.haloBL} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.celeb}><Ionicons name="ribbon" size={44} color={colors.celadon} /></View>
        <Text style={[font.display, { fontSize: 32, color: colors.white, textAlign: 'center' }]}>Session <Text style={{ color: colors.celadon, fontStyle: 'italic' }}>terminée</Text></Text>
        <Text style={[font.body2, { color: 'rgba(255,255,255,0.7)', textAlign: 'center', marginBottom: 20 }]}>Bravo ! Tu as révisé {total} cartes.</Text>

        <View style={styles.scoreCard}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 }}>
            <Text style={[font.display, { fontSize: 48, color: colors.white }]}>{correct}<Text style={{ fontSize: 22, color: 'rgba(255,255,255,0.5)' }}> / {total}</Text></Text>
            <View style={styles.xpBadge}><Text style={[font.label, { color: colors.violetDeep }]}>+75 XP</Text></View>
          </View>
          <Text style={[font.caption, { color: 'rgba(255,255,255,0.7)', marginBottom: 8 }]}>Taux de maîtrise · Biochimie</Text>
          <View style={styles.track}><View style={[styles.fill, { width: `${pct}%` }]} /></View>
        </View>

        <View style={styles.statsGrid}>
          {[
            { icon: 'checkmark-circle-outline', value: '9', label: 'Cartes correctes' },
            { icon: 'time-outline', value: '1m 28', label: 'Temps moyen' },
            { icon: 'flame-outline', value: '15j', label: 'Streak prolongé' },
            { icon: 'trending-up-outline', value: '+4%', label: 'Maîtrise globale' },
          ].map((s, i) => (
            <View key={i} style={styles.stat}><View style={styles.statIcon}><Ionicons name={s.icon} size={14} color={colors.celadon} /></View><Text style={[font.h3, { color: colors.white, fontSize: 20 }]}>{s.value}</Text><Text style={font.caption}>{s.label}</Text></View>
          ))}
        </View>

        <View style={styles.nextCard}><View style={styles.nextIcon}><Ionicons name="calendar-outline" size={18} color={colors.celadon} /></View><View><Text style={[font.body2, { color: colors.white }]}>Prochaine session · <Text style={{ fontWeight: '700' }}>demain 9h</Text></Text><Text style={[font.caption, { color: 'rgba(255,255,255,0.6)' }]}>Physiologie · 8 cartes + 3 reportées</Text></View></View>

        <TouchableOpacity style={styles.homeBtn} onPress={() => navigation.navigate('Home')}><Ionicons name="home-outline" size={18} color={colors.violet} /><Text style={[font.label, { color: colors.violet }]}>Retour à l'accueil</Text></TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  haloTR: { position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: 110, backgroundColor: 'rgba(162,185,151,0.25)' },
  haloBL: { position: 'absolute', bottom: -80, left: -80, width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(247,245,240,0.10)' },
  scroll: { paddingHorizontal: spacing.xxl, paddingTop: 20, paddingBottom: 40, gap: 14 },
  celeb: { width: 76, height: 76, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.14)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 8 },
  scoreCard: { backgroundColor: 'rgba(255,255,255,0.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', borderRadius: radius.lg, padding: 20 },
  xpBadge: { backgroundColor: colors.celadon, borderRadius: radius.full, paddingHorizontal: 12, paddingVertical: 4 },
  track: { height: 6, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 3, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: colors.celadon, borderRadius: 3 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  stat: { width: '47%', backgroundColor: 'rgba(255,255,255,0.10)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)', borderRadius: radius.lg, padding: 14, gap: 6 },
  statIcon: { width: 26, height: 26, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.14)', alignItems: 'center', justifyContent: 'center' },
  nextCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: 'rgba(255,255,255,0.10)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)', borderRadius: radius.lg, padding: 14 },
  nextIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(162,185,151,0.22)', alignItems: 'center', justifyContent: 'center' },
  homeBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.white, borderRadius: radius.sm, paddingVertical: 14, ...shadows.md },
});