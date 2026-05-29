import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, shadows, font } from '../theme';

const FILTERS = [
  { label: 'Toutes', count: 3 },
  { label: 'Rappels', count: 0 },
  { label: 'Challenges', count: 1 },
  { label: 'Système', count: 0 },
];

const NOTIFS = [
  {
    id: '1', group: "Aujourd'hui", unread: true,
    type: 'challenge', icon: 'trophy-outline', iconBg: colors.celadonSoft, iconColor: colors.celadonDeep,
    title: "Laure E. vous invite à un challenge",
    desc: "Code SYN-9K2P · Biochimie · 5 questions",
    time: "il y a 12 min",
    cta: [{ label: "Rejoindre", primary: true }, { label: "Plus tard", primary: false }],
  },
  {
    id: '2', group: "Aujourd'hui", unread: true,
    type: 'win', icon: 'ribbon-outline', iconBg: colors.celadonDeep, iconColor: colors.white,
    title: "Streak prolongé · 14 jours !",
    desc: "Continue comme ça, tu es au top de ta forme.",
    time: "il y a 1 h",
    cta: [],
  },
  {
    id: '3', group: "Aujourd'hui", unread: true,
    type: 'review', icon: 'albums-outline', iconBg: colors.violetSoft, iconColor: colors.violet,
    title: "12 cartes vous attendent",
    desc: "Ta session quotidienne de Biochimie est prête.",
    time: "il y a 2 h",
    cta: [],
  },
  {
    id: '4', group: 'Hier', unread: false,
    type: 'warn', icon: 'warning-outline', iconBg: colors.warnBg, iconColor: colors.warnText,
    title: "Examen Biochimie dans 6 jours",
    desc: "Synapz a renforcé ton planning de révision.",
    time: "hier 18:42",
    cta: [],
  },
  {
    id: '5', group: 'Hier', unread: false,
    type: 'review', icon: 'time-outline', iconBg: colors.violetSoft, iconColor: colors.violet,
    title: "Session du matin terminée",
    desc: "9/12 cartes correctes · +75 XP",
    time: "hier 09:18",
    cta: [],
  },
];

export default function NotificationsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState(0);

  const groups = NOTIFS.reduce((acc, n) => {
    if (!acc[n.group]) acc[n.group] = [];
    acc[n.group].push(n);
    return acc;
  }, {});

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={20} color={colors.ink} />
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <Text style={[font.h3, { fontWeight: '500' }]}>Notifications</Text>
          <Text style={[font.caption, { color: colors.muted }]}>3 nouvelles</Text>
        </View>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="checkmark-done-outline" size={20} color={colors.violet} />
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterBar}>
        {FILTERS.map((f, i) => (
          <TouchableOpacity
            key={f.label}
            style={[styles.filterBtn, filter === i && styles.filterBtnOn]}
            onPress={() => setFilter(i)}
            activeOpacity={0.8}
          >
            <Text style={[styles.filterText, filter === i && styles.filterTextOn]}>{f.label}</Text>
            {f.count > 0 && (
              <View style={[styles.filterCount, filter === i && styles.filterCountOn]}>
                <Text style={[styles.filterCountText, filter === i && styles.filterCountTextOn]}>{f.count}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {Object.entries(groups).map(([group, items]) => (
          <View key={group}>
            <Text style={styles.groupLabel}>{group}</Text>
            {items.map(n => (
              <View key={n.id} style={[styles.notifItem, n.unread && styles.notifItemUnread]}>
                {n.unread && <View style={styles.unreadDot} />}
                <View style={[styles.notifIcon, { backgroundColor: n.iconBg }]}>
                  <Ionicons name={n.icon} size={17} color={n.iconColor} />
                </View>
                <View style={styles.notifBody}>
                  <Text style={styles.notifTitle}>{n.title}</Text>
                  <Text style={styles.notifDesc}>{n.desc}</Text>
                  {n.cta.length > 0 && (
                    <View style={styles.ctaRow}>
                      {n.cta.map(c => (
                        <TouchableOpacity
                          key={c.label}
                          style={[styles.ctaBtn, c.primary ? styles.ctaBtnPrimary : styles.ctaBtnGhost]}
                        >
                          <Text style={[styles.ctaBtnText, !c.primary && { color: colors.ink }]}>{c.label}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                  <Text style={styles.notifTime}>{n.time}</Text>
                </View>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.parchemin },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: spacing.xxl, paddingTop: 10, paddingBottom: 12 },
  backBtn: { width: 38, height: 38, borderRadius: radius.sm, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.sandLight, alignItems: 'center', justifyContent: 'center', ...shadows.xs },
  headerTitle: { flex: 1 },
  iconBtn: { width: 38, height: 38, borderRadius: radius.sm, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.sandLight, alignItems: 'center', justifyContent: 'center', ...shadows.xs },
  filterBar: { paddingHorizontal: spacing.xxl, paddingBottom: 12, gap: 8 },
  filterBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 14, paddingVertical: 7, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.sand, borderRadius: radius.full },
  filterBtnOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  filterText: { fontSize: 12, fontWeight: '600', color: colors.inkSoft },
  filterTextOn: { color: colors.white },
  filterCount: { backgroundColor: colors.violetSoft, borderRadius: radius.full, paddingHorizontal: 5, paddingVertical: 1, minWidth: 18, alignItems: 'center' },
  filterCountOn: { backgroundColor: 'rgba(255,255,255,0.2)' },
  filterCountText: { fontSize: 10, fontWeight: '700', color: colors.violet },
  filterCountTextOn: { color: colors.white },
  scroll: { paddingHorizontal: spacing.xxl, paddingBottom: 32, gap: 8 },
  groupLabel: { fontSize: 11, fontWeight: '600', color: colors.muted, textTransform: 'uppercase', letterSpacing: 0.8, marginTop: 8, marginBottom: 6 },
  notifItem: { flexDirection: 'row', gap: 12, backgroundColor: colors.white, borderRadius: radius.lg, padding: 14, borderWidth: 1, borderColor: 'rgba(226,222,195,0.5)', position: 'relative', ...shadows.xs },
  notifItemUnread: { backgroundColor: colors.violetTint, borderColor: colors.violetMid, paddingLeft: 22 },
  unreadDot: { position: 'absolute', top: 18, left: 6, width: 6, height: 6, borderRadius: 3, backgroundColor: colors.celadonDeep },
  notifIcon: { width: 40, height: 40, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  notifBody: { flex: 1, gap: 2 },
  notifTitle: { fontSize: 13, fontWeight: '600', color: colors.ink, lineHeight: 18 },
  notifDesc: { fontSize: 12, color: colors.inkSoft, lineHeight: 17 },
  ctaRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  ctaBtn: { borderRadius: radius.xs, paddingHorizontal: 12, paddingVertical: 6 },
  ctaBtnPrimary: { backgroundColor: colors.violet },
  ctaBtnGhost: { backgroundColor: colors.sandLight },
  ctaBtnText: { fontSize: 12, fontWeight: '600', color: colors.white },
  notifTime: { fontSize: 10, color: colors.muted, fontWeight: '500', marginTop: 4 },
});