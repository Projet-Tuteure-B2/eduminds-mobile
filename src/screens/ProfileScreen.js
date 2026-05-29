// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  ProfileScreen — Le panneau de profil (drawer/sidebar latéral du spec).  ║
// ║                                                                          ║
// ║  ⚠ Ce fichier était importé dans App.js mais n'existait pas dans le ZIP. ║
// ║  Sans lui l'app crashe au démarrage. Je le crée selon la spec :          ║
// ║  avatar, nom/email, filière/niveau, stats, menu paramètres.              ║
// ╚══════════════════════════════════════════════════════════════════════════╝
import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, shadows, font, fontFamily, gradients } from '../theme';
import { loadSession, logout } from '../services/api';

// ─── Lignes de menu ───────────────────────────────────────────────────────────
const SECTIONS = [
  {
    title: 'COMPTE',
    items: [
      { id: 'security',  icon: 'shield-checkmark-outline', label: 'Sécurité & mot de passe',      arrow: true  },
      { id: '2fa',       icon: 'key-outline',              label: 'Authentification à 2 facteurs', arrow: true  },
      { id: 'email',     icon: 'mail-outline',             label: 'Adresse e-mail',                arrow: true  },
    ],
  },
  {
    title: 'PRÉFÉRENCES',
    items: [
      { id: 'notif',    icon: 'notifications-outline', label: 'Notifications',  toggle: true,  defaultOn: true  },
      { id: 'dark',     icon: 'moon-outline',          label: 'Mode sombre',    toggle: true,  defaultOn: false },
      { id: 'offline',  icon: 'cloud-offline-outline', label: 'Mode hors-ligne',toggle: true,  defaultOn: true  },
      { id: 'lang',     icon: 'language-outline',      label: 'Langue · Français', arrow: true },
    ],
  },
  {
    title: 'APPRENTISSAGE',
    items: [
      { id: 'goal',     icon: 'flag-outline',          label: 'Objectif quotidien · 12 cartes', arrow: true },
      { id: 'reminder', icon: 'time-outline',          label: 'Heure de rappel · 18 h 00',      arrow: true },
      { id: 'export',  icon: 'download-outline',       label: 'Exporter mes données',           arrow: true },
    ],
  },
  {
    title: 'AIDE',
    items: [
      { id: 'help',    icon: 'help-circle-outline', label: 'Centre d\'aide', arrow: true },
      { id: 'contact', icon: 'chatbubble-outline',  label: 'Nous contacter', arrow: true },
      { id: 'about',   icon: 'information-circle-outline', label: 'À propos · v 1.0', arrow: true },
    ],
  },
];

export default function ProfileScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [user, setUser] = useState({
    name:    'Marcel',
    email:   'marcel.ongolo@univ.cm',
    filiere: 'Sciences',
    level:   'L3 / M1',
  });
  const [toggles, setToggles] = useState({ notif: true, dark: false, offline: true });

  useEffect(() => {
    (async () => {
      const { user: stored } = await loadSession();
      if (stored) setUser(prev => ({ ...prev, ...stored }));
    })();
  }, []);

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Tu veux vraiment te déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Se déconnecter', style: 'destructive', onPress: async () => {
            await logout();
            navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
          } },
      ],
    );
  };

  const initial = (user.name || 'U').charAt(0).toUpperCase();

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* ── En-tête ── */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={20} color={colors.inkSoft} />
        </TouchableOpacity>
        <Text style={styles.topTitle}>Mon profil</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Carte utilisateur ── */}
        <LinearGradient
          colors={gradients.violet}
          start={{ x: 0.1, y: 0 }}
          end={{ x: 0.9, y: 1 }}
          style={styles.heroCard}
        >
          <View style={styles.heroHalo} />

          <View style={styles.heroRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initial}</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.heroName}>{user.name}</Text>
              <Text style={styles.heroEmail}>{user.email}</Text>
              <View style={styles.heroChip}>
                <Ionicons name="school-outline" size={12} color={colors.parchemin} />
                <Text style={styles.heroChipText}>{user.filiere} · {user.level}</Text>
              </View>
            </View>
          </View>

          {/* Mini-stats */}
          <View style={styles.heroStats}>
            <HeroStat value="14" label="jours de suite" />
            <View style={styles.heroDiv} />
            <HeroStat value="68%" label="réussite" />
            <View style={styles.heroDiv} />
            <HeroStat value="247" label="cartes" />
          </View>
        </LinearGradient>

        {/* ── Sections du menu ── */}
        {SECTIONS.map((section) => (
          <View key={section.title} style={{ marginTop: spacing.xxl }}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionCard}>
              {section.items.map((item, i) => (
                <MenuRow
                  key={item.id}
                  item={item}
                  isLast={i === section.items.length - 1}
                  toggleValue={toggles[item.id]}
                  onToggle={(v) => setToggles({ ...toggles, [item.id]: v })}
                />
              ))}
            </View>
          </View>
        ))}

        {/* ── Bouton déconnexion ── */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
          <Ionicons name="log-out-outline" size={18} color={colors.errText} />
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </TouchableOpacity>

        <Text style={styles.footerNote}>
          EduMinds · v 1.0 · fait avec attention au Cameroun
        </Text>
      </ScrollView>
    </View>
  );
}

