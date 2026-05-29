import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  TextInput, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, shadows } from '../theme';

const METHODS = [
  { icon: 'document-text-outline', label: 'PDF' },
  { icon: 'code-slash-outline',    label: 'Texte' },
  { icon: 'cloud-upload-outline',  label: 'Fichier' },
];

const AI_FEATURES = [
  'Questions / réponses clés',
  'Niveau de difficulté estimé',
  'Classement dans les boîtes Leitner',
  'Intégration au planning personnalisé',
];

export default function ImportScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [text,    setText]    = useState('');
  const [loading, setLoading] = useState(false);
  const [cards,   setCards]   = useState([]);

  const generate = () => {
    if (!text.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setCards([
        { q: "Quel est le concept principal de ce cours ?",  a: "Réponse générée par l'IA depuis le texte importé." },
        { q: "Quels sont les éléments clés à retenir ?",     a: "L'IA identifie les points essentiels du cours." },
        { q: "Comment synthétiser ce contenu en une phrase ?", a: "Résumé concis du cours importé." },
      ]);
      setLoading(false);
    }, 1400);
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* En-tête */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Importer un cours</Text>
          <Text style={styles.sub}>L'IA génère tes flashcards</Text>
        </View>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="search-outline" size={20} color={colors.inkSoft} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Zone de dépôt */}
        <View style={styles.dropZone}>
          <View style={styles.dropIcon}>
            <Ionicons name="camera-outline" size={30} color={colors.violet} />
          </View>
          <Text style={styles.dropTitle}>Photo ou PDF de tes notes</Text>
          <Text style={styles.dropSub}>
            Prends en photo tes cours manuscrits ou importe un PDF.
            L'IA s'occupe du reste.
          </Text>
          <TouchableOpacity style={styles.dropCta} activeOpacity={0.7}>
            <Text style={styles.dropCtaText}>Appuyer pour importer</Text>
            <Ionicons name="arrow-forward" size={14} color={colors.violet} />
          </TouchableOpacity>
        </View>

        {/* Séparateur */}
        <View style={styles.separator}>
          <View style={styles.sepLine} />
          <Text style={styles.sepText}>ou</Text>
          <View style={styles.sepLine} />
        </View>

        {/* Méthodes */}
        <View style={styles.methodRow}>
          {METHODS.map(m => (
            <TouchableOpacity key={m.label} style={styles.methodBtn} activeOpacity={0.8}>
              <Ionicons name={m.icon} size={22} color={colors.violet} />
              <Text style={styles.methodLabel}>{m.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Zone texte */}
        <View style={styles.textZone}>
          <TextInput
            style={styles.textInput}
            multiline
            numberOfLines={8}
            placeholder="Colle le contenu de ton cours ici..."
            placeholderTextColor={colors.mutedLight}
            textAlignVertical="top"
            value={text}
            onChangeText={setText}
          />
          <TouchableOpacity
            style={[styles.generateBtn, (!text.trim() || loading) && styles.generateBtnOff]}
            onPress={generate}
            disabled={!text.trim() || loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color={colors.white} size="small" />
            ) : (
              <>
                <Ionicons name="sparkles" size={16} color={colors.white} />
                <Text style={styles.generateBtnText}>Générer les flashcards</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Preview IA */}
        {cards.length === 0 && (
          <View style={styles.aiPreviewCard}>
            <View style={styles.aiPreviewHeader}>
              <View style={styles.aiSparkIcon}>
                <Ionicons name="sparkles" size={15} color={colors.white} />
              </View>
              <Text style={styles.aiPreviewTitle}>L'IA va générer</Text>
            </View>
            {AI_FEATURES.map(f => (
              <View key={f} style={styles.aiFeature}>
                <Ionicons name="checkmark-circle" size={17} color={colors.celadonDeep} />
                <Text style={styles.aiFeatureText}>{f}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Cartes générées */}
        {cards.length > 0 && (
          <View style={styles.generatedSection}>
            <Text style={styles.generatedTitle}>{cards.length} cartes générées</Text>
            {cards.map((c) => (
              <View key={c.q} style={styles.generatedCard}>
                <Text style={styles.generatedQ}>{c.q}</Text>
                <View style={styles.generatedSep} />
                <Text style={styles.generatedA}>{c.a}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.saveBtn} activeOpacity={0.85}>
              <Ionicons name="checkmark-circle-outline" size={18} color={colors.white} />
              <Text style={styles.saveBtnText}>Sauvegarder les cartes</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Banner hors-ligne */}
        <View style={styles.offlineBanner}>
          <Ionicons name="wifi-outline" size={18} color={colors.celadonDeep} />
          <View style={styles.offlineBody}>
            <Text style={styles.offlineTitle}>Mode hors-ligne disponible</Text>
            <Text style={styles.offlineSub}>
              Les flashcards déjà générées sont accessibles sans connexion.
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
  iconBtn: {
    width: 40, height: 40, borderRadius: radius.xs,
    backgroundColor: colors.white, borderWidth: 1, borderColor: 'rgba(226,222,195,0.6)',
    alignItems: 'center', justifyContent: 'center', ...shadows.xs,
  },

  scroll: { paddingHorizontal: spacing.xxl, paddingBottom: 32, gap: 14 },

  // Zone de dépôt
  dropZone: {
    backgroundColor: colors.white,
    borderWidth: 2, borderStyle: 'dashed', borderColor: colors.sandDark,
    borderRadius: radius.lg, padding: 28, alignItems: 'center',
    position: 'relative', overflow: 'hidden',
  },
  dropIcon: {
    width: 60, height: 60, borderRadius: 16,
    backgroundColor: colors.violetSoft,
    alignItems: 'center', justifyContent: 'center', marginBottom: 14,
  },
  dropTitle: { fontFamily: 'serif', fontSize: 17, fontWeight: '400', color: colors.ink, marginBottom: 6 },
  dropSub: { fontSize: 13, color: colors.muted, textAlign: 'center', lineHeight: 18, marginBottom: 16 },
  dropCta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  dropCtaText: { fontSize: 13, fontWeight: '600', color: colors.violet },

  // Séparateur
  separator: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  sepLine: { flex: 1, height: 1, backgroundColor: colors.sand },
  sepText: { fontSize: 12, color: colors.muted, fontWeight: '500' },

  // Méthodes
  methodRow: { flexDirection: 'row', gap: 10 },
  methodBtn: {
    flex: 1, backgroundColor: colors.white,
    borderWidth: 1, borderColor: colors.sand, borderRadius: radius.sm,
    paddingVertical: 14, alignItems: 'center', gap: 6, ...shadows.xs,
  },
  methodLabel: { fontSize: 12, fontWeight: '600', color: colors.ink },

  // Zone texte
  textZone: {
    backgroundColor: colors.white,
    borderRadius: radius.lg, padding: 14,
    borderWidth: 1, borderColor: colors.sand, gap: 12, ...shadows.xs,
  },
  textInput: {
    minHeight: 120, fontSize: 14, color: colors.ink,
    lineHeight: 20, padding: 0,
  },
  generateBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: colors.violet, borderRadius: radius.sm, paddingVertical: 13,
    ...shadows.violet,
  },
  generateBtnOff: { opacity: 0.5, shadowOpacity: 0 },
  generateBtnText: { color: colors.white, fontSize: 14, fontWeight: '600' },

  // Preview IA
  aiPreviewCard: {
    backgroundColor: colors.violetTint,
    borderRadius: radius.lg, padding: 16,
    borderWidth: 1, borderColor: colors.violetMid,
    gap: 10,
  },
  aiPreviewHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4 },
  aiSparkIcon: {
    width: 30, height: 30, borderRadius: 9,
    backgroundColor: colors.violet, alignItems: 'center', justifyContent: 'center',
  },
  aiPreviewTitle: { fontSize: 12, fontWeight: '700', color: colors.violet, textTransform: 'uppercase', letterSpacing: 0.5 },
  aiFeature: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  aiFeatureText: { fontSize: 13, color: colors.ink },

  // Cartes générées
  generatedSection: { gap: 10 },
  generatedTitle: { fontFamily: 'serif', fontSize: 15, fontWeight: '400', color: colors.ink, marginBottom: 2 },
  generatedCard: {
    backgroundColor: colors.white, borderRadius: radius.sm, padding: 14,
    borderWidth: 1, borderColor: 'rgba(226,222,195,0.5)', ...shadows.xs,
  },
  generatedQ: { fontSize: 13, fontWeight: '600', color: colors.violet, marginBottom: 8 },
  generatedSep: { height: 1, backgroundColor: colors.sandLight, marginBottom: 8 },
  generatedA: { fontSize: 13, color: colors.ink, lineHeight: 18 },
  saveBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: colors.celadonDeep, borderRadius: radius.sm, paddingVertical: 14,
  },
  saveBtnText: { color: colors.white, fontSize: 14, fontWeight: '600' },

  // Hors-ligne
  offlineBanner: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    backgroundColor: colors.celadonSoft,
    borderWidth: 1, borderColor: colors.celadon,
    borderRadius: radius.sm, padding: 14,
  },
  offlineBody: { flex: 1 },
  offlineTitle: { fontSize: 13, fontWeight: '700', color: colors.celadonDeep, marginBottom: 2 },
  offlineSub: { fontSize: 12, color: colors.celadonDeep, lineHeight: 17, opacity: 0.85 },
});
