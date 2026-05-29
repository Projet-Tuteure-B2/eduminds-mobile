import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, shadows } from '../theme';

const TABS = ['Créer', 'Rejoindre', 'Classement'];

const PLAYERS = [
  { rank: 1, initials: 'M', name: 'Toi · Marcel', score: 240, you: true },
  { rank: 2, initials: 'L', name: 'Laure E.',     score: 210, you: false },
  { rank: 3, initials: 'K', name: 'Kwame A.',     score: 185, you: false },
];

export default function ChallengeScreen({ navigation }) {
  const insets   = useSafeAreaInsets();
  const [tab, setTab]     = useState(0);
  const [joinCode, setJoinCode] = useState('');
  const ROOM_CODE = 'SYN-4F7K';

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* En-tête */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Challenge</Text>
          <Text style={styles.sub}>Affronte tes camarades</Text>
        </View>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="ellipsis-horizontal" size={20} color={colors.inkSoft} />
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

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Onglet Créer ── */}
        {tab === 0 && (
          <>
            {/* Carte code salle */}
            <LinearGradient
              colors={['#7A6589', '#6D597A', '#5A4866']}
              start={{ x: 0.1, y: 0 }}
              end={{ x: 0.9, y: 1 }}
              style={styles.codeCard}
            >
              <View style={styles.halo} />
              <Text style={styles.codeLabel}>CODE DE TA SALLE</Text>
              <Text style={styles.roomCode}>{ROOM_CODE}</Text>
              <View style={styles.codeActions}>
                {[
                  { icon: 'copy-outline',   label: 'Copier' },
                  { icon: 'qr-code-outline',label: 'QR Code' },
                  { icon: 'share-social-outline', label: 'Partager' },
                ].map(a => (
                  <TouchableOpacity key={a.label} style={styles.codeActionBtn} activeOpacity={0.8}>
                    <Ionicons name={a.icon} size={14} color={colors.white} />
                    <Text style={styles.codeActionText}>{a.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </LinearGradient>

            {/* Joueurs */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Joueurs connectés</Text>
                <Text style={styles.cardMeta}>3 / 8</Text>
              </View>
              {PLAYERS.map(p => (
                <View key={p.rank} style={[styles.playerRow, p.you && styles.playerRowYou]}>
                  <View style={[styles.playerRank, p.you && styles.playerRankYou, p.rank === 2 && styles.playerRankBlue, p.rank === 3 && styles.playerRankGreen]}>
                    <Text style={[styles.playerRankText, (p.you || p.rank > 1) && { color: p.you ? colors.white : (p.rank === 2 ? colors.blueDeep : colors.celadonDeep) }]}>{p.rank}</Text>
                  </View>
                  <View style={[styles.playerAvatar, p.you && { backgroundColor: colors.violet }]}>
                    <Text style={styles.playerInitials}>{p.initials}</Text>
                  </View>
                  <Text style={[styles.playerName, p.you && { color: colors.violet }]}>{p.name}</Text>
                  <Text style={styles.playerScore}>{p.score} pts</Text>
                </View>
              ))}
            </View>

            {/* Avertissement */}
            <View style={styles.infoRow}>
              <Ionicons name="information-circle-outline" size={15} color={colors.muted} />
              <Text style={styles.infoText}>
                Si un joueur quitte en cours de challenge, son round est annulé.
              </Text>
            </View>

            {/* CTA */}
            <TouchableOpacity
              style={styles.startBtn}
              onPress={() => navigation.navigate('ChallengeLive', { code: ROOM_CODE })}
              activeOpacity={0.85}
            >
              <Ionicons name="flash" size={18} color={colors.white} />
              <Text style={styles.startBtnText}>Lancer · 5 questions</Text>
            </TouchableOpacity>
          </>
        )}

        {/* ── Onglet Rejoindre ── */}
        {tab === 1 && (
          <>
            <Text style={styles.sectionLabel}>Entrer un code de salle</Text>
            <View style={styles.joinInputRow}>
              <TextInput
                style={styles.joinInput}
                placeholder="SYN-XXXX"
                placeholderTextColor={colors.mutedLight}
                autoCapitalize="characters"
                value={joinCode}
                onChangeText={setJoinCode}
              />
              <TouchableOpacity
                style={[styles.joinBtn, !joinCode && styles.joinBtnOff]}
                disabled={!joinCode}
              >
                <Ionicons name="arrow-forward" size={20} color={colors.white} />
              </TouchableOpacity>
            </View>
            <Text style={styles.joinHint}>Demande le code à ton camarade qui a créé la salle.</Text>
          </>
        )}

        {/* ── Onglet Classement ── */}
        {tab === 2 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Classement hebdomadaire</Text>
            {[
              { rank: 1, name: 'Marcel E.',  xp: 1240, you: true },
              { rank: 2, name: 'Laure E.',   xp: 1180, you: false },
              { rank: 3, name: 'Kwame A.',   xp: 980,  you: false },
              { rank: 4, name: 'Amina D.',   xp: 760,  you: false },
            ].map(p => (
              <View key={p.rank} style={[styles.lbRow, p.you && styles.lbRowYou]}>
                <Text style={[styles.lbRank, p.you && { color: colors.violet }]}>{p.rank}</Text>
                <Text style={[styles.lbName, p.you && { color: colors.violet, fontWeight: '700' }]}>{p.name}</Text>
                <Text style={styles.lbXp}>{p.xp} XP</Text>
              </View>
            ))}
          </View>
        )}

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
  iconBtn: {
    width: 40, height: 40, borderRadius: radius.xs,
    backgroundColor: colors.white, borderWidth: 1, borderColor: 'rgba(226,222,195,0.6)',
    alignItems: 'center', justifyContent: 'center', ...shadows.xs,
  },

  tabs: {
    flexDirection: 'row', backgroundColor: colors.white,
    marginHorizontal: spacing.xxl, marginBottom: 16,
    padding: 4, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.sand,
  },
  tabItem: { flex: 1, paddingVertical: 10, borderRadius: radius.xs, alignItems: 'center' },
  tabItemOn: { backgroundColor: colors.ink },
  tabText: { fontSize: 13, fontWeight: '500', color: colors.muted },
  tabTextOn: { color: colors.white, fontWeight: '600' },

  scroll: { paddingHorizontal: spacing.xxl, paddingBottom: 32, gap: 12 },

  // Code salle
  codeCard: {
    borderRadius: radius.lg, padding: 22,
    alignItems: 'center', overflow: 'hidden', position: 'relative',
    ...shadows.violet,
  },
  halo: {
    position: 'absolute', top: -40, right: -40,
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: 'rgba(162,185,151,0.25)',
  },
  codeLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: 'rgba(247,245,240,0.65)', marginBottom: 8 },
  roomCode: { fontFamily: 'serif', fontSize: 36, fontWeight: '400', color: colors.white, letterSpacing: 4, marginBottom: 16 },
  codeActions: { flexDirection: 'row', gap: 8, width: '100%' },
  codeActionBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: radius.sm, paddingVertical: 9,
  },
  codeActionText: { fontSize: 12, fontWeight: '600', color: colors.white },

  // Carte
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg, padding: 16,
    borderWidth: 1, borderColor: 'rgba(226,222,195,0.5)',
    ...shadows.xs,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  cardTitle: { fontFamily: 'serif', fontSize: 15, fontWeight: '400', color: colors.ink },
  cardMeta: { fontSize: 11, color: colors.muted },

  // Joueurs
  playerRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.sandLight,
  },
  playerRowYou: { },
  playerRank: {
    width: 26, height: 26, borderRadius: 13,
    backgroundColor: colors.sandLight,
    alignItems: 'center', justifyContent: 'center',
  },
  playerRankYou:   { backgroundColor: colors.violet },
  playerRankBlue:  { backgroundColor: colors.blueSoft },
  playerRankGreen: { backgroundColor: colors.celadonSoft },
  playerRankText: { fontSize: 11, fontWeight: '700', color: colors.inkSoft },
  playerAvatar: {
    width: 34, height: 34, borderRadius: 17,
    backgroundColor: colors.blue,
    alignItems: 'center', justifyContent: 'center',
  },
  playerInitials: { fontSize: 13, fontWeight: '600', color: colors.white, fontFamily: 'serif' },
  playerName: { flex: 1, fontSize: 13, fontWeight: '600', color: colors.ink },
  playerScore: { fontSize: 13, fontWeight: '700', color: colors.celadonDeep },

  infoRow: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 8,
    backgroundColor: colors.white,
    borderRadius: radius.sm, padding: 12,
    borderWidth: 1, borderColor: colors.sand,
  },
  infoText: { flex: 1, fontSize: 12, color: colors.muted, lineHeight: 17 },

  startBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: colors.violet, borderRadius: radius.sm, paddingVertical: 15,
    ...shadows.violet,
  },
  startBtnText: { color: colors.white, fontSize: 15, fontWeight: '600' },

  // Rejoindre
  sectionLabel: { fontSize: 13, fontWeight: '600', color: colors.inkSoft, marginBottom: 10 },
  joinInputRow: { flexDirection: 'row', gap: 10 },
  joinInput: {
    flex: 1, backgroundColor: colors.white,
    borderWidth: 1, borderColor: colors.sand, borderRadius: radius.sm,
    paddingHorizontal: 16, paddingVertical: 14,
    fontSize: 16, fontWeight: '700', letterSpacing: 2, color: colors.ink,
    ...shadows.xs,
  },
  joinBtn: {
    width: 52, borderRadius: radius.sm,
    backgroundColor: colors.violet, alignItems: 'center', justifyContent: 'center',
    ...shadows.violet,
  },
  joinBtnOff: { backgroundColor: colors.sandDark },
  joinHint: { fontSize: 12, color: colors.muted, marginTop: 8, lineHeight: 17 },

  // Classement
  lbRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.sandLight,
  },
  lbRowYou: { },
  lbRank: { fontFamily: 'serif', fontSize: 18, fontWeight: '400', color: colors.muted, width: 24 },
  lbName: { flex: 1, fontSize: 14, fontWeight: '600', color: colors.ink },
  lbXp: { fontSize: 13, fontWeight: '700', color: colors.celadonDeep },
});