// ─── Sous-composants ──────────────────────────────────────────────────────────
function HeroStat({ value, label }) {
  return (
    <View style={{ flex: 1, alignItems: 'center' }}>
      <Text style={styles.heroStatValue}>{value}</Text>
      <Text style={styles.heroStatLabel}>{label}</Text>
    </View>
  );
}

function MenuRow({ item, isLast, toggleValue, onToggle }) {
  const Container = item.toggle ? View : TouchableOpacity;
  return (
    <Container
      style={[styles.row, !isLast && styles.rowDivider]}
      activeOpacity={0.7}
    >
      <View style={styles.rowIcon}>
        <Ionicons name={item.icon} size={17} color={colors.violet} />
      </View>
      <Text style={styles.rowLabel}>{item.label}</Text>
      {item.arrow && <Ionicons name="chevron-forward" size={17} color={colors.mutedLight} />}
      {item.toggle && (
        <Switch
          value={toggleValue ?? item.defaultOn}
          onValueChange={onToggle}
          trackColor={{ false: colors.sand, true: colors.celadon }}
          thumbColor={colors.parchemin}
          ios_backgroundColor={colors.sand}
        />
      )}
    </Container>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.parchemin },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: 6,
    paddingBottom: 10,
  },
  iconBtn: {
    width: 36, height: 36, borderRadius: radius.xs,
    backgroundColor: colors.white,
    borderWidth: 1, borderColor: 'rgba(226,222,195,0.6)',
    alignItems: 'center', justifyContent: 'center',
    ...shadows.xs,
  },
  topTitle: { ...font.h3, color: colors.ink },

  // ── Hero ──
  heroCard: {
    marginHorizontal: spacing.xl,
    marginTop: spacing.md,
    borderRadius: radius.xl,
    padding: spacing.xl,
    overflow: 'hidden',
    ...shadows.violet,
  },
  heroHalo: {
    position: 'absolute',
    top: -50, right: -50,
    width: 180, height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(162,185,151,0.18)',
  },
  heroRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 64, height: 64, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: {
    fontFamily: fontFamily.serif,
    fontSize: 28, color: colors.parchemin, fontWeight: '500',
  },
  heroName: {
    fontFamily: fontFamily.serif,
    fontSize: 22, color: colors.parchemin, fontWeight: '500',
    letterSpacing: -0.4,
  },
  heroEmail: { fontSize: 12, color: 'rgba(247,245,240,0.78)', marginTop: 2 },
  heroChip: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: radius.full,
    paddingHorizontal: 10, paddingVertical: 4,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  heroChipText: {
    fontSize: 11, fontWeight: '600',
    color: colors.parchemin, letterSpacing: -0.1,
  },
  heroStats: {
    flexDirection: 'row',
    marginTop: 18,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.18)',
  },
  heroDiv: { width: 1, backgroundColor: 'rgba(255,255,255,0.20)', marginVertical: 4 },
  heroStatValue: {
    fontFamily: fontFamily.serif,
    fontSize: 22, color: colors.parchemin, fontWeight: '500',
    letterSpacing: -0.3,
  },
  heroStatLabel: {
    fontSize: 10, color: 'rgba(247,245,240,0.72)',
    marginTop: 3, textAlign: 'center', fontWeight: '500',
  },

  // ── Sections menu ──
  sectionTitle: {
    ...font.overline,
    color: colors.muted,
    marginLeft: spacing.xl + 4,
    marginBottom: 10,
  },
  sectionCard: {
    marginHorizontal: spacing.xl,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1, borderColor: 'rgba(226,222,195,0.5)',
    overflow: 'hidden',
    ...shadows.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(226,222,195,0.4)',
  },
  rowIcon: {
    width: 32, height: 32, borderRadius: radius.xs,
    backgroundColor: colors.violetSoft,
    alignItems: 'center', justifyContent: 'center',
  },
  rowLabel: {
    flex: 1,
    fontSize: 14,
    color: colors.ink,
    fontWeight: '500',
  },

  // ── Déconnexion ──
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8,
    marginHorizontal: spacing.xl,
    marginTop: spacing.xxl,
    paddingVertical: 14,
    backgroundColor: colors.errBg,
    borderWidth: 1, borderColor: colors.errBorder,
    borderRadius: radius.sm,
  },
  logoutText: { fontSize: 14, fontWeight: '700', color: colors.errText },

  footerNote: {
    fontSize: 11,
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.xl,
    letterSpacing: 0.2,
  },
});
