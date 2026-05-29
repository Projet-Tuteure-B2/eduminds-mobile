import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, shadows, font, btn } from '../theme';

export default function RegisterScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const emailRef = useRef(null);
  const pwRef = useRef(null);

  const handleRegister = () => {
    if (!name || !email || !password || !accepted) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.replace('Onboarding');
    }, 1000);
  };

  return (
    <LinearGradient colors={[colors.parcheminWarm, colors.parchemin]} style={[styles.root, { paddingTop: insets.top }]}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={20} color={colors.ink} />
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={[font.display, { fontSize: 32 }]}>Crée ton <Text style={{ color: colors.violet, fontStyle: 'italic' }}>compte</Text></Text>
            <Text style={[font.body2, { color: colors.muted, marginTop: 8 }]}>Rejoins des milliers d'étudiants.</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={font.label}>Nom complet</Text>
              <View style={styles.inputRow}>
                <Ionicons name="person-outline" size={18} color={colors.muted} />
                <TextInput style={styles.input} placeholder="Marcel Eyenga" value={name} onChangeText={setName} onSubmitEditing={() => emailRef.current?.focus()} returnKeyType="next" />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={font.label}>Email universitaire</Text>
              <View style={styles.inputRow}>
                <Ionicons name="mail-outline" size={18} color={colors.muted} />
                <TextInput ref={emailRef} style={styles.input} placeholder="marcel@univ.cm" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} onSubmitEditing={() => pwRef.current?.focus()} returnKeyType="next" />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={font.label}>Mot de passe</Text>
              <View style={styles.inputRow}>
                <Ionicons name="lock-closed-outline" size={18} color={colors.muted} />
                <TextInput ref={pwRef} style={styles.input} placeholder="8 caractères minimum" secureTextEntry={!visible} value={password} onChangeText={setPassword} returnKeyType="done" />
                <TouchableOpacity onPress={() => setVisible(!visible)}>
                  <Ionicons name={visible ? 'eye-outline' : 'eye-off-outline'} size={18} color={colors.muted} />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={styles.cguRow} onPress={() => setAccepted(!accepted)}>
              <View style={[styles.checkbox, accepted && styles.checkboxOn]}>{accepted && <Ionicons name="checkmark" size={12} color={colors.white} />}</View>
              <Text style={[font.body3, { flex: 1 }]}>J'accepte les <Text style={{ color: colors.violet, fontWeight: '600' }}>Conditions d'utilisation</Text> et la <Text style={{ color: colors.violet, fontWeight: '600' }}>Politique de confidentialité</Text></Text>
            </TouchableOpacity>

            <TouchableOpacity style={[btn.primary, (!accepted || loading) && { opacity: 0.6 }]} onPress={handleRegister} disabled={!accepted || loading}>
              {loading ? <ActivityIndicator color={colors.white} /> : <><Text style={btn.primaryText}>Créer mon compte</Text><Ionicons name="arrow-forward" size={16} color={colors.white} /></>}
            </TouchableOpacity>

            <View style={styles.divider}><View style={styles.divLine} /><Text style={font.caption}>ou continuer avec</Text><View style={styles.divLine} /></View>

            <TouchableOpacity style={styles.socialBtn}>
              <Text style={{ fontSize: 17, fontWeight: '700', color: '#4285F4' }}>G</Text>
              <Text style={font.body3}>S'inscrire avec Google</Text>
            </TouchableOpacity>

            <View style={styles.loginRow}>
              <Text style={font.body3}>Déjà inscrit ? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}><Text style={[font.label, { color: colors.violet }]}>Se connecter</Text></TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: spacing.xxl, paddingTop: 16, paddingBottom: 40 },
  backBtn: { width: 40, height: 40, borderRadius: radius.sm, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.sandLight, alignItems: 'center', justifyContent: 'center', ...shadows.xs, marginBottom: 28 },
  header: { marginBottom: 32 },
  form: { gap: 0 },
  fieldGroup: { marginBottom: 20 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.sand, borderRadius: radius.sm, paddingHorizontal: 14, ...shadows.xs },
  input: { flex: 1, paddingVertical: 14, fontSize: 14, color: colors.ink },
  cguRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 24, marginTop: 4 },
  checkbox: { width: 20, height: 20, borderRadius: 6, borderWidth: 1.5, borderColor: colors.sandDark, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  checkboxOn: { backgroundColor: colors.violet, borderColor: colors.violet },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 20 },
  divLine: { flex: 1, height: 1, backgroundColor: colors.sand },
  socialBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.sand, borderRadius: radius.sm, paddingVertical: 14, ...shadows.xs, marginBottom: 24 },
  loginRow: { flexDirection: 'row', justifyContent: 'center' },
});